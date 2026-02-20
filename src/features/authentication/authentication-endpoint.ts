import { AuthDeviceCodeResult, AuthRevokeResult, AuthTokenResult } from './authentication.types';

import { HttpClient } from '#core';

export class AuthenticationEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Exchange authorization code for access token.
     * POST /oauth/token
     */
    public async getToken(
        body: Readonly<{
            code: string;
            clientId: string;
            clientSecret: string;
            redirectUri: string;
            grantType?: string;
        }>
    ): Promise<AuthTokenResult> {
        return await this.client.post('/oauth/token', {
            ...body,
            grantType: body.grantType ?? 'authorization_code',
        } as Record<string, unknown>);
    }

    /**
     * Refresh access token using refresh token.
     * POST /oauth/token
     */
    public async refreshToken(
        body: Readonly<{
            refreshToken: string;
            clientId: string;
            clientSecret: string;
            redirectUri: string;
        }>
    ): Promise<AuthTokenResult> {
        return await this.client.post('/oauth/token', {
            ...body,
            grantType: 'refresh_token',
        } as Record<string, unknown>);
    }

    /**
     * Revoke an access token.
     * POST /oauth/revoke
     */
    public async revokeToken(
        body: Readonly<{
            token: string;
            clientId: string;
            clientSecret: string;
        }>
    ): Promise<AuthRevokeResult> {
        return await this.client.post('/oauth/revoke', body as Record<string, unknown>);
    }

    /**
     * Generate new device codes to start the device authentication process.
     * POST /oauth/device/code
     */
    public async getDeviceCode(
        body: Readonly<{
            clientId: string;
        }>
    ): Promise<AuthDeviceCodeResult> {
        return await this.client.post('/oauth/device/code', body as Record<string, unknown>);
    }

    /**
     * Poll for access token after device code is approved.
     * POST /oauth/device/token
     */
    public async pollDeviceToken(
        body: Readonly<{
            code: string;
            clientId: string;
            clientSecret: string;
        }>
    ): Promise<AuthTokenResult> {
        return await this.client.post('/oauth/device/token', body as Record<string, unknown>);
    }
}
