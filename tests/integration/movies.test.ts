import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import { TraktClient } from '../../src';
import { MOVIES } from './consts/consts';

dotenv.config();

describe('TraktClient - Movies', () => {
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

    it('gets trending movies', async () => {
        const result = await trakt.movies.getTrending({ limit: 5 });

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('watchers');
        expect(result[0]).toHaveProperty('movie');
        expect(result[0].movie).toHaveProperty('title');
        expect(result[0].movie).toHaveProperty('year');
        expect(result[0].movie).toHaveProperty('ids');
    }, 10000);

    it('gets popular movies', async () => {
        const result = await trakt.movies.getPopular({ limit: 5 });

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('title');
        expect(result[0]).toHaveProperty('year');
        expect(result[0]).toHaveProperty('ids');
    }, 10000);

    it('gets a single movie', async () => {
        const result = await trakt.movies.getMovie(MOVIES.BATMAN_BEGINS.SLUG);

        expect(result).toHaveProperty('title', MOVIES.BATMAN_BEGINS.TITLE);
        expect(result).toHaveProperty('year', MOVIES.BATMAN_BEGINS.YEAR);
        expect(result.ids).toHaveProperty('imdb', MOVIES.BATMAN_BEGINS.IMDB_ID);
    }, 10000);

    it('gets full movie details', async () => {
        const result = await trakt.movies.getMovie(MOVIES.BATMAN_BEGINS.SLUG, {
            extended: 'full',
        });

        expect(result).toHaveProperty('title');
        expect(result).toHaveProperty('overview');
        expect(result).toHaveProperty('runtime');
        expect(result).toHaveProperty('rating');
    }, 10000);

    it('gets movie aliases', async () => {
        const result = await trakt.movies.getAliases(MOVIES.BATMAN_BEGINS.SLUG);

        expect(Array.isArray(result)).toBe(true);
    }, 10000);

    it('gets movie translations', async () => {
        const result = await trakt.movies.getTranslations(MOVIES.BATMAN_BEGINS.SLUG, 'pt');

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('title');
            expect(result[0]).toHaveProperty('language');
        }
    }, 10000);

    it('gets movie ratings', async () => {
        const result = await trakt.movies.getRatings(MOVIES.BATMAN_BEGINS.SLUG);

        expect(result).toHaveProperty('rating');
        expect(result).toHaveProperty('votes');
        expect(result).toHaveProperty('distribution');
    }, 10000);

    it('gets movie stats', async () => {
        const result = await trakt.movies.getStats(MOVIES.BATMAN_BEGINS.SLUG);

        expect(result).toHaveProperty('watchers');
        expect(result).toHaveProperty('plays');
        expect(result).toHaveProperty('collectors');
    }, 10000);

    it('gets movie people', async () => {
        const result = await trakt.movies.getPeople(MOVIES.BATMAN_BEGINS.SLUG);

        expect(result).toHaveProperty('cast');
        expect(Array.isArray(result.cast)).toBe(true);
        expect(result.cast.length).toBeGreaterThan(0);
        expect(result.cast[0]).toHaveProperty('characters');
        expect(result.cast[0]).toHaveProperty('person');
    }, 10000);

    it('gets related movies', async () => {
        const result = await trakt.movies.getRelated(MOVIES.BATMAN_BEGINS.SLUG, { limit: 5 });

        expect(Array.isArray(result)).toBe(true);
    }, 10000);

    it('gets movies watched right now', async () => {
        const result = await trakt.movies.getWatching(MOVIES.BATMAN_BEGINS.SLUG);

        expect(Array.isArray(result)).toBe(true);
    }, 10000);
});
