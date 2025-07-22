# Project Description

This is a SvelteKit project, intended to be deployed on Vercel, that provides a code highlighting API service.

## Current Status

- **Shiki Integration**: The project successfully integrates the Shiki syntax highlighter.
- **Highlight API Endpoint**: An API endpoint is available at `/api/highlight` that accepts POST requests.
  - **Parameters**:
    - `code` (required): A raw string representing the code to be highlighted.
    - `language` (required): A string specifying the syntax language of the provided code.
    - `theme` (optional): A string specifying the Shiki theme to use for highlighting. Defaults to `one-dark-pro`.
  - **Response**: Returns the highlighted code as an HTML string.
- **Demo Page**: A demo page is available at `/demo` that showcases the API by highlighting example JavaScript code.
  - The demo page uses Svelte 5 runes syntax.
  - The `{@html}` tag is used to render the highlighted code, with the ESLint warning suppressed as the input is trusted.

## API Response Examples

**Success Response (JSON)**:
```json
{
  "html": "<pre class=\"shiki one-dark-pro\" style=\"background-color:#282c34;color:#abb2bf\" tabindex=\"0\"><code><span class=\"line\"><span style=\"color:#61afef\">print</span><span style=\"color:#abb2bf\">(</span><span style=\"color:#98c379\">\"Hello, Python!\"</span><span style=\"color:#abb2bf\">)</span></span></code></pre>"
}
```

**Error Response (JSON)**:
```json
{
  "error": "Missing code or language parameter"
}
```

## Development Guidelines

- When modifying or creating Svelte components, always adhere to the Svelte 5 runes grammar.

## Future Plans (Implied)

- Further development of the API service.
- Potential expansion of demo features.
