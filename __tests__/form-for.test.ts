import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import HexletCode from '../src/index.js';

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

function readFixture(name: string): string {
  return readFileSync(new URL(`./__fixtures__/${name}.html`, import.meta.url), 'utf8').trimEnd();
}

describe('HexletCode.formFor', () => {
  it('renders an empty POST form with the default action', () => {
    expect(HexletCode.formFor(template, {}, () => {})).toBe(
      '<form action="#" method="post"></form>',
    );
  });

  it('uses the supplied URL as the form action', () => {
    expect(HexletCode.formFor(template, { url: '/users' }, () => {})).toBe(
      '<form action="/users" method="post"></form>',
    );
  });

  it('calls the form builder callback', () => {
    const build = vi.fn<() => void>();

    HexletCode.formFor(template, {}, build);

    expect(build).toHaveBeenCalledOnce();
  });

  it('renders input and textarea fields in the order they are added', () => {
    const form = HexletCode.formFor(template, { method: 'post' }, (f) => {
      f.input('name');
      f.input('job', { as: 'textarea' });
    });

    expect(form).toBe(readFixture('input-and-textarea'));
  });

  it('adds custom attributes to an input', () => {
    const form = HexletCode.formFor(template, {}, (f) => {
      f.input('name', { class: 'user-input' });
      f.input('job');
    });

    expect(form).toBe(readFixture('custom-input'));
  });

  it('allows overriding textarea dimensions', () => {
    const form = HexletCode.formFor(template, { url: '#' }, (f) => {
      f.input('job', { as: 'textarea', rows: 50, cols: 50 });
    });

    expect(form).toBe(readFixture('custom-textarea'));
  });

  it('uses the supplied form method and input type', () => {
    const form = HexletCode.formFor(template, { method: 'get' }, (f) => {
      f.input('name', { type: 'search' });
    });

    expect(form).toBe(
      '<form action="#" method="get"><input name="name" type="search" value="rob"></form>',
    );
  });

  it('escapes template values in input attributes and textarea content', () => {
    const form = HexletCode.formFor({ text: '</textarea>&"' }, {}, (f) => {
      f.input('text');
      f.input('text', { as: 'textarea' });
    });

    expect(form).toBe(
      '<form action="#" method="post"><input name="text" type="text" value="&lt;/textarea&gt;&amp;&quot;"><textarea cols="20" rows="40" name="text">&lt;/textarea&gt;&amp;"</textarea></form>',
    );
  });

  it('renders zero and leaves null fields empty', () => {
    const form = HexletCode.formFor({ count: 0, notes: null }, {}, (f) => {
      f.input('count');
      f.input('notes', { as: 'textarea' });
    });

    expect(form).toBe(
      '<form action="#" method="post"><input name="count" type="text" value="0"><textarea cols="20" rows="40" name="notes"></textarea></form>',
    );
  });

  it.each(['age', 'toString'])('throws for the missing field %s', (field) => {
    expect(() =>
      HexletCode.formFor(template, { url: '/users' }, (f) => {
        f.input('name');
        f.input('job', { as: 'textarea' });
        f.input(field);
      }),
    ).toThrow(new Error(`Field '${field}' does not exist in the template.`));
  });
});
