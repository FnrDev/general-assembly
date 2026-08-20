-- THE MOONLIT PEARL CASE
--
-- Kaito Kid has stolen the Moonlit Pearl. Detective Conan believes every clue
-- can be solved with the conan_case database. Write one query beneath each clue.
-- Each clue will help you solve the next clue.

-- Optional: inspect the database tables
SELECT * FROM countries;
SELECT * FROM cities;
SELECT * FROM countrylanguages;


-- Clue #1
-- Airport cameras first spotted Kid in the Middle East region.
-- He is rumored to be staying in the least populated country in the Middle East.
-- Sort the matching countries by population and return only the first result.

SELECT *
FROM countries
WHERE region = 'Middle East'
  AND population IS NOT NULL
ORDER BY population ASC
LIMIT 1;

-- Result: Qatar


-- Clue #2
-- Kaito Kid has been spotted in the capital of the country from Clue #1.
-- The countries.capital column corresponds to cities.id.
-- Find the capital of the country from the previous clue.

SELECT ci.*
FROM countries co
JOIN cities ci ON ci.id = co.capital
WHERE co.name = 'Qatar';

-- Result: Doha


-- Clue #3
-- The message says: "My next stop is another GCC country. Arabic is official
-- there, and its government form is an Emirate Federation."
-- Join countries with countrylanguages to identify the country.

SELECT DISTINCT co.*
FROM countries co
JOIN countrylanguages cl ON cl.countrycode = co.code
WHERE co.governmentform = 'Emirate Federation'
  AND cl.language = 'Arabic'
  AND cl.isofficial = TRUE;

-- Result: United Arab Emirates (country code: ARE)


-- Clue #4
-- Five cities from the country in Clue #3 appear in the case database.
-- An anonymous message says Kid is staying in a city beginning with "Aj".
-- Find the city matching this description.

SELECT *
FROM cities
WHERE countrycode = 'ARE'
  AND name ILIKE 'Aj%';

-- Result: Ajman


-- Clue #5
-- The city from Clue #4 was a decoy. A damaged luggage tag begins with "Sh",
-- and the arrival country was in the Middle East. Join countries and cities,
-- then use ILIKE to find the matching city and its country.

SELECT
    co.name AS country,
    ci.name AS city
FROM countries co
JOIN cities ci ON ci.countrycode = co.code
WHERE co.region = 'Middle East'
  AND co.code = 'ARE'
  AND ci.name ILIKE 'Sh%';

-- Result: United Arab Emirates, Sharja


-- Clue #6
-- A taxi driver in the country from Clue #5 says Kid is heading to the capital.
-- Find the capital of this country.

SELECT ci.*
FROM countries co
JOIN cities ci ON ci.id = co.capital
WHERE co.code = 'ARE';

-- Result: Abu Dhabi


-- Clue #7
-- At the capital, Conan finds one final note:
--
--   "Your database counted 148005 people before my arrival.
--    Add one phantom passenger and search the new total.
--    Reach that city before midnight, and the pearl is yours."
--
-- Find the city with the new population.

SELECT *
FROM cities
WHERE population = 148005 + 1;

-- Result: Hitachinaka, Japan


-- FINAL QUESTION
-- In which city should Conan wait for Kaito Kid?
-- Final answer: Hitachinaka, Japan.