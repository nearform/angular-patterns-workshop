# Step 8: Flattening RxJS streams

<div class="dense">

- A common situation when working with **RxJS** is triggering streams based on another stream
- A good example of this a stream of clicks from a button which calling an API that returns an Observable stream
- The naive and intuitive approach would lead to heavy nesting and difficult to understand code:

```typescript
// Don't do this!!!
this.returnsObservable().subscribe((success) => {
  this.returnsObservable2().subscribe((success) => {
    this.returnsObservable3().subscribe((success) => {});
  });
});
```

</div>

---

# Step 8: RxJS flattening operators

<div class="dense">

- To prevent nesting and make usage more ergonomic, **RxJS** lets you apply a number of strategies to flattening streams
- This is at the core of how asynchronous behaviour is defined in the library
- **RxJS** supplies a number of flattening operators including `mergeMap`, `concatMap`, `exhaustMap` and `switchMap` which take the current value of the primary stream and return an **inner** stream
- The behaviour of `concatMap`, for example, is to queue up all emissions from the primary stream one by one to execute the function supplied:

```typescript
// An Observable stream of paths
const paths$ = of('/call-me-first', '/then-call-me');
// Map value from source into inner Observable, when complete emit result and move to next
const getResults$ = paths$.pipe(concatMap((path) => this.http.get(path)));

getResults$.subscribe((response) => {
  // Will sequentially log the responses from the different paths
  console.log(response);
});
```

</div>

---

# Step 8: switchMap

<div class="dense">

- In day-to-day usage with Angular, a particularly useful flattening operator is `switchMap` which, on receiving a new value from the primary stream, immediately cancels the current inner stream and creates a new inner stream based on this latest value
- In the case of an API call, it ensures that:
  - Only one call is being made to the backend
  - This is based on the latest value
  - Requests based on the old value are cancelled

<img src="/images/switchmap-operator.png" alt="switchMap operator marble diagram" style="width: 40%; margin: 0 auto" />

</div>

---

# Step 8: Subject

<div class="dense">

- An **RxJS** [`Subject`](https://rxjs.dev/guide/subject) allows you to create a simple read/write stream: an Observable that you can also push values into
- To emit a value from a Subject, call its `next` method with either a value or without any argument if the Subject is typed as `Subject<void>`
- This makes it a convenient way to turn UI events into a stream:

```typescript
const selectedId$ = new Subject<number>();

selectedId$.subscribe((id) => console.log(id));

// Logs 42
selectedId$.next(42);
```

</div>

---

# Step 8: Exercise 💻

<div class="dense">

- Add a new `Subject` property to the movie list component that takes a `number` as its generic parameter
- Trigger this stream when the "Add to watchlist" event occurs in the movie summary card, passing in the movie id to the `next` method
- On component initialization subscribe to this stream and use a suitable **RxJs** operator to call the watchlist endpoint to add the movie to the user's watchlist
- In flight requests should be cancelled when a new "Add to watchlist" click is received
- Similar to the previous **unsubscribe** challenge, ensure that any in flight requests are cancelled on navigating away from the page
- 💡 For this, `takeUntilDestroyed` must come after the flattening operator in the `pipe`

</div>

---

# Step 8: Trying it out

<div class="dense">
 
- Use your browser developer tools to slow down network request by setting **throttling** to "Slow 3G" or similar 
- Click repeatedly on the "Add to watchlist" button on a few different movies
- Notice that only the last request is sent to the server and other in flight requests are cancelled
- 💡 This technique can be used to improve common UX issues, for example implementing an autocomplete search box
  
<img src="/images/cancelled-requests.png" alt="Cancelled requests due to RxJS switchMap" />

</div>
