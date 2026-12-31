---
name: flourishes
description: Gives an app UI feel with flourishes, icons and components whose motion, sound and haptics are timed together. Use when adding feedback for saved, liked, sent, copied, deleted, shared, downloaded, paid, loading or failed, for a save, like or follow button, star rating, password field, checklist, copy field or a list with undo, when an app feels dead, flat or unresponsive, to find and fix dead spots, or to make a new flourish.
---

# Flourishes

A flourish is one moment in an app, like a like or an error. Its icon, motion, sound and haptics sit on one timeline and meet at the hit.

## Pick the job

- **Add one moment**: use a flourish, below.
- **A save button, a like with a count, a link to copy, a list to delete from**: use a component, below.
- **"Fix the dead spots", "make it feel better"**: read [fix.md](fix.md).
- **A moment that the library does not have**: read [make.md](make.md).

## Use one

`npm install flourishes`, then:

```jsx
import { Flourish, liked, loading } from 'flourishes';

<Flourish of={liked} label="Like" isOn={isLiked} onChange={setIsLiked} />
<Flourish of={loading} until={() => save(file)}>Save</Flourish>
```

| Flourish | Use it for |
| --- | --- |
| `saved`, `liked`, `starred`, `followed`, `pinned`, `hidden`, `opened`, `played`, `dimmed`, `muted`, `expanded`, `checked`, `reacted`, `voted`, `recorded`, `connected`, `filtered`, `approved`, `silenced` | Things that switch on and off. They take `isOn` and `onChange` |
| `sent`, `copied`, `deleted`, `added`, `uploaded`, `locked`, `shared`, `downloaded`, `edited`, `archived`, `undone`, `refreshed`, `scheduled`, `commented`, `searched`, `reminded`, `published`, `mailed`, `translated`, `generated`, `joined`, `called`, `captured`, `granted`, `switched`, `launched`, `located`, `gifted`, `adjusted`, `home`, `welcomed`, `entered`, `inspired`, `shipped`, `brewed`, `charged`, `guarded`, `linked`, `tagged`, `explored`, `waited`, `read`, `grown`, `flagged`, `tuned`, `filed`, `online`, `shredded`, `erased`, `cleared`, `exited`, `asked`, `blocked`, `printed`, `scanned`, `coded`, `painted` | Something someone just did. They take `onClick` |
| `loading` | Anything that takes time. `until` returns a promise, and the icon becomes a check, or a red cross if the promise fails. Before that it is an open ring. `save-button` has no icon until it is pressed |
| `done`, `paid`, `failed`, `warned`, `notified` | Something that happened by itself |
| `lit`, `won`, `celebrated` | A streak that goes on, a goal that is reached, and something big. Keep `celebrated` for once in a while |

For what nobody pressed:

```jsx
const [icon, player] = useFlourish(failed);
player.current.play();
```

- `Flourish` is a real `<button>`. Give it the classes the project's buttons have. Never put it in another button.
- With no text inside it, give it a `label` that says what the button does.
- `size` is a number of pixels or any CSS size. It is 1.5em if left out.
- Without React: `addFlourish(button, liked)` from `flourishes/vanilla`.
- People who ask their device for less motion get a fade and the sound. That is built in.
- `playSound('tap')` from `flourishes` plays one of the sounds, and buzzes, for something without an icon.
- `setMuted(true)` turns all sound off. If an app has a sound setting, connect it.

## Company logos

For sign in, connect, pay and follow buttons. They come from `flourishes/logos`:

```jsx
import { Flourish } from 'flourishes';
import { google } from 'flourishes/logos';

<Flourish of={google} onClick={signIn}>Continue with Google</Flourish>
```

There is `google`, `apple`, `github`, `x`, `discord`, `figma`, `notion`, `linear`, `stripe`, `paypal`, `spotify`, `youtube`, `instagram`, `chatgpt` and `claude`. `effect={false}` leaves out what happens around the logo, for a calmer app. Never recolor, redraw or turn a logo, and use it only for its own company. Never make up a logo that is not in the list.

## Components

`npx flourishes add save-button` puts `SaveButton.jsx` and `SaveButton.css` in `./flourishes`. The project owns them from then on, so change them to fit.

| Component | Use it for |
| --- | --- |
| `save-button` | Anything that saves and can take a moment. `onSave` returns a promise |
| `like-button` | A like with its count. `others` is the number of other people |
| `follow-button` | Follow and Following. `isFollowing` and `onChange` |
| `star-rating` | One to five stars. `value` and `onChange` |
| `password-field` | A password input with an eye. Every prop goes to the input |
| `task-row` | Something to do that gets crossed off. `isDone` and `onChange` |
| `cart-button` | Add to cart, and then how many. `count` and `onChange` |
| `message-box` | A message for a chat, comments or an AI. `onSend` returns a promise, and the text comes back if it fails |
| `upload-row` | Pick or drop a file, with progress, stop, try again and start over. `onUpload(file, { onProgress, signal })` returns a promise |
| `workspace-switcher` | `workspaces` is a list of `{ id, name, note }`. `value` and `onChange` |
| `call-bar` | Join a call, mute and leave. `isIn` and `onChange`, `isMuted` and `onMute` |
| `translate-text` | A text in another language. `onTranslate` returns a promise with the translation |
| `feedback-row` | Thumbs up or down, for an answer or a page. `onChange` gets `up`, `down` or `null` |
| `switch` | A setting that is on or off. `label`, `isOn` and `onChange` |
| `copy-field` | A link, a key or a command to copy |
| `delete-button` | Delete something important. The same button asks once more, without a dialog. `onDelete` is called after the second press |
| `hold-button` | Delete something that never comes back, like an account. It has to be held. `onDelete` is called at the end |
| `swipe-row` | A row that is thrown away with a finger, in a list on a phone. `name` and `onDelete` |
| `clear-list` | A list with one button that clears all of it, like recent searches. `title`, `items` and `onClear` |
| `undo-row` | A row that can be deleted, with a few seconds to undo it. Better than asking "are you sure?". `onDelete` is called when the time is over |

## When to leave it out

- Anything done a hundred times a day or with a shortcut. A pressed state is enough there.
- Two at the same time. The one that answers what the person did wins.
- Sound on things that nobody did, unless they asked for it. Use `sound={false}`.
