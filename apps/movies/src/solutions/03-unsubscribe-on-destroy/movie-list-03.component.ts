import {
  Component,
  DestroyRef,
  OnInit,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { delay } from 'rxjs';
import { Movie03Service } from './movie-03.service';

@Component({
  selector: 'app-solution-03',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `<p>Hello world!!!</p>`,
})
export class MovieList03Component implements OnInit {
  private movieService = inject(Movie03Service);
  private destroyRef = inject(DestroyRef);

  ngOnInit() {
    this.movieService
      .getPopular()
      .pipe(
        // Add a false delay to simulate a very slow network connection
        delay(10_000),
        // We close this stream early if the component is destroyed
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (data) => console.log(data),
        complete: () => console.log('complete'),
      });
  }
}
