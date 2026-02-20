export type AuthTokenResult = Readonly<{
    accessToken: string;
    tokenType: string;
    expiresIn: number;
    refreshToken: string;
    scope: string;
    createdAt: number;
}>;

export type AuthDeviceCodeResult = Readonly<{
    deviceCode: string;
    userCode: string;
    verificationUrl: string;
    expiresIn: number;
    interval: number;
}>;

export type AuthRevokeResult = Readonly<Record<string, never>>;
