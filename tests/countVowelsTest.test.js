// You are tasked with implementing a countVowels function that takes a string and
// returns the number of vowels(a, e, i, o, u) in the string.
// ● Red Phase:
// ○ Write a failing test case for the countVowels function.Describe what
// behavior you want to test and why the test is expected to fail initially.
// ○ Document what you believe the expected output should be for various
// inputs(e.g., "hello", "world", "").

const countVowels = require('../countVowels.js');

describe('countVowels()', () => {

    test('should return the correct count for a standard lowercase word', () => {
        expect(countVowels('hello')).toBe(2);
        expect(countVowels('javascript')).toBe(3);
    })
})
