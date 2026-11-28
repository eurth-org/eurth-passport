/**
 * Small pictures for the written pages, drawn at build time by the same code as the designer:
 * what a glossary term looks like, and the documents the guide is about. Each has its words.
 */
import { TEXT_DARK, hexOf, mix, papers, printInks } from '../passport/colours';
import { describeDocument, describeStamp } from '../passport/describe';
import { chipSymbol, emblem } from '../passport/emblems';
import { decorativeStrip, specimenOverprint } from '../passport/fiction';
import { defaultDesign, type DocumentRef } from '../passport/model';
import { drawPattern } from '../passport/patterns';
import { drawPortrait } from '../passport/portraits';
import { renderDocument, renderShare, svgDataUrl } from '../passport/render';
import { drawSignature } from '../passport/signature';

export interface Picture {
  /** The picture, as the address of an image. */
  src: string;
  alt: string;
  width: number;
  height: number;
}

const W = 600;
const H = 340;
const design = defaultDesign();
const paper = hexOf(papers, design.papers.paper);
const ink = hexOf(printInks, design.papers.ink);
const BURGUNDY = design.cover.colour;
const GOLD = '#e8c46a';
// The suite's Night ground, as a plain value: a picture can't read a custom property.
const NIGHT = '#002b36';

const frame = (inner: string, alt: string): Picture => ({
  src: svgDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${inner}</svg>`),
  alt,
  width: W,
  height: H,
});
const ground = (colour: string): string => `<rect width="${W}" height="${H}" fill="${colour}"/>`;
const onGround = (ref: DocumentRef, colour: string, alt: string, id: string): Picture => ({ src: svgDataUrl(renderShare(design, ref, { width: W, height: H }, colour, { idPrefix: id })), alt, width: W, height: H });

/** A document of the opening design as it is, for the guide's figures and the page heads. */
export function documentPicture(ref: DocumentRef, id: string): Picture {
  const svg = renderDocument(design, ref, { idPrefix: id });
  const box = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  return { src: svgDataUrl(svg), alt: describeDocument(design, ref), width: Number(box?.[1] ?? 500), height: Number(box?.[2] ?? 352) };
}

/** The glossary's pictures, by the id of the term each one shows. */
export const termArt: Record<string, Picture> = {
  'chip-symbol': frame(`${ground(BURGUNDY)}${chipSymbol(W / 2, H / 2, 220, GOLD)}`, 'The chip symbol in gold on a burgundy cover: a bar above, a bar below, a line across and a circle in the middle.'),
  cover: onGround({ kind: 'cover' }, NIGHT, describeDocument(design, { kind: 'cover' }), 'g-cover'),
  'data-page': onGround({ kind: 'data' }, NIGHT, describeDocument(design, { kind: 'data' }), 'g-data'),
  emblem: frame(
    `${ground(BURGUNDY)}${(['star', 'ship', 'crown'] as const).map((id, i) => `<g transform="translate(${90 + i * 160} 100) scale(1.4)">${emblem(id).draw(GOLD, BURGUNDY)}</g>`).join('')}`,
    'Three emblems in gold on burgundy: a star in a ring, a ship under sail and a crown.',
  ),
  'entry-stamp': onGround({ kind: 'stamp', index: 0 }, paper, describeStamp(design.stamps[0]!, design), 'g-entry'),
  'exit-stamp': onGround({ kind: 'stamp', index: 1 }, paper, describeStamp(design.stamps[1]!, design), 'g-exit'),
  guilloche: frame(`${ground(paper)}<g fill="none" stroke="${ink}" stroke-width=".9" stroke-opacity=".6">${drawPattern('rosettes', W, H, 7)}</g>`, 'A guilloche: fine blue lines woven into rosettes on ivory paper.'),
  'identity-card': onGround({ kind: 'cardFront' }, NIGHT, describeDocument(design, { kind: 'cardFront' }), 'g-card'),
  'machine-readable-zone': frame(`${ground(paper)}${decorativeStrip(20, 100, W - 40, 140, ink)}`, 'Where a real passport has a machine-readable zone, Passport draws a strip that reads “Fictional · not a travel document”.'),
  overprint: frame(`${ground(paper)}<g fill="none" stroke="${ink}" stroke-width=".7" stroke-opacity=".3">${drawPattern('waves', W, H, 3)}</g>${specimenOverprint(W, H)}`, 'The word SPECIMEN printed in red, on a slant, across a sheet of patterned paper.'),
  portrait: frame(`${ground(mix(paper, ink, 0.14))}<svg x="${(W - 240) / 2}" y="${H - 300}" width="240" height="300" viewBox="0 0 100 125">${drawPortrait(design.papers.portrait)}</svg>`, 'A drawn portrait: a face looking straight ahead, with a chin-length bob and a collared shirt.'),
  'security-pattern': frame(`${ground(paper)}<g fill="none" stroke="${ink}" stroke-width=".9" stroke-opacity=".55">${drawPattern('waves', W, H, 1)}</g>`, 'A security pattern: fine wave lines in blue across ivory paper.'),
  signature: frame(`${ground(paper)}${drawSignature(design.holder.given, design.holder.surname, 150, 100, 300, 130, TEXT_DARK)}`, 'A signature in dark ink: “L Ashdale” in a joined-up hand, with a flourish beneath.'),
  visa: onGround({ kind: 'stamp', index: 2 }, paper, describeStamp(design.stamps[2]!, design), 'g-visa'),
  'visa-page': onGround({ kind: 'visaPage' }, NIGHT, describeDocument(design, { kind: 'visaPage' }), 'g-page'),
};
