// Create a function that takes an array of letters, and combines them into words in a sentence.

// The array will be formatted as so:

// [
//   ['J','L','L','M'],
//   ['u','i','i','a'],
//   ['s','v','f','n'],
//   ['t','e','e','']
// ] // => "Just Live Life Man"

// The function should combine all the 0th indexed letters of each sub-array to create the word Just,
// all the 1st indexed letters of each sub-array to create the word Live, etc.

function arrAdder(arr) {
	const orderedString = ''

	for (let i = 0; i < arr[0].length; i++) {
		for (let j = 0; j < arr.length; j++) {
			orderedString += arr[j][i]
		}
		orderedString += ' '
	}

	return orderedString.trim()
}
