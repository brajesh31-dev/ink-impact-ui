# Ink Pagination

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
