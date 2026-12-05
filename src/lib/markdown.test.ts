import { describe, expect, it } from 'vitest';
import { renderMarkdown, renderUserText } from './markdown';

describe('renderMarkdown', () => {
  it('dibuja fórmulas en línea sin que marked toque los _', () => {
    const html = renderMarkdown('Sea $a_1 + a_2$ y **listo**');
    expect(html).toContain('class="katex"');
    expect(html).toContain('<strong>listo</strong>');
    expect(html).not.toContain('<em>');
  });

  it('dibuja fórmulas en bloque y respeta \\$ como dólar', () => {
    const html = renderMarkdown('$$\\sum_{i=1}^n i$$\n\nCuesta \\$5');
    expect(html).toContain('katex-display');
    expect(html).toContain('Cuesta $5');
  });

  it('escapa el HTML que escribe el alumno', () => {
    expect(renderUserText('<img src=x onerror=alert(1)> $x<y$')).not.toContain('<img');
  });
});

describe('renderUserText', () => {
  it('las fórmulas del alumno con < se dibujan bien', () => {
    expect(renderUserText('$x<y$')).not.toContain('&amp;lt;');
  });
});
