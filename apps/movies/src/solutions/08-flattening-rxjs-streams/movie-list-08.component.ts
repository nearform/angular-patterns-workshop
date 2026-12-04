import {
  Component,
  DestroyRef,
  OnInit,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AsyncPipe } from '@angular/common';
import { Movie08Service } from './movie-08.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Subject, switchMap } from 'rxjs';
import { MovieSummaryCard08Component } from './movie-summary-card-08.component';

@Component({
  selector: 'app-solution-08',
  imports: [
    AsyncPipe,
    MatProgressSpinnerModule,
    MatCardModule,
    MatButtonModule,
    MovieSummaryCard08Component,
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
export class MovieList08Component implements OnInit {
  private moviesService = inject(Movie08Service);
  private destroyRef = inject(DestroyRef);

  addToWatchlist$ = new Subject<number>();
  movies$ = this.moviesService.getPopular();

  ngOnInit() {
    this.addToWatchlist$
      .pipe(
        switchMap((id) => this.moviesService.postWatchlist(id, true)),
        // Last in the pipe, so that in flight requests are also cancelled
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        complete: () => {
          // Check that this fires on navigating away
          // eslint-disable-next-line no-console
          console.log('complete');
        },
      });
  }
}
