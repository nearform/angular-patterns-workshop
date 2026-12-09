# Step 9: Combining streams

<div class="dense">

- Sometimes we need to combine data from two or more observable streams
- A good example of this is when a page or feature relies on a combination of data from multiple endpoints:

```mermaid
flowchart LR
  stream1(Stream 1)
  stream2(Stream 2)
  moreStreams(...more streams)
  combinationFunction(((Combination function)))
  combinedStream(Combined stream)
  stream1 -.-> combinationFunction
  stream2 -.-> combinationFunction
  moreStreams -.-> combinationFunction
  combinationFunction -.-> combinedStream
```

</div>

---

# Step 9: combineLatest

<div class="dense">

- The [`combineLatest`](https://rxjs.dev/api/index/function/combineLatest) function takes an array of Observables and transforms the latest values from all streams into a single stream
- Subsequent transforms (using the `pipe` method) will receive the latest values as a tuple: `[valueFromObs1, valueFromObs2]` to be transformed based on the function return value
- When using this function, all supplied streams must emit at least a single value before any downstream values will be emitted
- For this reason `startWith` can be very useful to avoid blocking the stream:

```typescript
const myObservable = combineLatest([
  functionThatReturnsMainData(),
  // Will allow the stream to start with `null` initially as the value for the stream
  functionThatReturnsSecondaryData().pipe(startWith(null)),
]).pipe(
  map(([mainData, secondaryDataPossiblyNull]) => {
    // Combine the latest values from the two streams
  }),
);
```

</div>

---

# Step 9: Exercise 💻

<div class="dense">

- Create a service method in the movies service that retrieves the list of movies that the user has added to their watchlist by calling the `account/${userId}/watchlist/movies` endpoint ([TMDB API Documentation](https://developer.themoviedb.org/reference/account-watchlist-movies))
- 💡 The `user$` prop from `AuthService` can be used to get the user id (`user$.pipe(map((user) => user?.id))`)
- 💡 You only need to return a list of movie ids which can be extracted from the returned payload
- Use the `combineLatest` function in the movie list component to combine the two streams
- 💡 You can use the helper function `withWatchlistFlag` (from `@app/utilities`) to combine the arrays from the two streams, e.g. `withWatchlistFlag(moviesQuery.data, watchlistQuery.data)`
- Use the boolean flag that is now included in each movie summary object to disable the "Add to watchlist" button if the movie is already on the user's watchlist

</div>

---

# Step 9: Trying it out

<div class="dense">

- Add a movie to your watchlist by clicking the "Add to watchlist" button
- Refresh the page
- The "Add to watchlist" button should now be disabled for the added movie

<img src="/images/add-to-watchlist-disabled.png" alt="Add to watchlist button in a disabled state" />

</div>
