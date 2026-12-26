# Developer integration

[Catalog](../README.md#current-controls) · [Events](events.md) · [TypeScript](../README.md#api-guides-and-optional-typescript) · [Testing](testing.md)

## Option 1: serve a single standalone ES module

Each runtime is a single JavaScript file under components/. Copy the one module you need into your own web application, serve it through the normal HTTP/module path, and use its exact tag.

```html
<form id="editor">
  <ii-pressure-type name="pressure" value="40"></ii-pressure-type>
  <button type="reset">Reset</button>
</form>
<script type="module">
  import './components/pressure-type.js';
  const field = document.querySelector('ii-pressure-type');
  field.addEventListener('change', ({detail}) => console.log(detail.value));
</script>
```

The component module includes scoped styles, its visual paths and all event logic. No additional stylesheet, font, media asset, framework or npm package is needed. Use a local HTTP server, not an assumption that every browser permits loading modules directly from file://.

If script runs before its definition, await customElements.whenDefined with the exact tag. Querying a textual element before definition is not equivalent to an upgraded native control.

## Option 2: optional local package integration

For a locally checked-out development source:

```sh
npm install --offline /absolute/path/to/ink-impact-ui
```

Then import only the package subpath for the needed module in a compatible development/bundler environment:

```ts
import '@brajesh31-dev/ink-impact-ui/ink-vector-pad';
const pad = document.createElement('ii-ink-vector-pad');
pad.value = [25, 75];
document.body.append(pad);
```

The current source manifest maps 14 typed subpaths to their individual modules. The optional declaration provides the tag and public API types. Plain JavaScript does not require TypeScript. These instructions cover the local source package, not a claim of registry publication. Actual registry/archive preparation is separate from the Pages gallery, and public staging is deferred.

When integrating direct files rather than a bundler, import relative URLs instead of bare npm-style specifiers.

## Native form and state semantics

Most named hosts contribute one scalar string. JSON-encoded values represent pairs or permutations; independent multi-selection contributes repeated entries. Use native FormData rather than examining internal CSS or shadow controls.

```js
const data = new FormData(document.querySelector('form'));
const intervalText = data.get('interval');
const interval = intervalText === null ? null : JSON.parse(intervalText);
const impressions = data.getAll('impressions');
```

Property writes are normally silent state changes. User operations emit the relevant input/change after normalization. Configured attributes remain reset defaults. Some controls have noncommitting preview/draft states; application code should use committed public state rather than decoration. See [the complete state/event matrix](events.md).

## Slots and layout

Ink Fold and Ink Splitter accept actual caller-owned DOM nodes. Fold uses a default slot, and Splitter accepts before/after named slots. Their content must obey normal application accessibility and responsive layout practices.

Use the surrounding application's CSS to size the host and place it in a grid/flex layout. The runtime uses scoped styles and a bounded maximum width; the host can fit narrower containers. Do not assume internal shadow class names are stable theme APIs. Test the actual control in its embedding layout under narrow widths and zoom.

## Native constraints and application responsibility

Required note validation is only provided by Ink Typewriter. Other control domains normalize input to their supported bounds. An application requiring a positive approval, rating, selection or backend authorization must perform that domain validation itself.

ElementInternals exposes UI state to the browser form. It is not a defense against malicious code or invalid server input. The application must validate all incoming form data at its own trust boundary and escape user-provided text when rendering it elsewhere.

Use individual [standalone gallery routes](../README.md#standalone-gallery-routes) as runnable proofs of requested operations and form data. Every guide documents the actual supported property types, defaults, events and manual scenarios.

