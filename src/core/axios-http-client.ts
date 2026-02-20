import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import qs from 'qs';

import { HttpClient } from './http-client.interface';

import { camelToSnakeCase, snakeToCamelCase } from '#utils';

export class TraktError extends Error {
    public readonly httpStatus: number;

    public constructor(message: string, httpStatus: number) {
        super(message);
        this.name = 'TraktError';
        this.httpStatus = httpStatus;
    }
}

const convertRequestObject = <T>(obj: T): T | Record<string, unknown> => {
    if (!obj) {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(convertRequestObject) as T;
    }

    if (typeof obj === 'object' && obj.constructor === Object) {
        return Object.keys(obj).reduce(
            (acc, key) => {
                const snakeKey = camelToSnakeCase(key);
                acc[snakeKey] = convertRequestObject((obj as Record<string, unknown>)[key]);
                return acc;
            },
            {} as Record<string, unknown>
        );
    }

    return obj;
};

const convertResponseObject = <T>(obj: T): T | Record<string, unknown> => {
    if (!obj) {
        return obj;
    }

    if (Array.isArray(obj)) {
        return obj.map(convertResponseObject) as T;
    }

    if (typeof obj === 'object' && obj.constructor === Object) {
        return Object.keys(obj).reduce(
            (acc, key) => {
                const camelKey = snakeToCamelCase(key);
                acc[camelKey] = convertResponseObject((obj as Record<string, unknown>)[key]);
                return acc;
            },
            {} as Record<string, unknown>
        );
    }

    return obj;
};

const requestFormatterInterceptor = (
    req: InternalAxiosRequestConfig
): InternalAxiosRequestConfig => {
    req.params = convertRequestObject(req.params);
    req.data = convertRequestObject(req.data);

    return req;
};

const responseFormatterInterceptor = (res: AxiosResponse): AxiosResponse => {
    res.data = convertResponseObject(res.data);

    return res;
};

export class AxiosHttpClient implements HttpClient {
    private readonly http: AxiosInstance;

    public constructor(
        auth: Readonly<{ clientId: string; accessToken?: string }>,
        baseUrl: string
    ) {
        this.http = axios.create({
            baseURL: baseUrl,
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
                'trakt-api-key': auth.clientId,
                'trakt-api-version': '2',
                ...(auth.accessToken ? { Authorization: `Bearer ${auth.accessToken}` } : {}),
            },
            paramsSerializer: params =>
                qs.stringify(params, {
                    arrayFormat: 'comma',
                }),
        });

        this.http.interceptors.request.use(requestFormatterInterceptor);

        this.http.interceptors.response.use(responseFormatterInterceptor, err => {
            if (axios.isAxiosError(err)) {
                const httpStatus = err.response?.status ?? 0;
                const data = err.response?.data;

                if (data && typeof data === 'object') {
                    const message =
                        'error_description' in data
                            ? data.error_description
                            : 'error' in data
                              ? data.error
                              : err.message;

                    return Promise.reject(new TraktError(String(message), httpStatus));
                }

                return Promise.reject(new TraktError(err.message, httpStatus));
            }

            return Promise.reject(err);
        });
    }

    public async get<TRes>(url: string, params?: Record<string, unknown>): Promise<TRes> {
        const res = await this.http.get<TRes>(url, { params });
        return res.data;
    }

    public async post<TRes>(
        url: string,
        body?: Record<string, unknown>,
        options?: Record<string, unknown>
    ): Promise<TRes> {
        const res = await this.http.post<TRes>(url, body, { params: options });
        return res.data;
    }

    public async delete<TRes>(
        url: string,
        body?: Record<string, unknown>,
        options?: Record<string, unknown>
    ): Promise<TRes> {
        const res = await this.http.delete<TRes>(url, { params: options, data: body });
        return res.data;
    }

    public async put<TRes>(
        url: string,
        body?: Record<string, unknown>,
        options?: Record<string, unknown>
    ): Promise<TRes> {
        const res = await this.http.put<TRes>(url, body, { params: options });
        return res.data;
    }
}
