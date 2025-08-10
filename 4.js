function oddAverage(numbers) {
    const odds = []; // Declare the array to store odd numbers

    for (const number of numbers) {
        if (number % 2 === 1) { // Remove the semicolon here
            odds.push(number);
        }
    }

    let sum = 0;
    for (const number of odds) {
        sum += number;
    }

    const count = odds.length; // Correct spelling
    const avg = sum / count;
    return avg;
}

const numbers = [42, 13, 58, 65, 81];
const avg = oddAverage(numbers);
console.log('Average of the odd numbers is:', avg);