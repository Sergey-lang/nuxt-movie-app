import type { MovieDetails } from '~/shared/types';
import { requestOmdb } from '~~/server/utils/omdb';

export default defineEventHandler(async (event): Promise<MovieDetails> => {
    const imdbID = getRouterParam(event, 'imdbID')?.trim();

    if (!imdbID) {
        throw createError({ statusCode: 400, message: 'Movie ID is required.' });
    }

    return requestOmdb<MovieDetails>({ i: imdbID, plot: 'full' });
});
