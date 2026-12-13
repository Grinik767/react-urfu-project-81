import type { Form, FormInput } from './form.js';
import Tag, { escapeHtmlText } from './tag.js';

function renderInput(input: FormInput): string {
  if (input.type === 'submit') {
    return new Tag('input', { type: 'submit', value: input.value }).toString();
  }

  const { name, value, attributes } = input;
  const labelText = input.labelText ?? name.charAt(0).toUpperCase() + name.slice(1);
  const label = new Tag(
    'label',
    { for: attributes.id ?? name, ...input.labelAttributes },
    escapeHtmlText(labelText),
  );
  const field =
    input.type === 'textarea'
      ? new Tag('textarea', { cols: 20, rows: 40, name, ...attributes }, escapeHtmlText(value))
      : new Tag('input', { name, type: 'text', value, ...attributes });

  return label.toString() + field.toString();
}

export default function renderForm({ url, method, inputs }: Form): string {
  const content = inputs.map(renderInput).join('');
  return new Tag('form', { method, action: url }, content).toString();
}
