---
layout: center
---

# Angular

---

# Step 1: Angular components

<div class="dense">

- An Angular [component](https://angular.dev/guide/components) is the main building block for Angular applications
- It consists of:
  - **CSS selector** - defines how the component is used in a template
  - **TypeScript class** - the component behaviour
  - **HTML template** - what is rendered on the page
  - Optional **CSS styles**
- Components are [standalone](https://angular.dev/guide/components#using-components) by default: they list their dependencies directly in `imports`, rather than receiving them through an NgModule
- You can create components manually, or generate them via [Nx generators](https://nx.dev/docs/technologies/angular/generators#component)

</div>

---

# Step 1: Lifecycle hooks

<div class="dense">

- Angular components have a lifecycle that includes initialisation, change detection, and destruction
- Your component can use [lifecycle hooks](https://angular.dev/guide/components/lifecycle) to respond to these lifecycle events and run custom logic. Common component methods include `ngOnInit`, `ngOnChanges`, and `ngOnDestroy`
- It is recommended that the corresponding interfaces (e.g. `OnInit`, `OnDestroy` etc) are used to ensure the correct lifecycle method names are enforced:

```typescript
class MyComponent implements OnInit, OnDestroy {
  constructor(private logger: LoggerService) {}

  ngOnInit() {
    this.logger.log('OnInit');
  }

  ngOnDestroy() {
    this.logger.log('OnDestroy');
  }
}
```

</div>

---

# Step 1: Exercise 💻

<div class="dense">

- Create an Angular `MovieListComponent` that initially renders **Hello World!!!**
- From the repository root, use `npx nx g @nx/angular:component apps/movies/src/start-here/movie-list`
- This generates `apps/movies/src/start-here/movie-list.component.ts`: a component with an inline template, an empty `imports` array, and no style or test files
- The workshop generator sets `changeDetection: ChangeDetectionStrategy.Eager`, so new components keep the check-every-cycle behaviour under Zone.js
- You will work in the `apps/movies/src/start-here` folder
- Add the new component to the existing `start-here.component.ts` component's template to view it within the application
- 💡 The movie list component will be adapted in later steps to render a list of popular movies
- 💡 The **Nx** component generator is preconfigured for this workshop and can be viewed under the `generators` property in `nx.json`

</div>

---

# Step 1: Trying it out

<div class="dense">

You can view the results of your work by visiting the page in your browser

It should look similar to the following:

<img src="/images/hello-world.png" alt="Screenshot of hello world component" />

</div>
