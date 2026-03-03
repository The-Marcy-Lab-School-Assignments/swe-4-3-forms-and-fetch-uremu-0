# Short Response Questions

## Question 1: Promise Chaining

The following code logs `undefined` in the second `.then()`. Identify the bug and fix it.

```js
fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
  .then((response) => {
    if (!response.ok) throw Error(`Fetch failed.`);
    const readingPromise = response.json();
  })
  .then((data) => {
    console.log(data); // undefined!
  })
  .catch((error) => console.error(error.message));
```


Bug: the first `.then()` creates `readingPromise` but never **returns** it, so the next `.then()` receives `undefined`. Fix by returning `response.json()` (or returning `readingPromise`).

```js
fetch('https://pokeapi.co/api/v2/pokemon/pikachu')
  .then((response) => {
    if (!response.ok) throw new Error('Fetch failed.');
    return response.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => console.error(error.message));
```


## Question 2: Development Servers and CORS

A student opens their `index.html` file directly in the browser (using the `file://` protocol). Their `<script type="module">` tag and `fetch()` call both fail. Explain why, and what they should do instead.


Opening an HTML file with `file://` gives it a **null origin**, so ES modules and network requests can be blocked by browser security rules (origin policy/CORS). They should run the project through a **local development server** (e.g., Vite via `npm run dev`) so it’s served over `http://localhost` with a real origin.


## Question 3: The `fetch` Response Object

When we use `fetch()`, why do we check `response.ok` before reading the response body? What kinds of errors does this catch that `.catch()` alone would miss if we skipped this step as shown in the code below:

```js
const response = await fetch(url);
const data = await response.json();
```


`fetch()` only rejects on **network-level failures** (offline, DNS, CORS failure, connection reset). HTTP errors like **404/500** still resolve with a `Response`, so `.catch()` won’t run. Checking `response.ok` lets you treat non-2xx status codes as failures *before* parsing the body, and avoids blindly calling `response.json()` on an error page/empty body.



## Question 4: Async/Await Conversion

Rewrite the following `.then()`-based code using `async`/`await` with `try`/`catch`:

```js
const getJoke = () => {
  return fetch('https://v2.jokeapi.dev/joke/Programming?type=twopart')
    .then((response) => {
      if (!response.ok) throw Error(`Fetch failed. ${response.status}`);
      return response.json();
    })
    .then((data) => {
      return { data, error: null };
    })
    .catch((error) => {
      return { data: null, error };
    });
};
```


```js
const getJoke = async () => {
  try {
    const response = await fetch(
      'https://v2.jokeapi.dev/joke/Programming?type=twopart'
    );

    if (!response.ok) throw new Error(`Fetch failed. ${response.status}`);

    const data = await response.json();
    return { data, error: null };
  } catch (error) {
    return { data: null, error };
  }
};
```



## Question 5: `event.preventDefault()` and Form Handling

A student writes a form handler but the data never displays. Their code:

```js
form.addEventListener('submit', (event) => {
  const name = form.elements.name.value;
  document.querySelector('#output').textContent = name;
});
```

What is wrong? What happens when they click submit, and how do they fix it?


They forgot `event.preventDefault()`. On submit, the browser performs the form’s default action (page reload/navigation), so the DOM update happens and is immediately wiped out. Fix:

```js
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = form.elements.name.value;
  document.querySelector('#output').textContent = name;
});
```



## Question 6: Putting It All Together

The steps below describe how to build a form that fetches Pokemon data from `https://pokeapi.co/api/v2/pokemon/{name}` based on the name entered in the form and displays the pokemon's data on the page. The steps are listed in a **random order**. Rearrange them into the correct sequence.

- A. Parse the response body with `await response.json()`
- B. Call `event.preventDefault()` to stop the page from reloading
- C. Check `response.ok` and throw an error if the response failed
- D. Update the DOM with the Pokemon's data
- E. Add a `'submit'` event listener to the form
- F. Handle errors in the `catch` block (display an error message)
- G. Extract the Pokemon name from the form input
- H. Send a GET request with `fetch()` using the Pokemon name in the URL
- I. Reset the form with `form.reset()`
- J. Create the HTML form with a name input and output elements for displaying results


**Correct order:** J → E → B → G → H → C → A → D → I → F

(You build the form, listen for submit, prevent reload, read input, fetch, validate `ok`, parse JSON, update UI, reset form; if anything fails, catch and display an error.)

