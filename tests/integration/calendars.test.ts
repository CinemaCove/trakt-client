import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import { TraktClient } from '../../src';

dotenv.config();

describe('TraktClient - Calendars (public)', () => {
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

    it('gets all shows for a date range', async () => {
        const result = await trakt.calendars.getAllShows('2024-01-08', 3);

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('firstAired');
        expect(result[0]).toHaveProperty('show');
        expect(result[0]).toHaveProperty('episode');
    }, 10000);

    it('gets all new show premieres for a date range', async () => {
        const result = await trakt.calendars.getAllNewShows('2024-01-08', 7);

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('firstAired');
            expect(result[0]).toHaveProperty('show');
        }
    }, 10000);

    it('gets all movies for a date range', async () => {
        const result = await trakt.calendars.getAllMovies('2024-01-08', 7);

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('released');
        expect(result[0]).toHaveProperty('movie');
    }, 10000);

    it('gets all DVD releases for a date range', async () => {
        const result = await trakt.calendars.getAllDvd('2024-01-08', 7);

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('released');
            expect(result[0]).toHaveProperty('movie');
        }
    }, 10000);
});
