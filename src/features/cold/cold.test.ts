import { beforeEach, describe, expect, it } from 'vitest';
import { EMPTY, useProgress } from '@/state/progress';
import { coldDue } from './cold';

describe('corrección en frío', () => {
  beforeEach(() => useProgress.setState({ ...EMPTY }));

  it('sale a los 2 días y la nota final es la más baja', () => {
    const { saveProblem, addCold } = useProgress.getState();
    saveProblem('M00-E03', { solved: true, score: 6, hintsUsed: 0 });
    addCold({ problemId: 'M00-E03', text: 'mi prueba', score: 6 });
    const { cold } = useProgress.getState();
    expect(coldDue(cold)).toHaveLength(0);
    expect(coldDue(cold, Date.now() + 2 * 86_400_000)).toHaveLength(1);

    useProgress.getState().regradeCold('M00-E03', 4, 5);
    const s = useProgress.getState();
    expect(s.cold).toHaveLength(0);
    expect(s.problems['M00-E03']).toMatchObject({ score: 4, coldScore: 4, solved: false });
  });
});
