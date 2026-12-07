// Task
// In this simple Kata your task is to create a function that turns a string into a Mexican Wave.
// You will be passed a string and you must return an array of strings where an uppercase letter is a person standing up.

// Rules
// 1.  The input string will always consist of lowercase letters and spaces, but may be empty, in which case you must return an empty array. 2.
// If the character in the string is whitespace then pass over it as if it was an empty seat

// "hello" => ["Hello", "hEllo", "heLlo", "helLo", "hellO"]
// " s p a c e s " => [ " S p a c e s ", " s P a c e s ", " s p A c e s ", " s p a C e s ", " s p a c E s ", " s p a c e S "]

// O(n) | O(n^2) - arguement for both being O(n^2) due to string building
function wave(str) {
	const waveArr = []

	if (!str) {
		return waveArr
	}

	for (let i = 0; i < str.length; i++) {
		if (str[i] !== ' ') {
			const mexicanWord = str.substring(0, i) + str[i].toUpperCase() + str.substring(i + 1)
			waveArr.push(mexicanWord)
		}
	}

	return waveArr
}

// Community solution - more robust
// function wave(str){
//     let result = [];

//     str.split("").forEach((char, index) => {
//         if (/[a-z]/.test(char)) {
//             result.push(str.slice(0, index) + char.toUpperCase() + str.slice(index + 1));
//         }
//     });

//     return result;
// }
