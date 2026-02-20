import {
    AddCollectionMovieItem,
    AddCollectionShowItem,
    AddHistoryMovieItem,
    AddHistoryShowItem,
    AddRatingEpisodeItem,
    AddRatingMovieItem,
    AddRatingSeasonItem,
    AddRatingShowItem,
    AddWatchlistEpisodeItem,
    AddWatchlistMovieItem,
    AddWatchlistSeasonItem,
    AddWatchlistShowItem,
    CollectionMediaType,
    CollectionMovieItem,
    CollectionShowItem,
    FavoriteItem,
    HistoryItem,
    HistoryMediaType,
    LastActivitiesResult,
    PlaybackMediaType,
    PlaybackProgressItem,
    RatingItem,
    RatingsMediaType,
    SortHow,
    SyncAddResult,
    SyncRemoveResult,
    WatchedMediaType,
    WatchedMovieItem,
    WatchedShowItem,
    WatchlistItem,
    WatchlistMediaType,
    WatchlistReorderResult,
    WatchlistSortBy,
} from './sync.types';

import { TraktEpisode, TraktMovie, TraktSeason, TraktShow } from '../../shared';

import { HttpClient } from '#core';

export class SyncEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get last activity timestamps.
     * GET /sync/last_activities
     * OAuth Required
     */
    public async getLastActivities(): Promise<LastActivitiesResult> {
        return await this.client.get('/sync/last_activities');
    }

    /**
     * Get playback progress for paused items.
     * GET /sync/playback/{type}
     * OAuth Required
     */
    public async getPlaybackProgress(
        type?: PlaybackMediaType,
        options?: Readonly<{ startAt?: string; endAt?: string; page?: number; limit?: number }>
    ): Promise<PlaybackProgressItem[]> {
        const path = type ? `/sync/playback/${type}` : '/sync/playback';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Remove a playback item.
     * DELETE /sync/playback/{id}
     * OAuth Required
     */
    public async removePlaybackItem(id: number): Promise<void> {
        await this.client.delete(`/sync/playback/${id}`);
    }

    /**
     * Get collection of movies.
     * GET /sync/collection/movies
     * OAuth Required
     */
    public async getMovieCollection(
        options?: Readonly<{ extended?: string }>
    ): Promise<CollectionMovieItem[]> {
        return await this.client.get('/sync/collection/movies', options as Record<string, unknown>);
    }

    /**
     * Get collection of shows.
     * GET /sync/collection/shows
     * OAuth Required
     */
    public async getShowCollection(
        options?: Readonly<{ extended?: string }>
    ): Promise<CollectionShowItem[]> {
        return await this.client.get('/sync/collection/shows', options as Record<string, unknown>);
    }

    /**
     * Add items to collection.
     * POST /sync/collection
     * OAuth Required
     */
    public async addToCollection(
        body: Readonly<{
            movies?: Readonly<AddCollectionMovieItem[]>;
            shows?: Readonly<AddCollectionShowItem[]>;
            seasons?: Readonly<TraktSeason[]>;
            episodes?: Readonly<TraktEpisode[]>;
        }>
    ): Promise<SyncAddResult> {
        return await this.client.post('/sync/collection', body as Record<string, unknown>);
    }

    /**
     * Remove items from collection.
     * POST /sync/collection/remove
     * OAuth Required
     */
    public async removeFromCollection(
        body: Readonly<{
            movies?: Readonly<TraktMovie[]>;
            shows?: Readonly<TraktShow[]>;
            seasons?: Readonly<TraktSeason[]>;
            episodes?: Readonly<TraktEpisode[]>;
        }>
    ): Promise<SyncRemoveResult> {
        return await this.client.post('/sync/collection/remove', body as Record<string, unknown>);
    }

    /**
     * Get watched movies.
     * GET /sync/watched/movies
     * OAuth Required
     */
    public async getWatchedMovies(
        options?: Readonly<{ extended?: string }>
    ): Promise<WatchedMovieItem[]> {
        return await this.client.get('/sync/watched/movies', options as Record<string, unknown>);
    }

    /**
     * Get watched shows.
     * GET /sync/watched/shows
     * OAuth Required
     */
    public async getWatchedShows(
        options?: Readonly<{ extended?: string }>
    ): Promise<WatchedShowItem[]> {
        return await this.client.get('/sync/watched/shows', options as Record<string, unknown>);
    }

    /**
     * Get watched history.
     * GET /sync/history/{type}/{id}
     * OAuth Required
     */
    public async getHistory(
        type?: HistoryMediaType,
        id?: number,
        options?: Readonly<{
            startAt?: string;
            endAt?: string;
            extended?: string;
            page?: number;
            limit?: number;
        }>
    ): Promise<HistoryItem[]> {
        let path = '/sync/history';
        if (type) {
            path = `${path}/${type}`;
            if (id !== undefined) {
                path = `${path}/${id}`;
            }
        }
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Add items to watched history.
     * POST /sync/history
     * OAuth Required
     */
    public async addToHistory(
        body: Readonly<{
            movies?: Readonly<AddHistoryMovieItem[]>;
            shows?: Readonly<AddHistoryShowItem[]>;
            seasons?: Readonly<TraktSeason[]>;
            episodes?: Readonly<(TraktEpisode & Readonly<{ watchedAt?: string }>)[]>;
        }>
    ): Promise<SyncAddResult> {
        return await this.client.post('/sync/history', body as Record<string, unknown>);
    }

    /**
     * Remove items from history.
     * POST /sync/history/remove
     * OAuth Required
     */
    public async removeFromHistory(
        body: Readonly<{
            movies?: Readonly<TraktMovie[]>;
            shows?: Readonly<TraktShow[]>;
            seasons?: Readonly<TraktSeason[]>;
            episodes?: Readonly<TraktEpisode[]>;
            ids?: Readonly<number[]>;
        }>
    ): Promise<SyncRemoveResult> {
        return await this.client.post('/sync/history/remove', body as Record<string, unknown>);
    }

    /**
     * Get ratings.
     * GET /sync/ratings/{type}/{rating}
     * OAuth Required
     */
    public async getRatings(
        type?: RatingsMediaType,
        rating?: number,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<RatingItem[]> {
        let path = '/sync/ratings';
        if (type) {
            path = `${path}/${type}`;
            if (rating !== undefined) {
                path = `${path}/${rating}`;
            }
        }
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Add ratings.
     * POST /sync/ratings
     * OAuth Required
     */
    public async addRatings(
        body: Readonly<{
            movies?: Readonly<AddRatingMovieItem[]>;
            shows?: Readonly<AddRatingShowItem[]>;
            seasons?: Readonly<AddRatingSeasonItem[]>;
            episodes?: Readonly<AddRatingEpisodeItem[]>;
        }>
    ): Promise<SyncAddResult> {
        return await this.client.post('/sync/ratings', body as Record<string, unknown>);
    }

    /**
     * Remove ratings.
     * POST /sync/ratings/remove
     * OAuth Required
     */
    public async removeRatings(
        body: Readonly<{
            movies?: Readonly<TraktMovie[]>;
            shows?: Readonly<TraktShow[]>;
            seasons?: Readonly<TraktSeason[]>;
            episodes?: Readonly<TraktEpisode[]>;
        }>
    ): Promise<SyncRemoveResult> {
        return await this.client.post('/sync/ratings/remove', body as Record<string, unknown>);
    }

    /**
     * Get watchlist.
     * GET /sync/watchlist/{type}/{sort_by}/{sort_how}
     * OAuth Required
     */
    public async getWatchlist(
        type?: WatchlistMediaType,
        sortBy?: WatchlistSortBy,
        sortHow?: SortHow,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<WatchlistItem[]> {
        let path = '/sync/watchlist';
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
     * Add items to watchlist.
     * POST /sync/watchlist
     * OAuth Required
     */
    public async addToWatchlist(
        body: Readonly<{
            movies?: Readonly<AddWatchlistMovieItem[]>;
            shows?: Readonly<AddWatchlistShowItem[]>;
            seasons?: Readonly<AddWatchlistSeasonItem[]>;
            episodes?: Readonly<AddWatchlistEpisodeItem[]>;
        }>
    ): Promise<SyncAddResult> {
        return await this.client.post('/sync/watchlist', body as Record<string, unknown>);
    }

    /**
     * Remove items from watchlist.
     * POST /sync/watchlist/remove
     * OAuth Required
     */
    public async removeFromWatchlist(
        body: Readonly<{
            movies?: Readonly<TraktMovie[]>;
            shows?: Readonly<TraktShow[]>;
            seasons?: Readonly<TraktSeason[]>;
            episodes?: Readonly<TraktEpisode[]>;
        }>
    ): Promise<SyncRemoveResult> {
        return await this.client.post('/sync/watchlist/remove', body as Record<string, unknown>);
    }

    /**
     * Reorder watchlist items.
     * POST /sync/watchlist/reorder
     * OAuth Required
     */
    public async reorderWatchlist(
        body: Readonly<{ rank: Readonly<number[]> }>
    ): Promise<WatchlistReorderResult> {
        return await this.client.post('/sync/watchlist/reorder', body as Record<string, unknown>);
    }

    /**
     * Update a watchlist item's notes.
     * PUT /sync/watchlist/{list_item_id}
     * OAuth Required
     */
    public async updateWatchlistItem(
        listItemId: number,
        body: Readonly<{ notes: string }>
    ): Promise<WatchlistItem> {
        return await this.client.put(
            `/sync/watchlist/${listItemId}`,
            body as Record<string, unknown>
        );
    }

    /**
     * Get favorites.
     * GET /sync/favorites/{type}/{sort_by}/{sort_how}
     * OAuth Required
     */
    public async getFavorites(
        type?: 'all' | 'movies' | 'shows',
        sortBy?: WatchlistSortBy,
        sortHow?: SortHow,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<FavoriteItem[]> {
        let path = '/sync/favorites';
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
     * Add items to favorites.
     * POST /sync/favorites
     * OAuth Required
     */
    public async addToFavorites(
        body: Readonly<{
            movies?: Readonly<(TraktMovie & Readonly<{ notes?: string }>)[]>;
            shows?: Readonly<(TraktShow & Readonly<{ notes?: string }>)[]>;
        }>
    ): Promise<SyncAddResult> {
        return await this.client.post('/sync/favorites', body as Record<string, unknown>);
    }

    /**
     * Remove items from favorites.
     * POST /sync/favorites/remove
     * OAuth Required
     */
    public async removeFromFavorites(
        body: Readonly<{
            movies?: Readonly<TraktMovie[]>;
            shows?: Readonly<TraktShow[]>;
        }>
    ): Promise<SyncRemoveResult> {
        return await this.client.post('/sync/favorites/remove', body as Record<string, unknown>);
    }

    /**
     * Reorder favorite items.
     * POST /sync/favorites/reorder
     * OAuth Required
     */
    public async reorderFavorites(
        body: Readonly<{ rank: Readonly<number[]> }>
    ): Promise<WatchlistReorderResult> {
        return await this.client.post('/sync/favorites/reorder', body as Record<string, unknown>);
    }

    /**
     * Update a favorite item's notes.
     * PUT /sync/favorites/{list_item_id}
     * OAuth Required
     */
    public async updateFavoriteItem(
        listItemId: number,
        body: Readonly<{ notes: string }>
    ): Promise<FavoriteItem> {
        return await this.client.put(
            `/sync/favorites/${listItemId}`,
            body as Record<string, unknown>
        );
    }
}
