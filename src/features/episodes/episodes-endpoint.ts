import {
    EpisodeCommentSort,
    EpisodeDetail,
    EpisodeListItem,
    EpisodeListSort,
    EpisodeListType,
    EpisodePeopleResult,
    EpisodeRatingsResult,
    EpisodeStatsResult,
    EpisodeTranslationItem,
    EpisodeVideoItem,
    EpisodeWatchingUser,
} from './episodes.types';

import { HttpClient } from '#core';

export class EpisodesEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get a single episode for a show.
     * GET /shows/{id}/seasons/{season}/episodes/{episode}
     */
    public async getEpisode(
        showId: string | number,
        season: number,
        episode: number,
        options?: Readonly<{ extended?: string }>
    ): Promise<EpisodeDetail> {
        return await this.client.get(
            `/shows/${showId}/seasons/${season}/episodes/${episode}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get all episode translations.
     * GET /shows/{id}/seasons/{season}/episodes/{episode}/translations/{language}
     */
    public async getTranslations(
        showId: string | number,
        season: number,
        episode: number,
        language?: string
    ): Promise<EpisodeTranslationItem[]> {
        const base = `/shows/${showId}/seasons/${season}/episodes/${episode}/translations`;
        const path = language ? `${base}/${language}` : base;
        return await this.client.get(path);
    }

    /**
     * Get all comments for an episode.
     * GET /shows/{id}/seasons/{season}/episodes/{episode}/comments/{sort}
     */
    public async getComments(
        showId: string | number,
        season: number,
        episode: number,
        sort?: EpisodeCommentSort,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<unknown[]> {
        const base = `/shows/${showId}/seasons/${season}/episodes/${episode}/comments`;
        const path = sort ? `${base}/${sort}` : base;
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get lists containing this episode.
     * GET /shows/{id}/seasons/{season}/episodes/{episode}/lists/{type}/{sort}
     */
    public async getLists(
        showId: string | number,
        season: number,
        episode: number,
        type?: EpisodeListType,
        sort?: EpisodeListSort,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<EpisodeListItem[]> {
        const base = `/shows/${showId}/seasons/${season}/episodes/${episode}/lists`;
        const path = type && sort ? `${base}/${type}/${sort}` : type ? `${base}/${type}` : base;
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get all people for an episode.
     * GET /shows/{id}/seasons/{season}/episodes/{episode}/people
     */
    public async getPeople(
        showId: string | number,
        season: number,
        episode: number,
        options?: Readonly<{ extended?: string }>
    ): Promise<EpisodePeopleResult> {
        return await this.client.get(
            `/shows/${showId}/seasons/${season}/episodes/${episode}/people`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get ratings for an episode.
     * GET /shows/{id}/seasons/{season}/episodes/{episode}/ratings
     */
    public async getRatings(
        showId: string | number,
        season: number,
        episode: number
    ): Promise<EpisodeRatingsResult> {
        return await this.client.get(
            `/shows/${showId}/seasons/${season}/episodes/${episode}/ratings`
        );
    }

    /**
     * Get stats for an episode.
     * GET /shows/{id}/seasons/{season}/episodes/{episode}/stats
     */
    public async getStats(
        showId: string | number,
        season: number,
        episode: number
    ): Promise<EpisodeStatsResult> {
        return await this.client.get(
            `/shows/${showId}/seasons/${season}/episodes/${episode}/stats`
        );
    }

    /**
     * Get users currently watching this episode.
     * GET /shows/{id}/seasons/{season}/episodes/{episode}/watching
     */
    public async getWatching(
        showId: string | number,
        season: number,
        episode: number,
        options?: Readonly<{ extended?: string }>
    ): Promise<EpisodeWatchingUser[]> {
        return await this.client.get(
            `/shows/${showId}/seasons/${season}/episodes/${episode}/watching`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get all videos for an episode.
     * GET /shows/{id}/seasons/{season}/episodes/{episode}/videos
     */
    public async getVideos(
        showId: string | number,
        season: number,
        episode: number,
        options?: Readonly<{ extended?: string }>
    ): Promise<EpisodeVideoItem[]> {
        return await this.client.get(
            `/shows/${showId}/seasons/${season}/episodes/${episode}/videos`,
            options as Record<string, unknown>
        );
    }
}
