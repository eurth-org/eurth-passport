/**
 * The papers as Markdown: for a post on the Eurth forum or a page on a wiki. A heading, each
 * document in a sentence or a table, the stamps as a list, and the link that brings the papers
 * back. Everything a visitor typed is written literally, so none of it can turn into markup.
 */
import { markdownTable, markdownText } from '@eurth/style';
import { addYears, formatDate } from './dates';
import { describeCard, describeCover, describeStamp, withArticle, type DescribeOptions } from './describe';
import type { Design } from './model';

export function papersMarkdown(design: Design, link: string, options: DescribeOptions = {}): string {
  const { state, holder, papers: p, calendar, stamps } = design;
  const expires = addYears(p.issued, p.years, calendar);
  const name = withArticle(state.name);
  const of = name.charAt(0).toUpperCase() + name.slice(1);
  const rows: [string, string][] = [
    ['Surname', holder.surname.trim()],
    ['Given names', holder.given.trim()],
    ['Nationality', state.demonym.trim()],
    ['Date of birth', formatDate(holder.born, calendar)],
    ['Place of birth', holder.birthplace.trim()],
    ['Document number', p.number.trim()],
    ['Date of issue', formatDate(p.issued, calendar)],
    ['Date of expiry', formatDate(expires, calendar)],
    ['Authority', p.authority.trim()],
  ];
  const parts = [
    `# Papers of ${markdownText(name)}`,
    `*A work of fiction: ${markdownText(of)} isn’t on any map, and every data page and card is overprinted SPECIMEN.*`,
    '## Passport',
    markdownText(describeCover(design, options)),
    markdownTable(['On the data page', ''], rows),
    '## Identity card',
    markdownText(describeCard(design, 'front', options)),
  ];
  if (stamps.length) parts.push('## Stamps', stamps.map((stamp) => `- ${markdownText(describeStamp(stamp, design))}`).join('\n'));
  parts.push(`[Open these papers in Passport](${link})`);
  return `${parts.join('\n\n')}\n`;
}
