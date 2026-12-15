// Сравнение «до/после»
const compare = document.getElementById('compare');
const compareRange = compare?.querySelector('input[type="range"]');

if (compare && compareRange) {
  const update = () => compare.style.setProperty('--pos', `${compareRange.value}%`);
  compareRange.addEventListener('input', update);
  update();
}

// Загрузка фото рисунка (демо: без отправки на сервер)
const form = document.getElementById('upload-form');
const input = document.getElementById('photo');
const dropzone = document.getElementById('dropzone');
const preview = document.getElementById('preview');
const submit = document.getElementById('upload-submit');
const note = document.getElementById('form-note');

let previewUrl = null;

function showFile(file) {
  if (!file || !file.type.startsWith('image/')) return;

  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(file);

  preview.src = previewUrl;
  preview.hidden = false;
  submit.disabled = false;
  note.textContent = `Выбрано: ${file.name}`;
}

input?.addEventListener('change', () => showFile(input.files?.[0]));

['dragenter', 'dragover'].forEach((event) =>
  dropzone?.addEventListener(event, (e) => {
    e.preventDefault();
    dropzone.classList.add('dragover');
  }),
);

['dragleave', 'drop'].forEach((event) =>
  dropzone?.addEventListener(event, (e) => {
    e.preventDefault();
    dropzone.classList.remove('dragover');
  }),
);

dropzone?.addEventListener('drop', (e) => showFile(e.dataTransfer?.files?.[0]));

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (submit.disabled) return;

  note.textContent =
    'Демо-режим: здесь будет оплата и генерация. Фото никуда не отправляется.';
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
