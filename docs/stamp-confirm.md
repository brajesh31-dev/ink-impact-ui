# Stamp Confirm

[Live standalone demo](../examples/stamp-confirm.html) · [Runtime source](../components/stamp-confirm.js) · [Optional TypeScript declaration](../types/stamp-confirm.d.ts) · [Catalog](../README.md#current-controls)

## Install

Copy one standalone file, `components/stamp-confirm.js`. It contains the original authored SVG THUD glyph geometry, all rendering and all timing logic. No fetch, media, extra stylesheet or runtime dependency.

```html
<script type="module" src="./stamp-confirm.js"></script>
<form>
  <ii-stamp-confirm name="confirmation" duration="800"></ii-stamp-confirm>
  <button type="reset">Reset</button>
</form>
```

## Actual application operation

A deliberate timed confirmation control. Press and hold the actual picture-button until its hand-authored lettering fills with ink. The mark fills in direct proportion to elapsed hold duration, not a disconnected animation. Releasing too early clears progress without changing the form. If the hold reaches the configured threshold, the confirmed Boolean commits once and the visual stamp settles. Use Clear to return to pending.

## API contract

- `confirmed` reads/writes a Boolean. Initial presence of the confirmed attribute defines the form reset value.
- `value` is read-only, either pending or confirmed. This is the string submitted under the host's name.
- `duration` is the hold threshold in milliseconds. The duration attribute normalizes to 400–3000; default 800.
- `disabled` suppresses control interaction, omits the native form value and cancels active work. A disabled fieldset also invokes native form-disabled behavior.
- A user commitment or Clear dispatches both bubbling composed input and change events carrying detail.confirmed. Scripted property assignment and cancelled holds do not dispatch a false operation.

## Timing and input

Pointer capture tracks the actual pressed pointer. Pointer up, pointer cancellation, lost pointer capture, blur, disconnection or disabled state stops an unfinished hold. Native button keyboard operation uses held Space or Enter (repeat events do not restart timing). Escape cancels. Animation frames calculate elapsed time from a monotonic browser clock; no request or timer persists after disconnection.

The progress transition and optical stamp respond to actual value. Reduced motion disables transient transitions but not the functional confirmation threshold. The visible letters are hidden from assistive technology; the native button exposes an operation label, and discrete status reports ready, holding or confirmed.

## Limits

This control is a deliberate UI confirmation, not a cryptographic authorization or proof of a human identity. Use the actual application authorization layer independently.

## State table and observable behavior

| State | Progress | Public state | Form string |
|---|---:|---|---|
| Ready | 0 | confirmed false | pending |
| Holding | Elapsed / duration, bounded 0–1 | confirmed false | pending |
| Early release or cancel | Returns to 0 | confirmed false | pending |
| Completed hold | 1 | confirmed true | confirmed |
| Clear | Returns to 0 | confirmed false | pending |

The duration attribute is a configuration input and the duration getter is read-only. Absent or non-finite input gives 800 milliseconds; finite values clamp to 400–3000 and round to an integer. Changing duration cancels an incomplete hold before redrawing. The Boolean confirmed attribute is presence-based and defines the reset default; confirmed property writes cancel active animation and synchronize the new Boolean immediately.

## Application example: a reversible local confirmation

```html
<form id="ink-confirm">
  <ii-stamp-confirm name="ready" duration="900"></ii-stamp-confirm>
  <button type="submit">Continue</button>
  <button type="reset">Reset</button>
</form>
<script type="module">
  import './components/stamp-confirm.js';
  const form = document.querySelector('#ink-confirm');
  const stamp = form.querySelector('ii-stamp-confirm');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!stamp.confirmed) {
      console.log('Complete the deliberate hold first.');
      return;
    }
    console.log('Local confirmation state:', new FormData(form).get('ready'));
  });
</script>
```

The native field itself does not implement required-validation. Application code must check confirmed explicitly if its workflow requires a positive confirmation. The ink hold is a deliberate UI action, not identity verification, server authorization, a destructive-action safety policy or proof a human operated the browser. A property can set confirmed without any physical hold, so enforce important authorization outside this component.

## Event and timing boundaries

The initial press starts a monotonic measurement; no event advertises a completed operation during incomplete hold. An animation frame calculates progress and updates the actual SVG clip-rectangle height. Releasing early never commits. A completed hold emits input/change exactly once; staying held does not repeat the operation. Clear commits false. Cancelation due to blur, loss of capture, disablement or detachment cancels the scheduled animation frame and restores the incomplete state.

Frame scheduling in background or throttled browsers can delay when the threshold is observed. Do not treat the control as a precision clock. Keyboard users can hold Space/Enter to perform the same timed gesture and use Escape to cancel; keyboard repeat does not restart the measurement. Avoid requiring visual animation completion in surrounding app logic.

## Verification notes

The hosted regression sets the gallery threshold to 600ms, holds Space for 130ms and verifies confirmed false/progress 0; a 710ms hold verifies confirmed true, progress 1 and the actual SVG fill height 156. The native form results and reset/disable behavior then prove the Boolean derives from real state, not visual styling.

Supplemental manual checks include pointer release outside the button after capture, duration changes during a hold, Escape, focus loss and pre-confirmed reset. Verify the accessible button/status changes from Hold to confirm to Confirmation complete, and test with reduced motion. These are interaction contracts, not a claim of comprehensive platform timing certification.

## Verification evidence

The verified existing 14-control gate is [GitHub Actions run 51876739131](https://github.com/brajesh31-dev/ink-impact-ui/actions/runs/51876739131), covering native interactions at 1280, 390 and 320 CSS pixels (reduced motion at 320), strict optional declaration compilation and every isolated one-module example. Manual supplemental checks above are reproducible guidance, not claims of independent browser/assistive-technology certification.
