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
  'cart-button': {
    file: 'CartButton',
    use: 'Add to cart, and then how many. For shops, tickets and food.',
    usage: "import { CartButton } from './flourishes/CartButton';\n\n<CartButton count={count} onChange={setCount} />",
  },
  'message-box': {
    file: 'MessageBox',
    use: 'A place to write a message in, for a chat, comments or an AI. If it does not get through, the text comes back.',
    usage: "import { MessageBox } from './flourishes/MessageBox';\n\n<MessageBox onSend={(text) => send(text)} />",
  },
  'upload-row': {
    file: 'UploadRow',
    use: 'Pick a file or drop one, and see how far the upload is. It can be stopped, tried again, and started over.',
    usage: "import { UploadRow } from './flourishes/UploadRow';\n\n<UploadRow onUpload={(file, { onProgress, signal }) => upload(file, onProgress, signal)} />",
  },
  'workspace-switcher': {
    file: 'WorkspaceSwitcher',
    use: 'A list of workspaces, teams or projects, and which one you are in.',
    usage: "import { WorkspaceSwitcher } from './flourishes/WorkspaceSwitcher';\n\n<WorkspaceSwitcher workspaces={workspaces} value={id} onChange={setId} />",
  },
  'call-bar': {
    file: 'CallBar',
    use: 'Join a call, see how long it takes, mute yourself and leave.',
    usage: "import { CallBar } from './flourishes/CallBar';\n\n<CallBar isIn={isIn} onChange={setIsIn} isMuted={isMuted} onMute={setIsMuted} />",
  },
  'translate-text': {
    file: 'TranslateText',
    use: 'A comment, a message or a review in another language.',
    usage: "import { TranslateText } from './flourishes/TranslateText';\n\n<TranslateText text={comment.text} from=\"nl\" to=\"en\" onTranslate={() => translate(comment.text)} />",
  },
  'feedback-row': {
    file: 'FeedbackRow',
    use: 'Ask if an answer, a page or a result was helpful.',
    usage: "import { FeedbackRow } from './flourishes/FeedbackRow';\n\n<FeedbackRow onChange={(answer) => rate(answer)} />",
  },
  switch: {
    file: 'Switch',
    use: 'A setting that is on or off.',
    usage: "import { Switch } from './flourishes/Switch';\n\n<Switch label=\"Reminders\" isOn={isOn} onChange={setIsOn} />",
  },
  'copy-field': {
    file: 'CopyField',
    use: 'A link, a key or a command that people copy.',
    usage: "import { CopyField } from './flourishes/CopyField';\n\n<CopyField text=\"npm install flourishes\" />",
  },
  'delete-button': {
    file: 'DeleteButton',
    use: 'Delete something important, like a project. The same button asks once more, so there is no dialog.',
    usage: "import { DeleteButton } from './flourishes/DeleteButton';\n\n<DeleteButton name={project.name} onDelete={() => remove(project.id)} />",
  },
  'hold-button': {
    file: 'HoldButton',
    use: 'Delete something that never comes back, like an account. It has to be held, so it never happens by accident.',
    usage: "import { HoldButton } from './flourishes/HoldButton';\n\n<HoldButton onDelete={() => removeAccount()}>Hold to delete</HoldButton>",
  },
  'swipe-row': {
    file: 'SwipeRow',
    use: 'A row in a list that is thrown away with a finger, a mouse or the keyboard. For mails, messages and notifications.',
    usage: "import { SwipeRow } from './flourishes/SwipeRow';\n\n<ul>\n  {mails.map((mail) => (\n    <SwipeRow key={mail.id} name={mail.title} onDelete={() => remove(mail.id)}>\n      {mail.title}\n    </SwipeRow>\n  ))}\n</ul>",
  },
  'clear-list': {
    file: 'ClearList',
    use: 'A list that can be cleared in one go, like recent searches or notifications.',
    usage: "import { ClearList } from './flourishes/ClearList';\n\n<ClearList title=\"Recent\" items={recent} onClear={() => setRecent([])} />",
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
