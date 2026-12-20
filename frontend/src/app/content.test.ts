import * as about from '@/data/about';
import * as contact from '@/data/contact';
import * as hero from '@/data/hero';
import * as navigation from '@/data/navigation';
import * as projects from '@/data/projects';
import * as site from '@/data/site';
import * as skills from '@/data/skills';
import { hasControlCharacter, hasInvisibleFormatting } from '@/lib/characters';
import { resolveImage } from '@/lib/images';
import { sanitizeInternalHref } from '@/lib/internalHref';
import { buildMailto } from '@/lib/mailto';
import { sanitizeUrl } from '@/lib/url';
import {
  allData,
  collectHrefs,
  collectImageRefs,
  collectStrings,
} from './dataCollectors.test-utils';
import { imageUrls } from './images';

const PLACEHOLDER = /^\[À COMPLÉTER : [^\]]+\]$/;
// Placeholder forms imposed verbatim by SPEC.md.
const SPEC_PLACEHOLDERS = ['[Ta photo ici]'];

function isSafeLink(href: string): boolean {
  return sanitizeUrl(href) !== null || sanitizeInternalHref(href) !== null;
}

const allStrings = collectStrings(allData);
const allHrefs = collectHrefs(allData);

describe('site content', () => {
  it('has unique section ids, and every navigation anchor targets a section', () => {
    const ids = [
      hero.hero.id,
      projects.projects.id,
      skills.skills.id,
      about.about.id,
      contact.contact.id,
    ];
    expect(new Set(ids).size).toBe(ids.length);
    const anchors = ids.map((id) => `#${id}`);
    for (const item of navigation.navigation.items) {
      expect(anchors).toContain(item.href);
    }
  });

  it('has unique project and skill ids', () => {
    const ids = [
      ...projects.projects.projects.map((project) => project.id),
      ...skills.skills.columns.map((column) => column.id),
    ];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('finds the links of every section', () => {
    expect(allHrefs.length).toBeGreaterThanOrEqual(12);
  });

  it.each(allHrefs)('has a valid link or a placeholder for %j', (href) => {
    expect(isSafeLink(href) || PLACEHOLDER.test(href)).toBe(true);
  });

  it('never lets a placeholder pass link validation', () => {
    // The sample keeps the guard alive once data/ has no placeholder left.
    const placeholders = [
      '[À COMPLÉTER : URL du dépôt]',
      ...allStrings.filter((text) => PLACEHOLDER.test(text)),
    ];
    for (const placeholder of placeholders) {
      expect(sanitizeUrl(placeholder)).toBeNull();
      expect(sanitizeInternalHref(placeholder)).toBeNull();
    }
  });

  it('writes every bracketed placeholder in an accepted form', () => {
    const bracketed = allStrings.flatMap((text) => text.match(/\[[^\]]*\]/g) ?? []);
    for (const placeholder of bracketed) {
      expect(PLACEHOLDER.test(placeholder) || SPEC_PLACEHOLDERS.includes(placeholder)).toBe(true);
    }
  });

  it('keeps link-like strings in href keys only', () => {
    // Image files are bare names (checked below), so they never look like links.
    const linkLike = /^(https?:|mailto:|\/|#)/i;
    const strays = collectStrings(allData, 'href').filter((text) => linkLike.test(text));
    expect(strays).toEqual([]);
  });

  it('declares only images that resolve, with a valid name, alt text and size', () => {
    for (const ref of collectImageRefs(allData)) {
      expect(resolveImage(ref, imageUrls), `unusable image: ${ref.file}`).not.toBeNull();
    }
  });

  it('has no orphan image: every file of src/assets/images/ is declared in data/', () => {
    const declared = collectImageRefs(allData).map((ref) => ref.file);
    expect(Object.keys(imageUrls).sort()).toEqual([...new Set(declared)].sort());
  });

  it('has no invisible or control character in any text', () => {
    const offenders = allStrings.filter(
      (text) => hasInvisibleFormatting(text) || hasControlCharacter(text, { allowNewlines: true }),
    );
    expect(offenders).toEqual([]);
  });

  it('builds a safe mailto from the configured subject', () => {
    expect(buildMailto({ to: 'prenom@example.com', subject: site.contactSubject })).not.toBeNull();
  });

  it('builds the exact mailto for the public address, stable through link validation', () => {
    const expected = `mailto:${site.contactEmail}?subject=${encodeURIComponent(site.contactSubject)}`;
    const href = buildMailto({ to: site.contactEmail, subject: site.contactSubject });
    expect(href).toBe(expected);
    expect(sanitizeUrl(expected)).toBe(expected);
    expect(contact.contact.emailLabel).toBe(site.contactEmail);
  });
});
