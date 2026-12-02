const MAX_UPLOAD_SIZE = 3145728;

const setStatus = ( text, container ) => {
  container.textContent = text;
};

const processFiles = ( inputEl, files ) => {

  const uploadTypes = Array.from( files ).map( file => file.type );
  const uploadSize = Math.ceil( Array.from( files ).reduce( ( total, file ) => total + file.size, 0 ) );
  const statusEl = inputEl.nextElementSibling;

  if ( uploadSize > MAX_UPLOAD_SIZE ) {
    inputEl.value = '';
    setStatus( `Объем превышает ${MAX_UPLOAD_SIZE / 1048576 } Mb`, statusEl );
    return false;
  }
  if ( uploadTypes.every( type => type === 'image/png' || type === 'image/jpeg' ) ) {
    setStatus( `Добавлено файлов: ${files.length} `, statusEl );
  } else {
    setStatus( 'Формат не поддерживается', statusEl );
    return false;
  }

  // for (const file of files) {
  //   if (file.type !== 'image/jpeg' && file.type !== 'image/png') {
  //     console.warn('Пропущен файл:', file.name, file.type);
  //     continue;
  //   }

  //   const img = document.createElement('img');
  //   img.src = URL.createObjectURL(file);
  //   img.alt = file.name;
  //   img.style.maxWidth = '200px';
  //   img.style.display = 'block';
  //   img.style.marginBottom = '8px';

  //   img.addEventListener('load', () => {
  //     URL.revokeObjectURL(img.src);
  //   });

  //   statusEl.appendChild(img);
  // }

};

const dropHandler = ( evt ) => {
  evt.currentTarget.classList.remove( 'is-on-drag' );

  const files = evt.dataTransfer.files;
  const inputEl = evt.currentTarget.querySelector( 'input' );

  if ( files.length < 1 ) return;

  processFiles( inputEl, files );
};

const initFormFileFields = () => {
  [ 'dragover', 'drop' ].forEach( function( event ) {
    document.addEventListener( event, function( evt ) {
      evt.preventDefault();
      return false;
    } );
  } );

  document.querySelectorAll('.form-files').forEach( field => {
    const uploadInput = field.querySelector( '.form-files__input' );
    const statusNode = field.querySelector( '.form-files__status' );

    field.addEventListener( 'dragenter', ( evt ) => evt.currentTarget.classList.add( 'is-on-drag' ) );

    field.addEventListener( 'dragleave', ( evt ) => evt.currentTarget.classList.remove( 'is-on-drag' ) );

    field.addEventListener( 'drop', dropHandler );

    uploadInput.addEventListener( 'change', ( evt ) => {
      processFiles( evt.currentTarget, evt.currentTarget.files )
    } );
  });
};

export {
  initFormFileFields
};
