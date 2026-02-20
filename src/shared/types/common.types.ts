export type TraktMovieIds = Readonly<{
    trakt: number;
    slug: string;
    imdb: string;
    tmdb: number;
}>;

export type TraktShowIds = Readonly<{
    trakt: number;
    slug: string;
    tvdb: number;
    imdb: string;
    tmdb: number;
}>;

export type TraktSeasonIds = Readonly<{
    trakt: number;
    tvdb: number;
    tmdb: number;
}>;

export type TraktEpisodeIds = Readonly<{
    trakt: number;
    tvdb: number;
    imdb: string;
    tmdb: number;
}>;

export type TraktPersonIds = Readonly<{
    trakt: number;
    slug: string;
    imdb: string;
    tmdb: number;
}>;

export type TraktUserIds = Readonly<{
    slug: string;
}>;

export type TraktMovie = Readonly<{
    title: string;
    year: number;
    ids: TraktMovieIds;
}>;

export type TraktShow = Readonly<{
    title: string;
    year: number;
    ids: TraktShowIds;
}>;

export type TraktSeason = Readonly<{
    number: number;
    ids: TraktSeasonIds;
}>;

export type TraktEpisode = Readonly<{
    season: number;
    number: number;
    title: string;
    ids: TraktEpisodeIds;
}>;

export type TraktPerson = Readonly<{
    name: string;
    ids: TraktPersonIds;
}>;

export type TraktUser = Readonly<{
    username: string;
    private: boolean;
    name: string;
    vip: boolean;
    vipEp: boolean;
    ids: TraktUserIds;
}>;

export type ExtendedLevel = 'full' | 'images' | 'full,images' | 'metadata';

export type Period = 'daily' | 'weekly' | 'monthly' | 'yearly' | 'all';

export type CommentSort =
    | 'newest'
    | 'oldest'
    | 'likes'
    | 'replies'
    | 'highest'
    | 'lowest'
    | 'plays'
    | 'watched';

export type CommentType = 'all' | 'reviews' | 'shouts';

export type MediaType = 'movies' | 'shows' | 'seasons' | 'episodes' | 'people';

export type ListItemType =
    | 'movie'
    | 'show'
    | 'season'
    | 'episode'
    | 'person';

export type WatchlistSortBy =
    | 'rank'
    | 'added'
    | 'title'
    | 'released'
    | 'runtime'
    | 'popularity'
    | 'random'
    | 'percentage'
    | 'imdb_rating'
    | 'tmdb_rating'
    | 'rt_tomatometer'
    | 'rt_audience'
    | 'metascore'
    | 'votes'
    | 'imdb_votes'
    | 'tmdb_votes'
    | 'my_rating'
    | 'watched'
    | 'collected';

export type SortHow = 'asc' | 'desc';

export type RatingsDistribution = Readonly<{
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
    6: number;
    7: number;
    8: number;
    9: number;
    10: number;
}>;

export type TraktRatingsResult = Readonly<{
    rating: number;
    votes: number;
    distribution: RatingsDistribution;
}>;

export type TraktStatsResult = Readonly<{
    watchers: number;
    plays: number;
    collectors: number;
    comments: number;
    lists: number;
    votes: number;
    recommended: number;
}>;

export type TraktCastMember = Readonly<{
    characters: Readonly<string[]>;
    episodeCount?: number;
    seriesRegular?: boolean;
    person: TraktPerson;
}>;

export type TraktCrewMember = Readonly<{
    jobs: Readonly<string[]>;
    episodeCount?: number;
    person: TraktPerson;
}>;

export type TraktCrewDepartments = Readonly<{
    production?: Readonly<TraktCrewMember[]>;
    directing?: Readonly<TraktCrewMember[]>;
    writing?: Readonly<TraktCrewMember[]>;
    sound?: Readonly<TraktCrewMember[]>;
    camera?: Readonly<TraktCrewMember[]>;
    art?: Readonly<TraktCrewMember[]>;
    'costume & make-up'?: Readonly<TraktCrewMember[]>;
    'visual effects'?: Readonly<TraktCrewMember[]>;
    lighting?: Readonly<TraktCrewMember[]>;
    editing?: Readonly<TraktCrewMember[]>;
    crew?: Readonly<TraktCrewMember[]>;
}>;

export type TraktPeopleResult = Readonly<{
    cast: Readonly<TraktCastMember[]>;
    crew: TraktCrewDepartments;
}>;

export type TraktWatchingUser = Readonly<{
    username: string;
    private: boolean;
    name: string;
    vip: boolean;
    vipEp: boolean;
    ids: TraktUserIds;
}>;

export type TraktAliasItem = Readonly<{
    title: string;
    country: string;
}>;

export type TraktTranslationItem = Readonly<{
    title: string;
    overview: string;
    tagline?: string;
    language: string;
    country: string;
}>;

export type TraktVideoItem = Readonly<{
    name: string;
    key: string;
    site: string;
    type: string;
    language: string;
    country: string;
}>;

export type TraktStudioItem = Readonly<{
    name: string;
    country: string;
    ids: Readonly<{ trakt: number; slug: string; tmdb: number }>;
}>;

export type CommonFilters = Readonly<{
    query?: string;
    years?: string;
    genres?: string[];
    subgenres?: string[];
    languages?: string[];
    countries?: string[];
    runtimes?: string;
    studioIds?: string[];
    ratings?: string;
    votes?: string;
    tmdbRatings?: string;
    tmdbVotes?: string;
    imdbRatings?: string;
    imdbVotes?: string;
}>;

export type MovieFilters = CommonFilters &
    Readonly<{
        certifications?: string[];
    }>;

export type ShowFilters = CommonFilters &
    Readonly<{
        certifications?: string[];
        networkIds?: string[];
        status?: string[];
    }>;
