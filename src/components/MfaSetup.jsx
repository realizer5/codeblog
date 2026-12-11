import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Copy, KeyRound, ShieldCheck, ShieldOff } from "lucide-react";
import authService, { getAuthErrorMessage } from "../appwrite/auth";
import { login } from "../store/authSlice";
import { Button, Input } from ".";

export default function MfaSetup() {
    const dispatch = useDispatch();
    const userData = useSelector((state) => state.auth.userData);
    const mfaEnabled = Boolean(userData?.mfa);
    const [setupUri, setSetupUri] = useState("");
    const [setupSecret, setSetupSecret] = useState("");
    const [setupOtp, setSetupOtp] = useState("");
    const [recoveryCodes, setRecoveryCodes] = useState([]);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const refreshUser = async () => {
        const updatedUser = await authService.getCurrentUser();
        if (updatedUser) dispatch(login({ userData: updatedUser }));
    };

    const startTotpSetup = async () => {
        setError("");
        setMessage("");
        setRecoveryCodes([]);
        setBusy(true);
        try {
            const authenticator = await authService.createTotpAuthenticator();
            setSetupUri(authenticator?.uri || "");
            setSetupSecret(authenticator?.secret || "");
            setSetupOtp("");
        } catch (caught) {
            setError(getAuthErrorMessage(caught, "Couldn't start authenticator setup. Please try again."));
        } finally {
            setBusy(false);
        }
    };

    const verifyTotpSetup = async (event) => {
        event.preventDefault();
        setError("");
        setMessage("");
        setBusy(true);
        try {
            await authService.verifyTotpAuthenticator(setupOtp.trim());
            setSetupUri("");
            setSetupSecret("");
            setSetupOtp("");
            setMessage("Authenticator app added. Save your recovery codes before you rely on two-factor authentication.");
            await refreshUser();
        } catch (caught) {
            setError(getAuthErrorMessage(caught, "Couldn't verify that code. Check it and try again."));
        } finally {
            setBusy(false);
        }
    };

    const toggleMfa = async () => {
        setError("");
        setMessage("");
        setBusy(true);
        try {
            await authService.setMfa(!mfaEnabled);
            await refreshUser();
            setMessage(mfaEnabled ? "Two-factor authentication turned off." : "Two-factor authentication turned on.");
        } catch (caught) {
            setError(getAuthErrorMessage(caught, "Couldn't update two-factor authentication. Add a verified second factor first."));
        } finally {
            setBusy(false);
        }
    };

    const createRecoveryCodes = async () => {
        setError("");
        setMessage("");
        setBusy(true);
        try {
            const response = await authService.createMfaRecoveryCodes();
            const codes = response?.recoveryCodes || [];
            setRecoveryCodes(codes);
            setMessage("Recovery codes generated. Save them somewhere safe; each code can be used once.");
        } catch (caught) {
            setError(getAuthErrorMessage(caught, "Couldn't create recovery codes. You may need to verify MFA first."));
        } finally {
            setBusy(false);
        }
    };

    const copyRecoveryCodes = async () => {
        try {
            await navigator.clipboard.writeText(recoveryCodes.join("\n"));
            setMessage("Recovery codes copied. Store them somewhere safe.");
        } catch {
            setMessage("Copy wasn't available. Select and copy the codes manually.");
        }
    };

    return (
        <section className="mt-6 bg-surface border border-hairline rounded-2xl p-5 sm:p-6 shadow-soft">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                    <span className="inline-flex bg-blue-light border border-hairline rounded-xl p-2.5 text-accent shrink-0"><ShieldCheck size={20} /></span>
                    <div>
                        <h2 className="text-lg font-bold">Two-factor authentication</h2>
                        <p className="mt-1 text-sm text-gray-dark max-w-md leading-relaxed">
                            Protect your account with a one-time code from an authenticator app. Add a verified second factor before requiring MFA.
                        </p>
                        <p className="mt-2 text-xs font-semibold text-gray-light">Status: {mfaEnabled ? "On" : "Off"}</p>
                    </div>
                </div>
                <div className="flex flex-wrap gap-2">
                    {!setupUri && <Button type="button" onClick={startTotpSetup} disabled={busy} className="px-3 py-2 text-sm"><KeyRound size={16} /> Add authenticator</Button>}
                    <Button type="button" onClick={toggleMfa} disabled={busy || setupUri} className="px-3 py-2 text-sm">
                        {mfaEnabled ? <ShieldOff size={16} /> : <ShieldCheck size={16} />} {mfaEnabled ? "Disable MFA" : "Enable MFA"}
                    </Button>
                </div>
            </div>

            {error && <p role="alert" className="mt-4 text-sm text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">{error}</p>}
            {message && <p className="mt-4 text-sm text-accent-light bg-accent/10 border border-accent/25 rounded-lg px-3 py-2">{message}</p>}

            {setupUri && (
                <div className="mt-5 grid sm:grid-cols-[15rem_1fr] gap-5 items-start border-t border-hairline pt-5">
                    <img src={authService.getQrCode(setupUri)} alt="QR code for authenticator app" className="w-60 h-60 max-w-full rounded-xl bg-white p-2 border border-hairline" />
                    <div className="space-y-4 min-w-0">
                        <div>
                            <h3 className="font-semibold text-gray-light">Scan with your authenticator app</h3>
                            <p className="mt-1 text-sm text-gray-dark">Use Google Authenticator, 1Password, Authy, Microsoft Authenticator, or another TOTP app.</p>
                        </div>
                        {setupSecret && (
                            <div>
                                <p className="text-xs text-gray-dark mb-1.5">Can&apos;t scan? Enter this secret manually:</p>
                                <code className="block break-all rounded-lg bg-blue-dark border border-hairline p-3 text-sm text-accent-light">{setupSecret}</code>
                            </div>
                        )}
                        <form onSubmit={verifyTotpSetup} className="space-y-3">
                            <Input
                                label="Six-digit code"
                                placeholder="123456"
                                type="text"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength={6}
                                value={setupOtp}
                                onChange={(event) => setSetupOtp(event.target.value.replace(/\D/g, ""))}
                                required
                            />
                            <div className="flex flex-wrap gap-2">
                                <Button type="submit" disabled={busy || setupOtp.length !== 6} bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light" className="px-4 py-2 text-sm">Verify &amp; add</Button>
                                <Button type="button" onClick={() => { setSetupUri(""); setSetupSecret(""); setSetupOtp(""); }} disabled={busy} className="px-4 py-2 text-sm">Cancel</Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="mt-5 border-t border-hairline pt-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm text-gray-dark">Recovery codes can get you back in if you lose your authenticator.</p>
                    <Button type="button" onClick={createRecoveryCodes} disabled={busy} className="px-3 py-2 text-sm">Create recovery codes</Button>
                </div>
                {recoveryCodes.length > 0 && (
                    <div className="mt-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {recoveryCodes.map((code) => <code key={code} className="rounded-lg bg-blue-dark border border-hairline p-2.5 text-sm text-gray-light">{code}</code>)}
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                            <Button type="button" onClick={copyRecoveryCodes} className="px-3 py-2 text-sm"><Copy size={15} /> Copy codes</Button>
                        </div>
                        <p className="mt-2 text-xs text-gray-dark">These codes won&apos;t necessarily be shown again. Save them securely.</p>
                    </div>
                )}
            </div>
        </section>
    )
}
