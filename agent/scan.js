import { readApp } from './files.js';
import { checkFile, readStyles } from './rules.js';
import { readTree } from './tree.js';

// Looks for places in an app where someone does something and nothing answers.
// It reads the code and never runs or changes it.
export async function scan(root) {
  const { code, styles: styleFiles } = await readApp(root);
  const styles = readStyles(styleFiles);
  const deadSpots = [];
  const unreadable = [];
  let spots = 0;
  for (const { path, text } of code) {
    let tree;
    try {
      tree = readTree(text);
    } catch {
      unreadable.push(path);
      continue;
    }
    checkFile(tree, styles, ({ rule, node, answers, label = '', flourish }) => {
      spots += 1;
      if (answers) return;
      deadSpots.push({ rule, path, line: node.loc.start.line, label, ...(flourish && { flourish }) });
    });
  }
  const answering = spots - deadSpots.length;
  return { files: code.length, spots, answering, score: spots === 0 ? null : Math.round((answering / spots) * 100), deadSpots, unreadable };
}
