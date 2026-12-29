import { line, solid } from 'flourishes/draw';

const PETALS = [0, 72, 144, 216, 288];

// The mark. Point at it and it blooms. All of that is in the css, so it can turn around at any moment.
export const Logo = ({ size = 24 }) => (
  <svg className="mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    {PETALS.map((turn, i) => (
      <g key={turn} transform={`rotate(${turn} 32 33)`}>
        <path className="petal" style={{ '--late': i }} d="M32 27.5c-5-3-8.6-7.6-8.6-12.7C23.4 9.7 27.2 6 32 6s8.6 3.7 8.6 8.8c0 5.1-3.6 9.7-8.6 12.7z" fill="currentColor" />
      </g>
    ))}
  </svg>
);

const SPEAKER = `${solid('M13 26h8l11-9v30l-11-9h-8z', { corner: 6 })}<g class="waves">${line('M43 25c4 4 4 10 0 14')}</g><g class="cross">${line('M44 26l12 12M56 26 44 38')}</g>`;

export const Speaker = ({ isOn }) => (
  <svg className="still speaker" data-on={isOn || undefined} width={20} height={20} viewBox="0 0 64 64" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SPEAKER }} />
);
