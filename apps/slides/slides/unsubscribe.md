# Step 3: Unsubscribe to a service on component destroy

<div class="dense">

- A subscription that outlives its component keeps running: it leaks memory and its callbacks act on a view that no longer exists
- Angular provides [`DestroyRef`](https://angular.dev/api/core/DestroyRef), which can be injected to run code when a component is destroyed
- The [`takeUntilDestroyed`](https://angular.dev/api/core/rxjs-interop/takeUntilDestroyed) operator (from `@angular/core/rxjs-interop`) completes a stream when that happens
- Called without an argument it looks up the `DestroyRef` itself, which only works in an injection context: a field initializer or the constructor
- Anywhere else, such as in `ngOnInit`, inject the `DestroyRef` as a field and pass it in:

```typescript
private destroyRef = inject(DestroyRef);

ngOnInit() {
  this.stream$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
}
```

- 💡 Place it last in the `pipe`, so that every operator before it is unsubscribed too

</div>

---

# Step 3: Exercise 💻

<div class="dense">

- Inject `DestroyRef` into the movie list component
- Pipe the movies service query into the `takeUntilDestroyed` operator, passing it the `DestroyRef`, to cancel the subscription when the component is destroyed

</div>

---

# Step 3: Trying it out

<div class="dense">

- Introduce a fake delay by adding an **RxJS** `delay` operator into the movie query pipe or use your browser developer tools to simulate a slow network environment
- Add the `next` and `complete` callbacks in the call to `subscribe` with a console logging statement (e.g. `console.log('complete called')`)
- Navigate away from the page _before_ the request has completed and notice that the `next` callback is never called and the `complete` callback is immediately called

</div>
