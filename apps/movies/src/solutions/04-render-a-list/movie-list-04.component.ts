import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatSliderModule } from '@angular/material/slider';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { Movie04Service } from './movie-04.service';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-solution-04',
  imports: [
    AsyncPipe,
    MatListModule,
    MatSliderModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatProgressSpinnerModule,
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    @if (movies$ | async; as movies) {
      <div class="stack">
        @for (movie of movies; track movie.id) {
          <mat-card>
            <mat-card-header>
              <mat-card-title>{{ movie.title }}</mat-card-title>
            </mat-card-header>
            <mat-card-content>
              <p>
                {{ movie.overview }}
              </p>
            </mat-card-content>
          </mat-card>
        }
      </div>
    }
  `,
})
export class MovieList04Component {
  private moviesService = inject(Movie04Service);

  movies$ = this.moviesService.getPopular();
}
