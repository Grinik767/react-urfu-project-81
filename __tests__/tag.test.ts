import { describe, expect, it } from 'vitest';
import { Tag } from '../src/index.js';

describe('Tag', () => {
  it.each(['br', 'BR', 'hr'])('renders %s without a closing tag', (name) => {
    expect(new Tag(name).toString()).toBe(`<${name}>`);
  });

  it('renders void tags with attributes', () => {
    expect(new Tag('img', { src: 'path/to/image' }).toString()).toBe('<img src="path/to/image">');
    expect(new Tag('input', { type: 'submit', value: 'Save' }).toString()).toBe(
      '<input type="submit" value="Save">',
    );
  });

  it('renders an empty paired tag', () => {
    expect(new Tag('div').toString()).toBe('<div></div>');
  });

  it('renders a paired tag with content and optional attributes', () => {
    expect(new Tag('label', {}, 'Email').toString()).toBe('<label>Email</label>');
    expect(new Tag('label', { for: 'email' }, 'Email').toString()).toBe(
      '<label for="email">Email</label>',
    );
  });

  it('renders numeric attribute values', () => {
    expect(new Tag('textarea', { cols: 20, rows: 40 }).toString()).toBe(
      '<textarea cols="20" rows="40"></textarea>',
    );
  });

  it('escapes special characters in attribute values', () => {
    expect(new Tag('input', { value: '"<&>' }).toString()).toBe(
      '<input value="&quot;&lt;&amp;&gt;">',
    );
  });

  it('preserves nested HTML in the tag content', () => {
    const input = new Tag('input', { name: 'email' }).toString();
    expect(new Tag('form', {}, input).toString()).toBe('<form><input name="email"></form>');
  });
});
