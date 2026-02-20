import {
    AddNoteEpisodeBody,
    AddNoteMovieBody,
    AddNoteShowBody,
    NoteAttachedItem,
    NoteItem,
    NotePrivacy,
} from './notes.types';

import { HttpClient } from '#core';

export class NotesEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Add a note to a movie.
     * POST /notes
     * OAuth Required
     */
    public async addMovieNote(body: AddNoteMovieBody): Promise<NoteItem> {
        return await this.client.post('/notes', body as Record<string, unknown>);
    }

    /**
     * Add a note to a show.
     * POST /notes
     * OAuth Required
     */
    public async addShowNote(body: AddNoteShowBody): Promise<NoteItem> {
        return await this.client.post('/notes', body as Record<string, unknown>);
    }

    /**
     * Add a note to an episode.
     * POST /notes
     * OAuth Required
     */
    public async addEpisodeNote(body: AddNoteEpisodeBody): Promise<NoteItem> {
        return await this.client.post('/notes', body as Record<string, unknown>);
    }

    /**
     * Get a single note.
     * GET /notes/{id}
     * OAuth Required
     */
    public async getNote(id: number): Promise<NoteItem> {
        return await this.client.get(`/notes/${id}`);
    }

    /**
     * Update a note.
     * PUT /notes/{id}
     * OAuth Required
     */
    public async updateNote(
        id: number,
        body: Readonly<{ notes: string; privacy?: NotePrivacy; spoiler?: boolean }>
    ): Promise<NoteItem> {
        return await this.client.put(`/notes/${id}`, body as Record<string, unknown>);
    }

    /**
     * Delete a note.
     * DELETE /notes/{id}
     * OAuth Required
     */
    public async deleteNote(id: number): Promise<void> {
        await this.client.delete(`/notes/${id}`);
    }

    /**
     * Get the item attached to a note.
     * GET /notes/{id}/item
     * OAuth Required
     */
    public async getAttachedItem(id: number): Promise<NoteAttachedItem> {
        return await this.client.get(`/notes/${id}/item`);
    }
}
