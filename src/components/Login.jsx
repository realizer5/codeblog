import { useState } from "react"
import { Link, useNavigate } from "react-router"
import { login as authLogin } from "../store/authSlice";
import { Button, Input, Logo } from ".";
import authService, { getAuthErrorMessage } from "../appwrite/auth";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { KeyRound, Mail, ShieldCheck } from "lucide-react";

function GoogleIcon() {
    return (
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
            <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84Z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1a11 11 0 0 0-9.82 6.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z" />
        </svg>
    );
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MFA_LABELS = {
    email: { title: "Email code", description: "Receive a one-time code at your verified email address.", icon: Mail },
    phone: { title: "Phone code", description: "Receive a one-time code by SMS.", icon: KeyRound },
    totp: { title: "Authenticator app", description: "Use a code from your authenticator app.", icon: ShieldCheck },
    recoverycode: { title: "Recovery code", description: "Use one of your saved recovery codes.", icon: KeyRound },
};

function availableMfaFactors(factors = {}) {
    const options = [];
    if (factors.email) options.push("email");
    if (factors.phone) options.push("phone");
    if (factors.totp) options.push("totp");
    if (factors.recoveryCode || factors.recoverycode) options.push("recoverycode");
    if (factors.custom) options.push("custom");
    return options;
}

const Login = () => {
    const dispatch = useDispatch();
    const { register, handleSubmit, formState: { errors } } = useForm();
    const [error, setError] = useState(() => {
        if (typeof window === "undefined") return "";
        const params = new URLSearchParams(window.location.search);
        return params.has("error") ? "Google sign-in couldn't be completed. Check your Google/Appwrite setup or try another sign-in method." : "";
    });
    const [mode, setMode] = useState("password"); // password | email-otp | mfa
    const [submitting, setSubmitting] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [otpTokenId, setOtpTokenId] = useState("");
    const [otpSentTo, setOtpSentTo] = useState("");
    const [mfaFactors, setMfaFactors] = useState([]);
    const [mfaFactor, setMfaFactor] = useState("");
    const [mfaChallengeId, setMfaChallengeId] = useState("");
    const [mfaOtp, setMfaOtp] = useState("");
    const navigate = useNavigate();

    const completeLogin = async () => {
        try {
            const userData = await authService.getCurrentUserOrThrow();
            if (!userData) throw new Error("We couldn't load your account. Please try again.");
            dispatch(authLogin({ userData }));
            setError("");
            navigate("/");
        } catch (caught) {
            if (caught?.type === "user_more_factors_required" || caught?.type === "user_mfa_required") {
                await startMfaChallenge();
                return;
            }
            throw caught;
        }
    };

    const startMfaChallenge = async () => {
        const factors = await authService.listMfaFactors();
        const options = availableMfaFactors(factors);
        setMfaFactors(options);
        setMfaChallengeId("");
        setMfaFactor("");
        setMfaOtp("");
        setMode("mfa");
        setError("");
    };

    const login = async (data) => {
        setError("");
        setSubmitting(true);
        try {
            await authService.login(data);
            await completeLogin();
        } catch (caught) {
            setError(getAuthErrorMessage(caught, "Unable to sign in. Please check your details and try again."));
        } finally {
            setSubmitting(false);
        }
    }

    const requestEmailOtp = async (data) => {
        setError("");
        setSubmitting(true);
        try {
            const token = await authService.sendEmailOtp(data.email);
            setOtpTokenId(token?.userId || token?.$id || token?.tokenId || "");
            setOtpSentTo(data.email);
            setOtpSent(true);
        } catch (caught) {
            setError(getAuthErrorMessage(caught, "Couldn't send a one-time code. Please try again."));
        } finally {
            setSubmitting(false);
        }
    };

    const verifyEmailOtp = async (data) => {
        setError("");
        setSubmitting(true);
        try {
            if (!otpTokenId) throw new Error("Request a new one-time code first.");
            await authService.verifyEmailOtp({ userId: otpTokenId, secret: data.otp.trim() });
            await completeLogin();
        } catch (caught) {
            setError(getAuthErrorMessage(caught, "Couldn't verify that code. Please try again."));
        } finally {
            setSubmitting(false);
        }
    };

    const chooseMfaFactor = async (factor) => {
        setError("");
        setSubmitting(true);
        try {
            const challenge = await authService.createMfaChallenge(factor);
            setMfaFactor(factor);
            setMfaChallengeId(challenge?.$id || challenge?.challengeId || "");
            setMfaOtp("");
        } catch (caught) {
            setError(getAuthErrorMessage(caught, "Couldn't start verification. Please try again."));
        } finally {
            setSubmitting(false);
        }
    };

    const verifyMfa = async (event) => {
        event.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            if (!mfaChallengeId) throw new Error("Choose a verification method first.");
            await authService.verifyMfaChallenge(mfaChallengeId, mfaOtp.trim());
            await completeLogin();
        } catch (caught) {
            setError(getAuthErrorMessage(caught, "Couldn't verify that code. Please try again."));
        } finally {
            setSubmitting(false);
        }
    };

    const loginWithGoogle = async () => {
        setError("");
        try {
            await authService.loginWithGoogle();
        } catch (caught) {
            setError(getAuthErrorMessage(caught, "Couldn't start Google sign-in. Please try again."));
        }
    };

    const resetToPassword = () => {
        setMode("password");
        setError("");
        setOtpSent(false);
        setOtpTokenId("");
        setMfaChallengeId("");
        setMfaFactor("");
        setMfaOtp("");
    };

    return (
        <div className="flex items-center justify-center w-full px-4">
            <div className={`mx-auto w-full max-w-md bg-surface rounded-2xl p-8 sm:p-10 border border-hairline shadow-lift`}>
                <div className="mb-4 flex justify-center">
                    <span className="inline-block w-full max-w-[64px]">
                        <Logo className="w-full h-auto rounded-lg" />
                    </span>
                </div>
                <h2 className="text-center text-2xl font-bold leading-tight">Welcome back</h2>
                <p className="mt-2 text-center text-base text-gray-dark">
                    Don&apos;t have an account?&nbsp;
                    <Link to="/signup" className="font-medium text-accent transition-all duration-200 hover:underline hover:text-accent-light">
                        Sign up
                    </Link>
                </p>

                {mode !== "mfa" && (
                    <>
                        <Button type="button" onClick={loginWithGoogle} className="w-full py-2.5 mt-7" disabled={submitting}>
                            <GoogleIcon /> Continue with Google
                        </Button>
                        <div className="flex items-center gap-3 my-5 text-xs text-gray-dark">
                            <span className="h-px bg-hairline flex-1" />
                            or
                            <span className="h-px bg-hairline flex-1" />
                        </div>
                    </>
                )}

                {error && (
                    <div role="alert" className="text-center text-red-400 mt-4 text-sm bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                        {error}
                    </div>
                )}

                {mode === "password" && (
                    <>
                        <form onSubmit={handleSubmit(login)} className="mt-5" noValidate>
                            <div className="space-y-5">
                                <div>
                                    <Input
                                        label="Email"
                                        placeholder="you@example.com"
                                        type="email"
                                        autoComplete="email"
                                        {...register("email", {
                                            required: "Email is required.",
                                            pattern: { value: emailPattern, message: "Enter a valid email address." },
                                        })}
                                    />
                                    {errors.email && <p className="mt-1.5 pl-1 text-xs text-red-400">{errors.email.message}</p>}
                                </div>
                                <div>
                                    <Input
                                        label="Password"
                                        placeholder="Enter your password"
                                        type="password"
                                        autoComplete="current-password"
                                        {...register("password", { required: "Password is required." })}
                                    />
                                    {errors.password && <p className="mt-1.5 pl-1 text-xs text-red-400">{errors.password.message}</p>}
                                </div>
                                <Button type="submit" className="w-full py-2.5" bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light" disabled={submitting}>
                                    {submitting ? "Signing in…" : "Sign in"}
                                </Button>
                            </div>
                        </form>
                        <Button type="button" onClick={() => { setMode("email-otp"); setError(""); }} className="w-full py-2.5 mt-3">
                            <Mail size={17} /> Email me a one-time code
                        </Button>
                    </>
                )}

                {mode === "email-otp" && !otpSent && (
                    <form onSubmit={handleSubmit(requestEmailOtp)} className="mt-5" noValidate>
                        <div className="space-y-5">
                            <div>
                                <Input
                                    label="Email"
                                    placeholder="you@example.com"
                                    type="email"
                                    autoComplete="email"
                                    {...register("email", {
                                        required: "Email is required.",
                                        pattern: { value: emailPattern, message: "Enter a valid email address." },
                                    })}
                                />
                                {errors.email && <p className="mt-1.5 pl-1 text-xs text-red-400">{errors.email.message}</p>}
                            </div>
                            <Button type="submit" className="w-full py-2.5" bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light" disabled={submitting}>
                                {submitting ? "Sending code…" : "Send one-time code"}
                            </Button>
                        </div>
                    </form>
                )}

                {mode === "email-otp" && otpSent && (
                    <form onSubmit={handleSubmit(verifyEmailOtp)} className="mt-5" noValidate>
                        <div className="space-y-5">
                            <p className="text-sm text-gray-dark text-center">
                                We sent a 6-digit code to <strong className="text-gray-light break-all">{otpSentTo}</strong>. It expires shortly.
                            </p>
                            <div>
                                <Input
                                    label="One-time code"
                                    placeholder="123456"
                                    type="text"
                                    inputMode="numeric"
                                    autoComplete="one-time-code"
                                    maxLength={6}
                                    {...register("otp", {
                                        required: "Enter the one-time code.",
                                        pattern: { value: /^\d{6}$/, message: "Enter the 6-digit code." },
                                    })}
                                />
                                {errors.otp && <p className="mt-1.5 pl-1 text-xs text-red-400">{errors.otp.message}</p>}
                            </div>
                            <Button type="submit" className="w-full py-2.5" bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light" disabled={submitting}>
                                {submitting ? "Verifying…" : "Verify code"}
                            </Button>
                        </div>
                    </form>
                )}

                {mode === "mfa" && (
                    <div className="mt-5 space-y-5">
                        <p className="text-sm text-gray-dark text-center">Choose another verification method to finish signing in.</p>
                        {!mfaChallengeId ? (
                            mfaFactors.length > 0 ? (
                                <div className="space-y-2">
                                    {mfaFactors.map((factor) => {
                                        const meta = MFA_LABELS[factor] || { title: factor, description: "Complete this verification method.", icon: ShieldCheck };
                                        const Icon = meta.icon;
                                        return (
                                            <button
                                                key={factor}
                                                type="button"
                                                onClick={() => chooseMfaFactor(factor)}
                                                disabled={submitting}
                                                className="w-full text-left rounded-xl border border-hairline bg-blue-dark p-3.5 hover:border-accent/50 hover:bg-blue-light duration-200 cursor-pointer disabled:opacity-50"
                                            >
                                                <span className="flex items-start gap-3">
                                                    <Icon size={18} className="text-accent mt-0.5 shrink-0" />
                                                    <span><span className="block text-sm font-semibold text-gray-light">{meta.title}</span><span className="block text-xs text-gray-dark mt-0.5">{meta.description}</span></span>
                                                </span>
                                            </button>
                                        )
                                    })}
                                </div>
                            ) : <p className="text-sm text-red-400 text-center">No verification factors are available. Check your Appwrite MFA setup.</p>
                        ) : (
                            <form onSubmit={verifyMfa} className="space-y-5">
                                <p className="text-xs text-gray-dark text-center">Verification method: <strong className="text-gray-light">{(MFA_LABELS[mfaFactor] || {}).title || mfaFactor}</strong></p>
                                <div>
                                    <Input
                                        label={mfaFactor === "recoverycode" ? "Recovery code" : "One-time code"}
                                        placeholder={mfaFactor === "recoverycode" ? "Recovery code" : "123456"}
                                        type="text"
                                        inputMode={mfaFactor === "recoverycode" ? "text" : "numeric"}
                                        autoComplete="one-time-code"
                                        value={mfaOtp}
                                        onChange={(event) => setMfaOtp(event.target.value)}
                                        maxLength={mfaFactor === "recoverycode" ? 32 : 6}
                                    />
                                </div>
                                <Button type="submit" className="w-full py-2.5" bgColor="bg-accent" textColor="text-blue-dark" hoverColor="hover:bg-accent-light" disabled={submitting || !mfaOtp.trim()}>
                                    {submitting ? "Verifying…" : "Verify and continue"}
                                </Button>
                            </form>
                        )}
                    </div>
                )}

                {mode !== "password" && (
                    <button type="button" onClick={resetToPassword} className="mt-5 w-full text-sm text-gray-dark hover:text-accent duration-200 cursor-pointer">
                        Back to email and password
                    </button>
                )}
            </div>
        </div>
    )
}

export default Login
