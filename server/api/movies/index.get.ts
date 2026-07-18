import type { MovieSearchResult, MovieSummary } from '~/shared/types';
import { requestOmdb } from '~~/server/utils/omdb';

type OmdbSearchResponse = {
    Search: MovieSummary[];
    totalResults: string;
    Response: 'True';
};

export default defineEventHandler(async (event): Promise<MovieSearchResult> => {
    const query = getQuery(event);
    const search = typeof query.s === 'string' ? query.s.trim() : '';
    const parsedPage = Number(query.page ?? 1);
    const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;

    if (!search) {
        throw createError({ statusCode: 400, message: 'Search query is required.' });
    }

    let response: OmdbSearchResponse;

    try {
        response = await requestOmdb<OmdbSearchResponse>({ s: search, page });
    } catch (error: unknown) {
        if (error && typeof error === 'object' && 'statusCode' in error && error.statusCode === 404) {
            return { items: [], total: 0, page, totalPages: 0 };
        }
        throw error;
    }
    const total = Number(response.totalResults) || 0;

    return {
        items: response.Search ?? [],
        total,
        page,
        totalPages: Math.ceil(total / 10),
    };
});
