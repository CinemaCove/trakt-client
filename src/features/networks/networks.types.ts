export type NetworkItem = Readonly<{
    name: string;
    country: string;
    ids: Readonly<{
        trakt: number;
        slug: string;
        tmdb: number;
        tvdb: number;
    }>;
}>;
