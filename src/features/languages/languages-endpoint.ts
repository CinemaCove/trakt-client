import { LanguageItem } from './languages.types';

import { HttpClient } from '#core';

export class LanguagesEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get a list of all languages for movies.
     * GET /languages/movies
     */
    public async getMovieLanguages(): Promise<LanguageItem[]> {
        return await this.client.get('/languages/movies');
    }

    /**
     * Get a list of all languages for shows.
     * GET /languages/shows
     */
    public async getShowLanguages(): Promise<LanguageItem[]> {
        return await this.client.get('/languages/shows');
    }
}
