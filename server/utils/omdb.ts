type OmdbErrorResponse = {
    Response: 'False';
    Error?: string;
};

export const requestOmdb = async <T>(params: Record<string, string | number>): Promise<T> => {
    const config = useRuntimeConfig();

    if (!config.omdbApiKey) {
        throw createError({ statusCode: 500, message: 'OMDb API key is not configured.' });
    }

    const response = await $fetch<T | OmdbErrorResponse>(config.omdbBaseUrl, {
        query: {
            apikey: config.omdbApiKey,
            ...params,
        },
    });

    if ('Response' in (response as object) && (response as OmdbErrorResponse).Response === 'False') {
        const apiError = response as OmdbErrorResponse;
        const isNotFound = apiError.Error?.toLowerCase().includes('not found');
        throw createError({
            statusCode: isNotFound ? 404 : 502,
            message: isNotFound ? 'Nothing found.' : 'Movie service is temporarily unavailable.',
        });
    }

    return response as T;
};
