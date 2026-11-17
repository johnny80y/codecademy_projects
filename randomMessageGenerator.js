// Define input arrays:
const speakerArr = ['The magic 8-Ball', 'Your Mom', 
	'The President of the United States', 'Huckleberry Finn',
	'The Pope', 'A grumpy old man'];

const modalityArr = ['yells loudly', 'whispers seductively', 
	'tells you via email', 'lets you know via smoke signs', 
	'gently whispers in your ear', 'purrs like a kitten', 
	'shouts rudely'];

const statementArr = ['that today will not be very successful for you.', 
	'that your hair is very nice.', 'that you are very naughty!',
	'that they have a small sausage.', 'that you forgot your boss\'s birthday.', 
	'that nobody likes hamsters.'];
	
function elementPicker (inputArray) {
	return inputArray[Math.floor(Math.random() * inputArray.length)]
};

let speaker = elementPicker(speakerArr);
let modality = elementPicker(modalityArr);
let statement = elementPicker(statementArr);

// Final Output:
console.log(speaker + ' ' + modality + ' ' + statement);
