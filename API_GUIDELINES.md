# API Guidelines for Code Highlight Service

This document provides guidelines for interacting with the Code Highlight API service.

## Production Base URL

The production deployment of this API service is available at:
`https://hl.fouram.co`

## Endpoints

### Highlight Code

**Endpoint**: `/api/highlight`
**Method**: `POST`

**Description**: Highlights a given code snippet using Shiki and returns the HTML representation.

**Request Body (JSON)**:
- `code` (string, **required**): The raw code string to be highlighted.
- `language` (string, **required**): The programming language of the code (e.g., `javascript`, `typescript`, `python`).
- `theme` (string, *optional*): The Shiki theme to use for highlighting. Defaults to `one-dark-pro` if not provided.

**Example `httpie` Call (using production URL)**:
```bash
http POST https://hl.fouram.co/api/highlight code='console.log("Hello, World!");' language='javascript' theme='github-dark'
```

**Example `httpie` Call (using production URL, default theme)**:
```bash
http POST https://hl.fouram.co/api/highlight code='print("Hello, Python!")' language='python'
```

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
