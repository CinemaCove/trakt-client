import {
    ListCommentSort,
    ListItemEntry,
    ListItemSortBy,
    ListItemSortHow,
    ListLikeUser,
    PublicListItem,
    PublicListTrendingItem,
    PublicListType,
} from './lists.types';

import { HttpClient } from '#core';
import { ListItemType } from '../../shared';

export class ListsEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get trending lists.
     * GET /lists/trending
     */
    public async getTrending(
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<PublicListTrendingItem[]> {
        return await this.client.get('/lists/trending', options as Record<string, unknown>);
    }

    /**
     * Get popular lists.
     * GET /lists/popular
     */
    public async getPopular(
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<PublicListItem[]> {
        return await this.client.get('/lists/popular', options as Record<string, unknown>);
    }

    /**
     * Get a single list.
     * GET /lists/{id}
     */
    public async getList(id: string | number): Promise<PublicListItem> {
        return await this.client.get(`/lists/${id}`);
    }

    /**
     * Get all users who liked a list.
     * GET /lists/{id}/likes
     */
    public async getLikes(
        id: string | number,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<ListLikeUser[]> {
        return await this.client.get(`/lists/${id}/likes`, options as Record<string, unknown>);
    }

    /**
     * Like a list.
     * POST /lists/{id}/like
     * OAuth Required
     */
    public async likeList(id: string | number): Promise<void> {
        await this.client.post(`/lists/${id}/like`);
    }

    /**
     * Remove like on a list.
     * DELETE /lists/{id}/like
     * OAuth Required
     */
    public async unlikeList(id: string | number): Promise<void> {
        await this.client.delete(`/lists/${id}/like`);
    }

    /**
     * Get items on a list.
     * GET /lists/{id}/items/{type}/{sort_by}/{sort_how}
     */
    public async getItems(
        id: string | number,
        type?: ListItemType,
        sortBy?: ListItemSortBy,
        sortHow?: ListItemSortHow,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<ListItemEntry[]> {
        const base = `/lists/${id}/items`;
        let path = base;
        if (type) {
            path = `${base}/${type}`;
            if (sortBy) {
                path = `${path}/${sortBy}`;
                if (sortHow) {
                    path = `${path}/${sortHow}`;
                }
            }
        }
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get all comments on a list.
     * GET /lists/{id}/comments/{sort}
     */
    public async getComments(
        id: string | number,
        sort?: ListCommentSort,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<unknown[]> {
        const path = sort ? `/lists/${id}/comments/${sort}` : `/lists/${id}/comments`;
        return await this.client.get(path, options as Record<string, unknown>);
    }
}
