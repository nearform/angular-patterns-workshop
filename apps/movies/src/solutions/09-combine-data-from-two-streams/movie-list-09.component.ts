import {
  Component,
  DestroyRef,
  OnInit,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AsyncPipe } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { combineLatest, map, Subject, switchMap } from 'rxjs';
import { MatSliderModule } from '@angular/material/slider';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Movie09Service } from './movie-09.service';
import { withWatchlistFlag } from '@app/utilities';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MovieSummaryCard09Component } from './movie-summary-card-09.component';

@Component({
  selector: 'app-solution-09',
  imports: [
    AsyncPipe,
    MatListModule,
    MatSliderModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MovieSummaryCard09Component,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @if (movies$ | async; as movies) {
      @if (movies.isLoading) {
        <div class="centered-content height-page">
          <mat-progress-spinner
            color="primary"
            mode="indeterminate"
            diameter="50"
          ></mat-progress-spinner>
        </div>
      }
      @if (!movies.isLoading) {
        <div class="stack">
          @for (movie of movies.data; track movie.id) {
            <app-movie-summary-card
              [movie]="movie"
              (addToWatchlist)="addToWatchlist$.next($event)"
            >
            </app-movie-summary-card>
          }
        </div>
      }
    }
  `,
})
export class MovieList09Component implements OnInit {
  private moviesService = inject(Movie09Service);
  private destroyRef = inject(DestroyRef);

  addToWatchlist$ = new Subject<number>();
  movies$ = combineLatest([
    this.moviesService.getPopular(),
    this.moviesService.getUserWatchlist(),
  ]).pipe(
    map(([moviesQuery, watchlistQuery]) => ({
      isLoading: moviesQuery.isLoading || watchlistQuery.isLoading,
      data: withWatchlistFlag(moviesQuery.data, watchlistQuery.data),
    })),
  );

  ngOnInit() {
    this.addToWatchlist$
      .pipe(
        switchMap((movieId) => this.moviesService.postWatchlist(movieId, true)),
        // Last in the pipe, so that in flight requests are also cancelled
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }
}
