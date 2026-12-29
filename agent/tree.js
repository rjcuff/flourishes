import { parse } from '../vendor/parser.js';

export function readTree(text) {
  return parse(text, {
    sourceType: 'unambiguous',
    errorRecovery: true,
    plugins: ['jsx', 'typescript', 'decorators-legacy'],
  });
}

const IGNORED = /^(type|loc|start|end|extra|errors|tokens)$|Comments$/;

// Visits every node below this one. enter(node, parents) can return false to skip what is inside.
export function walk(node, enter, parents = []) {
  if (enter(node, parents) === false) return;
  const inside = [...parents, node];
  for (const child of getChildren(node)) walk(child, enter, inside);
}

const getChildren = (node) => Object.entries(node)
  .filter(([key]) => !IGNORED.test(key))
  .flatMap(([, value]) => value)
  .filter((child) => typeof child?.type === 'string');

// Whether there is something like this in here. Stops at the first one.
export const has = (node, test) => Boolean(node) && (test(node) || getChildren(node).some((child) => has(child, test)));

// console.log for a console.log() call.
export function getName(node) {
  if (!node) return '';
  if (node.type === 'Identifier' || node.type === 'JSXIdentifier') return node.name;
  if (node.type === 'ThisExpression') return 'this';
  if (/Call(Expression)?$|CallExpression$/.test(node.type)) return getName(node.callee);
  if (/MemberExpression$/.test(node.type)) return `${getName(node.object)}.${node.computed ? '' : getName(node.property)}`;
  if (node.type === 'JSXMemberExpression') return `${getName(node.object)}.${getName(node.property)}`;
  return '';
}

export const isFunction = (node) => /^(ArrowFunctionExpression|FunctionExpression|FunctionDeclaration|ObjectMethod|ClassMethod)$/.test(node?.type);
export const isCall = (node) => node.type === 'CallExpression' || node.type === 'OptionalCallExpression';

export const getProp = (element, name) => element.openingElement.attributes.find((prop) => prop.type === 'JSXAttribute' && prop.name.name === name);
export const hasSpread = (element) => element.openingElement.attributes.some((prop) => prop.type === 'JSXSpreadAttribute');

// Every piece of text in here, like the class names in a className.
export function getTexts(node) {
  const texts = [];
  if (node) {
    walk(node, (child) => {
      if (child.type === 'StringLiteral') texts.push(child.value);
      if (child.type === 'TemplateElement') texts.push(child.value.cooked ?? '');
      if (child.type === 'JSXText') texts.push(child.value.trim());
    });
  }
  return texts.filter(Boolean);
}
