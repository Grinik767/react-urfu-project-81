# Генератор форм на Typescript

[![hexlet-check](https://github.com/Grinik767/react-urfu-project-81/actions/workflows/hexlet-check.yml/badge.svg)](https://github.com/Grinik767/react-urfu-project-81/actions)
[![Quality](https://github.com/Grinik767/react-urfu-project-81/actions/workflows/quality.yml/badge.svg)](https://github.com/Grinik767/react-urfu-project-81/actions/workflows/quality.yml)

Библиотека, с помощью которой удобно создавать формы в шаблонах сайтов. Она заметно сокращает код описания формы за счет автоматической обработки ошибок и различных контролов.

Учебный проект Хекслета: https://ru.hexlet.io/
Как это должно работать: https://files.hexlet.app/a/100lcl

## Стек

- TypeScript

## Установка

<!-- Опишите установку: клонирование, зависимости, переменные окружения -->

```bash
git clone https://github.com/Grinik767/react-urfu-project-81.git
cd react-urfu-project-81
npm ci
npm run build
```

## Проверки

```bash
make lint
make test
make test-coverage
```

Порог покрытия исходного кода составляет 80% по строкам, функциям, ветвям и инструкциям.

## Использование

```typescript
import HexletCode from '@hexlet/code';

const template = { name: 'rob', job: 'hexlet' };
const form = HexletCode.formFor(template, { url: '/users' }, (f) => {
  f.input('name', { id: 'name', class: 'user-input' });
  f.input('job', { as: 'textarea', id: 'job', rows: 5 });
  f.submit('Сохранить');
});

console.log(form);
```

```html
<form method="post" action="/users">
  <label for="name">Name</label>
  <input name="name" type="text" value="rob" id="name" class="user-input">
  <label for="job">Job</label>
  <textarea cols="20" rows="5" name="job" id="job">hexlet</textarea>
  <input type="submit" value="Сохранить">
</form>
```

Опция `label` задаёт текст подписи поля, а `labelHtml` добавляет атрибуты к тегу `<label>`.

---

<details>
<summary>Автоматические тесты Хекслета</summary>

Тесты запускаются на каждый коммит. За запуск отвечает файл `.github/workflows/hexlet-check.yml` — не удаляйте и не переименовывайте ни его, ни репозиторий.

</details>

## О Хекслете

[Хекслет](https://ru.hexlet.io/) — школа программирования: авторские программы обучения с практикой, поддержкой наставников и реальными проектами, которые остаются в резюме. Этот репозиторий — один из таких проектов.
