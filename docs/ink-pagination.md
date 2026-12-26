# Ink Pagination

[Live standalone demo](../examples/ink-pagination.html) · [Runtime source](../components/ink-pagination.js) · [Optional TypeScript declaration](../types/ink-pagination.d.ts) · [Catalog](../README.md#current-controls)

Copy `components/ink-pagination.js` alone. The original authored FWIP glyph paths, book geometry, page marker motion, native controls and form integration are all contained in one standalone module.

```html
<script type="module" src="./ink-pagination.js"></script>
<ii-ink-pagination name="page" value="3" pages="10"></ii-ink-pagination>
```

## Application operation

A real bounded page selector with first, previous, next and last navigation, plus a numeric draft field and explicit Go action. Enter in the page field commits its normalized numeric page without submitting the surrounding form. The FWIP lettering and page crease move to the real current page's normalized book position.

The value property is the committed integer page. The pages attribute establishes the bound, normalized to 1–100 (default 12). Programmatic values clamp to the supported range. A change to pages can clamp the prior value silently. The initial value attribute defines form reset.

## Integration contract

User navigation dispatches composed bubbling input, change and pagechange with detail.page and detail.pages. The outer application uses the pagechange event to render actual data:

```js
document.querySelector('ii-ink-pagination').addEventListener('pagechange', ({detail}) => {
  showPage(detail.page);
});
```

The host's native form value is the committed page string, not the uncommitted draft number field. The disabled property/attribute and disabled ancestor fieldset disable navigation and omit the contribution.

## Accessibility and motion

Navigation uses four labeled native buttons, disabled at the applicable bounds. A labeled spinbutton and Go action allow direct jump. A live status reports actual page/total; decorative glyphs and book geometry are hidden from assistive technology. Reduced-motion disables movement transitions and retains state.

## State contract reference

| Surface | Contract |
|---|---|
| `value` property | Committed integer from 1 to current pages |
| `pages` attribute | Read-only getter normalizes to integer 1–100, default 12 |
| `value` attribute | Initial committed page and native reset default (clamped to pages) |
| Numeric draft | Inner spinbutton; does not change host value until Go or Enter |
| `name` | Committed page string in native FormData |
| `disabled` | Disables all navigation and jump controls; omits form value |

A first/previous/next/last operation changes the actual current page. The book crease and FWIP word reflect normalized position (page − 1) / (pages − 1), with zero when there is only one page. They do not control content retrieval; the surrounding app must render the selected data itself.

## Application example: a local list with real page selection

```html
<form id="page-options">
  <ii-ink-pagination name="page" pages="4" value="1"></ii-ink-pagination>
</form>
<p id="page-content"></p>
<script type="module">
  import './components/ink-pagination.js';
  const pager = document.querySelector('ii-ink-pagination');
  const records = ['Opening','Ink study','Motion study','Appendix'];
  const render = page => document.querySelector('#page-content').textContent = records[page - 1];
  pager.addEventListener('pagechange', ({ detail }) => render(detail.page));
  render(pager.value);
  pager.value = 3;
  render(pager.value);
</script>
```

Committed user navigation emits input, change and pagechange with detail.page and detail.pages, after synchronizing the real value. When saving one page, use just one suitable event; listening to all three for the same action can duplicate side effects. Drafting a number does not emit a committed page event. Enter in the jump field prevents outer-form submission and commits the normalized page. First/previous and next/last disable at the corresponding boundaries.

## Configuration, accessibility and edge cases

Change the pages attribute if the surrounding data has a different number of pages. If the current page is now beyond the limit, the current value clamps silently; update your application content in the same configuration handler. A single-page domain disables boundary navigation and the visual ratio remains zero.

The native buttons have explicit page-direction labels, the jump field has a visible label and actual number semantics, and the status communicates the current page count. Use keyboard or pointer controls without relying on the FWIP geometry. With reduced motion all actual selection and page events are unchanged.

## Verification and troubleshooting

The hosted regression starts at 3, clicks Next to reach 4, then Last to reach 10, confirms Next disabled, enters 7 and commits via Enter. It verifies page value 7, normalized crease position 6/9, native FormData and reset to 3 at each viewport. Standalone example submission verifies the module in isolation.

Manual checks: pages=1, invalid/out-of-range draft, reducing pages beneath the current value, independent instances, disabled host/fieldset and programmatic page assignment. If entering a number doesn't navigate immediately, that is intentional draft behavior; activate Go or Enter. If your content does not update after a programmatic property write, call your renderer explicitly because user events are intentionally silent on scripted assignments.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
