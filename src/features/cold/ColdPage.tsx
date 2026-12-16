import { Link, useNavigate, useParams } from 'react-router-dom';
import { getProblem } from '@/content/load';
import { ClaudeReview } from '@/features/problem/ClaudeReview';
import { PROOF_PASS } from '@/features/problem/ProofAnswer';
import { RubricCheck } from '@/features/problem/RubricCheck';
import { useProgress } from '@/state/progress';
import { Markdown } from '@/ui/primitives/Markdown';
import { Panel } from '@/ui/primitives/Panel';

/** Corrección en frío: tu demostración de hace días, otra vez con la rúbrica. Se queda la nota más baja. */
export function ColdPage() {
  const { problemId = '' } = useParams();
  const { cold, regradeCold } = useProgress();
  const navigate = useNavigate();
  const item = cold.find((c) => c.problemId === problemId);
  const p = getProblem(problemId);
  if (!item || !p || p.kind !== 'proof') return <p className="center muted">No hay corrección en frío pendiente para {problemId}.</p>;

  return (
    <main className="col">
      <Link to="/repasos" className="crumbs">← Repasos</Link>
      <h1 className="display">En frío: {p.title}</h1>
      <p className="muted small">
        Hace unos días te pusiste {item.score}/7. Léela como si fuera de otra persona: la nota final es la más baja de las dos.
      </p>
      <Panel><Markdown text={p.statement} /></Panel>
      {item.text.trim() ? <Markdown text={item.text} user className="prose preview" /> : <p className="muted">La hiciste en papel: búscala y tenla a la mano.</p>}
      <ClaudeReview problem={p} proof={item.text} />
      <RubricCheck rubric={p.rubric} problemId={p.id}
        onScore={(s) => { regradeCold(p.id, s, PROOF_PASS); navigate('/repasos'); }} />
    </main>
  );
}
