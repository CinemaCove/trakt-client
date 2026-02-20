import {
    TraktEpisode,
    TraktMovie,
    TraktPerson,
    TraktSeason,
    TraktShow,
    TraktUser,
    WatchlistSortBy,
    SortHow,
} from '../../shared';

export type { WatchlistSortBy, SortHow };

export type UserSettings = Readonly<{
    user: TraktUser;
    account: Readonly<{
        timezone: string;
        dateFormat: string;
        time24hr: boolean;
        coverImage: string;
    }>;
    connections: Readonly<{
        facebook: boolean;
        twitter: boolean;
        google: boolean;
        tumblr: boolean;
        medium: boolean;
        slack: boolean;
        apple: boolean;
        mastodon: boolean;
    }>;
    sharingText: Readonly<{
        watching: string;
        watched: string;
        rated: string;
    }>;
    limits: Readonly<{
        list: Readonly<{ count: number; itemCount: number }>;
        watchlist: Readonly<{ itemCount: number }>;
        favorites: Readonly<{ itemCount: number }>;
        recommendations: Readonly<{ itemCount: number }>;
    }>;
}>;

export type FollowRequest = Readonly<{
    id: number;
    requestedAt: string;
    user: TraktUser;
}>;

export type FollowRelation = Readonly<{
    followedAt: string;
    user: TraktUser;
}>;

export type SavedFilter = Readonly<{
    id: number;
    rank: number;
    slug: string;
    name: string;
    path: string;
    query: string;
    updateddAt: string;
}>;

export type HiddenItemSection =
    | 'calendar'
    | 'progress_watched'
    | 'progress_collected'
    | 'recommendations'
    | 'comments'
    | 'dropped';

export type HiddenItem = Readonly<{
    hiddenAt: string;
    type: 'movie' | 'show' | 'season' | 'user';
    movie?: TraktMovie;
    show?: TraktShow;
    season?: TraktSeason;
    user?: TraktUser;
}>;

export type UserProfile = Readonly<{
    username: string;
    private: boolean;
    name: string;
    vip: boolean;
    vipEp: boolean;
    ids: Readonly<{ slug: string }>;
    joinedAt?: string;
    location?: string | null;
    about?: string | null;
    gender?: string | null;
    age?: number | null;
    images?: Readonly<{
        avatar: Readonly<{ full: string }>;
    }>;
    vipOg?: boolean;
    vipYears?: number;
    vipCoverImage?: string | null;
}>;

export type UserLikeItem = Readonly<{
    likedAt: string;
    type: 'comment' | 'list';
    comment?: Readonly<{ id: number; comment: string; spoiler: boolean; review: boolean }>;
    list?: Readonly<{ name: string; ids: Readonly<{ trakt: number; slug: string }> }>;
}>;

export type UserCollectionMovieItem = Readonly<{
    collectedAt: string;
    updatedAt: string;
    movie: TraktMovie;
    metadata?: Readonly<{
        mediaType?: string;
        resolution?: string;
        hdr?: string;
        audio?: string;
        audioChannels?: string;
        '3d'?: boolean;
    }>;
}>;

export type UserCollectionShowItem = Readonly<{
    lastCollectedAt: string;
    lastUpdatedAt: string;
    show: TraktShow;
    seasons: Readonly<
        Readonly<{
            number: number;
            episodes: Readonly<Readonly<{ number: number; collectedAt: string }>[]>;
        }>[]
    >;
}>;

export type UserNoteItem = Readonly<{
    id: number;
    notes: string;
    privacy: string;
    spoiler: boolean;
    createdAt: string;
    updatedAt: string;
    type: string;
    movie?: TraktMovie;
    show?: TraktShow;
    season?: TraktSeason;
    episode?: TraktEpisode;
    person?: TraktPerson;
}>;

export type UserList = Readonly<{
    name: string;
    description: string | null;
    privacy: string;
    shareLink: string;
    type: string;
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
    user: TraktUser;
}>;

export type UserListItem = Readonly<{
    id: number;
    rank: number;
    listedAt: string;
    notes: string | null;
    type: 'movie' | 'show' | 'season' | 'episode' | 'person';
    movie?: TraktMovie;
    show?: TraktShow;
    season?: TraktSeason;
    episode?: TraktEpisode;
    person?: TraktPerson;
}>;

export type CreateListBody = Readonly<{
    name: string;
    description?: string;
    privacy?: 'private' | 'link' | 'friends' | 'public';
    displayNumbers?: boolean;
    allowComments?: boolean;
    sortBy?: string;
    sortHow?: string;
}>;

export type AddListItemsResult = Readonly<{
    added: Readonly<{
        movies: number;
        shows: number;
        seasons: number;
        episodes: number;
        people: number;
    }>;
    existing: Readonly<{
        movies: number;
        shows: number;
        seasons: number;
        episodes: number;
        people: number;
    }>;
    notFound: Readonly<{
        movies: Readonly<TraktMovie[]>;
        shows: Readonly<TraktShow[]>;
        seasons: Readonly<TraktSeason[]>;
        episodes: Readonly<TraktEpisode[]>;
        people: Readonly<TraktPerson[]>;
    }>;
}>;

export type RemoveListItemsResult = Readonly<{
    deleted: Readonly<{
        movies: number;
        shows: number;
        seasons: number;
        episodes: number;
        people: number;
    }>;
    notFound: Readonly<{
        movies: Readonly<TraktMovie[]>;
        shows: Readonly<TraktShow[]>;
        seasons: Readonly<TraktSeason[]>;
        episodes: Readonly<TraktEpisode[]>;
        people: Readonly<TraktPerson[]>;
    }>;
}>;

export type UserStatsResult = Readonly<{
    movies: Readonly<{
        plays: number;
        watched: number;
        minutes: number;
        collected: number;
        ratings: number;
        comments: number;
    }>;
    shows: Readonly<{
        watched: number;
        collected: number;
        ratings: number;
        comments: number;
    }>;
    seasons: Readonly<{
        ratings: number;
        comments: number;
    }>;
    episodes: Readonly<{
        plays: number;
        watched: number;
        minutes: number;
        collected: number;
        ratings: number;
        comments: number;
    }>;
    network: Readonly<{
        friends: number;
        followers: number;
        following: number;
    }>;
    ratings: Readonly<{
        total: number;
        distribution: Readonly<Record<string, number>>;
    }>;
}>;

export type HiddenItemsResult = Readonly<{
    added: Readonly<{
        movies: number;
        shows: number;
        seasons: number;
        users: number;
    }>;
    notFound: Readonly<{
        movies: Readonly<TraktMovie[]>;
        shows: Readonly<TraktShow[]>;
        seasons: Readonly<TraktSeason[]>;
        users: Readonly<TraktUser[]>;
    }>;
}>;
