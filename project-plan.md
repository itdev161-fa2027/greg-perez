# Final Project Plan

## Milestone 1: Plan

Path: B

### Enhancement: Markdown Support

What the user will see: Markdown support will allow users to create posts with Markdown formatting. This will include options like links, lists, headings, and bold text.
Back-end changes: none
Front-end changes: Changes to PostDetail.jsx to render the body of the post as Markdown. Changes to PostCard.jsx so a preview shows plain text without Markdown symbols. Changes to PostForm.jsx to show a post preview.
New packages: react-markdown and remark-gfm
What I will test:

- Markdown formatting elements display correctly, like links, headings, and bold or italic text.
- HTML code inserted into a post is shown as text and does not interfere with its display.
- A preview of the post is shown properly.
- Bulleted and numbered lists display correctly.

### Enhancement: Search

What the user will see: A search box will be added that can be used to find posts by content within a post's title or body. Results will update as the user types within the search box.
Back-end changes: Changes to GET /api/posts that will accept a search query parameter.
Front-end changes: A search box and clear button will be added to Home page and Home.jsx. Changes to getPosts in api.js to send the search text.
New packages: none
What I will test:

- Results update properly after the user stops typing within the search box.
- Searches match post's bodies and/or titles.
- The clear button (or empty search box) will show all posts.
- A message will be shown when no posts match the search input.

### Task List

1. Install react-markdown and remark-gfm - Project week 2
2. Update PostDetail.jsx, PostCard.jsx, PostForm.jsx - Project week 2
3. Add a search box to the Home page - Project week 3
4. Debounce the search input - Project week 3

### Questions or Risks

To protect from injected scripts, test and make sure that HTML does not run when typed into a post. Special characters that have a different usage in a regular expression (like "." and "*") need to be escaped.

## AI Usage

Tools: Copilot
What I used them for: When encountering unexpected errors, Copilot may be used for debugging.
How I checked the result: Copilot will be set to Ask, not Agent. Suggested changes will be tested before being implemented.

## Milestone 2: Progress

Task status:

1. Install react-markdown and remark-gfm - Done
2. Update PostDetail.jsx, PostCard.jsx, PostForm.jsx - Done
3. Add a search box to the Home page - In progress
4. Debounce the search input - Not started

What works now: Markdown is now implemented in posts with post preview tab - Commit: "Markdown support added"
Changes to the plan: none
Problems: Not knowing where to begin led me to research what was needed to make necessary changes.
Remaining work: Implementing a post search box and debouncing the search input.

## AI Usage

Tools: Copilot
What I used them for: When encountering unexpected errors, Copilot may be used for debugging.
How I checked the result: Copilot will be set to Ask, not Agent. Suggested changes will be tested before being implemented.