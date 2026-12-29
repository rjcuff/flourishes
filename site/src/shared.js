import { fromData } from 'flourishes/vanilla';

const files = import.meta.glob('../../community/*.json', { eager: true, import: 'default' });

// The flourishes on the community page, in the same shape as the ones in library.js.
export const SHARED = Object.values(files).map((data) => ({
  name: data.name, title: data.title, about: data.about, by: data.by, flourish: fromData(data),
}));
