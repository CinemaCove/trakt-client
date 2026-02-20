export type CertificationItem = Readonly<{
    certification: string;
    slug: string;
    description: string;
}>;

export type CertificationsResult = Readonly<{
    us: Readonly<CertificationItem[]>;
}>;
