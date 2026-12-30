import { useState } from 'react';

type Props = { text: string; label: string };

export function CopyButton({ text, label }: Props) {
  const [result, setResult] = useState<'idle' | 'copied' | 'failed'>('idle');

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setResult('copied');
    } catch {
      setResult('failed');
    }
  }

  return (
    <button type="button" className="button button--ghost" onClick={copy}>
      <span aria-live="polite">
        {result === 'copied' ? 'Copied' : result === 'failed' ? 'Couldn’t copy' : label}
      </span>
    </button>
  );
}
