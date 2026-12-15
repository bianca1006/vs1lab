// File origin: VS1LAB A2

/* eslint-disable no-unused-vars */

// This script is executed when the browser loads index.html.

// "console.log" writes to the browser's console. 
// The console window must be opened explicitly in the browser.
// Try to find this output in the browser...
console.log("The geoTagging script is going to start...");

// Here the API used for geolocations is selected
// The following declaration is a 'mockup' that always works and returns a fixed position.
const GEOLOCATION_API = {
    getCurrentPosition(onsuccess) {
        onsuccess({
            "coords": {
                "latitude": 49.013790,
                "longitude": 8.390071,
                "altitude": null,
                "accuracy": 39,
                "altitudeAccuracy": null,
                "heading": null,
                "speed": null
            },
            "timestamp": 1775140116396
        });
    }
};

// This is the real API.
// If there are problems with it, comment out the line.
//GEOLOCATION_API = navigator.geolocation;

/**
  * A class to help using the HTML5 Geolocation API.
  */


/**
 * A class to help using the Leaflet map service.
 */


/**
 * TODO: 'updateLocation'
 * A function to retrieve the current location and update the page.
 * It is called once the page has been fully loaded.
 */
// ... your code here ...
        
function updateLocation() {

    const lat1 = document.querySelector("#latitude1").value;
    const lon1 = document.querySelector("#longitude1").value;

    const lat2 = document.querySelector("#latitude2").value;
    const lon2 = document.querySelector("#longitude2").value;

    // GeoTags aus dem HTML-Element auslesen
    const tagsJson = document.querySelector("#map").dataset.tags;

    // JSON in ein JavaScript-Array umwandeln
    const tags = JSON.parse(tagsJson || "[]");

    const mapManager = new MapManager();

    if (lat1 === "" || lat2 === "" || lon1 === "" || lon2 === "") {

        LocationHelper.findLocation(function (helper) {

            const lat = helper.latitude;
            const lon = helper.longitude;

            document.querySelector("#latitude1").value = lat;
            document.querySelector("#longitude1").value = lon;

            document.querySelector("#latitude2").value = lat;
            document.querySelector("#longitude2").value = lon;

            // Karte initialisieren
            mapManager.initMap(lat, lon);

            // GeoTag-Marker anzeigen
            mapManager.updateMarkers(lat, lon, tags);

            // Platzhalter-Bild und Beschreibung entfernen
            document.querySelector("#mapView").remove();
            document.querySelector("#map span").remove();

        });

    } else {

        mapManager.initMap(lat1, lon1);

        // GeoTag-Marker anzeigen
        mapManager.updateMarkers(lat1, lon1, tags);

    }
}


/*asynchron abfangen => if-else
    => immer map loaden; wenn lat/lon nicht da, dann loaden
    */

// Wait for the page to fully load its DOM content, then call updateLocation
document.addEventListener("DOMContentLoaded", updateLocation);