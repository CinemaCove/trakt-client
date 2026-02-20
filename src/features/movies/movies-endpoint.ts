import {
    MovieAliasItem,
    MovieAnticipatedItem,
    MovieBoxOfficeItem,
    MovieCommentSort,
    MovieDetail,
    MovieFavoritedItem,
    MovieListItem,
    MovieListSort,
    MovieListType,
    MovieOptions,
    MoviePeopleResult,
    MoviePlayedItem,
    MovieRatingsResult,
    MovieReleaseItem,
    MovieStatsResult,
    MovieStudioItem,
    MovieTranslationItem,
    MovieTrendingItem,
    MovieUpdatedItem,
    MovieVideoItem,
    MovieWatchingUser,
    Period,
} from './movies.types';

import { HttpClient } from '#core';

export class MoviesEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get trending movies.
     * GET /movies/trending
     */
    public async getTrending(options?: MovieOptions): Promise<MovieTrendingItem[]> {
        return await this.client.get('/movies/trending', options as Record<string, unknown>);
    }

    /**
     * Get popular movies.
     * GET /movies/popular
     */
    public async getPopular(options?: MovieOptions): Promise<MovieDetail[]> {
        return await this.client.get('/movies/popular', options as Record<string, unknown>);
    }

    /**
     * Get the most favorited movies.
     * GET /movies/favorited/{period}
     */
    public async getFavorited(
        period: Period = 'weekly',
        options?: MovieOptions
    ): Promise<MovieFavoritedItem[]> {
        return await this.client.get(
            `/movies/favorited/${period}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get the most played movies.
     * GET /movies/played/{period}
     */
    public async getPlayed(
        period: Period = 'weekly',
        options?: MovieOptions
    ): Promise<MoviePlayedItem[]> {
        return await this.client.get(
            `/movies/played/${period}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get the most watched movies.
     * GET /movies/watched/{period}
     */
    public async getWatched(
        period: Period = 'weekly',
        options?: MovieOptions
    ): Promise<MoviePlayedItem[]> {
        return await this.client.get(
            `/movies/watched/${period}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get the most collected movies.
     * GET /movies/collected/{period}
     */
    public async getCollected(
        period: Period = 'weekly',
        options?: MovieOptions
    ): Promise<MoviePlayedItem[]> {
        return await this.client.get(
            `/movies/collected/${period}`,
            options as Record<string, unknown>
        );
    }

    /**
     * Get the most anticipated movies.
     * GET /movies/anticipated
     */
    public async getAnticipated(options?: MovieOptions): Promise<MovieAnticipatedItem[]> {
        return await this.client.get('/movies/anticipated', options as Record<string, unknown>);
    }

    /**
     * Get the weekend box office movies.
     * GET /movies/boxoffice
     */
    public async getBoxOffice(
        options?: Readonly<{ extended?: string }>
    ): Promise<MovieBoxOfficeItem[]> {
        return await this.client.get('/movies/boxoffice', options as Record<string, unknown>);
    }

    /**
     * Get recently updated movies.
     * GET /movies/updates/{start_date}
     */
    public async getRecentlyUpdated(
        startDate?: string,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<MovieUpdatedItem[]> {
        const path = startDate ? `/movies/updates/${startDate}` : '/movies/updates';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get recently updated movie Trakt IDs.
     * GET /movies/updates/id/{start_date}
     */
    public async getRecentlyUpdatedIds(
        startDate?: string,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<number[]> {
        const path = startDate ? `/movies/updates/id/${startDate}` : '/movies/updates/id';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get a single movie.
     * GET /movies/{id}
     */
    public async getMovie(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<MovieDetail> {
        return await this.client.get(`/movies/${id}`, options as Record<string, unknown>);
    }

    /**
     * Get all movie aliases.
     * GET /movies/{id}/aliases
     */
    public async getAliases(id: string | number): Promise<MovieAliasItem[]> {
        return await this.client.get(`/movies/${id}/aliases`);
    }

    /**
     * Get all movie releases.
     * GET /movies/{id}/releases/{country}
     */
    public async getReleases(
        id: string | number,
        country?: string
    ): Promise<MovieReleaseItem[]> {
        const path = country ? `/movies/${id}/releases/${country}` : `/movies/${id}/releases`;
        return await this.client.get(path);
    }

    /**
     * Get all movie translations.
     * GET /movies/{id}/translations/{language}
     */
    public async getTranslations(
        id: string | number,
        language?: string
    ): Promise<MovieTranslationItem[]> {
        const path = language
            ? `/movies/${id}/translations/${language}`
            : `/movies/${id}/translations`;
        return await this.client.get(path);
    }

    /**
     * Get all comments for a movie.
     * GET /movies/{id}/comments/{sort}
     */
    public async getComments(
        id: string | number,
        sort?: MovieCommentSort,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<unknown[]> {
        const path = sort ? `/movies/${id}/comments/${sort}` : `/movies/${id}/comments`;
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get lists containing this movie.
     * GET /movies/{id}/lists/{type}/{sort}
     */
    public async getLists(
        id: string | number,
        type?: MovieListType,
        sort?: MovieListSort,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<MovieListItem[]> {
        const base = `/movies/${id}/lists`;
        const path = type && sort ? `${base}/${type}/${sort}` : type ? `${base}/${type}` : base;
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get all people for a movie.
     * GET /movies/{id}/people
     */
    public async getPeople(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<MoviePeopleResult> {
        return await this.client.get(`/movies/${id}/people`, options as Record<string, unknown>);
    }

    /**
     * Get ratings for a movie.
     * GET /movies/{id}/ratings
     */
    public async getRatings(id: string | number): Promise<MovieRatingsResult> {
        return await this.client.get(`/movies/${id}/ratings`);
    }

    /**
     * Get related movies.
     * GET /movies/{id}/related
     */
    public async getRelated(
        id: string | number,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<MovieDetail[]> {
        return await this.client.get(`/movies/${id}/related`, options as Record<string, unknown>);
    }

    /**
     * Get stats for a movie.
     * GET /movies/{id}/stats
     */
    public async getStats(id: string | number): Promise<MovieStatsResult> {
        return await this.client.get(`/movies/${id}/stats`);
    }

    /**
     * Get studios for a movie.
     * GET /movies/{id}/studios
     */
    public async getStudios(id: string | number): Promise<MovieStudioItem[]> {
        return await this.client.get(`/movies/${id}/studios`);
    }

    /**
     * Get users currently watching this movie.
     * GET /movies/{id}/watching
     */
    public async getWatching(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<MovieWatchingUser[]> {
        return await this.client.get(`/movies/${id}/watching`, options as Record<string, unknown>);
    }

    /**
     * Get all videos for a movie.
     * GET /movies/{id}/videos
     */
    public async getVideos(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<MovieVideoItem[]> {
        return await this.client.get(`/movies/${id}/videos`, options as Record<string, unknown>);
    }

    /**
     * Refresh movie metadata.
     * POST /movies/{id}/refresh
     */
    public async refresh(id: string | number): Promise<void> {
        await this.client.post(`/movies/${id}/refresh`);
    }
}
