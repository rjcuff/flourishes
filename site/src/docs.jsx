import { pieces } from 'virtual:facts';
import { getLogoUsage, LOGOS } from '../../agent/logos.js';
import { RULES } from '../../agent/words.js';
import { PIECES } from './pieceList.js';
import { NAME, PACKAGE } from './project.js';

const MCP = `npx -y ${PACKAGE} mcp`;

// Every page of the docs. A part has a title, and then text, code or a list of [what, about it].
export const DOCS = [
  {
    path: 'docs', title: 'Get started', about: 'Your first flourish, in a minute.',
    parts: [
      { title: 'Install it', text: 'For React 18 and newer, or no framework at all.', code: `npm install ${PACKAGE}` },
      { title: 'Put one on a page and press it', code: `import { Flourish, liked } from '${PACKAGE}';\n\nexport default function App() {\n  return <Flourish of={liked} label="Like" size={48} />;\n}` },
      { title: 'Or let your coding agent do it', text: <>More in <a href="/docs/agents">Skill and MCP</a>.</>, code: `npx ${PACKAGE} skill` },
      { title: 'Next.js', text: 'Works as it is. A file with onClick, onChange or useState in it needs "use client" at the top, as always.' },
    ],
  },
  {
    path: 'docs/react', title: 'React', about: 'One button and one hook.',
    parts: [
      { title: 'Something someone pressed', text: 'Flourish is a real button. Without text in it, give it a label.', code: `import { copied, Flourish } from '${PACKAGE}';\n\n<Flourish of={copied} className="button" onClick={copyLink}>Copy link</Flourish>\n<Flourish of={copied} label="Copy link" onClick={copyLink} />` },
      { title: 'Something that switches on and off', text: 'Leave out isOn, and the button keeps the state itself.', code: '<Flourish of={liked} label="Like" isOn={isLiked} onChange={setIsLiked} />' },
      { title: 'Something that takes time', text: 'It goes round until your promise settles, then shows a check or a cross.', code: '<Flourish of={loading} until={() => save(file)}>Save</Flourish>' },
      { title: 'Something nobody pressed', text: 'Browsers keep sound off until the first press on the page.', code: `const [icon, player] = useFlourish(failed);\n\nplayer.current.play();` },
      {
        title: 'What Flourish takes',
        list: [
          ['of', 'The flourish'],
          ['label', 'What a screen reader says when there is no text'],
          ['size', 'A number of pixels, or any CSS size. 1.5em if left out'],
          ['isOn, defaultOn, onChange', 'For the ones that switch on and off'],
          ['until', 'Returns the promise that loading waits for'],
          ['sound', 'false plays it without sound and haptics'],
          ['effect', 'false leaves out what happens around a logo'],
          ['onFrame', 'Gets the time in ms on every frame, to move something else along'],
          ['Anything else', 'Goes to the button'],
        ],
      },
    ],
  },
  {
    path: 'docs/javascript', title: 'Plain JavaScript', about: 'For any button on any page.',
    parts: [
      { title: 'Add one to a button', code: `import { addFlourish, liked } from '${PACKAGE}/vanilla';\n\nconst like = addFlourish(button, liked, {\n  size: 32,\n  isOn: false,\n  onChange: (isOn) => save(isOn),\n});` },
      { title: 'Something that takes time', code: 'addFlourish(button, loading, { until: () => save(file) });' },
      {
        title: 'What you get back',
        list: [['play()', 'Plays it without a press'], ['set(isOn)', 'Switches it on or off'], ['seek(ms)', 'Shows one exact moment'], ['setSpeed(0.1)', 'Ten times slower'], ['remove()', 'Takes the icon out of the button again']],
      },
    ],
  },
  {
    path: 'docs/components', title: 'Components', about: 'Finished ones, that become your code.',
    parts: [
      { title: 'Add one', text: 'Puts its jsx and css in ./flourishes, and types if you use TypeScript. Files you already have are left alone.', code: `npx ${PACKAGE} add save-button like-button` },
      { title: 'Use it', code: pieces['save-button'].usage },
      { title: 'All of them', list: PIECES.map(({ name, title }) => [<a href={`/${name}`}>{title}</a>, pieces[name].use]) },
    ],
  },
  {
    path: 'docs/logos', title: 'Logos', about: 'Company logos for sign in, connect and share buttons.',
    parts: [
      { title: 'Use one', text: 'They have their own place in the package, so they only load when you use them.', code: getLogoUsage('google') },
      { title: 'Without the effect', text: 'Leaves out what happens around the logo. It still moves, sounds and buzzes.', code: getLogoUsage('google', { effect: false }) },
      { title: 'Without React', code: `import { addFlourish } from '${PACKAGE}/vanilla';\nimport { github } from '${PACKAGE}/logos';\n\naddFlourish(button, github, { effect: false });` },
      { title: 'Good to know', list: [['Colors', 'A logo is always in its own colors. Black ones take the color of your text'], ['Shape', 'Never redrawn, turned or stretched. Only moved, and made a bit bigger or smaller'], ['Rules', 'A logo belongs to its company. Use it only for that company, and follow its rules'], ['Slack', 'Not here, because it does not allow its logo to be animated']] },
      { title: 'All of them', list: Object.entries(LOGOS).map(([name, { title, use }]) => [<a href={`/${name}`}>{title}</a>, use]) },
    ],
  },
  {
    path: 'docs/agents', title: 'Skill and MCP', about: 'Your coding agent learns the whole library.',
    parts: [
      { title: 'Skill for Claude Code and Cursor', text: 'Goes in .claude/skills. Run it again after an update.', code: `npx ${PACKAGE} skill` },
      { title: 'Skill for Codex', text: 'Goes in .agents/skills.', code: `npx ${PACKAGE} skill --codex` },
      { title: 'MCP for Claude Code', code: `claude mcp add ${PACKAGE} -- ${MCP}` },
      { title: 'MCP for Codex', code: `codex mcp add ${PACKAGE} -- ${MCP}` },
      { title: 'MCP for Cursor and others', text: 'In Cursor this goes in .cursor/mcp.json.', code: `{\n  "mcpServers": {\n    "${PACKAGE}": {\n      "type": "stdio",\n      "command": "npx",\n      "args": ["-y", "${PACKAGE}", "mcp"]\n    }\n  }\n}` },
      { title: 'Then ask', list: [['"Add a like button that feels good"'], ['"Use flourishes to fix the dead spots"'], ['"Make a flourish for when someone checks in"']] },
      {
        title: 'What the MCP server can do', text: 'It only reads.',
        list: [['list_flourishes, get_flourish', 'The icons, when to use them, and their code'], ['list_components, get_component', 'The same for components'], ['list_logos', 'The company logos, and how to use them'], ['find_dead_spots', 'Runs Feel Agent on a folder'], ['plan_feel, check_motion', 'Pro. What every button deserves, and which animations feel wrong'], ['switch_pack', 'Pro. Moves your app to another pack'], ['draw_icon, look_at_icon', 'Pro. New icons in the style of a pack, and a picture of every frame']],
      },
    ],
  },
  {
    path: 'docs/feel-agent', title: 'Feel Agent', about: 'Finds where someone does something and nothing answers.',
    parts: [
      { title: 'Scan your app', text: 'Reads React code on your computer. It changes nothing and sends nothing.', code: `npx ${PACKAGE} scan\nnpx ${PACKAGE} scan src --all` },
      { title: 'What it looks for', list: Object.values(RULES).map(({ title }) => [title]) },
      { title: 'Fix them', text: <>With the <a href="/docs/agents">skill</a>, ask your agent: "Use flourishes to fix the dead spots".</> },
      { title: 'In your build', text: 'Fails when the score is under 80.', code: `npx ${PACKAGE} scan --min 80` },
    ],
  },
  {
    path: 'docs/sound', title: 'Sound and haptics', about: 'What people hear and feel, and how to turn it off.',
    parts: [
      { title: 'Turn all sound off', text: 'For the sound setting in your app. Haptics stay.', code: `import { getMuted, setMuted } from '${PACKAGE}';\n\nsetMuted(true);` },
      { title: 'Or for one button', text: 'Without sound and haptics.', code: '<Flourish of={liked} label="Like" sound={false} />' },
      { title: 'Only a sound', text: 'For something without an icon. On Android it buzzes too.', code: `import { playSound } from '${PACKAGE}';\n\nplaySound('tap');\nplaySound('drop', { force: 0.9, buzz: 24 });` },
      { title: 'Change a buzz', text: 'It is the last number of a sound, in ms. A list is buzz, pause, buzz.', code: `import { saved } from '${PACKAGE}';\n\nconst heavier = { ...saved, sounds: [[0, 'tap', 0.4, 10], [145, 'drop', 0.9, 40]] };` },
      {
        title: 'Feel nothing?', list: [['iPhone', 'System Haptics needs to be on, in Settings, Sounds & Haptics'], ['Android', 'Vibration needs to be on, and some phones turn it off to save battery']],
      },
      {
        title: 'What people feel',
        list: [
          ['Android, in Chrome, Edge and Samsung Internet', 'Each one has its own buzz: light for a like, heavy for a lid that shuts, twice for an error'],
          ['iPhone, from iOS 18', 'One small tick for every tap, the same for all. Apple does not let websites do more'],
          ['Firefox on Android, and computers', 'Motion and sound'],
          ['With reduced motion on', 'A short fade and the sound, and nothing jumps'],
        ],
      },
    ],
  },
  {
    path: 'docs/make', title: 'Make your own', about: 'Start from one that works.',
    parts: [
      { title: 'Start, check and look', text: 'strip draws every moment in one picture.', code: `npx ${PACKAGE} new cart-added\nnpx ${PACKAGE} check flourishes/cart-added.js\nnpx ${PACKAGE} strip flourishes/cart-added.js` },
      { title: 'Use it', code: `import { Flourish } from '${PACKAGE}';\nimport { cartAdded } from './flourishes/cart-added';\n\n<Flourish of={cartAdded}>Add to cart</Flourish>` },
      { title: 'Change one of ours', text: 'Copies its code into your project.', code: `npx ${PACKAGE} add liked` },
      { title: 'Share one', text: <>For the <a href="/community">community page</a>. A shared one is only data, no code.</>, code: `npx ${PACKAGE} new --share checked-in\nnpx ${PACKAGE} check checked-in.json\nnpx ${PACKAGE} share checked-in.json` },
    ],
  },
  {
    path: 'docs/license', title: 'License', about: 'Free under the MIT license, also in paid work.',
    parts: [
      {
        title: 'Made with',
        list: [
          ['Sounds', <><a href="https://github.com/rjcuff/clonk">Clonk</a>, by Ryan Cuff. MIT</>],
          ['The tick on iPhone', <>An idea from <a href="https://github.com/lochie/web-haptics">web-haptics</a> and <a href="https://github.com/tijnjh/ios-haptics">ios-haptics</a></>],
          ['Logos', <>They belong to their companies. The files are from <a href="https://simpleicons.org">Simple Icons</a> (CC0), <a href="https://thesvg.org">theSVG</a>, <a href="https://lobehub.com/icons">Lobe Icons</a> and <a href="https://github.com/gilbarbara/logos">SVG Logos</a>. The MIT license is not for them</>],
          ['Type on this site', <><a href="https://vercel.com/font">Geist</a>, by Vercel. SIL Open Font License</>],
          ['Motion', <>Checked against the <a href="https://github.com/emilkowalski/skills">design skills</a> of Emil Kowalski and the motion skill of LottieFiles</>],
        ],
      },
      { title: 'All license texts', text: <><a href="/licenses.txt">For this site</a>. The ones for the package are in it, in vendor/LICENSES.txt.</> },
    ],
  },
].map((page) => ({ ...page, summary: `${page.about} Part of the ${NAME} docs.` }));
