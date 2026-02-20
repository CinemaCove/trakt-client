import {
    CommentSort,
    TraktEpisode,
    TraktPeopleResult,
    TraktRatingsResult,
    TraktSeasonIds,
    TraktStatsResult,
    TraktTranslationItem,
    TraktVideoItem,
    TraktWatchingUser,
} from '../../shared';

export type SeasonDetail = Readonly<{
    number: number;
    ids: TraktSeasonIds;
    rating?: number;
    votes?: number;
    episodeCount?: number;
    airedEpisodes?: number;
    title?: string;
    overview?: string | null;
    firstAired?: string | null;
    updatedAt?: string;
    network?: string;
    episodes?: Readonly<TraktEpisode[]>;
}>;

export type SeasonListItem = Readonly<{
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

export type SeasonListType = 'all' | 'personal' | 'official' | 'watchlists' | 'favorites';
export type SeasonListSort = 'newest' | 'oldest' | 'likes' | 'comments' | 'items' | 'added' | 'updated';

export type { CommentSort as SeasonCommentSort };
export type { TraktRatingsResult as SeasonRatingsResult };
export type { TraktStatsResult as SeasonStatsResult };
export type { TraktPeopleResult as SeasonPeopleResult };
export type { TraktWatchingUser as SeasonWatchingUser };
export type { TraktTranslationItem as SeasonTranslationItem };
export type { TraktVideoItem as SeasonVideoItem };
