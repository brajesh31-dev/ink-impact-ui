# Stamp Confirm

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
