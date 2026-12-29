# Contributing

Thanks for helping. There are three ways, and the first needs no setup.

## 1. Share a flourish

This is the best way to start. It ends up on [flourishes.dev/community](https://flourishes.dev/community), with your name and your link.

```sh
npx flourishes new --share checked-in      # makes checked-in.json
npx flourishes check checked-in.json       # finds mistakes
npx flourishes strip checked-in.json       # draws every moment, to see the motion
npx flourishes share checked-in.json       # gives you a GitHub link with everything filled in
```

Your coding agent can do the drawing. After `npx flourishes skill`, ask it: "Make a flourish for when someone checks in."

Open the link, press **Propose new file**, then open the pull request. A shared flourish is only data, so it is safe for others to use.

**What gets in:**

- One moment that apps really have, and that the library does not have yet
- A flat icon that is easy to read at 24 pixels
- Calm motion, with the sound and the buzz on the hit
- Your own drawing

## 2. Report a problem

[Open an issue](https://github.com/rjcuff/flourishes/issues/new). Say what you did, what happened, and which browser and device you used. For sound and haptics, the device matters most.

## 3. Change the code

For anything bigger than a fix, open an issue first, so you don't build something that can't go in. You need Node 22 or newer.

```sh
git clone https://github.com/rjcuff/flourishes.git
cd flourishes
npm install
npm --prefix site install
npm run dev     # the site, on localhost:4340
```

| Folder | What is in it |
| --- | --- |
| `src/` | The package: the flourishes, the sounds, and the engine that plays them |
| `components/` | The components |
| `community/` | What people shared |
| `agent/`, `bin/`, `skill/` | Feel Agent, the commands, the MCP server and the skill |
| `site/` | The website |

`vendor/` is made for you, so don't change it by hand.

**Before you open a pull request:**

- `npm test` and `npm run build` pass
- You looked at it on a phone size, with the keyboard, and with reduced motion turned on
- Icons play when they are pressed, not on hover
- The package still needs nothing but React
- One change per pull request, with a picture or a short video if you can see it

## License

What you send in becomes part of Flourishes, under the [MIT license](LICENSE).
