export type FormOptions = Readonly<{
  url?: string;
  method?: string;
}>;

type FieldAttributes = Readonly<Record<string, string | number>>;

type InputOptions = FieldAttributes & {
  readonly as?: 'input' | 'textarea';
};

export type FormBuilder = {
  input(name: string, options?: InputOptions): void;
  submit(text?: string): void;
};

export type FormInput =
  | Readonly<{
      type: 'input' | 'textarea';
      name: string;
      value: string;
      attributes: FieldAttributes;
    }>
  | Readonly<{ type: 'submit'; value: string }>;

export type Form = Readonly<{
  url: string;
  method: string;
  inputs: readonly FormInput[];
}>;

export function buildForm(
  template: object,
  { url = '#', method = 'post' }: FormOptions,
  build: (form: FormBuilder) => void,
): Form {
  let inputs: readonly FormInput[] = [];

  build({
    input(name, { as, ...attributes } = {}) {
      if (!Object.hasOwn(template, name)) {
        throw new Error(`Field '${name}' does not exist in the template.`);
      }

      const value = String((template as Record<string, unknown>)[name] ?? '');
      const type = as === 'textarea' ? 'textarea' : 'input';
      inputs = [...inputs, { type, name, value, attributes }];
    },
    submit(value = 'Save') {
      inputs = [...inputs, { type: 'submit', value }];
    },
  });

  return { url, method, inputs };
}
