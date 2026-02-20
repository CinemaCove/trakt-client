import {
    TraktEpisode,
    TraktMovie,
    TraktPerson,
    TraktSeason,
    TraktShow,
    TraktUser,
} from '../../shared';

export type SearchType =
    | 'movie'
    | 'show'
    | 'episode'
    | 'person'
    | 'list'
    | 'movie,show'
    | 'movie,show,episode'
    | 'movie,show,episode,person';

export type SearchIdType = 'trakt' | 'imdb' | 'tmdb' | 'tvdb';

export type SearchResultItem = Readonly<{
    type: 'movie' | 'show' | 'episode' | 'person' | 'list';
    score: number;
    movie?: TraktMovie;
    show?: TraktShow;
    season?: TraktSeason;
    episode?: TraktEpisode;
    person?: TraktPerson;
    list?: Readonly<{
        name: string;
        description: string | null;
        privacy: string;
        displayNumbers: boolean;
        allowComments: boolean;
        itemCount: number;
        likes: number;
        ids: Readonly<{ trakt: number; slug: string }>;
        user: TraktUser;
    }>;
}>;
