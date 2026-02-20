import {
    CommentSort,
    CommentType,
    TraktEpisode,
    TraktMovie,
    TraktSeason,
    TraktShow,
    TraktUser,
} from '../../shared';

export type { CommentSort, CommentType };

export type CommentMediaType = 'movie' | 'show' | 'season' | 'episode' | 'list';

export type CommentItem = Readonly<{
    id: number;
    parentId?: number;
    createdAt: string;
    updatedAt: string;
    comment: string;
    spoiler: boolean;
    review: boolean;
    replies: number;
    likes: number;
    userStats: Readonly<{
        rating?: number;
        playCount: number;
        completedCount: number;
    }>;
    user: TraktUser;
}>;

export type CommentAttachedItem = Readonly<{
    type: CommentMediaType;
    movie?: TraktMovie;
    show?: TraktShow;
    season?: TraktSeason;
    episode?: TraktEpisode;
}>;

export type CommentLikeUser = Readonly<{
    likedAt: string;
    user: TraktUser;
}>;

export type TrendingComment = Readonly<{
    type: CommentMediaType;
    movie?: TraktMovie;
    show?: TraktShow;
    season?: TraktSeason;
    episode?: TraktEpisode;
    comment: CommentItem;
}>;

export type PostCommentMovieBody = Readonly<{
    movie: TraktMovie;
    comment: string;
    spoiler?: boolean;
    sharing?: Readonly<{ twitter?: boolean; mastodon?: boolean; tumblr?: boolean }>;
}>;

export type PostCommentShowBody = Readonly<{
    show: TraktShow;
    comment: string;
    spoiler?: boolean;
    sharing?: Readonly<{ twitter?: boolean; mastodon?: boolean; tumblr?: boolean }>;
}>;

export type PostCommentEpisodeBody = Readonly<{
    episode: TraktEpisode;
    comment: string;
    spoiler?: boolean;
    sharing?: Readonly<{ twitter?: boolean; mastodon?: boolean; tumblr?: boolean }>;
}>;
