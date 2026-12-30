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
    <>
      <button type="button" className="button button--ghost" onClick={copy}>
        {label}
      </button>
      <p className="copy-result" role="status">
        {result === 'copied' && 'Copied. You can paste it anywhere.'}
        {result === 'failed' && 'That didn’t work. Please copy it by hand.'}
      </p>
    </>
  );
}
