mapboxgl.accessToken = mapToken;
const map = new mapboxgl.Map({  
    container: 'map', // container ID
    style: "mapbox://styles/mapbox/streets-v12", // style URL
    center: coordinates, // [lng, lat]
    zoom: 10 // starting zoom
});

//console.log(coordinates)
const marker = new mapboxgl.Marker({ color: "black" })
  .setLngLat(coordinates)
  .setPopup(
    new mapboxgl.Popup({ offset: 25 })
    .setHTML(`<h2>${postLocation}</h2><p>Exact location provided after booking</p>`)
  )
  .addTo(map);




//  mapboxgl.accessToken = mapToken;
//     const map = new mapboxgl.Map({
//         container: 'map',
//         style: 'mapbox://styles/mapbox/standard', // Use the standard style for the map
//         projection: 'globe', // display the map as a globe
//         zoom: 1, // initial zoom level, 0 is the world view, higher values zoom in
//         center: [30, 15] // center the map on this longitude and latitude
//     });

//     map.addControl(new mapboxgl.NavigationControl());
//     map.scrollZoom.disable();

//     map.on('style.load', () => {
//         map.setFog({}); // Set the default atmosphere style
//     });        
        
