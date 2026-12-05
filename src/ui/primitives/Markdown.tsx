import { useMemo } from 'react';
import { renderMarkdown, renderUserText } from '@/lib/markdown';

/** Markdown con fórmulas. `user`: el texto lo escribió el alumno y se escapa su HTML. */
export function Markdown({ text, user = false, className = 'prose' }: { text: string; user?: boolean; className?: string }) {
  const html = useMemo(() => (user ? renderUserText(text) : renderMarkdown(text)), [text, user]);
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
