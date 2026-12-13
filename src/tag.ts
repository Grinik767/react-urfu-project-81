type TagAttributes = Readonly<Record<string, string | number>>;

const voidTags = new Set([
  'area',
  'base',
  'br',
  'col',
  'embed',
  'hr',
  'img',
  'input',
  'link',
  'meta',
  'param',
  'source',
  'track',
  'wbr',
]);

export function escapeHtmlText(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function escapeAttribute(value: string | number): string {
  return escapeHtmlText(String(value)).replaceAll('"', '&quot;');
}

export default class Tag {
  constructor(
    private readonly name: string,
    private readonly attributes: TagAttributes = {},
    private readonly content = '',
  ) {}

  toString(): string {
    const attributes = Object.entries(this.attributes).map(
      ([name, value]) => `${name}="${escapeAttribute(value)}"`,
    );
    const openingTag = `<${[this.name, ...attributes].join(' ')}>`;

    if (voidTags.has(this.name.toLowerCase())) {
      return openingTag;
    }

    return `${openingTag}${this.content}</${this.name}>`;
  }
}
