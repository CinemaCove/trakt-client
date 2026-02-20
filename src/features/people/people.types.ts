import { TraktMovie, TraktPerson, TraktPersonIds, TraktShow } from '../../shared';

export type PersonDetail = Readonly<{
    name: string;
    ids: TraktPersonIds;
    socialIds?: Readonly<{
        twitter: string | null;
        facebook: string | null;
        instagram: string | null;
        wikipedia: string | null;
    }>;
    biography?: string | null;
    birthday?: string | null;
    death?: string | null;
    birthplace?: string | null;
    homepage?: string | null;
    gender?: string | null;
    knownForDepartment?: string | null;
    updatedAt?: string;
}>;

export type PersonUpdatedItem = Readonly<{
    updatedAt: string;
    person: TraktPerson;
}>;

export type PersonMovieCreditItem = Readonly<{
    characters?: Readonly<string[]>;
    jobs?: Readonly<string[]>;
    episodeCount?: number;
    movie: TraktMovie;
}>;

export type PersonShowCreditItem = Readonly<{
    characters?: Readonly<string[]>;
    jobs?: Readonly<string[]>;
    episodeCount?: number;
    show: TraktShow;
}>;

export type PersonMovieCreditsResult = Readonly<{
    cast?: Readonly<PersonMovieCreditItem[]>;
    crew?: Readonly<Record<string, Readonly<PersonMovieCreditItem[]>>>;
}>;

export type PersonShowCreditsResult = Readonly<{
    cast?: Readonly<PersonShowCreditItem[]>;
    crew?: Readonly<Record<string, Readonly<PersonShowCreditItem[]>>>;
}>;

export type PersonListItem = Readonly<{
    name: string;
    description: string | null;
    privacy: string;
    displayNumbers: boolean;
    allowComments: boolean;
    sortBy: string;
    sortHow: string;
    createdAt: string;
    updatedAt: string;
    itemCount: number;
    commentCount: number;
    likes: number;
    ids: Readonly<{ trakt: number; slug: string }>;
}>;

export type PersonListType = 'all' | 'personal' | 'official' | 'watchlists' | 'favorites';
export type PersonListSort = 'newest' | 'oldest' | 'likes' | 'comments' | 'items' | 'added' | 'updated';
