// The company logos: their names, when to use them, and what it says on the button.
export const LOGOS = {
  google: { title: 'Google', use: 'Sign in with Google, or connect a Google account.', verb: 'Continue with Google' },
  apple: { title: 'Apple', use: 'Sign in with Apple.', verb: 'Continue with Apple' },
  github: { title: 'GitHub', use: 'Sign in with GitHub, or link to a repo.', verb: 'Continue with GitHub' },
  x: { title: 'X', use: 'Share or follow on X.', verb: 'Follow on X' },
  discord: { title: 'Discord', use: 'Sign in with Discord, or join a server.', verb: 'Join our Discord' },
  figma: { title: 'Figma', use: 'Connect Figma, or open a file in it.', verb: 'Open in Figma' },
  notion: { title: 'Notion', use: 'Connect a Notion workspace.', verb: 'Connect Notion' },
  linear: { title: 'Linear', use: 'Connect Linear.', verb: 'Connect Linear' },
  stripe: { title: 'Stripe', use: 'Connect a Stripe account.', verb: 'Connect Stripe' },
  paypal: { title: 'PayPal', use: 'Pay with PayPal.', verb: 'Pay with PayPal' },
  spotify: { title: 'Spotify', use: 'Connect Spotify, or open a song in it.', verb: 'Play on Spotify' },
  youtube: { title: 'YouTube', use: 'Watch a video, or link to a channel.', verb: 'Watch on YouTube' },
  instagram: { title: 'Instagram', use: 'Share or follow on Instagram.', verb: 'Follow on Instagram' },
  chatgpt: { title: 'ChatGPT', use: 'For apps that work with OpenAI.', verb: 'Open in ChatGPT' },
  claude: { title: 'Claude', use: 'For apps that work with Claude.', verb: 'Open in Claude' },
};

export const LOGO_RULES = 'A logo belongs to its company. Use it only for that company, and follow its rules.';

export const getLogoUsage = (name, { effect = true } = {}) => (
  `import { Flourish } from 'flourishes';\nimport { ${name} } from 'flourishes/logos';\n\n<Flourish of={${name}}${effect ? '' : ' effect={false}'} onClick={onClick}>${LOGOS[name].verb}</Flourish>`
);
