import {
    ExtendedLevel,
    MovieFilters,
    Period,
    TraktAliasItem,
    TraktMovie,
    TraktPeopleResult,
    TraktRatingsResult,
    TraktStatsResult,
    TraktStudioItem,
    TraktTranslationItem,
    TraktUser,
    TraktVideoItem,
    TraktWatchingUser,
} from '../../shared';

export type { Period };

export type MovieDetail = Readonly<{
    title: string;
    year: number;
    ids: Readonly<{
        trakt: number;
        slug: string;
        imdb: string;
        tmdb: number;
    }>;
    tagline?: string;
    overview?: string;
    released?: string;
    runtime?: number;
    country?: string;
    updatedAt?: string;
    trailer?: string | null;
    homepage?: string | null;
    status?: string;
    rating?: number;
    votes?: number;
    commentCount?: number;
    languages?: Readonly<string[]>;
    availableTranslations?: Readonly<string[]>;
    genres?: Readonly<string[]>;
    certification?: string;
    originalTitle?: string;
}>;

export type MovieTrendingItem = Readonly<{
    watchers: number;
    movie: TraktMovie;
}>;

export type MovieFavoritedItem = Readonly<{
    favoritedBy: number;
    movie: TraktMovie;
}>;

export type MoviePlayedItem = Readonly<{
    watcherCount: number;
    playCount: number;
    collectedCount: number;
    movie: TraktMovie;
}>;

export type MovieAnticipatedItem = Readonly<{
    listCount: number;
    movie: TraktMovie;
}>;

export type MovieBoxOfficeItem = Readonly<{
    revenue: number;
    movie: TraktMovie;
}>;

export type MovieUpdatedItem = Readonly<{
    updatedAt: string;
    movie: TraktMovie;
}>;

export type MovieReleaseItem = Readonly<{
    country: string;
    certification: string;
    releaseDate: string;
    releaseType: number;
    note: string | null;
}>;

export type MovieListItem = Readonly<{
    name: string;
    description: string | null;
    privacy: string;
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

export type MovieListsResult = Readonly<{
    page: number;
    limit: number;
    total: number;
    results: Readonly<MovieListItem[]>;
}>;

export type MovieListType = 'all' | 'personal' | 'official' | 'watchlists' | 'favorites';
export type MovieListSort = 'newest' | 'oldest' | 'likes' | 'comments' | 'items' | 'added' | 'updated';
export type MovieCommentSort = 'newest' | 'oldest' | 'likes' | 'replies' | 'highest' | 'lowest' | 'plays' | 'watched';

export type MovieOptions = Readonly<{
    extended?: ExtendedLevel;
    page?: number;
    limit?: number;
}> &
    MovieFilters;

export type { TraktAliasItem as MovieAliasItem };
export type { TraktRatingsResult as MovieRatingsResult };
export type { TraktStatsResult as MovieStatsResult };
export type { TraktPeopleResult as MoviePeopleResult };
export type { TraktWatchingUser as MovieWatchingUser };
export type { TraktTranslationItem as MovieTranslationItem };
export type { TraktVideoItem as MovieVideoItem };
export type { TraktStudioItem as MovieStudioItem };
