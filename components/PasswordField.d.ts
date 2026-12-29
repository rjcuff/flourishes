import type { InputHTMLAttributes, ReactElement } from 'react';

/** Every prop goes to the input. */
export function PasswordField(props: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>): ReactElement;
