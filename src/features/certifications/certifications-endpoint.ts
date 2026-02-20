import { CertificationsResult } from './certifications.types';

import { HttpClient } from '#core';

export class CertificationsEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get all movie certifications.
     * GET /certifications/movies
     */
    public async getMovieCertifications(): Promise<CertificationsResult> {
        return await this.client.get('/certifications/movies');
    }

    /**
     * Get all show certifications.
     * GET /certifications/shows
     */
    public async getShowCertifications(): Promise<CertificationsResult> {
        return await this.client.get('/certifications/shows');
    }
}
