import { readFile } from 'node:fs/promises';

// The components: which file each one is in, when to use it, and how.
export const COMPONENTS = {
  'save-button': {
    file: 'SaveButton',
    use: 'Anything that saves or sends and can take a moment. Shows that it is busy, and then whether it worked.',
    usage: "import { SaveButton } from './flourishes/SaveButton';\n\n<SaveButton onSave={() => save(file)} />",
  },
  'like-button': {
    file: 'LikeButton',
    use: 'Likes with a count, on posts, comments or products.',
    usage: "import { LikeButton } from './flourishes/LikeButton';\n\n<LikeButton others={128} isLiked={isLiked} onChange={setIsLiked} />",
  },
  'follow-button': {
    file: 'FollowButton',
    use: 'Follow a person, a page or a topic.',
    usage: "import { FollowButton } from './flourishes/FollowButton';\n\n<FollowButton isFollowing={isFollowing} onChange={setIsFollowing} />",
  },
  'star-rating': {
    file: 'StarRating',
    use: 'A rating of one to five stars, with a mouse, a finger or the arrow keys.',
    usage: "import { StarRating } from './flourishes/StarRating';\n\n<StarRating value={stars} onChange={setStars} />",
  },
  'password-field': {
    file: 'PasswordField',
    use: 'A password in a form, with an eye to look at it.',
    usage: "import { PasswordField } from './flourishes/PasswordField';\n\n<PasswordField name=\"password\" autoComplete=\"current-password\" />",
  },
  'task-row': {
    file: 'TaskRow',
    use: 'Something to do, in a list or an onboarding, that gets crossed off.',
    usage: "import { TaskRow } from './flourishes/TaskRow';\n\n<TaskRow isDone={isDone} onChange={setIsDone}>Water the plants</TaskRow>",
  },
  'copy-field': {
    file: 'CopyField',
    use: 'A link, a key or a command that people copy.',
    usage: "import { CopyField } from './flourishes/CopyField';\n\n<CopyField text=\"npm install flourishes\" />",
  },
  'undo-row': {
    file: 'UndoRow',
    use: 'A row in a list that can be deleted. No "are you sure?", but a few seconds to undo it.',
    usage: "import { UndoRow } from './flourishes/UndoRow';\n\n<ul>\n  {files.map((file) => (\n    <UndoRow key={file.id} name={file.name} onDelete={() => remove(file.id)}>\n      {file.name}\n    </UndoRow>\n  ))}\n</ul>",
  },
};

const read = (file) => readFile(new URL(`../components/${file}`, import.meta.url), 'utf8');

// Its files, as { name, text }. They only need react and flourishes.
export const getFiles = (name, { hasTypes = false } = {}) => Promise.all(['jsx', 'css', ...(hasTypes ? ['d.ts'] : [])].map(async (ending) => {
  const file = `${COMPONENTS[name].file}.${ending}`;
  return { name: file, text: await read(file) };
}));
