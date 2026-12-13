import { describe, expect, it, vi } from 'vitest';
import HexletCode from '../src/index.js';

const template = { name: 'rob', job: 'hexlet', gender: 'm' };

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
});
