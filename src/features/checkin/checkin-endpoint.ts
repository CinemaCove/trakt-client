import { CheckinEpisodeBody, CheckinMovieBody, CheckinResult } from './checkin.types';

import { HttpClient } from '#core';

export class CheckinEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Check into a movie.
     * POST /checkin
     * OAuth Required
     */
    public async checkinMovie(body: CheckinMovieBody): Promise<CheckinResult> {
        return await this.client.post('/checkin', body as Record<string, unknown>);
    }

    /**
     * Check into an episode.
     * POST /checkin
     * OAuth Required
     */
    public async checkinEpisode(body: CheckinEpisodeBody): Promise<CheckinResult> {
        return await this.client.post('/checkin', body as Record<string, unknown>);
    }

    /**
     * Delete any active checkins.
     * DELETE /checkin
     * OAuth Required
     */
    public async deleteCheckin(): Promise<void> {
        await this.client.delete('/checkin');
    }
}
