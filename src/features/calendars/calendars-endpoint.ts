import { CalendarMovieEntry, CalendarOptions, CalendarShowEntry } from './calendars.types';

import { HttpClient } from '#core';

export class CalendarsEndpoint {
    public constructor(private readonly client: HttpClient) {}

    /**
     * Get user's personal show calendar.
     * GET /calendars/my/shows/{start_date}/{days}
     * OAuth Required
     */
    public async getMyShows(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarShowEntry[]> {
        const path =
            startDate && days
                ? `/calendars/my/shows/${startDate}/${days}`
                : startDate
                  ? `/calendars/my/shows/${startDate}`
                  : '/calendars/my/shows';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get new show premieres from user's calendar.
     * GET /calendars/my/shows/new/{start_date}/{days}
     * OAuth Required
     */
    public async getMyNewShows(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarShowEntry[]> {
        const path =
            startDate && days
                ? `/calendars/my/shows/new/${startDate}/${days}`
                : startDate
                  ? `/calendars/my/shows/new/${startDate}`
                  : '/calendars/my/shows/new';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get season premieres from user's calendar.
     * GET /calendars/my/shows/premieres/{start_date}/{days}
     * OAuth Required
     */
    public async getMySeasonPremieres(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarShowEntry[]> {
        const path =
            startDate && days
                ? `/calendars/my/shows/premieres/${startDate}/${days}`
                : startDate
                  ? `/calendars/my/shows/premieres/${startDate}`
                  : '/calendars/my/shows/premieres';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get show finales from user's calendar.
     * GET /calendars/my/shows/finales/{start_date}/{days}
     * OAuth Required
     */
    public async getMyFinales(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarShowEntry[]> {
        const path =
            startDate && days
                ? `/calendars/my/shows/finales/${startDate}/${days}`
                : startDate
                  ? `/calendars/my/shows/finales/${startDate}`
                  : '/calendars/my/shows/finales';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get user's personal movie calendar.
     * GET /calendars/my/movies/{start_date}/{days}
     * OAuth Required
     */
    public async getMyMovies(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarMovieEntry[]> {
        const path =
            startDate && days
                ? `/calendars/my/movies/${startDate}/${days}`
                : startDate
                  ? `/calendars/my/movies/${startDate}`
                  : '/calendars/my/movies';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get streaming releases from user's calendar.
     * GET /calendars/my/streaming/{start_date}/{days}
     * OAuth Required
     */
    public async getMyStreaming(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarMovieEntry[]> {
        const path =
            startDate && days
                ? `/calendars/my/streaming/${startDate}/${days}`
                : startDate
                  ? `/calendars/my/streaming/${startDate}`
                  : '/calendars/my/streaming';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get DVD releases from user's calendar.
     * GET /calendars/my/dvd/{start_date}/{days}
     * OAuth Required
     */
    public async getMyDvd(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarMovieEntry[]> {
        const path =
            startDate && days
                ? `/calendars/my/dvd/${startDate}/${days}`
                : startDate
                  ? `/calendars/my/dvd/${startDate}`
                  : '/calendars/my/dvd';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get all shows airing during time period.
     * GET /calendars/all/shows/{start_date}/{days}
     */
    public async getAllShows(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarShowEntry[]> {
        const path =
            startDate && days
                ? `/calendars/all/shows/${startDate}/${days}`
                : startDate
                  ? `/calendars/all/shows/${startDate}`
                  : '/calendars/all/shows';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get all new show premieres airing during time period.
     * GET /calendars/all/shows/new/{start_date}/{days}
     */
    public async getAllNewShows(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarShowEntry[]> {
        const path =
            startDate && days
                ? `/calendars/all/shows/new/${startDate}/${days}`
                : startDate
                  ? `/calendars/all/shows/new/${startDate}`
                  : '/calendars/all/shows/new';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get all season premieres airing during time period.
     * GET /calendars/all/shows/premieres/{start_date}/{days}
     */
    public async getAllSeasonPremieres(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarShowEntry[]> {
        const path =
            startDate && days
                ? `/calendars/all/shows/premieres/${startDate}/${days}`
                : startDate
                  ? `/calendars/all/shows/premieres/${startDate}`
                  : '/calendars/all/shows/premieres';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get all show finales airing during time period.
     * GET /calendars/all/shows/finales/{start_date}/{days}
     */
    public async getAllFinales(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarShowEntry[]> {
        const path =
            startDate && days
                ? `/calendars/all/shows/finales/${startDate}/${days}`
                : startDate
                  ? `/calendars/all/shows/finales/${startDate}`
                  : '/calendars/all/shows/finales';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get all movies releasing during time period.
     * GET /calendars/all/movies/{start_date}/{days}
     */
    public async getAllMovies(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarMovieEntry[]> {
        const path =
            startDate && days
                ? `/calendars/all/movies/${startDate}/${days}`
                : startDate
                  ? `/calendars/all/movies/${startDate}`
                  : '/calendars/all/movies';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get all streaming releases during time period.
     * GET /calendars/all/streaming/{start_date}/{days}
     */
    public async getAllStreaming(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarMovieEntry[]> {
        const path =
            startDate && days
                ? `/calendars/all/streaming/${startDate}/${days}`
                : startDate
                  ? `/calendars/all/streaming/${startDate}`
                  : '/calendars/all/streaming';
        return await this.client.get(path, options as Record<string, unknown>);
    }

    /**
     * Get all DVD releases during time period.
     * GET /calendars/all/dvd/{start_date}/{days}
     */
    public async getAllDvd(
        startDate?: string,
        days?: number,
        options?: CalendarOptions
    ): Promise<CalendarMovieEntry[]> {
        const path =
            startDate && days
                ? `/calendars/all/dvd/${startDate}/${days}`
                : startDate
                  ? `/calendars/all/dvd/${startDate}`
                  : '/calendars/all/dvd';
        return await this.client.get(path, options as Record<string, unknown>);
    }
}
