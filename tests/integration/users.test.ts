import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import { TraktClient } from '../../src';

dotenv.config();

describe('TraktClient - Users (OAuth)', () => {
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
                'TRAKT_ACCESS_TOKEN is not set in .env — user tests require an OAuth access token.'
            );
        }

        trakt = new TraktClient({ clientId, accessToken });
    });

    it('gets current user settings', async () => {
        const result = await trakt.users.getSettings();

        expect(result).toHaveProperty('user');
        expect(result.user).toHaveProperty('username');
        expect(result).toHaveProperty('account');
    }, 10000);

    it('gets current user profile', async () => {
        const result = await trakt.users.getProfile('me');

        expect(result).toHaveProperty('username');
        expect(result).toHaveProperty('ids');
    }, 10000);

    it('gets current user movie collection', async () => {
        const result = await trakt.users.getMovieCollection('me');

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('movie');
            expect(result[0]).toHaveProperty('collectedAt');
        }
    }, 10000);

    it('gets current user show collection', async () => {
        const result = await trakt.users.getShowCollection('me');

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('show');
        }
    }, 10000);

    it('gets current user personal lists', async () => {
        const result = await trakt.users.getLists('me');

        expect(Array.isArray(result)).toBe(true);
    }, 10000);

    it('gets current user watched movies', async () => {
        const result = await trakt.users.getWatchedMovies('me');

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('movie');
            expect(result[0]).toHaveProperty('plays');
        }
    }, 10000);

    it('gets current user watched shows', async () => {
        const result = await trakt.users.getWatchedShows('me');

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('show');
            expect(result[0]).toHaveProperty('plays');
        }
    }, 10000);

    it('gets current user ratings', async () => {
        const result = await trakt.users.getRatings('me');

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('ratedAt');
            expect(result[0]).toHaveProperty('rating');
            expect(result[0]).toHaveProperty('type');
        }
    }, 10000);

    it('gets current user watchlist', async () => {
        const result = await trakt.users.getWatchlist('me');

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('listedAt');
            expect(result[0]).toHaveProperty('type');
        }
    }, 10000);

    it('gets current user hidden items', async () => {
        const result = await trakt.users.getHiddenItems('progress_watched', { limit: 5 });

        expect(Array.isArray(result)).toBe(true);
    }, 10000);

    it('gets current user comments', async () => {
        const result = await trakt.users.getComments('me', 'all', 'all', { limit: 5 });

        expect(Array.isArray(result)).toBe(true);
    }, 10000);

    it('gets current user followers', async () => {
        const result = await trakt.users.getFollowers('me');

        expect(Array.isArray(result)).toBe(true);
    }, 10000);

    it('gets current user following', async () => {
        const result = await trakt.users.getFollowing('me');

        expect(Array.isArray(result)).toBe(true);
    }, 10000);
});
