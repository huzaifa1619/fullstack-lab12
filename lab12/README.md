# Lab 12 Explorer

Lab 12 for CS-301L Full Stack Web Development uses React and Vite to build a local Task Manager, a Post Explorer and a Users section. Posts, comments and users come from JSONPlaceholder. The demo API simulates writes, so post changes and tasks last until the page reloads.

## Install and run

Run these commands in PowerShell from the workspace root.

```powershell
cd lab12
npm ci
Copy-Item .env.example .env
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`. Use `npm run lint` for the configured lint checks and `npm run build` to generate the production files in `dist/`. Run `npm run preview` to serve the build locally.

## API configuration

`.env` should contain the line below. Restart Vite after editing the file. Vite exposes `VITE_` variables to the browser, so use this setting for the public base URL.

```env
VITE_API_URL=https://jsonplaceholder.typicode.com
```

`src/config.js` reads the variable. The application uses the `/posts?_limit=20`, `/posts`, `/posts/:id`, `/posts/:id/comments` and `/users` endpoints.

## Component tree

```text
main.jsx
└── App
    ├── PostsPage
    │   ├── Card
    │   │   ├── SearchInput
    │   │   ├── Spinner or ErrorMessage
    │   │   ├── Accordion → AccordionItem → PostComments → Spinner or ErrorMessage
    │   │   └── ButtonGroup → Button (pagination)
    │   └── Card → NewPostForm → Button, ErrorMessage
    ├── TaskManager
    │   └── Card → SearchInput, ButtonGroup, Button
    └── UsersSection
        ├── Spinner or ErrorMessage
        └── UserCard → Card
```

`PostsPage`, `PostComments` and `UsersSection` share `src/hooks/useFetch.js`. The five generic UI components live in `src/components/ui/` and each has its own CSS Module.

## Component props

| Component | Prop name | Type | Default value | Purpose |
| --- | --- | --- | --- | --- |
| Button | `variant` | `primary`, `secondary` or `danger` | `primary` | Selects the button colors. |
| Button | `size` | `sm` or `md` | `md` | Selects the button padding and font size. |
| Button | `children` | React node | — | Content shown inside the button. |
| Button | `...rest` | Native button props | `type="button"` | Forwards props such as `onClick`, `disabled`, `type` and `aria-*`. |
| Card | `title` | String | — | Optional card heading. |
| Card | `children` | React node | — | Main card content. |
| Card | `footer` | JSX | — | Optional content in the card footer. |
| Spinner | `label` | String | `Loading...` | Text shown next to the loading circle. |
| ErrorMessage | `message` | String | — | Describes the request failure. |
| ErrorMessage | `onRetry` | Function | — | Shows Try again and calls this function when clicked. |
| SearchInput | `value` | String | — | Current input text from parent state. |
| SearchInput | `onChange` | Function accepting a string | — | Receives the new text. |
| SearchInput | `label` | String | — | Visible and accessible input label. |
| SearchInput | `placeholder` | String | — | Hint shown when the input is empty. |
| SearchInput | `type` | `search` or `text` | `search` | Lets Task Manager use a regular text input. |
| Accordion | `children` | AccordionItem elements | — | Provides the headers and panels. |
| AccordionItem | `title` | String | — | Gives the parent the text for the header. |
| AccordionItem | `children` | React node | — | Content mounted when the item opens. |
| AccordionItem | `badge` | String | — | Optional label beside a title. |
| AccordionItem | `actions` | JSX | — | Optional controls next to the header. |
| AccordionItem | `error` | JSX | — | Optional message associated with that row. |
| ButtonGroup | `size` | `sm` or `md` | — | Sets the size on child Buttons. |
| ButtonGroup | `variant` | `primary`, `secondary` or `danger` | — | Sets the variant when supplied. |
| ButtonGroup | `label` | String | — | Accessible name for the button group. |
| ButtonGroup | `children` | Button elements | — | Buttons that receive the shared props. |
| UserCard | `user` | Object | — | Complete user data, including optional address and company. |
| PostComments | `postId` | Number | — | API post ID used to request comments. |
| NewPostForm | `onCreated` | Function accepting a post object | — | Adds a successfully submitted post to the parent list. |

## The six tasks

1. **Task Manager** uses controlled input and immutable updates for adding, toggling, deleting and clearing tasks. Filters and counters are calculated from the task state.
2. **Reusable UI** uses shared buttons, cards, spinners, error messages and controlled inputs in multiple sections. The Task Manager counters use the Card footer slot.
3. **Posts list** uses a cancellable fetch hook with retry. A case-insensitive search filters titles and `slice()` shows five posts per page.
4. **Nested props and children** uses fallbacks for missing user fields, including a sample user. The accordion mounts comments when a post opens, and ButtonGroup uses `cloneElement()` to share props.
5. **POST and DELETE** check HTTP success before displaying local changes. New posts receive unique local IDs, and their API IDs are used for DELETE and comment requests. The displayed list combines fetched posts, additions and deletions.
6. **Structure and build** uses separate component files, CSS Modules, environment configuration and Vite's production build. The [screenshot checklist](screenshots/CHECKLIST.md) records the evidence to collect.

## Reflection questions

### 1. Why use state instead of a normal variable?

A local variable starts over on each render, and changing it does not tell React to render again. A state setter queues an update, and React renders with the new state value when it processes that update.

### 2. Why is `tasks.push(x); setTasks(tasks);` wrong?

`push()` mutates the existing state array, so the reference stays the same and React can skip the update. Write `setTasks((current) => [...current, x])` to make a new array from the latest state.

### 3. What does the dependency array of `useEffect` control?

The effect runs after mounting and again when a listed value changes. With no dependency array it runs after every render. With `[]` it runs on mount, with an extra setup and cleanup cycle in development Strict Mode.

### 4. What do `...rest` and a footer slot do?

`...rest` gathers props that the Button can pass through to the native element, such as `disabled` or `aria-label`. The `footer` slot lets a caller supply JSX that the Card renders in its footer.

### 5. Why use React's Children utilities?

`children` can be one element, a list or another React node. Use `Children.toArray(children)` to obtain an array, and read a React element's prop with an expression such as `child.props.title`.

### 6. Does `fetch` throw for a 404?

`fetch()` resolves with a response for HTTP errors such as 404. Check `response.ok` and throw an error for an unsuccessful status. Network failures cause the promise to reject on their own.
