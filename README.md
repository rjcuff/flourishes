# Flourishes

Make your app feel as good as it looks. Icons, sounds and haptics that move together, ready to drop into your app.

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

- **30 flourishes**, each one moment in an app: liked, saved, sent, copied, deleted, paid and more
- **8 components** that become your code: `npx flourishes add save-button like-button`
- **Feel Agent** finds the buttons, waits and errors that nothing answers: `npx flourishes scan`
- **A skill and an MCP server** for coding agents, below

`npx flourishes list` shows every flourish and component, and when to use it.

For React 18 and 19, Next.js, or plain JavaScript with `flourishes/vanilla`. Types are included, and it brings no other packages along.

## With your coding agent

```sh
npx flourishes skill            # Claude Code and Cursor
npx flourishes skill --codex    # Codex

claude mcp add flourishes -- npx -y flourishes mcp    # or as an MCP server
```

Then ask: "Add a like button that feels good", or "Use flourishes to fix the dead spots".

## Good to know

- `setMuted(true)` turns all sound off. Haptics stay.
- People who ask their device for less motion get a short fade and the sound.
- On Android, every flourish has its own buzz in Chrome, Edge and Samsung Internet. On an iPhone there is one small tick for every tap, because Apple does not let websites do more. Everywhere else it is motion and sound.

## Make your own

```sh
npx flourishes new cart-added                    # writes one that works
npx flourishes check flourishes/cart-added.js    # explains mistakes
npx flourishes strip flourishes/cart-added.js    # draws every moment, to see the motion
```

To share one with everybody, start it with `npx flourishes new --share cart-added`. That one is only data, so it is safe for others to use.

## Work on it

- `src/` the package: the flourishes, and the engine that plays them
- `components/` the components
- `community/` what people shared
- `agent/`, `bin/`, `skill/` Feel Agent, the commands, the MCP server and the skill
- `vendor/` is made when you need it: the code reader and the MCP kit that the commands use
- `site/` the website. The name of the project is in `site/src/project.js`

```sh
npm install
npm --prefix site install
npm run dev     # localhost:4340
npm test
```

## License

MIT, also for paid work. The sounds come from [Clonk](https://github.com/rjcuff/clonk), also MIT. The licenses of what the commands use are in `vendor/LICENSES.txt`.
