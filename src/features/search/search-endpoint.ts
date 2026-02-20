import { SearchIdType, SearchResultItem, SearchType } from './search.types';

import { HttpClient } from '#core';

export class SearchEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Search by text query.
     * GET /search/{type}?query={query}
     */
    public async textSearch(
        type: SearchType,
        query: string,
        options?: Readonly<{
            extended?: string;
            page?: number;
            limit?: number;
            fields?: string;
        }>
    ): Promise<SearchResultItem[]> {
        return await this.client.get(`/search/${type}`, {
            query,
            ...options,
        } as Record<string, unknown>);
    }

    /**
     * Search by external ID.
     * GET /search/{id_type}/{id}
     */
    public async idLookup(
        idType: SearchIdType,
        id: string | number,
        options?: Readonly<{
            type?: string;
            extended?: string;
            page?: number;
            limit?: number;
        }>
    ): Promise<SearchResultItem[]> {
        return await this.client.get(`/search/${idType}/${id}`, options as Record<string, unknown>);
    }
}
