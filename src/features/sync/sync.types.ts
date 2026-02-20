import {
    TraktEpisode,
    TraktMovie,
    TraktSeason,
    TraktShow,
    WatchlistSortBy,
    SortHow,
} from '../../shared';

export type { WatchlistSortBy, SortHow };

export type CollectionMediaType = 'movies' | 'shows';
export type WatchedMediaType = 'movies' | 'shows';
export type HistoryMediaType = 'movies' | 'shows' | 'seasons' | 'episodes';
export type RatingsMediaType = 'movies' | 'shows' | 'seasons' | 'episodes' | 'all';
export type WatchlistMediaType = 'all' | 'movies' | 'shows' | 'seasons' | 'episodes';
export type PlaybackMediaType = 'movies' | 'episodes';

export type CollectionMetadata = Readonly<{
    mediaType?: string;
    resolution?: string;
    hdr?: string;
    audio?: string;
    audioChannels?: string;
    '3d'?: boolean;
}>;

export type CollectionMovieItem = Readonly<{
    collectedAt: string;
    updatedAt: string;
    movie: TraktMovie;
    metadata?: CollectionMetadata;
}>;

export type CollectionShowEpisode = Readonly<{
    number: number;
    collectedAt: string;
    metadata?: CollectionMetadata;
}>;

export type CollectionShowSeason = Readonly<{
    number: number;
    episodes: Readonly<CollectionShowEpisode[]>;
}>;

export type CollectionShowItem = Readonly<{
    lastCollectedAt: string;
    lastUpdatedAt: string;
    show: TraktShow;
    seasons: Readonly<CollectionShowSeason[]>;
}>;

export type WatchedMovieItem = Readonly<{
    plays: number;
    lastWatchedAt: string;
    lastUpdatedAt: string;
    movie: TraktMovie;
}>;

export type WatchedShowEpisode = Readonly<{
    number: number;
    plays: number;
    lastWatchedAt: string;
}>;

export type WatchedShowSeason = Readonly<{
    number: number;
    episodes: Readonly<WatchedShowEpisode[]>;
}>;

export type WatchedShowItem = Readonly<{
    plays: number;
    lastWatchedAt: string;
    lastUpdatedAt: string;
    resetAt: string | null;
    show: TraktShow;
    seasons: Readonly<WatchedShowSeason[]>;
}>;

export type HistoryItem = Readonly<{
    id: number;
    watchedAt: string;
    action: 'scrobble' | 'checkin' | 'watch';
    type: 'movie' | 'episode';
    movie?: TraktMovie;
    episode?: TraktEpisode;
    show?: TraktShow;
}>;

export type PlaybackProgressItem = Readonly<{
    id: number;
    progress: number;
    pausedAt: string;
    type: 'movie' | 'episode';
    movie?: TraktMovie;
    episode?: TraktEpisode;
    show?: TraktShow;
}>;

export type RatingItem = Readonly<{
    ratedAt: string;
    rating: number;
    type: 'movie' | 'show' | 'season' | 'episode';
    movie?: TraktMovie;
    show?: TraktShow;
    season?: TraktSeason;
    episode?: TraktEpisode;
}>;

export type WatchlistItem = Readonly<{
    rank: number;
    id: number;
    listedAt: string;
    notes: string | null;
    type: 'movie' | 'show' | 'season' | 'episode';
    movie?: TraktMovie;
    show?: TraktShow;
    season?: TraktSeason;
    episode?: TraktEpisode;
}>;

export type FavoriteItem = Readonly<{
    rank: number;
    id: number;
    listedAt: string;
    notes: string | null;
    type: 'movie' | 'show';
    movie?: TraktMovie;
    show?: TraktShow;
}>;

export type LastActivitiesResult = Readonly<{
    all: string;
    movies: Readonly<{
        watchedAt: string;
        collectedAt: string;
        ratedAt: string;
        watchlistedAt: string;
        favoritedAt: string;
        commentedAt: string;
        pausedAt: string;
        hiddenAt: string;
    }>;
    episodes: Readonly<{
        watchedAt: string;
        collectedAt: string;
        ratedAt: string;
        watchlistedAt: string;
        commentedAt: string;
        pausedAt: string;
    }>;
    shows: Readonly<{
        ratedAt: string;
        watchlistedAt: string;
        favoritedAt: string;
        commentedAt: string;
        hiddenAt: string;
    }>;
    seasons: Readonly<{
        ratedAt: string;
        watchlistedAt: string;
        commentedAt: string;
        hiddenAt: string;
    }>;
    comments: Readonly<{
        likedAt: string;
        blockedAt: string;
    }>;
    lists: Readonly<{
        likedAt: string;
        updatedAt: string;
        commentedAt: string;
    }>;
    watchlist: Readonly<{
        updatedAt: string;
    }>;
    favorites: Readonly<{
        updatedAt: string;
    }>;
    collaborations: Readonly<{
        updatedAt: string;
    }>;
    account: Readonly<{
        settingsAt: string;
        followedAt: string;
        followingAt: string;
        pendingAt: string;
        requestedAt: string;
    }>;
    saved_filters: Readonly<{
        updatedAt: string;
    }>;
    notes: Readonly<{
        updatedAt: string;
    }>;
}>;

export type SyncAddResult = Readonly<{
    added: Readonly<{
        movies?: number;
        episodes?: number;
        shows?: number;
        seasons?: number;
    }>;
    updated?: Readonly<{
        movies?: number;
        episodes?: number;
        shows?: number;
        seasons?: number;
    }>;
    existing?: Readonly<{
        movies?: number;
        episodes?: number;
        shows?: number;
        seasons?: number;
    }>;
    notFound: Readonly<{
        movies?: Readonly<TraktMovie[]>;
        shows?: Readonly<TraktShow[]>;
        seasons?: Readonly<TraktSeason[]>;
        episodes?: Readonly<TraktEpisode[]>;
    }>;
}>;

export type SyncRemoveResult = Readonly<{
    deleted: Readonly<{
        movies?: number;
        episodes?: number;
        shows?: number;
        seasons?: number;
    }>;
    notFound: Readonly<{
        movies?: Readonly<TraktMovie[]>;
        shows?: Readonly<TraktShow[]>;
        seasons?: Readonly<TraktSeason[]>;
        episodes?: Readonly<TraktEpisode[]>;
        ids?: Readonly<number[]>;
    }>;
}>;

export type AddCollectionMovieItem = TraktMovie &
    Readonly<{
        collectedAt?: string;
        mediaType?: string;
        resolution?: string;
        hdr?: string;
        audio?: string;
        audioChannels?: string;
        '3d'?: boolean;
    }>;

export type AddCollectionShowItem = TraktShow &
    Readonly<{
        seasons?: Readonly<
            Readonly<{
                number: number;
                episodes?: Readonly<
                    Readonly<{
                        number: number;
                        collectedAt?: string;
                    }>[]
                >;
            }>[]
        >;
    }>;

export type AddHistoryMovieItem = TraktMovie & Readonly<{ watchedAt?: string }>;
export type AddHistoryShowItem = TraktShow &
    Readonly<{
        seasons?: Readonly<
            Readonly<{
                number: number;
                episodes?: Readonly<Readonly<{ number: number; watchedAt?: string }>[]>;
            }>[]
        >;
    }>;

export type AddRatingMovieItem = TraktMovie & Readonly<{ rating: number; ratedAt?: string }>;
export type AddRatingShowItem = TraktShow & Readonly<{ rating: number; ratedAt?: string }>;
export type AddRatingSeasonItem = TraktSeason & Readonly<{ rating: number; ratedAt?: string }>;
export type AddRatingEpisodeItem = TraktEpisode & Readonly<{ rating: number; ratedAt?: string }>;

export type AddWatchlistMovieItem = TraktMovie & Readonly<{ notes?: string }>;
export type AddWatchlistShowItem = TraktShow & Readonly<{ notes?: string }>;
export type AddWatchlistSeasonItem = TraktSeason & Readonly<{ notes?: string }>;
export type AddWatchlistEpisodeItem = TraktEpisode & Readonly<{ notes?: string }>;

export type WatchlistReorderResult = Readonly<{
    updated: number;
    skippedIds: Readonly<number[]>;
}>;
