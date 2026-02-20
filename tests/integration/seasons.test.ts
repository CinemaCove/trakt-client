import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import { TraktClient } from '../../src';
import { SHOWS } from './consts/consts';

dotenv.config();

describe('TraktClient - Seasons', () => {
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

    it('gets all seasons for a show', async () => {
        const result = await trakt.seasons.getSeasons(SHOWS.BREAKING_BAD.SLUG);

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('number');
        expect(result[0]).toHaveProperty('ids');
    }, 10000);

    it('gets episodes for a season', async () => {
        const result = await trakt.seasons.getEpisodes(SHOWS.BREAKING_BAD.SLUG, 1);

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('season', 1);
        expect(result[0]).toHaveProperty('number');
        expect(result[0]).toHaveProperty('title');
    }, 10000);

    it('gets season ratings', async () => {
        const result = await trakt.seasons.getRatings(SHOWS.BREAKING_BAD.SLUG, 1);

        expect(result).toHaveProperty('rating');
        expect(result).toHaveProperty('votes');
        expect(result).toHaveProperty('distribution');
    }, 10000);

    it('gets season stats', async () => {
        const result = await trakt.seasons.getStats(SHOWS.BREAKING_BAD.SLUG, 1);

        expect(result).toHaveProperty('watchers');
        expect(result).toHaveProperty('plays');
    }, 10000);
});
