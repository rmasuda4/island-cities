"use strict";
/**
 * NOTE: Problem with searching for the substring 'kai' in city names:
 * Hawaiian city names often combine Hawaiian and English words. For example,
 * 'Kaunakakai' contains 'kai' twice, while 'Kailua' contains it once.
 * This function must:
 * 1. Be case-insensitive (match 'Kai', 'KAI', etc.).
 * 2. Count **all non-overlapping occurrences** of 'kai'.
 * 3. Work even if a city has no island property (assign them to 'Unknown').
 */
/**
 * Returns the total count of occurrences of 'kai' (case-insensitive)
 * across all city names.
 */
function numKai(cities) {
    return cities
        .map(city => {
        // case-insensitive
        const matches = city.name.match(/kai/gi);
        return matches ? matches.length : 0;
    })
        .reduce((total, count) => total + count, 0);
}
/**
 * Returns true if any city name contains 'kai' (case-insensitive).
 */
function hasKai(cities) {
    return numKai(cities) > 0;
}
// ----- TEST DATA -----
const testcities = [
    { name: 'Urban Honolulu', population: 351554, island: 'Oahu' },
    { name: 'Kaunakakai', population: 3263, island: 'Maui' },
    { name: 'Kailua', population: 40402, island: 'Oahu' },
    { name: 'Waikoloa Village', population: 7519, island: 'Hawaii' },
    { name: 'Pearl City', population: 45941, island: 'Oahu' },
    { name: 'Hilo', population: 46559, island: 'Hawaii' },
];
// ----- TEST CASES -----
console.log('hasKai(cities) =>', hasKai(testcities));
// true because Kaunakakai, Kailua, Waikoloa contain 'kai'
console.log('numKai(cities) =>', numKai(testcities));
// Expected breakdown:
// Kaunakakai = 2 ('kai' appears twice)
// Kailua = 1
// Waikoloa Village = 1
// Total = 4
console.log('hasKai([{ name: "Honolulu", population: 351554 }]) =>', hasKai([{ name: 'Honolulu', population: 351554 }]));
// false, no 'kai' substring
console.log('numKai([{ name: "Honolulu", population: 351554 }]) =>', numKai([{ name: 'Honolulu', population: 351554 }]));
// 0
