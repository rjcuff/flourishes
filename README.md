# Flourishes

Make your app feel as good as it looks. Icons, sounds and haptics that add some life to your app. Fun, and still practical.

```sh
npm install flourishes
```

```jsx
import { Flourish, liked } from 'flourishes';

<Flourish of={liked} label="Like" size={48} />
```

Press it. You see it, you hear it, and on a phone you feel it.

**[See and hear them all](https://flourishes.dev)** · [Docs](https://flourishes.dev/docs) · [Community](https://flourishes.dev/community)

## What is in it

- **85 flourishes**, each one moment in an app: liked, saved, sent, copied, deleted, paid and more
- **15 company logos** for sign in, connect and share buttons: Google, Apple, GitHub, Stripe and more
- **19 components** that become your code: `npx flourishes add save-button like-button`
- **Feel Agent** finds the buttons, waits and errors that nothing answers: `npx flourishes scan`
- **A skill and an MCP server** for coding agents, below

**Pro** adds matching packs: Glass, Arcade, made of pixels, and Soft, stuffed like a pillow. `npx flourishes add arcade` puts one in your project, and the first time it asks you to connect your account. Your agent also gets tools to plan the feel of an app, check its motion and draw new icons in the same style. See [pricing](https://flourishes.dev/pricing).

`npx flourishes list` shows every flourish and component, and when to use it.

For React 18 and 19, Next.js, or plain JavaScript with `flourishes/vanilla`. Types are included, and it brings no other packages along.

## Logos

```jsx
import { Flourish } from 'flourishes';
import { google } from 'flourishes/logos';

<Flourish of={google} onClick={signIn}>Continue with Google</Flourish>
<Flourish of={google} effect={false} onClick={signIn}>Continue with Google</Flourish>
```

Each logo has something small around it when you press it. `effect={false}` leaves that out. The logos belong to their companies, so use each one only for its company and follow its rules. The MIT license is not for them.

## With your coding agent

```sh
npx flourishes skill            # Claude Code and Cursor
npx flourishes skill --codex    # Codex

claude mcp add flourishes -- npx -y flourishes mcp    # or as an MCP server
```

Then ask: "Add a like button that feels good", or "Use flourishes to fix the dead spots".

## Good to know

- `setMuted(true)` turns all sound off. Haptics stay.
- The same sound many times in a row gets softer by itself, and comes back after a pause.
- `addSounds({ tap: { samples: [left, right], sampleRate: 48000 } })` puts a sound of your own in the place of ours.
- People who ask their device for less motion get a short fade and the sound.
- On Android, every flourish has its own buzz in Chrome, Edge and Samsung Internet. On an iPhone there is one small tick for every tap, because Apple does not let websites do more. Everywhere else it is motion and sound.

## Make your own

```sh
npx flourishes new cart-added                    # writes one that works
npx flourishes check flourishes/cart-added.js    # explains mistakes
npx flourishes strip flourishes/cart-added.js    # draws every moment, to see the motion
```

To share one with everybody, start it with `npx flourishes new --share cart-added`. That one is only data, so it is safe for others to use.

## Contributing

Share a flourish, report a problem or change the code: [CONTRIBUTING.md](https://github.com/rjcuff/flourishes/blob/main/CONTRIBUTING.md) says how.

## License

MIT, also for paid work. The sounds come from [Clonk](https://github.com/rjcuff/clonk), also MIT. The licenses of what the commands use are in `vendor/LICENSES.txt`.
