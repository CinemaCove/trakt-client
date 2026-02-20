import {
    Period,
    ShowAliasItem,
    ShowAnticipatedItem,
    ShowCertificationItem,
    ShowCollectionProgress,
    ShowCommentSort,
    ShowDetail,
    ShowFavoritedItem,
    ShowListItem,
    ShowListSort,
    ShowListType,
    ShowOptions,
    ShowPeopleResult,
    ShowPlayedItem,
    ShowRatingsResult,
    ShowStatsResult,
    ShowStudioItem,
    ShowTranslationItem,
    ShowTrendingItem,
    ShowUpdatedItem,
    ShowVideoItem,
    ShowWatchedProgress,
    ShowWatchingUser,
} from './shows.types';

import { HttpClient } from '#core';

export class ShowsEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get trending shows.
     * GET /shows/trending
     */
    public async getTrending(options?: ShowOptions): Promise<ShowTrendingItem[]> {
        return await this.client.get('/shows/trending', options as Record<string, unknown>);
    }

    /**
     * Get popular shows.
     * GET /shows/popular
     */
    public async getPopular(options?: ShowOptions): Promise<ShowDetail[]> {
        return await this.client.get('/shows/popular', options as Record<string, unknown>);
    }

    /**
     * Get the most favorited shows.
     * GET /shows/favorited/{period}
     */
    public async getFavorited(
        period: Period = 'weekly',
        options?: ShowOptions
    ): Promise<ShowFavoritedItem[]> {
        return await this.client.get(
            `/shows/favorited/${period}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get the most played shows.
     * GET /shows/played/{period}
     */
    public async getPlayed(
        period: Period = 'weekly',
        options?: ShowOptions
    ): Promise<ShowPlayedItem[]> {
        return await this.client.get(
            `/shows/played/${period}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get the most watched shows.
     * GET /shows/watched/{period}
     */
    public async getWatched(
        period: Period = 'weekly',
        options?: ShowOptions
    ): Promise<ShowPlayedItem[]> {
        return await this.client.get(
            `/shows/watched/${period}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get the most collected shows.
     * GET /shows/collected/{period}
     */
    public async getCollected(
        period: Period = 'weekly',
        options?: ShowOptions
    ): Promise<ShowPlayedItem[]> {
        return await this.client.get(
            `/shows/collected/${period}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get the most anticipated shows.
     * GET /shows/anticipated
     */
    public async getAnticipated(options?: ShowOptions): Promise<ShowAnticipatedItem[]> {
        return await this.client.get('/shows/anticipated', options as Record<string, unknown>);
    }

    /**
     * Get recently updated shows.
     * GET /shows/updates/{start_date}
     */
    public async getRecentlyUpdated(
        startDate?: string,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<ShowUpdatedItem[]> {
        const path = startDate ? `/shows/updates/${startDate}` : '/shows/updates';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get recently updated show Trakt IDs.
     * GET /shows/updates/id/{start_date}
     */
    public async getRecentlyUpdatedIds(
        startDate?: string,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<number[]> {
        const path = startDate ? `/shows/updates/id/${startDate}` : '/shows/updates/id';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get a single show.
     * GET /shows/{id}
     */
    public async getShow(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<ShowDetail> {
        return await this.client.get(`/shows/${id}`, options as Record<string, unknown>);
    }

    /**
     * Get all show aliases.
     * GET /shows/{id}/aliases
     */
    public async getAliases(id: string | number): Promise<ShowAliasItem[]> {
        return await this.client.get(`/shows/${id}/aliases`);
    }

    /**
     * Get all show certifications.
     * GET /shows/{id}/certifications
     */
    public async getCertifications(id: string | number): Promise<ShowCertificationItem[]> {
        return await this.client.get(`/shows/${id}/certifications`);
    }

    /**
     * Get all show translations.
     * GET /shows/{id}/translations/{language}
     */
    public async getTranslations(
        id: string | number,
        language?: string
    ): Promise<ShowTranslationItem[]> {
        const path = language
            ? `/shows/${id}/translations/${language}`
            : `/shows/${id}/translations`;
        return await this.client.get(path);
    }

    /**
     * Get all comments for a show.
     * GET /shows/{id}/comments/{sort}
     */
    public async getComments(
        id: string | number,
        sort?: ShowCommentSort,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<unknown[]> {
        const path = sort ? `/shows/${id}/comments/${sort}` : `/shows/${id}/comments`;
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get lists containing this show.
     * GET /shows/{id}/lists/{type}/{sort}
     */
    public async getLists(
        id: string | number,
        type?: ShowListType,
        sort?: ShowListSort,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<ShowListItem[]> {
        const base = `/shows/${id}/lists`;
        const path = type && sort ? `${base}/${type}/${sort}` : type ? `${base}/${type}` : base;
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get show collection progress.
     * GET /shows/{id}/progress/collection
     * OAuth Required
     */
    public async getCollectionProgress(
        id: string | number,
        options?: Readonly<{
            hidden?: boolean;
            specials?: boolean;
            countSpecials?: boolean;
            lastActivity?: 'collected' | 'aired';
        }>
    ): Promise<ShowCollectionProgress> {
        return await this.client.get(
            `/shows/${id}/progress/collection`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get show watched progress.
     * GET /shows/{id}/progress/watched
     * OAuth Required
     */
    public async getWatchedProgress(
        id: string | number,
        options?: Readonly<{
            hidden?: boolean;
            specials?: boolean;
            countSpecials?: boolean;
            lastActivity?: 'watched' | 'aired';
        }>
    ): Promise<ShowWatchedProgress> {
        return await this.client.get(
            `/shows/${id}/progress/watched`,
            options as Record<string, unknown>
        );
    }

    /**
     * Reset show watched progress.
     * POST /shows/{id}/progress/watched/reset
     * OAuth Required
     */
    public async resetWatchedProgress(id: string | number): Promise<void> {
        await this.client.post(`/shows/${id}/progress/watched/reset`);
    }

    /**
     * Undo reset show watched progress.
     * DELETE /shows/{id}/progress/watched/reset
     * OAuth Required
     */
    public async undoResetWatchedProgress(id: string | number): Promise<void> {
        await this.client.delete(`/shows/${id}/progress/watched/reset`);
    }

    /**
     * Get all people for a show.
     * GET /shows/{id}/people
     */
    public async getPeople(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<ShowPeopleResult> {
        return await this.client.get(`/shows/${id}/people`, options as Record<string, unknown>);
    }

    /**
     * Get ratings for a show.
     * GET /shows/{id}/ratings
     */
    public async getRatings(id: string | number): Promise<ShowRatingsResult> {
        return await this.client.get(`/shows/${id}/ratings`);
    }

    /**
     * Get related shows.
     * GET /shows/{id}/related
     */
    public async getRelated(
        id: string | number,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<ShowDetail[]> {
        return await this.client.get(`/shows/${id}/related`, options as Record<string, unknown>);
    }

    /**
     * Get stats for a show.
     * GET /shows/{id}/stats
     */
    public async getStats(id: string | number): Promise<ShowStatsResult> {
        return await this.client.get(`/shows/${id}/stats`);
    }

    /**
     * Get studios for a show.
     * GET /shows/{id}/studios
     */
    public async getStudios(id: string | number): Promise<ShowStudioItem[]> {
        return await this.client.get(`/shows/${id}/studios`);
    }

    /**
     * Get users currently watching this show.
     * GET /shows/{id}/watching
     */
    public async getWatching(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<ShowWatchingUser[]> {
        return await this.client.get(`/shows/${id}/watching`, options as Record<string, unknown>);
    }

    /**
     * Get the next scheduled episode for a show.
     * GET /shows/{id}/next_episode
     */
    public async getNextEpisode(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<unknown> {
        return await this.client.get(
            `/shows/${id}/next_episode`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get the most recently aired episode for a show.
     * GET /shows/{id}/last_episode
     */
    public async getLastEpisode(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<unknown> {
        return await this.client.get(
            `/shows/${id}/last_episode`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get all videos for a show.
     * GET /shows/{id}/videos
     */
    public async getVideos(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<ShowVideoItem[]> {
        return await this.client.get(`/shows/${id}/videos`, options as Record<string, unknown>);
    }

    /**
     * Refresh show metadata.
     * POST /shows/{id}/refresh
     */
    public async refresh(id: string | number): Promise<void> {
        await this.client.post(`/shows/${id}/refresh`);
    }
}
