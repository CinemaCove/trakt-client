import {
    CommentAttachedItem,
    CommentItem,
    CommentLikeUser,
    CommentSort,
    CommentType,
    PostCommentEpisodeBody,
    PostCommentMovieBody,
    PostCommentShowBody,
    TrendingComment,
} from './comments.types';

import { HttpClient } from '#core';

export class CommentsEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Post a comment on a movie.
     * POST /comments
     * OAuth Required
     */
    public async postMovieComment(body: PostCommentMovieBody): Promise<CommentItem> {
        return await this.client.post('/comments', body as Record<string, unknown>);
    }

    /**
     * Post a comment on a show.
     * POST /comments
     * OAuth Required
     */
    public async postShowComment(body: PostCommentShowBody): Promise<CommentItem> {
        return await this.client.post('/comments', body as Record<string, unknown>);
    }

    /**
     * Post a comment on an episode.
     * POST /comments
     * OAuth Required
     */
    public async postEpisodeComment(body: PostCommentEpisodeBody): Promise<CommentItem> {
        return await this.client.post('/comments', body as Record<string, unknown>);
    }

    /**
     * Get a single comment or reply.
     * GET /comments/{id}
     */
    public async getComment(id: number): Promise<CommentItem> {
        return await this.client.get(`/comments/${id}`);
    }

    /**
     * Update a comment or reply.
     * PUT /comments/{id}
     * OAuth Required
     */
    public async updateComment(
        id: number,
        body: Readonly<{ comment: string; spoiler?: boolean }>
    ): Promise<CommentItem> {
        return await this.client.put(`/comments/${id}`, body as Record<string, unknown>);
    }

    /**
     * Delete a comment or reply.
     * DELETE /comments/{id}
     * OAuth Required
     */
    public async deleteComment(id: number): Promise<void> {
        await this.client.delete(`/comments/${id}`);
    }

    /**
     * Get replies for a comment.
     * GET /comments/{id}/replies
     */
    public async getReplies(
        id: number,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<CommentItem[]> {
        return await this.client.get(`/comments/${id}/replies`, options as Record<string, unknown>);
    }

    /**
     * Post a reply for a comment.
     * POST /comments/{id}/replies
     * OAuth Required
     */
    public async postReply(
        id: number,
        body: Readonly<{ comment: string; spoiler?: boolean }>
    ): Promise<CommentItem> {
        return await this.client.post(`/comments/${id}/replies`, body as Record<string, unknown>);
    }

    /**
     * Get the attached media item for a comment.
     * GET /comments/{id}/item
     */
    public async getAttachedItem(id: number): Promise<CommentAttachedItem> {
        return await this.client.get(`/comments/${id}/item`);
    }

    /**
     * Get all users who liked a comment.
     * GET /comments/{id}/likes
     */
    public async getLikes(
        id: number,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<CommentLikeUser[]> {
        return await this.client.get(`/comments/${id}/likes`, options as Record<string, unknown>);
    }

    /**
     * Like a comment.
     * POST /comments/{id}/like
     * OAuth Required
     */
    public async likeComment(id: number): Promise<void> {
        await this.client.post(`/comments/${id}/like`);
    }

    /**
     * Remove like on a comment.
     * DELETE /comments/{id}/like
     * OAuth Required
     */
    public async unlikeComment(id: number): Promise<void> {
        await this.client.delete(`/comments/${id}/like`);
    }

    /**
     * Get trending comments.
     * GET /comments/trending/{comment_type}/{type}
     */
    public async getTrending(
        commentType: CommentType,
        type: 'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists',
        options?: Readonly<{ includeReplies?: boolean; page?: number; limit?: number }>
    ): Promise<TrendingComment[]> {
        return await this.client.get(
            `/comments/trending/${commentType}/${type}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get recently created comments.
     * GET /comments/recent/{comment_type}/{type}
     */
    public async getRecent(
        commentType: CommentType,
        type: 'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists',
        options?: Readonly<{ includeReplies?: boolean; page?: number; limit?: number }>
    ): Promise<TrendingComment[]> {
        return await this.client.get(
            `/comments/recent/${commentType}/${type}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get recently updated comments.
     * GET /comments/updates/{comment_type}/{type}
     */
    public async getUpdates(
        commentType: CommentSort | CommentType,
        type: 'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists',
        options?: Readonly<{ includeReplies?: boolean; page?: number; limit?: number }>
    ): Promise<TrendingComment[]> {
        return await this.client.get(
            `/comments/updates/${commentType}/${type}`,
            options as Record<string, unknown>
        );
    }
}
