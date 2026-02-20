import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import { TraktClient } from '../../src';
import { PEOPLE } from './consts/consts';

dotenv.config();

describe('TraktClient - People', () => {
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

    it('gets a single person', async () => {
        const result = await trakt.people.getPerson(PEOPLE.BRYAN_CRANSTON.SLUG);

        expect(result).toHaveProperty('name', PEOPLE.BRYAN_CRANSTON.NAME);
        expect(result.ids).toHaveProperty('imdb', PEOPLE.BRYAN_CRANSTON.IMDB_ID);
    }, 10000);

    it('gets full person details', async () => {
        const result = await trakt.people.getPerson(PEOPLE.BRYAN_CRANSTON.SLUG, {
            extended: 'full',
        });

        expect(result).toHaveProperty('name');
        expect(result).toHaveProperty('biography');
        expect(result).toHaveProperty('birthday');
    }, 10000);

    it('gets person movie credits', async () => {
        const result = await trakt.people.getMovieCredits(PEOPLE.BRYAN_CRANSTON.SLUG);

        expect(result).toHaveProperty('cast');
        expect(Array.isArray(result.cast)).toBe(true);
    }, 10000);

    it('gets person show credits', async () => {
        const result = await trakt.people.getShowCredits(PEOPLE.BRYAN_CRANSTON.SLUG);

        expect(result).toHaveProperty('cast');
        expect(Array.isArray(result.cast)).toBe(true);
        expect(result.cast!.length).toBeGreaterThan(0);
    }, 10000);
});
