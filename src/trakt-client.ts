import {
    AuthenticationEndpoint,
    CalendarsEndpoint,
    CertificationsEndpoint,
    CheckinEndpoint,
    CommentsEndpoint,
    CountriesEndpoint,
    EpisodesEndpoint,
    GenresEndpoint,
    LanguagesEndpoint,
    ListsEndpoint,
    MoviesEndpoint,
    NetworksEndpoint,
    NotesEndpoint,
    PeopleEndpoint,
    RecommendationsEndpoint,
    ScrobbleEndpoint,
    SearchEndpoint,
    SeasonsEndpoint,
    ShowsEndpoint,
    SyncEndpoint,
    UsersEndpoint,
} from './features';

import { AxiosHttpClient, HttpClient } from '#core';

export class TraktClient {
    private readonly httpClient: HttpClient;

    public readonly authentication: AuthenticationEndpoint;
    public readonly calendars: CalendarsEndpoint;
    public readonly certifications: CertificationsEndpoint;
    public readonly checkin: CheckinEndpoint;
    public readonly comments: CommentsEndpoint;
    public readonly countries: CountriesEndpoint;
    public readonly episodes: EpisodesEndpoint;
    public readonly genres: GenresEndpoint;
    public readonly languages: LanguagesEndpoint;
    public readonly lists: ListsEndpoint;
    public readonly movies: MoviesEndpoint;
    public readonly networks: NetworksEndpoint;
    public readonly notes: NotesEndpoint;
    public readonly people: PeopleEndpoint;
    public readonly recommendations: RecommendationsEndpoint;
    public readonly scrobble: ScrobbleEndpoint;
    public readonly search: SearchEndpoint;
    public readonly seasons: SeasonsEndpoint;
    public readonly shows: ShowsEndpoint;
    public readonly sync: SyncEndpoint;
    public readonly users: UsersEndpoint;

    constructor(
        auth: Readonly<{ clientId: string; accessToken?: string }>,
        baseUrl = 'https://api.trakt.tv'
    ) {
        this.httpClient = new AxiosHttpClient(auth, baseUrl);

        this.authentication = new AuthenticationEndpoint(this.httpClient);
        this.calendars = new CalendarsEndpoint(this.httpClient);
        this.certifications = new CertificationsEndpoint(this.httpClient);
        this.checkin = new CheckinEndpoint(this.httpClient);
        this.comments = new CommentsEndpoint(this.httpClient);
        this.countries = new CountriesEndpoint(this.httpClient);
        this.episodes = new EpisodesEndpoint(this.httpClient);
        this.genres = new GenresEndpoint(this.httpClient);
        this.languages = new LanguagesEndpoint(this.httpClient);
        this.lists = new ListsEndpoint(this.httpClient);
        this.movies = new MoviesEndpoint(this.httpClient);
        this.networks = new NetworksEndpoint(this.httpClient);
        this.notes = new NotesEndpoint(this.httpClient);
        this.people = new PeopleEndpoint(this.httpClient);
        this.recommendations = new RecommendationsEndpoint(this.httpClient);
        this.scrobble = new ScrobbleEndpoint(this.httpClient);
        this.search = new SearchEndpoint(this.httpClient);
        this.seasons = new SeasonsEndpoint(this.httpClient);
        this.shows = new ShowsEndpoint(this.httpClient);
        this.sync = new SyncEndpoint(this.httpClient);
        this.users = new UsersEndpoint(this.httpClient);
    }
}
