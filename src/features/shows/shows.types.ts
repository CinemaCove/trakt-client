import {
    ExtendedLevel,
    ShowFilters,
    TraktAliasItem,
    TraktPeopleResult,
    TraktRatingsResult,
    TraktShow,
    TraktStatsResult,
    TraktStudioItem,
    TraktTranslationItem,
    TraktVideoItem,
    TraktWatchingUser,
    Period,
} from '../../shared';

export type { Period };

export type ShowAirsInfo = Readonly<{
    day: string;
    time: string;
    timezone: string;
}>;

export type ShowDetail = Readonly<{
    title: string;
    year: number;
    ids: Readonly<{
        trakt: number;
        slug: string;
        tvdb: number;
        imdb: string;
        tmdb: number;
    }>;
    tagline?: string;
    overview?: string;
    firstAired?: string;
    airs?: ShowAirsInfo;
    runtime?: number;
    certification?: string;
    network?: string;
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
    airedEpisodes?: number;
    originalTitle?: string;
}>;

export type ShowTrendingItem = Readonly<{
    watchers: number;
    show: TraktShow;
}>;

export type ShowFavoritedItem = Readonly<{
    favoritedBy: number;
    show: TraktShow;
}>;

export type ShowPlayedItem = Readonly<{
    watcherCount: number;
    playCount: number;
    collectedCount: number;
    show: TraktShow;
}>;

export type ShowAnticipatedItem = Readonly<{
    listCount: number;
    show: TraktShow;
}>;

export type ShowUpdatedItem = Readonly<{
    updatedAt: string;
    show: TraktShow;
}>;

export type ShowCertificationItem = Readonly<{
    certification: string;
    country: string;
}>;

export type ShowCollectionEpisode = Readonly<{
    number: number;
    collectedAt: string;
}>;

export type ShowCollectionSeason = Readonly<{
    number: number;
    episodes: Readonly<ShowCollectionEpisode[]>;
}>;

export type ShowWatchedProgressSeason = Readonly<{
    number: number;
    title: string;
    aired: number;
    completed: number;
    episodes: Readonly<
        Readonly<{
            number: number;
            completed: boolean;
            lastWatchedAt: string | null;
        }>[]
    >;
}>;

export type ShowCollectionProgress = Readonly<{
    aired: number;
    completed: number;
    lastCollectedAt: string;
    seasons: Readonly<ShowCollectionSeason[]>;
    nextEpisode: Readonly<{ season: number; number: number; title: string; ids: Record<string, number> }> | null;
    lastEpisode: Readonly<{ season: number; number: number; title: string; ids: Record<string, number> }> | null;
    hiddenSeasons: Readonly<Readonly<{ number: number; ids: Record<string, number> }>[]>;
}>;

export type ShowWatchedProgress = Readonly<{
    aired: number;
    completed: number;
    lastWatchedAt: string | null;
    resetAt: string | null;
    seasons: Readonly<ShowWatchedProgressSeason[]>;
    nextEpisode: Readonly<{ season: number; number: number; title: string; ids: Record<string, number> }> | null;
    lastEpisode: Readonly<{ season: number; number: number; title: string; ids: Record<string, number> }> | null;
    hiddenSeasons: Readonly<Readonly<{ number: number; ids: Record<string, number> }>[]>;
}>;

export type ShowListItem = Readonly<{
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
}>;

export type ShowListType = 'all' | 'personal' | 'official' | 'watchlists' | 'favorites';
export type ShowListSort = 'newest' | 'oldest' | 'likes' | 'comments' | 'items' | 'added' | 'updated';
export type ShowCommentSort = 'newest' | 'oldest' | 'likes' | 'replies' | 'highest' | 'lowest' | 'plays' | 'watched';

export type ShowOptions = Readonly<{
    extended?: ExtendedLevel;
    page?: number;
    limit?: number;
}> &
    ShowFilters;

export type { TraktAliasItem as ShowAliasItem };
export type { TraktRatingsResult as ShowRatingsResult };
export type { TraktStatsResult as ShowStatsResult };
export type { TraktPeopleResult as ShowPeopleResult };
export type { TraktWatchingUser as ShowWatchingUser };
export type { TraktTranslationItem as ShowTranslationItem };
export type { TraktVideoItem as ShowVideoItem };
export type { TraktStudioItem as ShowStudioItem };
