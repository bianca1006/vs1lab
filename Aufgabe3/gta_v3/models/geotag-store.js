// File origin: VS1LAB A3

/**
 * This script is a template for exercise VS1lab/Aufgabe3
 * Complete all TODOs in the code documentation.
 */

/**
 * A class for in-memory-storage of geotags
 * 
 * Use an array to store a multiset of geotags.
 * - The array must not be accessible from outside the store.
 * 
 * Provide a method 'addGeoTag' to add a geotag to the store.
 * 
 * Provide a method 'removeGeoTag' to delete geo-tags from the store by name.
 * 
 * Provide a method 'getNearbyGeoTags' that returns all geotags in the proximity of a location.
 * - The location is given as a parameter.
 * - The proximity is computed by means of a radius around the location.
 * 
 * Provide a method 'searchNearbyGeoTags' that returns all geotags in the proximity of a location that match a keyword.
 * - The proximity constrained is the same as for 'getNearbyGeoTags'.
 * - Keyword matching should include partial matches from name or hashtag fields. 
 */
class InMemoryGeoTagStore{

    // TODO: ... your code here ...
    #geotags; //# = private geotags array

    constructor() {
        this.#geotags = [];
    }

    addGeoTag(geotag) {
        this.#geotags.push(geotag);
    }

    removeGeoTag(name) {
        this.#geotags = this.#geotags.filter( geotag => geotag.name !== name);  //we are keeping the geotags that aren't named like 'name'
    }

    getNearbyGeoTags(latitude, longitude, radius) {

        return this.#geotags.filter(geotag => {

            const distance = Math.sqrt( Math.pow(geotag.latitude - latitude, 2) +  Math.pow(geotag.longitude - longitude, 2) ) * 111;
            return distance <= radius;

        });
    }

    searchNearbyGeoTags(latitude, longitude, radius, keyword) {

        const nearbyTags =
            this.getNearbyGeoTags(
                latitude,
                longitude,
                radius
            );

        if (!keyword) {
            return nearbyTags;
        }

        const searchTerm = keyword.toLowerCase();

        return nearbyTags.filter(geotag =>
            geotag.name.toLowerCase().includes(searchTerm) ||
            geotag.hashtag.toLowerCase().includes(searchTerm)
        );
    }
}

module.exports = InMemoryGeoTagStore;
