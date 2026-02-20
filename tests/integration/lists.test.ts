import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import { TraktClient } from '../../src';

dotenv.config();

describe('TraktClient - Lists', () => {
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

    it('gets trending lists', async () => {
        const result = await trakt.lists.getTrending({ limit: 5 });

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('likeCount');
        expect(result[0]).toHaveProperty('list');
        expect(result[0].list).toHaveProperty('name');
    }, 10000);

    it('gets popular lists', async () => {
        const result = await trakt.lists.getPopular({ limit: 5 });

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('name');
        expect(result[0]).toHaveProperty('ids');
    }, 10000);

    it('gets a single list by id', async () => {
        const popular = await trakt.lists.getPopular({ limit: 1 });
        const listId = popular[0].ids.trakt;

        const result = await trakt.lists.getList(listId);

        expect(result).toHaveProperty('name');
        expect(result).toHaveProperty('ids');
        expect(result.ids.trakt).toBe(listId);
    }, 15000);

    it('gets items in a list', async () => {
        const popular = await trakt.lists.getPopular({ limit: 1 });
        const listId = popular[0].ids.trakt;

        const result = await trakt.lists.getItems(listId, undefined, undefined, undefined, {
            limit: 5,
        });

        expect(Array.isArray(result)).toBe(true);
        if (result.length > 0) {
            expect(result[0]).toHaveProperty('type');
            expect(result[0]).toHaveProperty('rank');
        }
    }, 15000);

    it('gets users who liked a list', async () => {
        const popular = await trakt.lists.getPopular({ limit: 1 });
        const listId = popular[0].ids.trakt;

        const result = await trakt.lists.getLikes(listId, { limit: 5 });

        expect(Array.isArray(result)).toBe(true);
    }, 15000);
});
