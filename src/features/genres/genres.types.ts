export type GenreItem = Readonly<{
    name: string;
    slug: string;
    subgenres?: Readonly<GenreItem[]>;
}>;
