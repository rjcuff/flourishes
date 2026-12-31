import { getName, getProp, getTexts, has, hasSpread, isCall, isFunction, walk } from './tree.js';

// Which flourish fits a button, by the words on it.
const MOMENTS = [
  ['granted', /\b(create|new|generate) (an? )?(api |access )?key\b|\bgrant access\b/i],
  ['silenced', /\b(un)?mute (the )?(mic|microphone)\b/i],
  ['mailed', /\bsend (an? )?e-?mail\b|\bemail me\b/i],
  ['published', /\bpublish\b|\bgo live\b/i],
  ['copied', /\bcop(y|ied)\b/i],
  ['shredded', /\b(delete|remove) (forever|permanently)\b|\bdelete (my |your )?account\b/i],
  ['cleared', /\bclear (all|history|list|cache|recent)\b/i],
  ['deleted', /\b(delete|remove|trash|discard)\b/i],
  ['liked', /\b(like|unlike|heart|favou?rite)\b/i],
  ['voted', /\b(upvote|vote)\b/i],
  ['commented', /\b(add|post|leave)( a)? comment\b|^comment$/i],
  ['saved', /\b(save|bookmark)\b/i],
  ['shared', /\b(share|invite)\b/i],
  ['sent', /\b(send|submit|reply|post)\b/i],
  ['starred', /\bstar\b/i],
  ['followed', /\b(follow|unfollow|subscribe)\b/i],
  ['pinned', /\b(un)?pin\b/i],
  ['downloaded', /\b(download|export)\b/i],
  ['archived', /\barchive\b/i],
  ['undone', /\bundo\b/i],
  ['refreshed', /\b(refresh|reload)\b/i],
  ['played', /\b(play|pause)\b/i],
  ['muted', /\b(un)?mute\b/i],
  ['dimmed', /\b(dark|light) (mode|theme)\b|\btoggle theme\b/i],
  ['added', /\badd to (cart|bag|basket|list)\b/i],
  ['uploaded', /\bupload\b/i],
  ['connected', /\b(dis)?connect\b/i],
  ['recorded', /\b(start|stop) recording\b|^record$/i],
  ['reminded', /\bremind me\b|\bset (a )?reminder\b/i],
  ['searched', /^search$/i],
  ['filtered', /^filters?$/i],
  ['joined', /\b(join|start) (the )?(video )?(call|meeting)\b/i],
  ['translated', /\btranslate\b/i],
  ['generated', /\b(re)?generate\b/i],
  ['captured', /\btake (a )?(photo|picture|screenshot)\b/i],
  ['launched', /\b(launch|deploy)\b/i],
  ['switched', /\bswitch (workspace|team|project|organization)\b/i],
  ['located', /\b(use|share) (my )?(current )?location\b/i],
  ['approved', /\bthumbs up\b|^(approve|helpful)$/i],
  ['called', /^call( |$)/i],
  ['adjusted', /^(open )?settings$/i],
  ['home', /^(go )?home$/i],
  ['welcomed', /^(my |view )?(profile|account)$/i],
  ['entered', /^(sign|log) in$/i],
  ['shipped', /\btrack (my |your )?(order|package|delivery)\b/i],
  ['charged', /\b(add|buy) credits\b/i],
  ['linked', /\b(add|insert) (a )?link\b/i],
  ['tagged', /\badd (a )?tag\b/i],
  ['explored', /^(explore|discover)$/i],
  ['exited', /^(sign|log) ?out$/i],
  ['asked', /^(get )?help$/i],
  ['blocked', /^block( |$)/i],
  ['printed', /^print( |$)/i],
  ['scanned', /\bscan (a |the )?(qr )?code\b|^scan$/i],
  ['coded', /\b(view|show) (the )?(code|source)\b/i],
  ['read', /^read (more|the docs)$/i],
  ['grown', /^(analytics|statistics|stats)$/i],
  ['flagged', /^report( |$)/i],
];
const TELLS = /toast|notify|notif|snackbar|alert|message\.|enqueue|^on(Error|Success|Copy|Copied)|captureException|dispatch|navigate|push$|replace$|redirect|play$|haptic|vibrate/i;
const SETS = /(^|\.)(set[A-Z]\w*|setState)$/;
const WAITS = /load|pend|busy|saving|submit|sending|progress|spinner|isMutating|status|transition/i;
// Fast enough that nobody has to be told to wait.
const INSTANT = /clipboard|copy|^set[A-Z]|\.play$|requestFullscreen/i;
const WORKS = /(^|\.)(fetch|axios|mutate|mutateAsync)(\.\w+)?$/;

const split = (text) => text.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]/g, ' ');
const isConsole = (node) => isCall(node) && getName(node).startsWith('console.');
const saysSomething = (node) => isCall(node) && !isConsole(node) && (TELLS.test(getName(node)) || SETS.test(getName(node)));

// What a function is called, or what it is given to: const save = ..., useCallback(() => ...).
function findFunctions(tree) {
  const functions = new Map();
  walk(tree.program, (node) => {
    if (node.type === 'FunctionDeclaration' && node.id) functions.set(node.id.name, node);
    if (node.type === 'VariableDeclarator' && node.id.type === 'Identifier') {
      const made = isFunction(node.init) ? node.init : isCall(node.init ?? {}) ? node.init.arguments.find(isFunction) : null;
      if (made) functions.set(node.id.name, made);
    }
  });
  return functions;
}

// The code that runs on a press: the handler, and the functions of this file that it calls.
function getHandlerCode(prop, functions) {
  const value = prop?.value?.expression;
  if (!value) return { code: [], isKnown: false };
  const code = [];
  let isKnown = true;
  const add = (node) => {
    if (!node || code.includes(node) || code.length > 6) return;
    code.push(node);
    walk(node, (child) => {
      const name = isCall(child) && child.callee.type === 'Identifier' ? child.callee.name : '';
      if (functions.has(name)) add(functions.get(name));
    });
  };
  if (value.type === 'Identifier') {
    if (functions.has(value.name)) add(functions.get(value.name)); else isKnown = false;
  } else add(value);
  return { code, isKnown };
}

export function describeButton(element, handler) {
  const inside = [];
  for (const part of element.children) {
    walk(part, (child) => {
      if (child.type === 'JSXAttribute') return false;
      if (child.type === 'ConditionalExpression') { inside.push(...getTexts(child.alternate)); return false; }
      if (child.type === 'JSXText') inside.push(child.value);
      if (child.type === 'StringLiteral' && /\w/.test(child.value)) inside.push(child.value);
    });
  }
  const label = getTexts(getProp(element, 'aria-label')?.value)[0] ?? inside.join(' ').replace(/\s+/g, ' ').trim();
  const name = getName(handler?.value?.expression) || (() => {
    let found = '';
    if (handler?.value) walk(handler.value, (node) => { if (!found && isCall(node)) found = getName(node); });
    return found;
  })();
  const words = `${label} ${split(name)}`;
  return { label: label.slice(0, 32), moment: MOMENTS.find(([, test]) => test.test(words))?.[0] };
}

// Whether something changes while a button is held down. null means that we can not tell.
function hasPressedState(element, { texts, styles }) {
  if (getProp(element, 'whileTap')) return true;
  const className = getProp(element, 'className');
  if (hasSpread(element)) return null;
  const found = getTexts(className?.value);
  let isUnsure = false;
  if (className?.value?.expression) {
    walk(className.value.expression, (node, parents) => {
      if (node.type !== 'Identifier') return;
      const parent = parents.at(-1);
      if (/MemberExpression$/.test(parent?.type) && parent.property === node) { found.push(node.name); return; }
      if (isCall(parent ?? {}) && parent.callee === node && /^(cn|clsx|classNames|classnames|twMerge|cx)$/.test(node.name)) return;
      if (texts.has(node.name)) found.push(...texts.get(node.name)); else if (/class|variant|style/i.test(node.name) && !parents.some((above) => /MemberExpression$/.test(above.type))) isUnsure = true;
    });
  }
  const words = found.join(' ').split(/\s+/);
  if (words.some((word) => /(^|:)(group-|peer-)?active:|data-\[?pressed|press/i.test(word))) return true;
  if (styles.hasButton || words.some((word) => styles.classes.has(word))) return true;
  return isUnsure ? null : false;
}

// Finds which class names have an :active or [data-pressed] style.
export function readStyles(files) {
  const styles = { classes: new Set(), hasButton: false };
  const read = (text) => {
    for (const [selector] of text.matchAll(/[^{};]*(:active|\[data-pressed|\[aria-pressed)[^{};]*(?=\{)/g)) {
      for (const [, name] of selector.matchAll(/\.([\w-]+)/g)) styles.classes.add(name);
      if (/(^|[\s,(])button(?![\w-])/.test(selector)) styles.hasButton = true;
    }
    // .button { &:active { ... } }
    for (const [, outer] of text.matchAll(/([^{}]+)\{(?:[^{}]|\{[^{}]*\})*?&:active/g)) {
      for (const [, name] of outer.matchAll(/\.([\w-]+)/g)) styles.classes.add(name);
      if (/(^|[\s,(;])button(?![\w-])/.test(outer)) styles.hasButton = true;
    }
    // .button { @apply active:scale-95; }
    for (const [, outer] of text.matchAll(/([^{}]+)\{[^{}]*@apply[^;{}]*\bactive:/g)) {
      for (const [, name] of outer.matchAll(/\.([\w-]+)/g)) styles.classes.add(name);
      if (/(^|[\s,(;])button(?![\w-])/.test(outer)) styles.hasButton = true;
    }
  };
  for (const { text } of files) read(text.replace(/\/\*[\s\S]*?\*\//g, ''));
  return styles;
}

// A component, a hook, or a class with a render. Not a server component: nobody is there to press it.
const screens = new WeakMap(); // the answer for each function, because it is asked a lot
function isScreen(node) {
  if (!screens.has(node)) screens.set(node, findOutIfScreen(node));
  return screens.get(node);
}
function findOutIfScreen(node) {
  if (/^Class(Declaration|Expression)$/.test(node.type)) return has(node.body, (child) => child.type === 'ClassMethod' && child.key.name === 'render');
  if (!isFunction(node) || node.async) return false;
  return has(node.body, (child) => child.type === 'JSXElement' || child.type === 'JSXFragment');
}

// Looks at one file. Calls spot({ rule, node, answers, label, flourish }) for everything that should answer.
// answers is whether it does.
export function checkFile(tree, styles, spot) {
  const functions = findFunctions(tree);
  const texts = new Map();
  let hasMarkup = false;
  walk(tree.program, (node) => {
    if (node.type === 'JSXElement') hasMarkup = true;
    if (node.type === 'VariableDeclarator' && node.id.type === 'Identifier' && !isFunction(node.init)) texts.set(node.id.name, getTexts(node.init));
  });

  const seen = new Set(); // a handler that two buttons share is one spot
  walk(tree.program, (node, parents) => {
    if (node.type === 'JSXElement') {
      const tag = getName(node.openingElement.name);
      const handler = getProp(node, 'onClick') ?? getProp(node, 'onSubmit');
      const about = describeButton(node, handler);
      const isAlwaysDisabled = getProp(node, 'disabled') && !getProp(node, 'disabled').value;
      if (/^(motion\.|m\.)?button$/.test(tag) && !isAlwaysDisabled) {
        const answers = hasPressedState(node, { texts, styles });
        if (answers !== null) spot({ rule: 'press', node, answers, label: about.label, flourish: about.moment });
      }
      if (tag === 'Flourish') spot({ rule: 'press', node, answers: true });
      if (/^(div|span|li|td|tr|img|p|section)$/.test(tag) && getProp(node, 'onClick') && !hasSpread(node)) {
        const value = getProp(node, 'onClick').value?.expression;
        const onlyStops = isFunction(value) && !has(value.body, (child) => isCall(child) && !/stopPropagation|preventDefault/.test(getName(child)));
        const holdsControl = node.children.some((child) => has(child, (inner) => inner.type === 'JSXElement' && /^(button|input|select|a)$|Button$/.test(getName(inner.openingElement.name))));
        const onlyCloses = isFunction(value) && !has(value.body, (child) => isCall(child) && !(SETS.test(getName(child)) && child.arguments[0]?.value === false));
        const isBackdrop = /close|dismiss|hide|cancel|overlay|backdrop/i.test(`${getName(value)} ${getTexts(getProp(node, 'className')?.value).join(' ')}`) || getProp(node, 'aria-hidden');
        if (!onlyStops && !onlyCloses && !holdsControl && !isBackdrop) {
          spot({ rule: 'mouse', node, answers: Boolean(getProp(node, 'onKeyDown') || (getProp(node, 'role') && getProp(node, 'tabIndex'))), label: about.label });
        }
      }
      if (handler) {
        const { code, isKnown } = getHandlerCode(handler, functions);
        const works = isKnown && code.some((part) => has(part, (child) => (child.type === 'AwaitExpression' && !INSTANT.test(getName(child.argument))) || (isCall(child) && WORKS.test(getName(child)))));
        const key = code[0]?.start;
        if (works && !seen.has(key)) {
          seen.add(key);
          const component = parents.find(isFunction) ?? tree.program;
          const waits = has(component, (child) => (child.type === 'Identifier' || child.type === 'JSXIdentifier') && WAITS.test(child.name));
          spot({ rule: 'wait', node, answers: waits, label: about.label || tag, flourish: 'loading' });
        }
      }
    }

    if (!hasMarkup || !(node.type === 'CatchClause' || isCall(node)) || !parents.some(isScreen)) return;
    if (node.type === 'CatchClause') {
      if (node.body.innerComments?.length > 0) return; // someone wrote down why it is quiet

      const answers = has(node.body, (child) => saysSomething(child) || child.type === 'ThrowStatement' || (child.type === 'ReturnStatement' && child.argument) || (isCall(child) && !isConsole(child)) || child.type === 'AssignmentExpression');
      spot({ rule: 'fail', node, answers, flourish: 'failed' });
    }
    if (isCall(node) && /\.catch$/.test(getName(node)) && isFunction(node.arguments[0]) && !/\.play\.catch$/.test(getName(node))) {
      const { body } = node.arguments[0];
      const answers = body.type !== 'BlockStatement'
        ? !isConsole(body) && !/Literal$|^Identifier$|^UnaryExpression$/.test(body.type)
        : has(body, (child) => (isCall(child) && !isConsole(child)) || child.type === 'ThrowStatement' || child.type === 'AssignmentExpression' || (child.type === 'ReturnStatement' && child.argument));
      spot({ rule: 'fail', node, answers, flourish: 'failed' });
    }
    if (isCall(node) && /clipboard\.write(Text)?$/.test(getName(node))) {
      const around = parents.findLast((parent) => isFunction(parent) && parent.body.type === 'BlockStatement') ?? parents.findLast(isFunction);
      if (!around) return;
      const isFlourish = parents.some((parent) => parent.type === 'JSXElement' && getName(parent.openingElement.name) === 'Flourish');
      spot({ rule: 'copy', node, answers: isFlourish || has(around, saysSomething), flourish: 'copied' });
    }
  });
}
