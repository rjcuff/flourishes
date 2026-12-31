import { useEffect, useState } from 'react';
import { CallBar } from '../../components/CallBar.jsx';
import { CartButton } from '../../components/CartButton.jsx';
import { ClearList } from '../../components/ClearList.jsx';
import { CopyField } from '../../components/CopyField.jsx';
import { DeleteButton } from '../../components/DeleteButton.jsx';
import { FeedbackRow } from '../../components/FeedbackRow.jsx';
import { FollowButton } from '../../components/FollowButton.jsx';
import { HoldButton } from '../../components/HoldButton.jsx';
import { LikeButton } from '../../components/LikeButton.jsx';
import { MessageBox } from '../../components/MessageBox.jsx';
import { PasswordField } from '../../components/PasswordField.jsx';
import { SaveButton } from '../../components/SaveButton.jsx';
import { StarRating } from '../../components/StarRating.jsx';
import { SwipeRow } from '../../components/SwipeRow.jsx';
import { Switch } from '../../components/Switch.jsx';
import { TaskRow } from '../../components/TaskRow.jsx';
import { TranslateText } from '../../components/TranslateText.jsx';
import { UndoRow } from '../../components/UndoRow.jsx';
import { UploadRow } from '../../components/UploadRow.jsx';
import { WorkspaceSwitcher } from '../../components/WorkspaceSwitcher.jsx';
import { Check } from './parts/Check.jsx';
import { PACKAGE } from './project.js';

const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });

function Save() {
  const [fails, setFails] = useState(false);
  async function save() {
    await wait(1100);
    if (fails) throw new Error('This one was meant to fail');
  }
  return (
    <>
      <SaveButton onSave={save} />
      <Check isOn={fails} onChange={setFails}>Let it fail</Check>
    </>
  );
}

const FILES = ['Desk lamp.fig', 'Colors, second try.png', 'Notes from Monday.md'];

function Undo() {
  const [files, setFiles] = useState(FILES);
  if (files.length === 0) return <button type="button" className="pill" onClick={() => setFiles(FILES)}>Put the files back</button>;
  return (
    <ul className="files">
      {files.map((file) => <UndoRow key={file} name={file} onDelete={() => setFiles((all) => all.filter((other) => other !== file))}><p>{file}</p></UndoRow>)}
    </ul>
  );
}

const MAILS = ['Your lamp is on its way', 'Lunch on Thursday?', 'Photos from the lake'];

function Swipe() {
  const [mails, setMails] = useState(MAILS);
  if (mails.length === 0) return <button type="button" className="pill" onClick={() => setMails(MAILS)}>Put the mails back</button>;
  return (
    <ul className="files swipes">
      {mails.map((mail) => <SwipeRow key={mail} name={mail} onDelete={() => setMails((all) => all.filter((other) => other !== mail))}><p>{mail}</p></SwipeRow>)}
    </ul>
  );
}

const SEARCHES = ['Desk lamp', 'Small round table', 'Wool blanket'].map((name) => ({ id: name, name }));

// It fills up again by itself, so you can do it once more.
function Clear() {
  const [searches, setSearches] = useState(SEARCHES);
  useEffect(() => {
    if (searches.length > 0) return undefined;
    const timer = setTimeout(() => setSearches(SEARCHES), 2200);
    return () => clearTimeout(timer);
  }, [searches]);
  return <div className="demo-wide clears"><ClearList title="Recent searches" items={searches} onClear={() => setSearches([])} renderItem={({ name }) => <p>{name}</p>} /></div>;
}

const TASKS = ['Water the plants', 'Call the landlord', 'Buy a lamp'];
const Tasks = () => <ul className="files">{TASKS.map((task) => <li key={task}><TaskRow>{task}</TaskRow></li>)}</ul>;

function Message() {
  const [fails, setFails] = useState(false);
  async function send() {
    await wait(500);
    if (fails) throw new Error('This one was meant to fail');
  }
  return (
    <>
      <div className="demo-wide"><MessageBox onSend={send} placeholder="Say something" /></div>
      <Check isOn={fails} onChange={setFails}>Let it fail</Check>
    </>
  );
}

// Nothing is sent anywhere here. It only counts.
async function pretend(file, { onProgress, signal }) {
  for (let share = 0; share < 1 && !signal.aborted; share += 0.04 + 0.12 * Math.random()) {
    onProgress(share);
    await wait(160);
  }
}
const Upload = () => <div className="demo-wide upload-demo"><UploadRow onUpload={pretend} /><p className="note">Your file stays with you</p></div>;

const SETTINGS = ['Reminders', 'Sounds'];
const Settings = () => <ul className="files switches">{SETTINGS.map((name) => <li key={name}><p>{name}</p><Switch label={name} /></li>)}</ul>;

const WORKSPACES = [
  { id: 'home', name: 'Home', note: 'Just you' },
  { id: 'studio', name: 'Lamp studio', note: '4 people' },
];

async function translate() {
  await wait(700);
  return 'What a lovely lamp. It makes the whole room warmer.';
}

// The components on the page. name is also the name in the package.
// What is on show for each component of pieceList.js.
export const SHOWS = {
  'save-button': Save,
  'like-button': () => <LikeButton others={128} />,
  'follow-button': () => <FollowButton />,
  'star-rating': () => <StarRating />,
  'password-field': () => <PasswordField defaultValue="correct horse" autoComplete="off" />,
  'task-row': Tasks,
  'cart-button': () => <CartButton />,
  'message-box': Message,
  'upload-row': Upload,
  'workspace-switcher': () => <div className="demo-wide"><WorkspaceSwitcher workspaces={WORKSPACES} /></div>,
  'call-bar': () => <CallBar />,
  'translate-text': () => <div className="demo-wide"><TranslateText text="Wat een mooie lamp. De hele kamer wordt er warmer van." from="nl" to="en" onTranslate={translate} /></div>,
  'feedback-row': () => <FeedbackRow />,
  switch: Settings,
  'copy-field': () => <CopyField text={`npm install ${PACKAGE}`} />,
  'undo-row': Undo,
  'delete-button': () => <DeleteButton onDelete={() => {}} />,
  'hold-button': () => <HoldButton onDelete={() => {}} />,
  'swipe-row': Swipe,
  'clear-list': Clear,
};
