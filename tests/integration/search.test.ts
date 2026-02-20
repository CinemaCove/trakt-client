import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import { TraktClient } from '../../src';
import { MOVIES, SHOWS } from './consts/consts';

dotenv.config();

describe('TraktClient - Search', () => {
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

    it('searches movies by text', async () => {
        const result = await trakt.search.textSearch('movie', 'batman begins', { limit: 5 });

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('type', 'movie');
        expect(result[0]).toHaveProperty('score');
        expect(result[0]).toHaveProperty('movie');
    }, 10000);

    it('searches shows by text', async () => {
        const result = await trakt.search.textSearch('show', 'breaking bad', { limit: 5 });

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('type', 'show');
    }, 10000);

    it('looks up by IMDB ID', async () => {
        const result = await trakt.search.idLookup('imdb', MOVIES.BATMAN_BEGINS.IMDB_ID);

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('movie');
        expect(result[0].movie?.ids.imdb).toBe(MOVIES.BATMAN_BEGINS.IMDB_ID);
    }, 10000);

    it('looks up by IMDB ID for shows', async () => {
        const result = await trakt.search.idLookup('imdb', SHOWS.BREAKING_BAD.IMDB_ID);

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
    }, 10000);
});
