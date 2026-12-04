import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
} from '@angular/core';

import { MatCardModule } from '@angular/material/card';
import { MovieSummaryWithWatchListFlag } from '@app/utilities';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-movie-summary-card',
  imports: [MatCardModule, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title>{{ movie().title }}</mat-card-title>
      </mat-card-header>
      <mat-card-content>
        <div class="flex">
          <img [src]="movie().poster" [alt]="movie().title" />
          <p>
            {{ movie().overview }}
          </p>
        </div>
      </mat-card-content>
      <mat-card-actions>
        @if (!movie().onWatchlist) {
          <button
            mat-stroked-button
            color="primary"
            (click)="addToWatchlist.emit(movie().id)"
          >
            Add to watchlist
          </button>
        }
        @if (movie().onWatchlist) {
          <button
            mat-stroked-button
            color="warn"
            (click)="removeFromWatchlist.emit(movie().id)"
          >
            Remove from watchlist
          </button>
        }
      </mat-card-actions>
    </mat-card>
  `,
})
export class MovieSummaryCard10Component {
  readonly movie = input.required<MovieSummaryWithWatchListFlag>();
  readonly addToWatchlist = output<number>();
  readonly removeFromWatchlist = output<number>();
}
