const setupFilter = ( filter ) => {
  const filtersName = filter.dataset.filters;
  const activeItem = filter.querySelector( `[data-filter-item].is-apply` );

  if(!filtersName) return;

  filter.addEventListener( 'click', ( evt ) => {
    evt.preventDefault();

    if ( evt.target && evt.target.hasAttribute( 'data-filter-item' ) ) {
      evt.currentTarget.querySelector( '.is-apply' ).classList.remove( 'is-apply' );
      evt.target.classList.add( 'is-apply' );
      setList( evt.target.dataset.filterItem, evt.currentTarget.dataset.filters );
    }
  } );

  if (!activeItem) return;

  setList(activeItem.dataset.filterItem, filtersName );
};

const setList = ( ID, filterName ) => {
  const lists = document.querySelectorAll( `[data-filter-list="${filterName}"]` ).forEach( (list) => {
    Array.from( list.children ).filter( item => {
      item.dataset.filterItem === ID ? item.classList.remove( 'is-hide' ) : item.classList.add( 'is-hide' );
    } );
  });
};

export const initFilters = () => {
  document.querySelectorAll( '[data-filters]' ).forEach( setupFilter );
};
