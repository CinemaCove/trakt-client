import { RecommendationMovie, RecommendationShow } from './recommendations.types';

import { HttpClient } from '#core';

export class RecommendationsEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get personalized movie recommendations.
     * GET /recommendations/movies
     * OAuth Required
     */
    public async getMovies(
        options?: Readonly<{
            extended?: string;
            ignoreCollected?: boolean;
            ignoreWatchlisted?: boolean;
            page?: number;
            limit?: number;
        }>
    ): Promise<RecommendationMovie[]> {
        return await this.client.get('/recommendations/movies', options as Record<string, unknown>);
    }

    /**
     * Hide a movie recommendation.
     * DELETE /recommendations/movies/{id}
     * OAuth Required
     */
    public async hideMovie(id: string | number): Promise<void> {
        await this.client.delete(`/recommendations/movies/${id}`);
    }

    /**
     * Get personalized show recommendations.
     * GET /recommendations/shows
     * OAuth Required
     */
    public async getShows(
        options?: Readonly<{
            extended?: string;
            ignoreCollected?: boolean;
            ignoreWatchlisted?: boolean;
            page?: number;
            limit?: number;
        }>
    ): Promise<RecommendationShow[]> {
        return await this.client.get('/recommendations/shows', options as Record<string, unknown>);
    }

    /**
     * Hide a show recommendation.
     * DELETE /recommendations/shows/{id}
     * OAuth Required
     */
    public async hideShow(id: string | number): Promise<void> {
        await this.client.delete(`/recommendations/shows/${id}`);
    }
}
