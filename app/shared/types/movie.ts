export type MovieSummary = {
    Title: string;
    Year: string;
    imdbID: string;
    Type: string;
    Poster: string;
};

export type MovieDetails = MovieSummary & {
    Plot: string;
    Genre?: string;
    Director?: string;
    Actors?: string;
    imdbRating?: string;
};

export type MovieSearchResult = {
    items: MovieSummary[];
    total: number;
    page: number;
    totalPages: number;
};
