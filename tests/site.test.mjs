import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const output = path.resolve('dist');
const html = readFileSync(
  path.join(output, 'index.html'), 'utf8'
);
const base = '/my_portfolio/';

test('production page has useful metadata', () => {
  assert.match(html, /<title>\s*[^<]+<\/title>/i);
  assert.match(html, /name=["']viewport["']/i);
  assert.match(html, /name=["']description["']/i);
});

test('portfolio sections remain available', () => {
  for (const id of ['about', 'skills', 'projects', 'contact']) {
    const pattern = new RegExp(`id=["']${id}["']`, 'i');
    assert.match(html, pattern, `Missing section: ${id}`);
  }
});

test('referenced local files exist in the build', () => {
  const refs = [...html.matchAll(
    /(?:src|href)=["']([^"']+)["']/gi
  )].map(match => match[1]);
  let checked = 0;
  for (const ref of refs) {
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(ref)) continue;
    let clean = ref.split(/[?#]/)[0];
    if (!clean) continue;
    if (clean.startsWith('/')) {
      assert.ok(clean.startsWith(base), `Wrong base: ${ref}`);
      clean = clean.slice(base.length);
    }
    const target = path.resolve(output, decodeURIComponent(clean));
    assert.ok(target.startsWith(output + path.sep));
    assert.ok(existsSync(target), `Missing asset: ${ref}`);
    checked++;
  }
  assert.ok(checked > 0, 'No local asset references checked');
});

test('profile positioning, achievements and project links are present', () => {
  assert.match(html, /Aspiring Software Engineer/i);
  assert.match(html, /id=["']achievements["']/i);
  assert.match(html, /Certificate of Merit/i);
  assert.match(html, /Networking Basics/i);
  assert.match(html, /JavaScript Essentials 2/i);
  assert.match(html, /linkedin\.com\/in\/muhammad-hamad-asghar/i);
  assert.match(html, /github\.com\/hamadhadi5123\/MyFYP/i);
  assert.match(html, /github\.com\/hamadhadi5123\/Buddy-Bills-Flutter-App/i);
  assert.match(html, /github\.com\/hamadhadi5123\/Hotel-Room-Booking-System-Website/i);
  assert.match(html, /property=["']og:title["']/i);
  assert.match(html, /rel=["']icon["']/i);
});

test('no public phone number is published', () => {
  assert.doesNotMatch(html, /href=["']tel:/i);
});

test('hero uses LinkedIn banner cover with small avatar, no huge blob', () => {
  assert.match(html, /images\/banner\.svg/i);
  assert.match(html, /class=["'][^"']*profile-cover/i);
  assert.match(html, /class=["'][^"']*profile-avatar/i);
  assert.match(html, /Open to internships/i);
  assert.doesNotMatch(html, /hero-organic-blob/i);
  assert.doesNotMatch(html, /blob-portrait-layer/i);
  assert.ok(existsSync(path.join(output, 'images', 'banner.svg')));
  assert.match(html, /images\/profile\.svg/i);
  assert.doesNotMatch(html, /images\/profile\.jpg/i);
  assert.ok(existsSync(path.join(output, 'images', 'profile.svg')));
});

test('editorial personal voice, no emoji icons', () => {
  assert.match(html, /Things I(?:&rsquo;|’)ve built/i);
  assert.match(html, /Away from the keyboard/i);
  assert.match(html, /hero-signature/i);
  assert.doesNotMatch(html, /💻|🚴|🎨|🏸|🏏/);
  assert.doesNotMatch(html, /transform complex challenges/i);
});
