// File origin: VS1LAB A3

/**
 * This script defines the main router of the GeoTag server.
 * It's a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * Define module dependencies.
 */

const express = require('express');
const router = express.Router();

/**
 * The module "geotag" exports a class GeoTagStore. 
 * It represents geotags.
 * 
 * TODO: implement the module in the file "../models/geotag.js"
 */
// eslint-disable-next-line no-unused-vars
const GeoTag = require('../models/geotag');

/**
 * The module "geotag-store" exports a class GeoTagStore. 
 * It provides an in-memory store for geotag objects.
 * 
 * TODO: implement the module in the file "../models/geotag-store.js"
 */
//const GeoTagExamples = require('../models/geotag-examples');

//const store = new GeoTagStore();


// eslint-disable-next-line no-unused-vars
const GeoTagStore = require('../models/geotag-store');


const GeoTagExamples = require('../models/geotag-examples');
const store = new GeoTagStore(); // hier werden die geotags gespeichert. the store lebt auf dem server while the app is running
GeoTagExamples.tagList.forEach(tag => {
    store.addGeoTag(
        new GeoTag(
            tag[0],
            tag[1],
            tag[2],
            tag[3]
        )
    );
});
/**
 * Route '/' for HTTP 'GET' requests.
 * (https://expressjs.com/en/4x/api/application/#appget)
 *
 * Requests cary no parameters
 *
 * As response, the ejs-template is rendered without geotag objects.
 */

// TODO: extend the following route example if necessary
router.get('/', (req, res) => {
  res.render('index', { taglist: [] , latitude: 49.01379, longitude: 8.390071}) //Ia fișierul EJS, umple-l cu datele mele și trimite-l browserului.
});
// req nu e folosit deloc aici pt ca GET/ e prima incarcare a paginii . cand intru pe localhost browserul nu trimite formularul.
// de aceea sunt date niste valori initiale ca formularul sa nu fie gol
//Bei der GET-Route / werden keine Formulardaten übertragen,deshalb wird req nicht verwendet. Es werden nur Standardwerte an das EJS-Template übergeben.



/**
 * Route '/tagging' for HTTP 'POST' requests.
 * (https://expressjs.com/en/4x/api/application/#apppost)
 *
 * Requests cary the fields of the tagging form in the body.
 * (https://expressjs.com/en/4x/api/request/#reqbody)
 *
 * Based on the form data, a new geotag is created and stored.
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the new geotag.
 * To this end, "GeoTagStore" provides a method to search geotags 
 * by radius around a given location.
 */

// TODO: ... your code here ...
router.post('/tagging', (req, res) => {

    const geotag = new GeoTag(
        req.body.name,
        Number(req.body.latitude),
        Number(req.body.longitude),
        req.body.hashtag
    );

    store.addGeoTag(geotag);

    const result =
        store.getNearbyGeoTags(
            Number(req.body.latitude),
            Number(req.body.longitude),
            1
        );

    res.render('index', {
        taglist: result,
        latitude: req.body.latitude,
        longitude: req.body.longitude
    });

});

/**
 * Route '/discovery' for HTTP 'POST' requests.
 * (https://expressjs.com/en/4x/api/application/#apppost)
 *
 * Requests cary the fields of the discovery form in the body.
 * This includes coordinates and an optional search term.
 * (https://expressjs.com/en/4x/api/request/#reqbody)
 *
 * As response, the ejs-template is rendered with geotag objects.
 * All result objects are located in the proximity of the given coordinates.
 * If a search term is given, the results are further filtered to contain 
 * the term as a part of their names or hashtags. 
 * To this end, "GeoTagStore" provides methods to search geotags 
 * by radius and keyword.
 */

// TODO: ... your code here ...
router.post('/discovery', (req, res) => {

    let result;

    if (req.body.searchterm) {

        result =
            store.searchNearbyGeoTags(
                Number(req.body.latitude),
                Number(req.body.longitude),
                1,
                req.body.searchterm
            );

    } else {

        result =
            store.getNearbyGeoTags(
                Number(req.body.latitude),
                Number(req.body.longitude),
                1
            );

    }

    res.render('index', {
        taglist: result,
        latitude: req.body.latitude,
        longitude: req.body.longitude
    });

});


module.exports = router;
