import { useState } from 'react';
import type { ProofProblem } from '@/content/types';
import { Button } from '@/ui/primitives/Button';

/** Texto listo para pegar en Claude: enunciado, rúbrica y tu prueba, pidiendo una corrección estricta. */
export function reviewPrompt(p: ProofProblem, proof: string) {
  return [
    'Eres juez de una olimpiada de matemática. Califica esta demostración de 0 a 7 con la rúbrica, sé estricto',
    'y no me des la solución: dime qué criterios cumple, cuáles no y dónde está cada hueco.',
    '', `Problema (${p.source}):`, p.statement,
    '', 'Rúbrica:', ...p.rubric.map((r) => `- ${r.points} pts: ${r.criterion}`),
    '', 'Mi demostración:', proof,
  ].join('\n');
}

/** Copia el texto de revisión y abre Claude en otra pestaña. La nota que te dé la pones tú en la rúbrica. */
export function ClaudeReview({ problem, proof }: { problem: ProofProblem; proof: string }) {
  const [copied, setCopied] = useState(false);
  if (!proof.trim()) return null;
  const copy = async () => {
    await navigator.clipboard.writeText(reviewPrompt(problem, proof)).then(() => setCopied(true), () => setCopied(false));
    window.open('https://claude.ai/new', '_blank', 'noopener');
  };
  return (
    <p className="row small">
      <Button variant="ghost" onClick={() => void copy()}>Pedir revisión a Claude</Button>
      <span className="muted">{copied ? 'Copiado: pégalo en Claude y usa su nota en la rúbrica.' : 'Copia tu prueba con la rúbrica y abre Claude.'}</span>
    </p>
  );
}
