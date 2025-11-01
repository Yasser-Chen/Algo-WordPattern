/**
 * @param {string} pattern
 * @param {string} s
 * @return {boolean}
 */
var wordPattern = function (pattern, s) {
    let visitedPatern = {};
    let visitedWords = {};
    let array = s.trim().split(" ").
        map(x => x + '!'); // to escape the crazy error of contructor PLZ TRUST ME REMOVE THE MAP AND RUN THIS  , {}[constructor] is true THATS ABSOLUTE CRAZY JS CHINANIGANS !!!
    // this is why we should use hasOwnProperty

    if (pattern.length != array.length) return false;

    for (let i = 0; i < array.length; i++) {
        if (
            !visitedPatern[pattern[i]]
            &&
            !visitedWords[array[i]]
        ) {
            visitedPatern[pattern[i]] = array[i];
            visitedWords[array[i]] = pattern[i];
            continue;
        }

        if (
            !visitedPatern[pattern[i]]
            ||
            !visitedWords[array[i]]
        ) {
            return false;
        }

        if (
            visitedPatern[pattern[i]] != array[i]
            &&
            visitedWords[array[i]] != pattern[i]
        ) {
            return false;
        }
    }

    return true;
};

console.log(wordPattern(
    "abba",
    "dog constructor constructor dog"
));