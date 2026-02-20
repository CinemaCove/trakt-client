import { SharingOptions } from '../checkin/checkin.types';
import { TraktEpisode, TraktMovie, TraktShow } from '../../shared';

export type ScrobbleAction = 'start' | 'pause' | 'scrobble';

export type ScrobbleMovieBody = Readonly<{
    movie: TraktMovie;
    progress: number;
    appVersion?: string;
    appDate?: string;
}>;

export type ScrobbleEpisodeBody = Readonly<{
    episode: TraktEpisode;
    show?: TraktShow;
    progress: number;
    appVersion?: string;
    appDate?: string;
}>;

export type ScrobbleResult = Readonly<{
    id: number;
    action: ScrobbleAction;
    progress: number;
    sharing?: SharingOptions;
    movie?: TraktMovie;
    episode?: TraktEpisode;
    show?: TraktShow;
}>;
