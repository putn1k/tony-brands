const defaultZoom = 12;

const getCenterMap = ( elem ) => {
  if ( !elem || !elem.dataset.mapCenter ) return false;
  return elem.dataset.mapCenter.split( ', ' );
};

const getPointCoord = ( elem ) => {
  if ( !elem.dataset.coord ) return false;
  return elem.dataset.coord.split( ', ' );
};

const getZoom = ( elem ) => {
  if ( !elem.dataset.zoom ) return defaultZoom;
  return elem.dataset.zoom;
};

const setPlacemarks = ( mapBlock, points, ymapEl ) => {
  points.forEach( ( point ) => {

    const placemarlConfig = {};

    const placemark = new ymaps.Placemark( getPointCoord( point ), placemarlConfig, {
      iconLayout: 'default#image',
      iconImageHref: mapBlock.dataset.pin,
      iconImageSize: [ 60, 68 ],
      iconImageOffset: [ -30, -68 ]
    } );

    ymapEl.geoObjects.add( placemark );
  } );
};

const initYandexMap = () => {
  const mapNode = document.querySelector( '#map' );
  const pointListNode = mapNode.querySelector( '#point-list' );
  if ( !mapNode || !pointListNode ) return;

  const ymap = new ymaps.Map( mapNode, {
    center: getCenterMap( mapNode ),
    zoom: getZoom( mapNode ),
  } );

  [ 'searchControl',
    'trafficControl',
    'typeSelector',
    'fullscreenControl',
    'rulerControl',
  ].forEach( setting => {
    ymap.controls.remove( setting );
  } );
  ymap.behaviors.disable( 'scrollZoom' );

  setPlacemarks( mapNode, Array.from( pointListNode.children ), ymap );

  pointListNode.remove();
  setTimeout( () => ( mapNode.classList.remove( 'is-loading' ) ), 600 );
};

export const createYandexMap = () => {
  try {
    ymaps.ready( initYandexMap );
  } catch {
    return;
  }
};
