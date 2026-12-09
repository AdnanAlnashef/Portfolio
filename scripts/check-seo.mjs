// Run after "npm run build". Parse the static output without executing page scripts.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'ultrahtml';
import { querySelector as one, querySelectorAll as all } from 'ultrahtml/selector';

const read = path => readFileSync(join('dist', path), 'utf8');
const profiles = JSON.parse(read('profile.json'));
const root = new URL(profiles.ar.home);
const sitemap = read('sitemap.xml');
const index = read('llms.txt');
const transcript = read('llms-full.txt');
const documents = new Map();
const titles = new Set();
const descriptions = new Set();
const visible = node => ['script', 'style'].includes(node.name) ? '' :
  node.children?.map(visible).join('') ?? (node.type === 2 ? node.value : '');
const asText = node => visible(node).replaceAll('&amp;', '&').replaceAll('&#39;', "'").replaceAll('&quot;', '"').trim();
const attr = (node, selector, name) => {
  const match = one(node, selector);
  assert.ok(match?.attributes[name], `Missing ${selector} (${name})`);
  return match.attributes[name];
};
function localPath(url) {
  assert.ok(url.pathname.startsWith(root.pathname), `Outside site base: ${url}`);
  const path = decodeURIComponent(url.pathname.slice(root.pathname.length));
  return url.pathname.endsWith('/') ? path + 'index.html' : path;
}
function verifyLink(value, from = root) {
  const url = new URL(value, from);
  if (url.origin !== root.origin) return;
  const path = localPath(url);
  assert.ok(existsSync(join('dist', path)), `Missing file ${path} linked by ${from}`);
  if (url.hash && path.endsWith('.html')) {
    assert.ok(documents.get(path)?.ids.has(decodeURIComponent(url.hash.slice(1))), `Missing anchor ${url} from ${from}`);
  }
}

const urls = Object.values(profiles).flatMap(p => [p.home, p.about, ...p.projects.map(project => project.url)]);
assert.equal(new Set(urls).size, urls.length);
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
assert.deepEqual(locations.sort(), [...urls].sort(), 'Sitemap must match the public HTML routes');
assert.ok(read('robots.txt').includes('Sitemap: ' + new URL('sitemap.xml', root).href));
assert.doesNotMatch(read('robots.txt'), /^Disallow:\s*\//im);
for (const href of urls) {
  const url = new URL(href);
  const html = read(localPath(url));
  const doc = parse(html);
  const ids = all(doc, '[id]').map(element => element.attributes.id);
  assert.equal(new Set(ids).size, ids.length, `Duplicate id on ${href}`);
  assert.equal(all(doc, 'h1').length, 1, href);
  assert.equal(all(doc, 'link[rel="canonical"]').length, 1, href);
  assert.equal(attr(doc, 'link[rel="canonical"]', 'href'), href);
  assert.equal(attr(doc, 'meta[property="og:url"]', 'content'), href);
  assert.doesNotMatch(attr(doc, 'meta[name="robots"]', 'content'), /noindex|nofollow|nosnippet/i);
  const title = asText(one(doc, 'title'));
  const description = attr(doc, 'meta[name="description"]', 'content');
  assert.ok(title && !titles.has(title) && !descriptions.has(description), `Missing or reused metadata on ${href}`);
  titles.add(title);
  descriptions.add(description);
  const script = one(doc, 'script[type="application/ld+json"]');
  const graph = JSON.parse(script.children[0].value)['@graph'];
  assert.ok(graph.some(entry => entry.url === href && entry.inLanguage === attr(doc, 'html', 'lang')), href);
  assert.ok(index.includes(href), `Missing from llms.txt: ${href}`);
  documents.set(localPath(url), { href, doc, graph, ids: new Set(ids), body: asText(one(doc, 'main')) });
}
for (const { href, doc } of documents.values()) {
  for (const tag of all(doc, '[href]')) verifyLink(tag.attributes.href, href);
  for (const tag of all(doc, '[src]')) verifyLink(tag.attributes.src, href);
  verifyLink(attr(doc, 'meta[property="og:image"]', 'content'));
  const alternates = Object.fromEntries(all(doc, 'link[hreflang]').map(el => [el.attributes.hreflang, el.attributes.href]));
  assert.equal(alternates[attr(doc, 'html', 'lang')], href);
  assert.equal(alternates['x-default'], alternates.ar);
  assert.equal(alternates.en, profiles.en.home + alternates.ar.slice(profiles.ar.home.length));
  const block = sitemap.split('<url>').find(section => section.includes('<loc>' + href + '</loc>'));
  for (const lang of ['ar', 'en', 'x-default']) {
    assert.ok(block.includes(`hreflang="${lang}" href="${alternates[lang]}"`), `Mismatched sitemap alternate on ${href}`);
  }
}
for (const line of [index, transcript]) {
  for (const match of line.matchAll(/\]\((https?:\/\/[^)]+)\)/g)) verifyLink(match[1]);
}
const page = url => documents.get(localPath(new URL(url)));
for (const p of Object.values(profiles)) {
  const home = page(p.home);
  const about = page(p.about);
  const person = home.graph.find(e => e['@type'] === 'ProfilePage').mainEntity;
  assert.equal(person['@id'], profiles.ar.home + '#person-name');
  assert.equal(person.name, p.name);
  assert.equal(person.alumniOf.length, p.education.filter(record => record.status === 'graduate').length);
  assert.equal(person.hasCredential.length, p.credentials.length);
  assert.equal(home.graph.find(e => e['@type'] === 'ItemList').itemListElement.length, p.projects.length);
  const questions = about.graph.find(e => e['@type'] === 'FAQPage').mainEntity;
  assert.equal(questions.length, p.answers.length);
  for (const entry of p.answers) {
    const question = questions.find(q => q['@id'] === entry.url);
    assert.equal(question.name, entry.question);
    assert.equal(question.acceptedAnswer.text, entry.answer);
    verifyLink(entry.url);
    for (const link of entry.links) verifyLink(link.href);
    const section = one(about.doc, '#' + new URL(entry.url).hash.slice(1));
    assert.equal(asText(one(section, 'h2')), entry.question);
    assert.equal(asText(one(section, 'p')), entry.answer);
    assert.ok(transcript.includes(entry.answer));
  }
  for (const project of p.projects) {
    const detail = page(project.url);
    assert.equal(detail.graph.find(e => e['@type'] === 'WebPage').mainEntity.codeRepository, project.repository);
    assert.ok(home.body.includes(project.name) && detail.body.includes(project.explanation));
    assert.ok(transcript.includes(project.explanation));
    for (const file of project.sources) assert.ok(all(detail.doc, 'a').some(a => a.attributes.href === file.href));
  }
  for (const item of p.credentials) {
    verifyLink(item.url);
    verifyLink(item.document);
    assert.ok(about.body.includes(item.title) && transcript.includes(item.title), item.title);
    assert.ok(one(about.doc, `time[datetime="${item.date}"]`));
  }
  for (const group of p.skills) {
    for (const tech of group.technologies) assert.ok(home.body.includes(tech) && transcript.includes(tech), tech);
  }
  for (const event of p.activities) {
    assert.ok(home.body.includes(event.description) && transcript.includes(event.description), event.title);
    for (const photo of event.photos) verifyLink(photo.url);
  }
  for (const link of p.contact) assert.ok(home.body.includes(link.display) && transcript.includes(link.href), link.label);
}
console.log(`Verified ${urls.length} static pages, bilingual answers, project sources, credentials, galleries, local links, structured data and discovery files.`);
