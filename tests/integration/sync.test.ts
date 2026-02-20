import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import { TraktClient } from '../../src';

dotenv.config();

describe('TraktClient - Sync (OAuth)', () => {
    let trakt: TraktClient;

    beforeAll(() => {
        const clientId = process.env.TRAKT_CLIENT_ID;
        const accessToken = process.env.TRAKT_ACCESS_TOKEN;

        if (!clientId) {
            throw new Error(
                'TRAKT_CLIENT_ID is not set in .env — cannot run real API tests. Add it and try again.'
            );
        }

        if (!accessToken) {
            throw new Error(
                'TRAKT_ACCESS_TOKEN is not set in .env — sync tests require an OAuth access token.'
            );
        }

        trakt = new TraktClient({ clientId, accessToken });
    });

    it('gets last activities', async () => {
        const result = await trakt.sync.getLastActivities();

        expect(result).toHaveProperty('all');
        expect(result).toHaveProperty('movies');
        expect(result).toHaveProperty('shows');
        expect(result).toHaveProperty('episodes');
    }, 10000);

    it('gets playback progress', async () => {
        const result = await trakt.sync.getPlaybackProgress();

        expect(Array.isArray(result)).toBe(true);
    }, 10000);

    it('gets movie collection', async () => {
        const result = await trakt.sync.getMovieCollection();

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('movie');
            expect(result[0]).toHaveProperty('collectedAt');
        }
    }, 10000);

    it('gets show collection', async () => {
        const result = await trakt.sync.getShowCollection();

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('show');
        }
    }, 10000);

    it('gets watched movies', async () => {
        const result = await trakt.sync.getWatchedMovies();

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('movie');
            expect(result[0]).toHaveProperty('plays');
        }
    }, 10000);

    it('gets watched shows', async () => {
        const result = await trakt.sync.getWatchedShows();

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('show');
            expect(result[0]).toHaveProperty('plays');
        }
    }, 10000);

    it('gets watch history', async () => {
        const result = await trakt.sync.getHistory(undefined, undefined, { limit: 10 });

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('id');
            expect(result[0]).toHaveProperty('watchedAt');
            expect(result[0]).toHaveProperty('type');
        }
    }, 10000);

    it('gets movie watch history', async () => {
        const result = await trakt.sync.getHistory('movies', undefined, { limit: 5 });

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('movie');
        }
    }, 10000);

    it('gets ratings', async () => {
        const result = await trakt.sync.getRatings();

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('ratedAt');
            expect(result[0]).toHaveProperty('rating');
            expect(result[0]).toHaveProperty('type');
        }
    }, 10000);

    it('gets movie ratings', async () => {
        const result = await trakt.sync.getRatings('movies');

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('movie');
        }
    }, 10000);

    it('gets watchlist', async () => {
        const result = await trakt.sync.getWatchlist();

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('listedAt');
            expect(result[0]).toHaveProperty('type');
        }
    }, 10000);

    it('gets favorites', async () => {
        const result = await trakt.sync.getFavorites();

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('type');
        }
    }, 10000);
});
