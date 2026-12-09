import { inject, Injectable } from '@angular/core';
import {
  combineLatest,
  filter,
  map,
  startWith,
  Subject,
  switchMap,
  tap,
  throwError,
} from 'rxjs';
import { ApiService } from '../../app/services/api.service';
import {
  PagedApi,
  MovieSummary,
  MovieSummaryApi,
  AsyncState,
  WatchlistRequestApi,
  WatchlistResponseApi,
} from '@app/utilities';
import { AuthService } from '../../app/services/auth.service';

@Injectable({
  providedIn: 'root',
})
export class Movie10Service {
  private api = inject(ApiService);
  private authService = inject(AuthService);

  // Triggered after an update to the watchlist and used to re-trigger watchlist query
  private watchlistUpdated$ = new Subject<void>();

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
      return throwError(() => new Error('Requires user id'));
    }
    return this.api
      .post<WatchlistRequestApi, WatchlistResponseApi>({
        path: `account/${userId}/watchlist`,
        body: {
          media_type: 'movie',
          media_id: movieId,
          watchlist: isAdding,
        },
      })
      .pipe(tap(() => this.watchlistUpdated$.next()));
  }

  // See https://developer.themoviedb.org/reference/account-watchlist-movies
  getUserWatchlist() {
    // This uses the `this.watchlistUpdated$` stream to re-trigger fetch
    return combineLatest([
      this.authService.user$,
      this.watchlistUpdated$.pipe(startWith(null)),
    ]).pipe(
      map(([user]) => user?.id),
      filter(Boolean),
      switchMap((userId) =>
        this.api.get<PagedApi<MovieSummaryApi>>(
          `account/${userId}/watchlist/movies`
        )
      ),
      map(
        (data): AsyncState<number[]> => ({
          isLoading: false,
          data: data.results.map((movie) => movie.id),
        })
      ),
      startWith<AsyncState<number[]>>({ isLoading: true })
    );
  }
}
