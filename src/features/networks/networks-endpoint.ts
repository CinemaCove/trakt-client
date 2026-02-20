import { NetworkItem } from './networks.types';

import { HttpClient } from '#core';

export class NetworksEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get a list of all TV networks.
     * GET /networks
     */
    public async getNetworks(): Promise<NetworkItem[]> {
        return await this.client.get('/networks');
    }
}
