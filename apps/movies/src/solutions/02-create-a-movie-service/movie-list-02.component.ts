import {
  Component,
  OnInit,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { Movie02Service } from './movie-02.service';

@Component({
  selector: 'app-solution-02',
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `<p>Hello world!!!</p>`,
})
export class MovieList02Component implements OnInit {
  private movieService = inject(Movie02Service);

  ngOnInit() {
    this.movieService.getPopular().subscribe((movies) => {
      console.log(movies);
    });
  }
}
