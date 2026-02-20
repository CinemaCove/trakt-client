import { TraktEpisode, TraktMovie, TraktShow } from '../../shared';

export type SharingOptions = Readonly<{
    twitter?: boolean;
    mastodon?: boolean;
    tumblr?: boolean;
}>;

export type CheckinMovieBody = Readonly<{
    movie: TraktMovie;
    sharing?: SharingOptions;
    message?: string;
}>;

export type CheckinEpisodeBody = Readonly<{
    episode: TraktEpisode;
    show?: TraktShow;
    sharing?: SharingOptions;
    message?: string;
}>;

export type CheckinResult = Readonly<{
    id: number;
    watchedAt: string;
    sharing: SharingOptions;
    movie?: TraktMovie;
    episode?: TraktEpisode;
    show?: TraktShow;
}>;
