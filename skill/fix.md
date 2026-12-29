# Find and fix dead spots

A dead spot is where someone does something and nothing answers.

1. Run `npx flourishes scan --json`, or the `find_dead_spots` tool. It reads React code and changes nothing.
2. Open every spot before you change it. The scan reads code, it does not see the screen. Leave out what already answers in a way it could not see, and say which ones.
3. Fix them in this order: `fail`, `wait`, `copy`, `mouse`, `press`. The first ones leave people guessing, the last one only feels flat.
4. Scan again, and tell the person the score before and after, what changed, and what you left alone.

## How to fix each kind

**fail**: an error that nobody hears about. Say what went wrong and what to do now, next to where it happened. Add `failed` with `useFlourish` if it is the answer to a press. Keep the `console.error`.

**wait**: work with no sign of it. If the button starts it, use `loading` and return the promise from `until`. It shows a cross if that promise fails, so do not swallow the error before it gets there.

**copy**: use `copied` for the button. Only play it when the copy worked:

```jsx
const [icon, player] = useFlourish(copied);
await navigator.clipboard.writeText(text);
player.current.play();
```

**mouse**: a `<div onClick>` becomes a `<button type="button">`. Keep how it looks.

**press**: if many buttons share a style, fix that one style.

```css
button { transition: transform 150ms cubic-bezier(0.23, 1, 0.32, 1); }
button:active:not(:disabled) { transform: scale(0.97); }
@media (prefers-reduced-motion: reduce) { button:active { transform: none; } }
```

Do not give every button a flourish. Most need a pressed state and nothing else. The scan names one where it fits. Use it for the main things people do here, like a like, a save or an order, and leave the rest.
