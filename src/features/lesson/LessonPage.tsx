import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getLesson, getModule, lessonsOf } from '@/content/load';
import { sceneOf, zoneOf } from '@/content/zones';
import { type Section, splitLesson } from '@/lib/examples';
import { useProgress } from '@/state/progress';
import { Markdown } from '@/ui/primitives/Markdown';
import { Mapache } from '@/ui/Mapache';
import { Scene } from '@/ui/Scene';
import { Examples } from './Examples';
import { Quiz, sectionId } from './Quiz';
import { Board } from '@/features/board/Board';

const Sections = ({ list }: { list: Section[] }) =>
  list.map((s) => (
    <section key={s.title} id={sectionId(s.title)} className={/^Inténtalo/i.test(s.title) ? 'panel try' : 'prose'}>
      <h2>{s.title}</h2>
      <Markdown text={s.body} />
    </section>
  ));

export function LessonPage() {
  const { lessonId = '' } = useParams();
  const markLesson = useProgress((s) => s.markLesson);
  const lessonsRead = useProgress((s) => s.lessonsRead);
  const quizzesPassed = useProgress((s) => s.quizzesPassed);
  const quizRight = useProgress((s) => s.quizRight);
  const answerQuiz = useProgress((s) => s.answerQuiz);
  const lesson = getLesson(lessonId);
  const mod = lesson && getModule(lesson.moduleId);

  useEffect(() => {
    if (lesson && !lesson.quiz) markLesson(lesson.id); // sin cierre, abrirla la completa
  }, [lesson, markLesson]);

  if (!lesson || !mod) return <p className="center muted">No existe la lección {lessonId}.</p>;
  const siblings = lessonsOf(lesson.moduleId);
  const at = siblings.findIndex((l) => l.id === lesson.id);
  const next = siblings[at + 1];
  const right = quizRight[lesson.id] ?? [];
  const pending = lesson.quiz && !lessonsRead.includes(lesson.id) ? lesson.quiz.length - right.length : 0;
  const { intro, before, examples, after } = splitLesson(lesson.body);

  return (
    <main className="col">
      <Scene zone={mod.zone} background={sceneOf(mod)} />
      <div className="row between crumbs">
        <Link to={`/modulo/${mod.id}`}>{zoneOf(mod.zone).name} · {mod.id} · lección {at + 1}/{siblings.length}</Link>
        <span className="hearts" aria-label={`${siblings.filter((l) => lessonsRead.includes(l.id)).length} de ${siblings.length} lecciones completadas`}>
          {siblings.map((l) => <span key={l.id} className={lessonsRead.includes(l.id) ? 'heart heart--on' : 'heart'} />)}
        </span>
      </div>
      <h1 className="display">{lesson.title}</h1>
      {intro && <Markdown text={intro} />}
      <Sections list={before} />
      {examples.length > 0 && <Examples examples={examples} />}
      <Sections list={after} />
      <Board problemId={lesson.id} />
      {lesson.quiz && (
        <Quiz key={lesson.id} questions={lesson.quiz} passed={quizzesPassed.includes(lesson.id)} right={right}
          onRight={(i) => answerQuiz(lesson.id, i, lesson.quiz!.length)} />
      )}
      {pending > 0 && (
        <p className="warn">Para completar esta lección te {pending === 1 ? 'falta 1 pregunta' : `faltan ${pending} preguntas`} de cierre. Lo que ya acertaste queda guardado.</p>
      )}
      <p className="pal"><Mapache /> {next ? 'Mapache: una lección más y dormimos.' : 'Mapache: ahora el examen… y luego a dormir.'}</p>
      <div className="row between">
        <Link to={`/modulo/${mod.id}`} className="btn btn--ghost">Volver al módulo</Link>
        {next && <Link to={`/leccion/${next.id}`} className="btn btn--primary">Siguiente: {next.title}</Link>}
      </div>
    </main>
  );
}
