import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import { TraktClient } from '../../src';

dotenv.config();

describe('TraktClient - Certifications', () => {
    let trakt: TraktClient;

    beforeAll(() => {
        const clientId = process.env.TRAKT_CLIENT_ID;

        if (!clientId) {
            throw new Error(
                'TRAKT_CLIENT_ID is not set in .env — cannot run real API tests. Add it and try again.'
            );
        }

        trakt = new TraktClient({ clientId });
    });

    it('gets movie certifications', async () => {
        const result = await trakt.certifications.getMovieCertifications();

        expect(result).toHaveProperty('us');
        expect(Array.isArray(result.us)).toBe(true);
        expect(result.us.length).toBeGreaterThan(0);
        expect(result.us[0]).toHaveProperty('name');
        expect(result.us[0]).toHaveProperty('slug');
    }, 10000);

    it('gets show certifications', async () => {
        const result = await trakt.certifications.getShowCertifications();

        expect(result).toHaveProperty('us');
        expect(Array.isArray(result.us)).toBe(true);
    }, 10000);
});
