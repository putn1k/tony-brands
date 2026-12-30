export const handleNewItems = ( btn ) => {
  if ( !btn.dataset.list ) return;

  const list = document.querySelector( btn.dataset.list );
  if( !list ) return;

  if ( btn.classList.contains('is-on') ) {
    list.classList.add('show-new-items')
  } else {
    list.classList.remove('show-new-items')
  }
};
