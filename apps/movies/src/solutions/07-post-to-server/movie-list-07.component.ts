import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Movie07Service } from './movie-07.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MovieSummaryCard07Component } from './movie-summary-card-07.component';

@Component({
  selector: 'app-solution-07',
  imports: [
    AsyncPipe,
    MatProgressSpinnerModule,
    MatCardModule,
    MatButtonModule,
    MovieSummaryCard07Component,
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
              (addToWatchlist)="addToWatchlist($event)"
            >
            </app-movie-summary-card>
          }
        </div>
      }
    }
  `,
})
export class MovieList07Component {
  private moviesService = inject(Movie07Service);

  movies$ = this.moviesService.getPopular();

  addToWatchlist(id: number) {
    this.moviesService.postWatchlist(id, true).subscribe();
  }
}
