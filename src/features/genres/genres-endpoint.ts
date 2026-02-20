import { GenreItem } from './genres.types';

import { HttpClient } from '#core';

export class GenresEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get a list of all genres for movies.
     * GET /genres/movies
     */
    public async getMovieGenres(
        options?: Readonly<{ extended?: 'subgenres' }>
    ): Promise<GenreItem[]> {
        return await this.client.get('/genres/movies', options as Record<string, unknown>);
    }

    /**
     * Get a list of all genres for shows.
     * GET /genres/shows
     */
    public async getShowGenres(
        options?: Readonly<{ extended?: 'subgenres' }>
    ): Promise<GenreItem[]> {
        return await this.client.get('/genres/shows', options as Record<string, unknown>);
    }
}
