import conf from "../conf/conf";
import { Client, Account, ID, OAuthProvider, AuthenticationFactor, Avatars } from "appwrite";

export function getAuthErrorMessage(error, fallback = "Something went wrong. Please try again.") {
    const type = error?.type || error?.code || "";
    const rawMessage = error?.message || "";
    const normalizedMessage = `${type} ${rawMessage}`.toLowerCase();

    if (type === "user_invalid_credentials" || type === "user_password_mismatch" || type === "user_invalid_token") {
        if (type === "user_invalid_token") return "That code is invalid or has expired. Request a new one and try again.";
        return "We couldn't sign you in. Check your email and password, or create an account.";
    }
    if (type === "user_not_found") return "No account found with that email. Check the address or create an account.";
    if (type === "user_already_exists" || type === "user_email_already_exists") return "An account with that email already exists. Try signing in instead.";
    if (type === "user_blocked") return "This account has been blocked. Contact the site administrator for help.";
    if (type === "user_session_already_exists" || type === "session_already_exists" || normalizedMessage.includes("session is prohibited when a session is active")) {
        return "You are already signed in. Log out first if you want to switch accounts.";
    }
    if (type === "user_more_factors_required" || type === "user_mfa_required") return "One more verification step is required.";
    if (type === "user_email_not_verified") return "Verify your email address before continuing.";
    if (type === "general_rate_limit_exceeded" || type === "rate_limit_exceeded") return "Too many attempts. Wait a moment and try again.";
    if (type === "general_argument_invalid" || type === "email_invalid") {
        return rawMessage || "Check the information you entered and try again.";
    }
    if (type === "user_challenge_required") return "Please complete a verification challenge before continuing.";
    if (type === "user_recovery_codes_already_exists") return "Recovery codes were already created. Keep the codes you saved, or regenerate them in Appwrite.";
    if (type === "provider_disabled" || type === "oauth_provider_disabled" || normalizedMessage.includes("provider is disabled")) {
        return "Google sign-in is not enabled for this project yet.";
    }

    return rawMessage || fallback;
}

export class AuthService {
    client = new Client();
    account;
    avatars;
    constructor() {
        this.client.setEndpoint(conf.appwriteUrl).setProject(conf.appwriteProjectId);
        this.account = new Account(this.client);
        this.avatars = new Avatars(this.client);
    }

    async createAccount({ email, password, name }) {
        // Let callers show useful registration errors instead of silently receiving no session.
        const userAccount = await this.account.create(ID.unique(), email, password, name);
        if (userAccount) {
            return this.login({ email, password });
        }
        return userAccount;
    }

    async updateEmail({ email, password }) {
        try {
            return await this.account.updateEmail(email, password);
        } catch (error) {
            console.error("appwrie service :: updateEmail :: error", error);
            return false;
        }
    }

    async updatePassword({ newPassword, oldPassword }) {
        return await this.account.updatePassword(newPassword, oldPassword);
    }

    async updateName(name) {
        try {
            return await this.account.updateName(name);
        } catch (error) {
            console.error("appwrite service :: updateName :: error", error);
        }
    }

    async login({ email, password }) {
        // Errors must reach the login form; swallowing them leaves users with no feedback.
        return await this.account.createEmailPasswordSession(email, password);
    }

    async loginWithGoogle() {
        const origin = typeof window === "undefined" ? "" : window.location.origin;
        return await this.account.createOAuth2Session({
            provider: OAuthProvider.Google,
            success: `${origin}/`,
            failure: `${origin}/login?error=oauth`,
            scopes: ["openid", "https://www.googleapis.com/auth/userinfo.email", "https://www.googleapis.com/auth/userinfo.profile"],
        });
    }

    async sendEmailOtp(email) {
        return await this.account.createEmailToken({
            userId: ID.unique(),
            email,
        });
    }

    async verifyEmailOtp({ userId, secret }) {
        return await this.account.createSession({ userId, secret });
    }

    async listMfaFactors() {
        return await this.account.listMfaFactors();
    }

    async createMfaChallenge(factor) {
        return await this.account.createMfaChallenge({ factor });
    }

    async verifyMfaChallenge(challengeId, otp) {
        return await this.account.verifyMfaChallenge({ challengeId, otp });
    }

    async createTotpAuthenticator() {
        return await this.account.createMfaAuthenticator({ type: AuthenticationFactor.Totp });
    }

    async verifyTotpAuthenticator(otp) {
        return await this.account.verifyMfaAuthenticator({ type: AuthenticationFactor.Totp, otp });
    }

    async setMfa(enabled) {
        return await this.account.updateMFA({ mfa: enabled });
    }

    async createMfaRecoveryCodes() {
        return await this.account.createMfaRecoveryCodes();
    }

    getQrCode(text) {
        return this.avatars.getQR({ text, size: 240 });
    }

    async getCurrentUser() {
        try {
            return await this.account.get();
        } catch (error) {
            console.error("appwrite service :: getCurrentUser :: error", error);
        }
        return null;
    }

    async getCurrentUserOrThrow() {
        return await this.account.get();
    }

    async getSessions() {
        try {
            return await this.account.listSessions();
        } catch (error) {
            console.error("appwrite service :: getSessions :: error", error);
        }
    }

    async logout() {
        try {
            await this.account.deleteSession('current');
        } catch (error) {
            console.error("appwrite service :: logout :: error", error);
        }
    }
};

const authService = new AuthService();

export default authService;
