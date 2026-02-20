import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import { TraktClient } from '../../src';
import { SHOWS } from './consts/consts';

dotenv.config();

describe('TraktClient - Episodes', () => {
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

    it('gets a single episode', async () => {
        const result = await trakt.episodes.getEpisode(SHOWS.BREAKING_BAD.SLUG, 1, 1);

        expect(result).toHaveProperty('season', 1);
        expect(result).toHaveProperty('number', 1);
        expect(result).toHaveProperty('title');
        expect(result).toHaveProperty('ids');
    }, 10000);

    it('gets full episode details', async () => {
        const result = await trakt.episodes.getEpisode(SHOWS.BREAKING_BAD.SLUG, 1, 1, {
            extended: 'full',
        });

        expect(result).toHaveProperty('season', 1);
        expect(result).toHaveProperty('number', 1);
        expect(result).toHaveProperty('overview');
        expect(result).toHaveProperty('rating');
    }, 10000);

    it('gets episode ratings', async () => {
        const result = await trakt.episodes.getRatings(SHOWS.BREAKING_BAD.SLUG, 1, 1);

        expect(result).toHaveProperty('rating');
        expect(result).toHaveProperty('votes');
        expect(result).toHaveProperty('distribution');
    }, 10000);

    it('gets episode stats', async () => {
        const result = await trakt.episodes.getStats(SHOWS.BREAKING_BAD.SLUG, 1, 1);

        expect(result).toHaveProperty('watchers');
        expect(result).toHaveProperty('plays');
    }, 10000);
});
