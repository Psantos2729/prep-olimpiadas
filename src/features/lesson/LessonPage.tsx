import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getLesson, lessonsOf } from '@/content/load';
import { useProgress } from '@/state/progress';
import { Markdown } from '@/ui/primitives/Markdown';

export function LessonPage() {
  const { lessonId = '' } = useParams();
  const markLesson = useProgress((s) => s.markLesson);
  const lesson = getLesson(lessonId);

  useEffect(() => {
    if (lesson) markLesson(lesson.id); // leerla hasta abrirla cuenta como leída
  }, [lesson, markLesson]);

  if (!lesson) return <p className="center muted">No existe la lección {lessonId}.</p>;
  const siblings = lessonsOf(lesson.moduleId);
  const next = siblings[siblings.findIndex((l) => l.id === lesson.id) + 1];

  return (
    <main className="col">
      <Link to={`/modulo/${lesson.moduleId}`} className="small">← {lesson.moduleId}</Link>
      <h1 className="display">{lesson.title}</h1>
      <Markdown text={lesson.body} />
      <div className="row between">
        <Link to={`/modulo/${lesson.moduleId}`} className="btn btn--ghost">Volver al módulo</Link>
        {next && <Link to={`/leccion/${next.id}`} className="btn btn--primary">Siguiente: {next.title}</Link>}
      </div>
    </main>
  );
}
