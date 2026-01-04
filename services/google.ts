import { ApiService } from './api';
import type { CommonResponse } from './http';

export interface GoogleAuthData {
    user: {
        id: number;
        status: number;
        name: string;
        email: string;
        phone: string;
        loginAt: string;
        createdAt: string;
        updatedAt: string;
    };
    token: string;
}

class GoogleService extends ApiService {
    private readonly clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';
    private readonly redirectUri = typeof window !== 'undefined' ? `${window.location.origin}/callback/google-auth` : '';

    public initiateLogin() {
        if (!this.clientId) {
            console.error('Google Client ID is missing');
            return;
        }

        const params = new URLSearchParams({
            client_id: this.clientId,
            redirect_uri: this.redirectUri,
            response_type: 'token', // Using Implicit Flow for popup (or 'code' if backend handles exchange) -> User asked for popup, usually 'token' or 'code' with postMessage. 
            // The previous conversation implies backend handling callback logic at /callback/google-auth. 
            // However, typically popup flows for SPA might use 'token' or 'code' and send it effectively. 
            // Let's assume 'code' and use the 'postMessage' flow or simply redirect behavior within the popup?
            // "Implement Google Login Dialog/Popup integration". 
            // Usually: Open popup -> Auth -> Redirect to callback page in popup -> Callback page sends postMessage to opener -> Opener closes popup and handles login.
            // So redirect_uri should act as the intermediary.
            scope: 'email profile openid',
            include_granted_scopes: 'true',
            state: 'google_popup_login',
        });

        const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`;

        // Calculate position to center the popup
        const width = 500;
        const height = 600;
        const left = window.screen.width / 2 - width / 2;
        const top = window.screen.height / 2 - height / 2;

        window.open(
            authUrl,
            'Google Login',
            `width=${width},height=${height},top=${top},left=${left}`
        );
    }

    public async handleCallback(params: Record<string, any>): Promise<CommonResponse<GoogleAuthData>> {
        return this.get<GoogleAuthData>('/callback/google-auth', {
            params,
        });
    }
}

export const googleService = new GoogleService();
