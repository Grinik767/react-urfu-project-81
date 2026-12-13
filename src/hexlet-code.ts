import Tag, { escapeHtmlText } from './tag.js';

type FormOptions = {
  url?: string;
  method?: string;
};

type FieldAttributes = Readonly<Record<string, string | number>>;

type InputOptions = FieldAttributes & {
  as?: 'input' | 'textarea';
};

type FormBuilder = {
  input(name: string, options?: InputOptions): void;
  submit(text?: string): void;
};

type FormControl =
  | {
      kind: 'field';
      name: string;
      value: string;
      as: InputOptions['as'];
      attributes: FieldAttributes;
    }
  | { kind: 'submit'; text: string };

function renderControl(control: FormControl): string {
  if (control.kind === 'submit') {
    return new Tag('input', { type: 'submit', value: control.text }).toString();
  }

  const { name, value, as, attributes } = control;
  const labelText = name.charAt(0).toUpperCase() + name.slice(1);
  const label = new Tag('label', { for: attributes.id ?? name }, escapeHtmlText(labelText));
  const field =
    as === 'textarea'
      ? new Tag('textarea', { cols: 20, rows: 40, name, ...attributes }, escapeHtmlText(value))
      : new Tag('input', { name, type: 'text', value, ...attributes });

  return label.toString() + field.toString();
}

export default class HexletCode {
  static formFor(
    template: object,
    { url = '#', method = 'post' }: FormOptions,
    build: (form: FormBuilder) => void,
  ): string {
    const controls: FormControl[] = [];

    build({
      input(name, { as, ...attributes } = {}) {
        if (!Object.hasOwn(template, name)) {
          throw new Error(`Field '${name}' does not exist in the template.`);
        }

        const value = String((template as Record<string, unknown>)[name] ?? '');
        controls.push({ kind: 'field', name, value, as, attributes });
      },
      submit(text = 'Save') {
        controls.push({ kind: 'submit', text });
      },
    });

    const content = controls.map(renderControl).join('');
    return new Tag('form', { action: url, method }, content).toString();
  }
}
