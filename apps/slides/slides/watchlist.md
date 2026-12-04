# Step 7: Responding to events

<div class="dense">

- Using the Angular [`output`](https://angular.dev/guide/components/outputs) function, the application can respond to UI events:

```mermaid
flowchart TD
    movie-list(Movie List Component) -->|"movie = input()"| movie-summary(Movie Summary Component)
    movie-summary -->|"addToWatchlist = output()"|movie-list
```

</div>

---

# Step 7: Outputs

<div class="dense">

- The `output` function allows child components to raise events that can be handled within a parent
- It is a generic function that takes the type of the value emitted
- The child can invoke the `emit` method to publish the value:

```typescript
export class MyComponent {
  readonly newItem = output<string>();

  addNewItem(value: string) {
    this.newItem.emit(value);
  }
}
```

- The parent can use [event binding](https://angular.dev/guide/templates/event-listeners) to handle the event:

```html
<my-component (newItem)="handleNewItem($event)"></my-component>
```

</div>

---

# Step 7: Error handling

<div class="dense">

- To handle errors within a service, **RxJS** provides the [`throwError`](https://rxjs.dev/api/index/function/throwError) operator
- This will create an Observable that will error each time a consumer subscribes to the stream
- The operator takes an error factory - a function that returns the error:

```typescript
return throwError(() => new Error('There was an error'));
```

- This can be used within Angular services to handle error cases such as invalid method parameters or HTTP error responses

</div>

---

# Step 7: Exercise 💻

<div class="dense">

- Add a mutation method to the movie service that adds a movie to a watchlist
- You will need to POST to the **TMDB** `account/{userId}/watchlist` endpoint
- 💡 See the [TMDB API Documentation](https://developer.themoviedb.org/reference/account-add-to-watchlist) for details of the request body and response
- You can inject the provided `AuthService` to access the current user id using `currentUser()?.id`
- 💡 You should use the `throwError` operator to handle the case of no current user
- Add a **watch** button to the movie summary card component and use [event binding](https://angular.dev/guide/templates/event-listeners) to handle the button `click` event
- Invoke the mutation on the movie service when the **watch** button is clicked

</div>

---

# Step 7: Trying it out

<div class="dense">

- To test the add to watchlist mutation, you can inspect the Network tab in your browser developer tools
- The POST request should return a 201 response

</div>
