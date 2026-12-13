import { buildForm, type FormBuilder, type FormOptions } from './form.js';
import renderForm from './render-form.js';

export default class HexletCode {
  static formFor(
    template: object,
    options: FormOptions,
    build: (form: FormBuilder) => void,
  ): string {
    return renderForm(buildForm(template, options, build));
  }
}
