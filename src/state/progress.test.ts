import { beforeEach, describe, expect, it } from 'vitest';
import { EMPTY, useProgress } from './progress';

describe('cierre de una lección', () => {
  beforeEach(() => useProgress.setState(EMPTY));
  const answer = (i: number) => useProgress.getState().answerQuiz('M16-L01', i, 3);

  it('guarda los aciertos a medias y no completa la lección', () => {
    answer(0); answer(0); answer(2);
    expect(useProgress.getState()).toMatchObject({ quizRight: { 'M16-L01': [0, 2] }, lessonsRead: [], quizzesPassed: [] });
  });

  it('con todos los aciertos la completa una sola vez', () => {
    answer(0); answer(2); answer(1); answer(1);
    expect(useProgress.getState()).toMatchObject({ quizRight: {}, lessonsRead: ['M16-L01'], quizzesPassed: ['M16-L01'] });
  });
});
