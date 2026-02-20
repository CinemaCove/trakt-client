import {
    ScrobbleEpisodeBody,
    ScrobbleMovieBody,
    ScrobbleResult,
} from './scrobble.types';

import { HttpClient } from '#core';

export class ScrobbleEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Start watching a movie in a media center.
     * POST /scrobble/start
     * OAuth Required
     */
    public async startMovie(body: ScrobbleMovieBody): Promise<ScrobbleResult> {
        return await this.client.post('/scrobble/start', body as Record<string, unknown>);
    }

    /**
     * Start watching an episode in a media center.
     * POST /scrobble/start
     * OAuth Required
     */
    public async startEpisode(body: ScrobbleEpisodeBody): Promise<ScrobbleResult> {
        return await this.client.post('/scrobble/start', body as Record<string, unknown>);
    }

    /**
     * Stop or finish watching a movie. If progress < 80%, creates a pause instead.
     * POST /scrobble/stop
     * OAuth Required
     */
    public async stopMovie(body: ScrobbleMovieBody): Promise<ScrobbleResult> {
        return await this.client.post('/scrobble/stop', body as Record<string, unknown>);
    }

    /**
     * Stop or finish watching an episode. If progress < 80%, creates a pause instead.
     * POST /scrobble/stop
     * OAuth Required
     */
    public async stopEpisode(body: ScrobbleEpisodeBody): Promise<ScrobbleResult> {
        return await this.client.post('/scrobble/stop', body as Record<string, unknown>);
    }
}
