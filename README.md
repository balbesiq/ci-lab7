# ci-lab7

Мікропроєкт для лабораторної №7 (CI у GitHub Actions).

## Локальний запуск
    npm test

## Порядок виконання
1. `git init && git add . && git commit -m "Initial commit with CI"`
2. Створіть репозиторій на GitHub, `git remote add origin <url>`, `git push -u origin main`
3. Вкладка **Actions** → перевірте зелений запуск.
4. Незначна зміна (наприклад, у README) → commit + push у `main` → ще один зелений запуск.
5. `git checkout -b testing-ci-process`
6. У `src/calc.js` зламайте функцію (наприклад, `return a - b;` в `add`), commit + push.
7. Створіть Pull Request у `main` → тести впадуть, PR буде заблоковано.
8. Зробіть скриншоти Actions/PR для звіту.
