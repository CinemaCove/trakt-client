import {
    AddListItemsResult,
    CreateListBody,
    FollowRelation,
    FollowRequest,
    HiddenItem,
    HiddenItemSection,
    HiddenItemsResult,
    RemoveListItemsResult,
    SavedFilter,
    UserCollectionMovieItem,
    UserCollectionShowItem,
    UserLikeItem,
    UserList,
    UserListItem,
    UserNoteItem,
    UserProfile,
    UserSettings,
    UserStatsResult,
} from './users.types';

import { ListItemSortBy, ListItemSortHow } from '../lists/lists.types';

import {
    FavoriteItem,
    HistoryItem,
    HistoryMediaType,
    RatingItem,
    RatingsMediaType,
    SortHow,
    WatchedMovieItem,
    WatchedShowItem,
    WatchlistItem,
    WatchlistMediaType,
    WatchlistSortBy,
} from '../sync/sync.types';

import { TraktEpisode, TraktMovie, TraktPerson, TraktSeason, TraktShow, TraktUser } from '../../shared';

import { HttpClient } from '#core';

export class UsersEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get user settings.
     * GET /users/settings
     * OAuth Required
     */
    public async getSettings(): Promise<UserSettings> {
        return await this.client.get('/users/settings');
    }

    /**
     * Get pending follow requests sent by the user.
     * GET /users/requests/following
     * OAuth Required
     */
    public async getPendingFollowingRequests(): Promise<FollowRequest[]> {
        return await this.client.get('/users/requests/following');
    }

    /**
     * Get follow requests received by the user.
     * GET /users/requests
     * OAuth Required
     */
    public async getFollowRequests(): Promise<FollowRequest[]> {
        return await this.client.get('/users/requests');
    }

    /**
     * Approve a follow request.
     * POST /users/requests/{id}
     * OAuth Required
     */
    public async approveFollowRequest(id: number): Promise<FollowRelation> {
        return await this.client.post(`/users/requests/${id}`);
    }

    /**
     * Deny a follow request.
     * DELETE /users/requests/{id}
     * OAuth Required
     */
    public async denyFollowRequest(id: number): Promise<void> {
        await this.client.delete(`/users/requests/${id}`);
    }

    /**
     * Get saved filters for a section.
     * GET /users/saved_filters/{section}
     * OAuth Required
     */
    public async getSavedFilters(
        section: 'movies' | 'shows' | 'calendars' | 'search',
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<SavedFilter[]> {
        return await this.client.get(
            `/users/saved_filters/${section}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get hidden items for a section.
     * GET /users/hidden/{section}
     * OAuth Required
     */
    public async getHiddenItems(
        section: HiddenItemSection,
        options?: Readonly<{
            type?: 'movie' | 'show' | 'season' | 'user';
            extended?: string;
            page?: number;
            limit?: number;
        }>
    ): Promise<HiddenItem[]> {
        return await this.client.get(
            `/users/hidden/${section}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Add hidden items to a section.
     * POST /users/hidden/{section}
     * OAuth Required
     */
    public async addHiddenItems(
        section: HiddenItemSection,
        body: Readonly<{
            movies?: Readonly<TraktMovie[]>;
            shows?: Readonly<TraktShow[]>;
            seasons?: Readonly<TraktSeason[]>;
            users?: Readonly<TraktUser[]>;
        }>
    ): Promise<HiddenItemsResult> {
        return await this.client.post(
            `/users/hidden/${section}`,
            body as Record<string, unknown>
        );
    }

    /**
     * Remove hidden items from a section.
     * POST /users/hidden/{section}/remove
     * OAuth Required
     */
    public async removeHiddenItems(
        section: HiddenItemSection,
        body: Readonly<{
            movies?: Readonly<TraktMovie[]>;
            shows?: Readonly<TraktShow[]>;
            seasons?: Readonly<TraktSeason[]>;
            users?: Readonly<TraktUser[]>;
        }>
    ): Promise<HiddenItemsResult> {
        return await this.client.post(
            `/users/hidden/${section}/remove`,
            body as Record<string, unknown>
        );
    }

    /**
     * Get a user's profile.
     * GET /users/{id}
     */
    public async getProfile(
        id: string,
        options?: Readonly<{ extended?: string }>
    ): Promise<UserProfile> {
        return await this.client.get(`/users/${id}`, options as Record<string, unknown>);
    }

    /**
     * Get items a user has liked.
     * GET /users/{id}/likes/{type}
     */
    public async getLikes(
        id: string,
        type: 'comments' | 'lists',
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<UserLikeItem[]> {
        return await this.client.get(`/users/${id}/likes/${type}`, options as Record<string, unknown>);
    }

    /**
     * Get a user's movie collection.
     * GET /users/{id}/collection/movies
     */
    public async getMovieCollection(
        id: string,
        options?: Readonly<{ extended?: string }>
    ): Promise<UserCollectionMovieItem[]> {
        return await this.client.get(
            `/users/${id}/collection/movies`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get a user's show collection.
     * GET /users/{id}/collection/shows
     */
    public async getShowCollection(
        id: string,
        options?: Readonly<{ extended?: string }>
    ): Promise<UserCollectionShowItem[]> {
        return await this.client.get(
            `/users/${id}/collection/shows`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get comments by a user.
     * GET /users/{id}/comments/{comment_type}/{type}
     */
    public async getComments(
        id: string,
        commentType?: 'all' | 'reviews' | 'shouts',
        type?: 'all' | 'movies' | 'shows' | 'seasons' | 'episodes' | 'lists',
        options?: Readonly<{ includeReplies?: boolean; extended?: string; page?: number; limit?: number }>
    ): Promise<unknown[]> {
        const base = `/users/${id}/comments`;
        const path =
            commentType && type
                ? `${base}/${commentType}/${type}`
                : commentType
                  ? `${base}/${commentType}`
                  : base;
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get notes by a user.
     * GET /users/{id}/notes/{type}
     */
    public async getNotes(
        id: string,
        type?: string,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<UserNoteItem[]> {
        const path = type ? `/users/${id}/notes/${type}` : `/users/${id}/notes`;
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get a user's personal lists.
     * GET /users/{id}/lists
     */
    public async getLists(
        id: string,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<UserList[]> {
        return await this.client.get(`/users/${id}/lists`, options as Record<string, unknown>);
    }

    /**
     * Create a personal list.
     * POST /users/{id}/lists
     * OAuth Required
     */
    public async createList(id: string, body: CreateListBody): Promise<UserList> {
        return await this.client.post(`/users/${id}/lists`, body as Record<string, unknown>);
    }

    /**
     * Reorder a user's lists.
     * POST /users/{id}/lists/reorder
     * OAuth Required
     */
    public async reorderLists(
        id: string,
        body: Readonly<{ rank: Readonly<number[]> }>
    ): Promise<Readonly<{ updated: number; skippedIds: Readonly<number[]> }>> {
        return await this.client.post(
            `/users/${id}/lists/reorder`,
            body as Record<string, unknown>
        );
    }

    /**
     * Get lists a user can collaborate on.
     * GET /users/{id}/lists/collaborations
     */
    public async getCollaborations(
        id: string,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<UserList[]> {
        return await this.client.get(
            `/users/${id}/lists/collaborations`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get a personal list.
     * GET /users/{id}/lists/{list_id}
     */
    public async getList(id: string, listId: string | number): Promise<UserList> {
        return await this.client.get(`/users/${id}/lists/${listId}`);
    }

    /**
     * Update a personal list.
     * PUT /users/{id}/lists/{list_id}
     * OAuth Required
     */
    public async updateList(
        id: string,
        listId: string | number,
        body: CreateListBody
    ): Promise<UserList> {
        return await this.client.put(
            `/users/${id}/lists/${listId}`,
            body as Record<string, unknown>
        );
    }

    /**
     * Delete a personal list.
     * DELETE /users/{id}/lists/{list_id}
     * OAuth Required
     */
    public async deleteList(id: string, listId: string | number): Promise<void> {
        await this.client.delete(`/users/${id}/lists/${listId}`);
    }

    /**
     * Get users who liked a list.
     * GET /users/{id}/lists/{list_id}/likes
     */
    public async getListLikes(
        id: string,
        listId: string | number,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<Readonly<{ likedAt: string; user: TraktUser }>[]> {
        return await this.client.get(
            `/users/${id}/lists/${listId}/likes`,
            options as Record<string, unknown>
        );
    }

    /**
     * Like a list.
     * POST /users/{id}/lists/{list_id}/like
     * OAuth Required
     */
    public async likeList(id: string, listId: string | number): Promise<void> {
        await this.client.post(`/users/${id}/lists/${listId}/like`);
    }

    /**
     * Remove like on a list.
     * DELETE /users/{id}/lists/{list_id}/like
     * OAuth Required
     */
    public async unlikeList(id: string, listId: string | number): Promise<void> {
        await this.client.delete(`/users/${id}/lists/${listId}/like`);
    }

    /**
     * Get items on a personal list.
     * GET /users/{id}/lists/{list_id}/items
     */
    public async getListItems(
        id: string,
        listId: string | number,
        type?: 'movie' | 'show' | 'season' | 'episode' | 'person',
        sortBy?: ListItemSortBy,
        sortHow?: ListItemSortHow,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<UserListItem[]> {
        const base = `/users/${id}/lists/${listId}/items`;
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
     * Add items to a personal list.
     * POST /users/{id}/lists/{list_id}/items
     * OAuth Required
     */
    public async addListItems(
        id: string,
        listId: string | number,
        body: Readonly<{
            movies?: Readonly<(TraktMovie & Readonly<{ notes?: string }>)[]>;
            shows?: Readonly<(TraktShow & Readonly<{ notes?: string }>)[]>;
            seasons?: Readonly<TraktSeason[]>;
            episodes?: Readonly<TraktEpisode[]>;
            people?: Readonly<TraktPerson[]>;
        }>
    ): Promise<AddListItemsResult> {
        return await this.client.post(
            `/users/${id}/lists/${listId}/items`,
            body as Record<string, unknown>
        );
    }

    /**
     * Remove items from a personal list.
     * POST /users/{id}/lists/{list_id}/items/remove
     * OAuth Required
     */
    public async removeListItems(
        id: string,
        listId: string | number,
        body: Readonly<{
            movies?: Readonly<TraktMovie[]>;
            shows?: Readonly<TraktShow[]>;
            seasons?: Readonly<TraktSeason[]>;
            episodes?: Readonly<TraktEpisode[]>;
            people?: Readonly<TraktPerson[]>;
        }>
    ): Promise<RemoveListItemsResult> {
        return await this.client.post(
            `/users/${id}/lists/${listId}/items/remove`,
            body as Record<string, unknown>
        );
    }

    /**
     * Reorder items on a list.
     * POST /users/{id}/lists/{list_id}/items/reorder
     * OAuth Required
     */
    public async reorderListItems(
        id: string,
        listId: string | number,
        body: Readonly<{ rank: Readonly<number[]> }>
    ): Promise<Readonly<{ updated: number; skippedIds: Readonly<number[]> }>> {
        return await this.client.post(
            `/users/${id}/lists/${listId}/items/reorder`,
            body as Record<string, unknown>
        );
    }

    /**
     * Update a list item's notes.
     * PUT /users/{id}/lists/{list_id}/items/{item_id}
     * OAuth Required
     */
    public async updateListItem(
        id: string,
        listId: string | number,
        itemId: number,
        body: Readonly<{ notes: string }>
    ): Promise<UserListItem> {
        return await this.client.put(
            `/users/${id}/lists/${listId}/items/${itemId}`,
            body as Record<string, unknown>
        );
    }

    /**
     * Get all comments on a list.
     * GET /users/{id}/lists/{list_id}/comments
     */
    public async getListComments(
        id: string,
        listId: string | number,
        options?: Readonly<{ sort?: string; page?: number; limit?: number }>
    ): Promise<unknown[]> {
        return await this.client.get(
            `/users/${id}/lists/${listId}/comments`,
            options as Record<string, unknown>
        );
    }

    /**
     * Follow a user.
     * POST /users/{id}/follow
     * OAuth Required
     */
    public async follow(id: string): Promise<FollowRelation> {
        return await this.client.post(`/users/${id}/follow`);
    }

    /**
     * Unfollow a user.
     * DELETE /users/{id}/follow
     * OAuth Required
     */
    public async unfollow(id: string): Promise<void> {
        await this.client.delete(`/users/${id}/follow`);
    }

    /**
     * Get a user's followers.
     * GET /users/{id}/followers
     */
    public async getFollowers(
        id: string,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<FollowRelation[]> {
        return await this.client.get(
            `/users/${id}/followers`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get users that a user is following.
     * GET /users/{id}/following
     */
    public async getFollowing(
        id: string,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<FollowRelation[]> {
        return await this.client.get(
            `/users/${id}/following`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get movies a user has watched.
     * GET /users/{id}/watched/movies
     */
    public async getWatchedMovies(
        id: string,
        options?: Readonly<{ extended?: string }>
    ): Promise<WatchedMovieItem[]> {
        return await this.client.get(
            `/users/${id}/watched/movies`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get shows a user has watched.
     * GET /users/{id}/watched/shows
     */
    public async getWatchedShows(
        id: string,
        options?: Readonly<{ extended?: string }>
    ): Promise<WatchedShowItem[]> {
        return await this.client.get(
            `/users/${id}/watched/shows`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get ratings for a user.
     * GET /users/{id}/ratings/{type}/{rating}
     */
    public async getRatings(
        id: string,
        type?: RatingsMediaType,
        rating?: number,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<RatingItem[]> {
        let path = `/users/${id}/ratings`;
        if (type) {
            path = `${path}/${type}`;
            if (rating !== undefined) {
                path = `${path}/${rating}`;
            }
        }
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get watchlist for a user.
     * GET /users/{id}/watchlist/{type}/{sort_by}/{sort_how}
     */
    public async getWatchlist(
        id: string,
        type?: WatchlistMediaType,
        sortBy?: WatchlistSortBy,
        sortHow?: SortHow,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<WatchlistItem[]> {
        let path = `/users/${id}/watchlist`;
        if (type) {
            path = `${path}/${type}`;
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
     * Get history for a user.
     * GET /users/{id}/history/{type}/{id}
     */
    public async getHistory(
        userId: string,
        type?: HistoryMediaType,
        itemId?: number,
        options?: Readonly<{
            startAt?: string;
            endAt?: string;
            extended?: string;
            page?: number;
            limit?: number;
        }>
    ): Promise<HistoryItem[]> {
        let path = `/users/${userId}/history`;
        if (type) {
            path = `${path}/${type}`;
            if (itemId !== undefined) {
                path = `${path}/${itemId}`;
            }
        }
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get favorites for a user.
     * GET /users/{id}/favorites/{type}/{sort_by}/{sort_how}
     */
    public async getFavorites(
        id: string,
        type?: 'all' | 'movies' | 'shows',
        sortBy?: WatchlistSortBy,
        sortHow?: SortHow,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<FavoriteItem[]> {
        let path = `/users/${id}/favorites`;
        if (type) {
            path = `${path}/${type}`;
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
     * Get stats for a user.
     * GET /users/{id}/stats
     */
    public async getStats(id: string): Promise<UserStatsResult> {
        return await this.client.get(`/users/${id}/stats`);
    }
}
