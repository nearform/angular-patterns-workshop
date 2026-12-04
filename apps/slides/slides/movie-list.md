# Step 4: Control flow

<div class="dense">

- Angular templates have built-in [control flow](https://angular.dev/guide/templates/control-flow) blocks such as `@if`, `@for` and `@switch`, which need no imports
- Templates allow **conditional rendering** with the `@if (condition) { ... }` block, optionally followed by `@else if` and `@else` blocks
- Another familiar programming concept, **for loops**, are implemented in templates as the `@for (movie of movies; track movie.id) { ... }` block
- Simple values in templates can be **interpolated** using double curly brackets, e.g. `{{movie.overview}}`
- Templates also support **pipes**, which similar to piping data on the command-line, allow transforming values via one or more chained functions, e.g. `{{ birthday | date | uppercase}}`

</div>

---

# Step 4: Control flow

<div class="dense">

- Control flow blocks wrap the markup they control and add no extra elements to the DOM:

```html
@if (movie) {
  <div>{{ movie.title }}</div>
} @else {
  <p>No movie selected</p>
}
```

- `@for` requires a `track` expression, a unique key such as an `id`, which Angular uses to match items to DOM nodes when the list changes
- An optional `@empty` block is rendered when the list has no items:

```html
@for (movie of movies; track movie.id) {
  <li>{{ movie.title }}</li>
} @empty {
  <li>No movies found</li>
}
```

- Older code uses the `*ngIf` and `*ngFor` structural directives for the same purpose. These are deprecated in favour of the control flow blocks

</div>

---

# Step 4: `async` pipe

<div class="dense">

- When working with Observable streams, a particularly useful pipe is [`async`](https://angular.dev/api/common/AsyncPipe)
- This pipe not only unwraps the value, but also automatically unsubscribes to the stream when the component is destroyed
- To use it in a template, add `AsyncPipe` (from `@angular/common`) to the component's `imports`
- You can use an `as` alias with the `async` pipe to refer to the subscribed stream
- This can be used to remove the `$` postfix from the component stream property:

```html
@if (movies$ | async; as movies) {
  <ul>
    @for (movie of movies; track movie.id) {
      <li>{{ movie.title }}</li>
    }
  </ul>
}
```

</div>

---

# Step 4: Exercise 💻

<div class="dense">

- Update the template of your component to render a list of popular movies based on the response from **TMDB** which you prepared in previous steps
- You will need to create a public property on the component with the movies Observable for the template to access
- Include both the **title** and **overview** fields in the rendered output
- You will need to use an `@if` block to ensure the movies stream is ready, along with the `async` pipe to prepare the movies list for use in the template
- An `@for` block will be required to loop through each of the movies in the list, tracking each movie by its `id`
- Finally, you will need to use interpolation syntax (`{{item.value}}`) to render the values from each of the movies
- 💡 Consider using [Material Card](https://material.angular.dev/components/card/overview) to improve the visual appearance of the list (which is installed and ready to use)
- 💡 To add a little space in the list, try adding the `stack` class to the list container

</div>

---

# Step 4: Trying it out

You can view the results of your work by visiting the page in your browser

It should look similar to the following:

<img src="/images/simple-list-of-movies.png" alt="Screenshot of simple movie list" />
