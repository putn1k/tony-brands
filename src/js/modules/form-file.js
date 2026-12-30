const inMb = 1024 * 1024;
const MAX_UPLOAD_SIZE = 10 * inMb;

const THEME_PATH = window.wp_theme_path ? `${window.wp_theme_path}/` : '';

const MAX_FILES = 5;
const START_MESSAGE = 'Перетащите файлы сюда, чтобы прикрепить';
const ICON_SRC = `${THEME_PATH}assets/img/sprite.svg#file`;

const ALLOWED_EXTENSIONS = new Set([
  'png',
  'jpg',
  'jpeg',
  'pdf',
  'pptx',
  'docx',
  'zip'
]);

const IMAGE_EXTENSIONS = new Set([
  'png',
  'jpg',
  'jpeg'
]);

const ALLOWED_MIME_TYPES = {
  pdf: ['application/pdf'],
  png: ['image/png'],
  jpg: ['image/jpeg'],
  jpeg: ['image/jpeg'],
  pptx: [
    'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'application/zip'
  ],
  docx: [
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/zip'
  ],
  zip: [
    'application/zip',
    'application/x-zip-compressed'
  ]
};

const stateByInput = new WeakMap();
const urlsByInput = new WeakMap();
const initializedInputs = new WeakSet();

const getFiles = (inputEl) => {
  return stateByInput.get(inputEl) || [];
};

const getExtension = (fileName) => {
  const index = fileName.lastIndexOf('.');

  if (index < 0) return '';

  return fileName.slice(index + 1).toLowerCase();
};

const validateFile = (file) => {
  if (!(file instanceof File)) return false;

  const extension = getExtension(file.name);

  if (!ALLOWED_EXTENSIONS.has(extension)) {
    return false;
  }

  const mimeType = file.type.toLowerCase();

  if (!mimeType || mimeType === 'application/octet-stream') {
    return true;
  }

  return ALLOWED_MIME_TYPES[extension].includes(mimeType);
};

const setStatus = (inputEl, message) => {
  const statusEl = inputEl
    .closest('.form-file')
    .querySelector('.form-file__status-text');

  if (statusEl) {
    statusEl.textContent = message;
  }
};

const checkEmpty = (input, files) => {
  files.length > 0 ?
    input.classList.remove('is-empty') :
    input.classList.add('is-empty');
};

const updateInputFiles = (inputEl, files) => {
  const dataTransfer = new DataTransfer();

  files.forEach(file => {
    dataTransfer.items.add(file);
  });

  inputEl.files = dataTransfer.files;
};

const revokePreviewUrls = (inputEl) => {
  const urls = urlsByInput.get(inputEl) || [];

  urls.forEach(url => URL.revokeObjectURL(url));

  urlsByInput.set(inputEl, []);
};

const renderFiles = (inputEl) => {
  const wrapper = inputEl.closest('.form-files');
  const files = getFiles(inputEl);

  if (!wrapper) return;

  revokePreviewUrls(inputEl);

  let list = wrapper.querySelector('.form-files__list');

  if (!files.length) {
    list?.remove();
    return;
  }

  if (!list) {
    list = document.createElement('ul');
    list.className = 'form-files__list';

    wrapper.append(list);
  }

  list.replaceChildren();

  files.forEach((file, index) => {
    const item = document.createElement('li');
    item.className = 'form-files__item';

    const extension = getExtension(file.name);
    const isImage = IMAGE_EXTENSIONS.has(extension);

    const preview = document.createElement('img');

    preview.className = 'form-files__preview';
    preview.alt = '';

    if (isImage) {
      const url = URL.createObjectURL(file);

      urlsByInput.get(inputEl).push(url);

      preview.src = url;

      preview.onerror = () => {
        preview.onerror = null;
        preview.src = `${ICON_SRC}-img`;
      };
    } else {
      preview.src = ALLOWED_EXTENSIONS.has(extension) ?
        `${ICON_SRC}-${extension}`:
        `${ICON_SRC}`;
    }

    const name = document.createElement('span');

    name.className = 'form-files__name';
    name.textContent = file.name;

    const removeButton = document.createElement('button');

    removeButton.type = 'button';
    removeButton.className = 'form-files__remove';
    removeButton.setAttribute(
      'aria-label',
      `Удалить файл ${file.name}`
    );

    removeButton.addEventListener('click', () => {
      const updatedFiles = getFiles(inputEl).filter(
        (_, i) => i !== index
      );

      updateInputFiles(inputEl, updatedFiles);

      stateByInput.set(inputEl, updatedFiles);

      renderFiles(inputEl);

      setStatus(
        inputEl,
        updatedFiles.length
          ? `Добавлено файлов: ${updatedFiles.length}`
          : START_MESSAGE
      );

      checkEmpty(inputEl, updatedFiles);
    });

    item.append(preview, name, removeButton);
    list.append(item);
  });
};

const processFiles = (inputEl, newFiles) => {
  const currentFiles = getFiles(inputEl);

  if (!newFiles.length) return;

  if (currentFiles.length + newFiles.length > MAX_FILES) {
    setStatus(inputEl, `Максимум ${MAX_FILES} файлов`);
    return;
  }

  if (!newFiles.every(validateFile)) {
    setStatus(inputEl, 'Формат одного или нескольких файлов не поддерживается');
    return;
  }

  const updatedFiles = [...currentFiles, ...newFiles];

  const totalSize = updatedFiles.reduce(
    (total, file) => total + file.size,
    0
  );

  if (totalSize > MAX_UPLOAD_SIZE) {
    setStatus(
      inputEl,
      `Объем превышает ${MAX_UPLOAD_SIZE / 1048576} Mb`
    );

    return;
  }

  updateInputFiles(inputEl, updatedFiles);

  stateByInput.set(inputEl, updatedFiles);

  renderFiles(inputEl);

  setStatus(inputEl, `Добавлено файлов: ${updatedFiles.length}`);

  checkEmpty(inputEl, updatedFiles);
};

const dropHandler = (evt) => {
  evt.preventDefault();

  const field = evt.currentTarget;

  field.classList.remove('is-on-drag');

  const inputEl = field.querySelector('.form-file__input');

  const files = Array.from(evt.dataTransfer.files);

  processFiles(inputEl, files);
};

const initFormFileFields = () => {
  document.querySelectorAll('.form-file').forEach(field => {
    const inputEl = field.querySelector('.form-file__input');

    if (!inputEl || initializedInputs.has(inputEl)) return;

    initializedInputs.add(inputEl);

    stateByInput.set(inputEl, []);
    urlsByInput.set(inputEl, []);

    setStatus(
      inputEl,
      START_MESSAGE
    );

    const wrapper = field.closest('.form-files');

    inputEl.addEventListener('change', (evt) => {
      const input = evt.currentTarget;
      const newFiles = Array.from(input.files);

      input.value = '';

      processFiles(input, newFiles);
    });

    field.addEventListener('dragover', (evt) => {
      evt.preventDefault();

      field.classList.add('is-on-drag');
    });

    field.addEventListener('dragenter', (evt) => {
      evt.preventDefault();

      field.classList.add('is-on-drag');
    });

    field.addEventListener('dragleave', (evt) => {
      if (!field.contains(evt.relatedTarget)) {
        field.classList.remove('is-on-drag');
      }
    });

    field.addEventListener('drop', dropHandler);
  });
};

export {
  initFormFileFields
};
