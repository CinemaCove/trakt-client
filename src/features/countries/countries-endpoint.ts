import { CountryItem } from './countries.types';

import { HttpClient } from '#core';

export class CountriesEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get a list of all countries for movies.
     * GET /countries/movies
     */
    public async getMovieCountries(): Promise<CountryItem[]> {
        return await this.client.get('/countries/movies');
    }

    /**
     * Get a list of all countries for shows.
     * GET /countries/shows
     */
    public async getShowCountries(): Promise<CountryItem[]> {
        return await this.client.get('/countries/shows');
    }
}
