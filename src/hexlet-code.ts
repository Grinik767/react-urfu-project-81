import Tag, { escapeHtmlText } from './tag.js';

type FormOptions = {
  url?: string;
  method?: string;
};

type InputOptions = Readonly<Record<string, string | number>> & {
  as?: 'input' | 'textarea';
};

type FormBuilder = {
  input(name: string, options?: InputOptions): void;
};

export default class HexletCode {
  static formFor(
    template: object,
    { url = '#', method = 'post' }: FormOptions,
    build: (form: FormBuilder) => void,
  ): string {
    const fields: string[] = [];

    build({
      input(name, { as, ...attributes } = {}) {
        if (!Object.hasOwn(template, name)) {
          throw new Error(`Field '${name}' does not exist in the template.`);
        }

        const value = String((template as Record<string, unknown>)[name] ?? '');
        const field =
          as === 'textarea'
            ? new Tag(
                'textarea',
                { cols: 20, rows: 40, name, ...attributes },
                escapeHtmlText(value),
              )
            : new Tag('input', { name, type: 'text', value, ...attributes });
        fields.push(field.toString());
      },
    });

    return new Tag('form', { action: url, method }, fields.join('')).toString();
  }
}
