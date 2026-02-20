import { describe, it, expect, beforeAll } from 'vitest';
import dotenv from 'dotenv';
import { TraktClient } from '../../src';

dotenv.config();

describe('TraktClient - Comments', () => {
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

    it('gets trending comments for movies', async () => {
        const result = await trakt.comments.getTrending('all', 'movies', { limit: 5 });

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('type');
        expect(result[0]).toHaveProperty('comment');
        expect(result[0].comment).toHaveProperty('id');
        expect(result[0].comment).toHaveProperty('comment');
    }, 10000);

    it('gets recent comments for shows', async () => {
        const result = await trakt.comments.getRecent('all', 'shows', { limit: 5 });

        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBeGreaterThan(0);
        expect(result[0]).toHaveProperty('comment');
    }, 10000);

    it('gets a single comment by id', async () => {
        const trending = await trakt.comments.getTrending('all', 'movies', { limit: 1 });
        const commentId = trending[0].comment.id;

        const result = await trakt.comments.getComment(commentId);

        expect(result).toHaveProperty('id', commentId);
        expect(result).toHaveProperty('comment');
        expect(result).toHaveProperty('user');
    }, 15000);

    it('gets the attached item for a comment', async () => {
        const trending = await trakt.comments.getTrending('all', 'movies', { limit: 1 });
        const commentId = trending[0].comment.id;

        const result = await trakt.comments.getAttachedItem(commentId);

        expect(result).toHaveProperty('type');
        expect(result.type).toBe('movie');
        expect(result).toHaveProperty('movie');
    }, 15000);

    it('gets replies for a comment', async () => {
        const trending = await trakt.comments.getTrending('all', 'movies', { limit: 5 });
        // find a comment with replies
        const withReplies = trending.find(t => t.comment.replies > 0);

        if (withReplies) {
            const result = await trakt.comments.getReplies(withReplies.comment.id, { limit: 5 });
            expect(Array.isArray(result)).toBe(true);
        } else {
            // no comments with replies in sample — just verify the call succeeds
            const result = await trakt.comments.getReplies(trending[0].comment.id);
            expect(Array.isArray(result)).toBe(true);
        }
    }, 15000);
});
