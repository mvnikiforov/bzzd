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

// Раздел «Выбери сюжет»: появление при скроллинге, параллакс и выбор сцены
const scenes = document.getElementById('scenes');

if (scenes) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduced) {
    scenes.classList.add('is-visible');
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          scenes.classList.add('is-visible');
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(scenes);

    // --p: насколько раздел прошёл через экран (0 → 1)
    let frame = 0;
    const updateProgress = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = scenes.getBoundingClientRect();
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        scenes.style.setProperty('--p', Math.min(1, Math.max(0, progress)).toFixed(4));
      });
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  const sceneCards = scenes.querySelectorAll('.scene-card');
  sceneCards.forEach((card) => {
    card.addEventListener('click', () => {
      sceneCards.forEach((c) => c.setAttribute('aria-pressed', String(c === card)));
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
