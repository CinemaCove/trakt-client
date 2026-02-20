import {
    PersonDetail,
    PersonListItem,
    PersonListSort,
    PersonListType,
    PersonMovieCreditsResult,
    PersonShowCreditsResult,
    PersonUpdatedItem,
} from './people.types';

import { HttpClient } from '#core';

export class PeopleEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get recently updated people.
     * GET /people/updates/{start_date}
     */
    public async getRecentlyUpdated(
        startDate?: string,
        options?: Readonly<{ extended?: string; page?: number; limit?: number }>
    ): Promise<PersonUpdatedItem[]> {
        const path = startDate ? `/people/updates/${startDate}` : '/people/updates';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get recently updated person Trakt IDs.
     * GET /people/updates/id/{start_date}
     */
    public async getRecentlyUpdatedIds(
        startDate?: string,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<number[]> {
        const path = startDate ? `/people/updates/id/${startDate}` : '/people/updates/id';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get a single person.
     * GET /people/{id}
     */
    public async getPerson(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<PersonDetail> {
        return await this.client.get(`/people/${id}`, options as Record<string, unknown>);
    }

    /**
     * Get movie credits for a person.
     * GET /people/{id}/movies
     */
    public async getMovieCredits(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<PersonMovieCreditsResult> {
        return await this.client.get(`/people/${id}/movies`, options as Record<string, unknown>);
    }

    /**
     * Get show credits for a person.
     * GET /people/{id}/shows
     */
    public async getShowCredits(
        id: string | number,
        options?: Readonly<{ extended?: string }>
    ): Promise<PersonShowCreditsResult> {
        return await this.client.get(`/people/${id}/shows`, options as Record<string, unknown>);
    }

    /**
     * Get lists containing this person.
     * GET /people/{id}/lists/{type}/{sort}
     */
    public async getLists(
        id: string | number,
        type?: PersonListType,
        sort?: PersonListSort,
        options?: Readonly<{ page?: number; limit?: number }>
    ): Promise<PersonListItem[]> {
        const base = `/people/${id}/lists`;
        const path = type && sort ? `${base}/${type}/${sort}` : type ? `${base}/${type}` : base;
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Refresh person metadata.
     * POST /people/{id}/refresh
     */
    public async refresh(id: string | number): Promise<void> {
        await this.client.post(`/people/${id}/refresh`);
    }
}
