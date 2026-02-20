import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import { TraktClient } from '../../src';
import { SHOWS } from './consts/consts';

dotenv.config();

describe('TraktClient - Shows', () => {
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

    it('gets trending shows', async () => {
        const result = await trakt.shows.getTrending({ limit: 5 });

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('watchers');
        expect(result[0]).toHaveProperty('show');
        expect(result[0].show).toHaveProperty('title');
    }, 10000);

    it('gets popular shows', async () => {
        const result = await trakt.shows.getPopular({ limit: 5 });

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('title');
    }, 10000);

    it('gets a single show', async () => {
        const result = await trakt.shows.getShow(SHOWS.BREAKING_BAD.SLUG);

        expect(result).toHaveProperty('title', SHOWS.BREAKING_BAD.TITLE);
        expect(result).toHaveProperty('year', SHOWS.BREAKING_BAD.YEAR);
        expect(result.ids).toHaveProperty('imdb', SHOWS.BREAKING_BAD.IMDB_ID);
    }, 10000);

    it('gets full show details', async () => {
        const result = await trakt.shows.getShow(SHOWS.BREAKING_BAD.SLUG, { extended: 'full' });

        expect(result).toHaveProperty('title');
        expect(result).toHaveProperty('overview');
        expect(result).toHaveProperty('runtime');
        expect(result).toHaveProperty('rating');
        expect(result).toHaveProperty('status');
    }, 10000);

    it('gets show aliases', async () => {
        const result = await trakt.shows.getAliases(SHOWS.BREAKING_BAD.SLUG);

        expect(Array.isArray(result)).toBe(true);
    }, 10000);

    it('gets show ratings', async () => {
        const result = await trakt.shows.getRatings(SHOWS.BREAKING_BAD.SLUG);

        expect(result).toHaveProperty('rating');
        expect(result).toHaveProperty('votes');
        expect(result).toHaveProperty('distribution');
    }, 10000);

    it('gets show stats', async () => {
        const result = await trakt.shows.getStats(SHOWS.BREAKING_BAD.SLUG);

        expect(result).toHaveProperty('watchers');
        expect(result).toHaveProperty('plays');
        expect(result).toHaveProperty('collectors');
    }, 10000);

    it('gets show people', async () => {
        const result = await trakt.shows.getPeople(SHOWS.BREAKING_BAD.SLUG);

        expect(result).toHaveProperty('cast');
        expect(Array.isArray(result.cast)).toBe(true);
    }, 10000);

    it('gets related shows', async () => {
        const result = await trakt.shows.getRelated(SHOWS.BREAKING_BAD.SLUG, { limit: 5 });

        expect(Array.isArray(result)).toBe(true);
    }, 10000);
});
