# API

Base URL: `https://hl.fouram.co`

## Highlight code

`POST /api/highlight` with a JSON body and `Content-Type: application/json`.

- `code` (string, required): the code to highlight.
- `language` (string, required): a language Shiki bundles, or one of its aliases,
  such as `javascript`, `js`, `bash`, `sh`, `php`. `text` highlights nothing.
- `theme` (string, optional): a theme Shiki bundles, or `tablo-light`, the Tablo
  Design System's own ([themes/tablo-light.json](../themes/tablo-light.json)).
  Defaults to `one-dark-pro`.

```sh
http POST https://hl.fouram.co/api/highlight code='print("Hello, Python!")' language=python
http POST https://hl.fouram.co/api/highlight code='console.log("Hi")' language=javascript theme=github-dark
```

### Answers

Every answer is JSON.

`200`, the highlighted HTML:

```json
{
  "html": "<pre class=\"shiki one-dark-pro\" style=\"background-color:#282c34;color:#abb2bf\" tabindex=\"0\"><code><span class=\"line\"><span style=\"color:#56B6C2\">print</span><span style=\"color:#ABB2BF\">(</span><span style=\"color:#98C379\">\"Hello, Python!\"</span><span style=\"color:#ABB2BF\">)</span></span></code></pre>"
}
```

`400`, something wrong with the request:

```json
{ "error": "Missing code or language parameter" }
```

- `Send a JSON object`: the body isn't a JSON object.
- `Missing code or language parameter`: `code` or `language` is missing or empty.
- `code, language and theme must be strings`
- Shiki's own message for a language or a theme it doesn't bundle, such as
  ``Language `nope` is not included in this bundle. …``

`500`, something failed on our side: `{ "error": "Failed to highlight code" }`.

A `POST` without a JSON content type is refused by SvelteKit's CSRF check with a
`403` in plain text, before it reaches the endpoint.
