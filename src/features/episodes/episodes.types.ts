import {
    CommentSort,
    TraktEpisodeIds,
    TraktPeopleResult,
    TraktRatingsResult,
    TraktStatsResult,
    TraktTranslationItem,
    TraktVideoItem,
    TraktWatchingUser,
} from '../../shared';

export type EpisodeDetail = Readonly<{
    season: number;
    number: number;
    title: string;
    ids: TraktEpisodeIds;
    numberAbs?: number | null;
    overview?: string | null;
    rating?: number;
    votes?: number;
    commentCount?: number;
    firstAired?: string | null;
    updatedAt?: string;
    availableTranslations?: Readonly<string[]>;
    runtime?: number;
    episodeType?: string;
}>;

export type EpisodeListItem = Readonly<{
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

export type EpisodeListType = 'all' | 'personal' | 'official' | 'watchlists' | 'favorites';
export type EpisodeListSort = 'newest' | 'oldest' | 'likes' | 'comments' | 'items' | 'added' | 'updated';

export type { CommentSort as EpisodeCommentSort };
export type { TraktRatingsResult as EpisodeRatingsResult };
export type { TraktStatsResult as EpisodeStatsResult };
export type { TraktPeopleResult as EpisodePeopleResult };
export type { TraktWatchingUser as EpisodeWatchingUser };
export type { TraktTranslationItem as EpisodeTranslationItem };
export type { TraktVideoItem as EpisodeVideoItem };
