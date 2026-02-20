import { TraktEpisode, TraktMovie, TraktShow } from '../../shared';

export type CalendarShowEntry = Readonly<{
    firstAired: string;
    episode: TraktEpisode;
    show: TraktShow;
}>;

export type CalendarMovieEntry = Readonly<{
    released: string;
    movie: TraktMovie;
}>;

export type CalendarOptions = Readonly<{
    extended?: string;
    page?: number;
    limit?: number;
    query?: string;
    years?: string;
    genres?: string[];
    languages?: string[];
    countries?: string[];
    runtimes?: string;
    ratings?: string;
    certifications?: string[];
    networkIds?: string[];
    status?: string[];
}>;
