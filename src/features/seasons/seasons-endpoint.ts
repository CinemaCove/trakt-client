import {
    SeasonCommentSort,
    SeasonDetail,
    SeasonListItem,
    SeasonListSort,
    SeasonListType,
    SeasonPeopleResult,
    SeasonRatingsResult,
    SeasonStatsResult,
    SeasonTranslationItem,
    SeasonVideoItem,
    SeasonWatchingUser,
} from './seasons.types';

import { TraktEpisode } from '../../shared';

import { HttpClient } from '#core';

export class SeasonsEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get all seasons for a show.
     * GET /shows/{id}/seasons
     */
    public async getSeasons(
        showId: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<SeasonDetail[]> {
        return await this.client.get(
            `/shows/${showId}/seasons`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get single season details.
     * GET /shows/{id}/seasons/{season}/info
     */
    public async getSeasonInfo(
        showId: string | number,
        season: number,
        options?: Readonly<{ extended?: string }>
    ): Promise<SeasonDetail> {
        return await this.client.get(
            `/shows/${showId}/seasons/${season}/info`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get all episodes for a season.
     * GET /shows/{id}/seasons/{season}
     */
    public async getEpisodes(
        showId: string | number,
        season: number,
        options?: Readonly<{ extended?: string; translations?: string }>
    ): Promise<TraktEpisode[]> {
        return await this.client.get(
            `/shows/${showId}/seasons/${season}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get all season translations.
     * GET /shows/{id}/seasons/{season}/translations/{language}
     */
    public async getTranslations(
        showId: string | number,
        season: number,
        language?: string
    ): Promise<SeasonTranslationItem[]> {
        const path = language
            ? `/shows/${showId}/seasons/${season}/translations/${language}`
            : `/shows/${showId}/seasons/${season}/translations`;
        return await this.client.get(path);
    }

    /**
     * Get all comments for a season.
     * GET /shows/{id}/seasons/{season}/comments/{sort}
     */
    public async getComments(
        showId: string | number,
        season: number,
        sort?: SeasonCommentSort,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<unknown[]> {
        const path = sort
            ? `/shows/${showId}/seasons/${season}/comments/${sort}`
            : `/shows/${showId}/seasons/${season}/comments`;
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get lists containing this season.
     * GET /shows/{id}/seasons/{season}/lists/{type}/{sort}
     */
    public async getLists(
        showId: string | number,
        season: number,
        type?: SeasonListType,
        sort?: SeasonListSort,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<SeasonListItem[]> {
        const base = `/shows/${showId}/seasons/${season}/lists`;
        const path = type && sort ? `${base}/${type}/${sort}` : type ? `${base}/${type}` : base;
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get all people for a season.
     * GET /shows/{id}/seasons/{season}/people
     */
    public async getPeople(
        showId: string | number,
        season: number,
        options?: Readonly<{ extended?: string }>
    ): Promise<SeasonPeopleResult> {
        return await this.client.get(
            `/shows/${showId}/seasons/${season}/people`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get ratings for a season.
     * GET /shows/{id}/seasons/{season}/ratings
     */
    public async getRatings(
        showId: string | number,
        season: number
    ): Promise<SeasonRatingsResult> {
        return await this.client.get(`/shows/${showId}/seasons/${season}/ratings`);
    }

    /**
     * Get stats for a season.
     * GET /shows/{id}/seasons/{season}/stats
     */
    public async getStats(showId: string | number, season: number): Promise<SeasonStatsResult> {
        return await this.client.get(`/shows/${showId}/seasons/${season}/stats`);
    }

    /**
     * Get users currently watching this season.
     * GET /shows/{id}/seasons/{season}/watching
     */
    public async getWatching(
        showId: string | number,
        season: number,
        options?: Readonly<{ extended?: string }>
    ): Promise<SeasonWatchingUser[]> {
        return await this.client.get(
            `/shows/${showId}/seasons/${season}/watching`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get all videos for a season.
     * GET /shows/{id}/seasons/{season}/videos
     */
    public async getVideos(
        showId: string | number,
        season: number,
        options?: Readonly<{ extended?: string }>
    ): Promise<SeasonVideoItem[]> {
        return await this.client.get(
            `/shows/${showId}/seasons/${season}/videos`,
            options as Record<string, unknown>
        );
    }
}
