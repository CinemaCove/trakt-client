import {
    TraktEpisode,
    TraktMovie,
    TraktPerson,
    TraktSeason,
    TraktShow,
    TraktUser,
} from '../../shared';

export type PublicListItem = Readonly<{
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

export type PublicListTrendingItem = Readonly<{
    likeCount: number;
    commentCount: number;
    list: PublicListItem;
}>;

export type PublicListType = 'personal' | 'official';

export type ListItemEntry = Readonly<{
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

export type ListLikeUser = Readonly<{
    likedAt: string;
    user: TraktUser;
}>;

export type ListItemSortBy =
    | 'rank'
    | 'added'
    | 'title'
    | 'released'
    | 'runtime'
    | 'popularity'
    | 'percentage'
    | 'votes'
    | 'my_rating'
    | 'random'
    | 'watched'
    | 'collected';
export type ListItemSortHow = 'asc' | 'desc';
export type ListCommentSort = 'newest' | 'oldest' | 'likes' | 'replies';
