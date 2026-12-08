# Lab 12 screenshot checklist

The Task 1–5 PNGs were captured in Chrome. Live JSONPlaceholder traffic was relayed through curl after headless Chrome's direct connection reset. The loading and error captures use controlled delays or blocked requests. The Task 2 props image renders the actual README table.

The Task 6 images show the actual build output and filesystem tree rendered in Chrome. The steps below let you reproduce the captures, including the native terminal and VS Code views for Task 6.

Start the app with `npm run dev` inside `lab12/`. Open Chrome DevTools with F12 when you need the Network panel. Enable **Disable cache**, select **Fetch/XHR**, and use the clear button before recording a new request. Use the system screenshot shortcut to include DevTools, VS Code or a terminal. Save each image in this directory.

## Task 1 · Task Manager

- `task1.png` Add two tasks, mark one complete, and select **All**. Show the checkbox, strikethrough, counters and delete buttons.
- `task1-active.png` Select **Active** with the same two tasks.
- `task1-done.png` Select **Done** with the same two tasks.
- `task1-cleared.png` Click **Clear completed** while on **Done**. Show the empty state and disabled clear button.

## Task 2 · Reusable components

- `task2.png` Show a populated Task Manager. Include its medium primary **Add** button, small secondary filter, small danger **Delete** button and the Card footer. Type into **New task** so Add is enabled.
- `task2-props.png` Open **Component props** in the README preview in VS Code. Include the table headings and the five shared UI components. Use a second capture if the full table does not fit.

## Task 3 · Fetch, search and pagination

- `task3-loading.png` Choose **Slow 4G** in Network, reload and capture **Loading posts...**.
- `task3.png` Restore **No throttling**. Capture page 1 of 4 with five posts and disabled **Previous**.
- `task3-last.png` Click **Next** three times. Capture page 4 of 4 with disabled **Next**.
- `task3-search.png` Search for `qui` and capture the filtered list and page number.
- `task3-empty.png` Search for `zzzz` and capture **No posts found**.
- `task3-error.png` With the page open, use DevTools **Network request blocking** to block `*jsonplaceholder.typicode.com/posts?_limit=20*`. Reload the app and capture the error and **Try again**. Uncheck the blocking rule and click **Try again** to check that the posts return. The localhost page needs to stay accessible during this check.
- `task3-network.png` Capture the successful `posts?_limit=20` request with its method and status.

## Task 4 · User props and comments

- `task4.png` Click **Users** in the navigation and capture **Example User** with its four fallback fields alongside API users.
- `task4-comments.png` Open the first post and capture the body, comment names and emails.
- `task4-network-before.png` Reload the page with all posts closed and capture the Fetch/XHR list with no comments request.
- `task4-network-after.png` Open the first post and capture the new `/posts/1/comments` request. Keep the earlier list visible if it fits.

## Task 5 · Write requests

- `task5-form.png` Fill the title and body and capture the form before submitting.
- `task5.png` Submit and capture the **New** post at the top of page 1.
- `task5-post-201.png` Select the POST request in Network and capture **Request Method POST** and **Status Code 201**.
- `task5-delete-200.png` Delete the new post or an API post. Select its DELETE request in Network and capture **Request Method DELETE** and **Status Code 200**.
- `task5-error.png` Fill the form again. Set Network to **Offline** with the app already open and submit. Capture the error and retained field text, then restore **No throttling**.

## Task 6 · Build and files

- `task6.png` Open a terminal in `lab12/`, run `npm run build` and capture the successful output.
- `task6-structure.png` In the VS Code Explorer, expand `lab12/`, `src/`, `components/ui/`, `hooks/` and `screenshots/` and capture the project tree.
