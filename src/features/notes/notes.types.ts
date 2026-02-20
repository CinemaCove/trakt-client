import {
    TraktEpisode,
    TraktMovie,
    TraktPerson,
    TraktSeason,
    TraktShow,
    TraktUser,
} from '../../shared';

export type NotePrivacy = 'private' | 'friends' | 'public';

export type NoteItem = Readonly<{
    id: number;
    notes: string;
    privacy: NotePrivacy;
    spoiler: boolean;
    createdAt: string;
    updatedAt: string;
    attachedTo: Readonly<{
        type: string;
        id?: number;
    }>;
    user: TraktUser;
}>;

export type NoteAttachedItem = Readonly<{
    type: 'movie' | 'show' | 'season' | 'episode' | 'person' | 'history' | 'collection' | 'rating';
    movie?: TraktMovie;
    show?: TraktShow;
    season?: TraktSeason;
    episode?: TraktEpisode;
    person?: TraktPerson;
}>;

export type AddNoteMovieBody = Readonly<{
    movie: TraktMovie;
    notes: string;
    privacy?: NotePrivacy;
    spoiler?: boolean;
}>;

export type AddNoteShowBody = Readonly<{
    show: TraktShow;
    notes: string;
    privacy?: NotePrivacy;
    spoiler?: boolean;
}>;

export type AddNoteEpisodeBody = Readonly<{
    episode: TraktEpisode;
    notes: string;
    privacy?: NotePrivacy;
    spoiler?: boolean;
}>;
