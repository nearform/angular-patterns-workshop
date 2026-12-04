import {
  Component,
  DestroyRef,
  OnInit,
  ChangeDetectionStrategy,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AsyncPipe } from '@angular/common';
import { map, Subject, switchMap } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth-button',
  imports: [AsyncPipe, MatButtonModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './auth-button.component.html',
})
export class AuthButtonComponent implements OnInit {
  private authService = inject(AuthService);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  private clickSignIn$ = new Subject<void>();
  private clickSignOut$ = new Subject<void>();

  loggedOut$ = this.authService.loggedOut$;
  loggedIn$ = this.authService.loggedOut$.pipe(map((loggedOut) => !loggedOut));

  userName$ = this.authService.state$.pipe(
    map((state) => state.user?.username),
  );

  login() {
    this.clickSignIn$.next();
  }

  logout() {
    this.clickSignOut$.next();
  }

  ngOnInit() {
    this.clickSignIn$
      .pipe(
        switchMap(() => this.authService.requestAuthenticationRedirect()),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((url) => (window.location.href = url));

    this.clickSignOut$
      .pipe(
        switchMap(() => this.authService.signOut()),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.router.navigate(['/']));
  }
}
