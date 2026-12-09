import { inject, Injectable } from '@angular/core';
import { map, startWith, throwError } from 'rxjs';
import { AuthService } from '../../app/services/auth.service';
import { ApiService } from '../../app/services/api.service';
import {
  PagedApi,
  MovieSummary,
  MovieSummaryApi,
  AsyncState,
  WatchlistRequestApi,
  WatchlistResponseApi,
} from '@app/utilities';

@Injectable({
  providedIn: 'root',
})
export class Movie08Service {
  private api = inject(ApiService);
  private authService = inject(AuthService);

  // See https://developer.themoviedb.org/reference/movie-popular-list
  getPopular() {
    return this.api.get<PagedApi<MovieSummaryApi>>('movie/popular').pipe(
      map(
        (data): AsyncState<MovieSummary[]> => ({
          isLoading: false,
          data: data.results.map((movie) => ({
            id: movie.id,
            title: movie.title,
            overview: movie.overview,
            poster: `https://image.tmdb.org/t/p/w92/${movie.poster_path}`,
          })),
        })
      ),
      startWith<AsyncState<MovieSummary[]>>({ isLoading: true })
    );
  }

  // See https://developer.themoviedb.org/reference/account-add-to-watchlist
  postWatchlist(movieId: number, isAdding: boolean) {
    const userId = this.authService.currentUser()?.id;
    if (!userId) {
      // `throwError` is the mechanism that rxjs provides to indicate an error
      return throwError(() => new Error('Requires user id'));
    }
    return this.api.post<WatchlistRequestApi, WatchlistResponseApi>({
      path: `account/${userId}/watchlist`,
      body: {
        media_type: 'movie',
        media_id: movieId,
        watchlist: isAdding,
      },
    });
  }
}
