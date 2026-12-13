import Tag from './tag.js';

type FormOptions = {
  url?: string;
};

export default class HexletCode {
  static formFor(
    _template: object,
    { url = '#' }: FormOptions,
    build: (form: Record<string, never>) => void,
  ): string {
    build({});

    return new Tag('form', { action: url, method: 'post' }).toString();
  }
}
