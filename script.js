function guessNumber() {
    let inputNumber = document.getElementById("guessInput").value;
    let generatedRandomNumber = getRandomNumber();

    let count=0;
    while (count<3) {
        if(inputNumber == generatedRandomNumber) {
            document.getElementById("feedback").innerText = "You guessed right!";
            break;
        } else {
            document.getElementById("feedback").innerText = "You guessed wrong! Try again.";
            guessNumber();
            count++;
        }
    }
    if(count==3) {
        document.getElementById("feedback").innerText = "You have exceeded the maximum number of guesses. The correct number was " + generatedRandomNumber + ".";
    }
}

/**
 * Function to generate a random number between 1 and 100
 * @returns {number} A random integer between 1 and 100 (inclusive)
 */
function getRandomNumber() {
    // Generate a random number between 0 and 99 using Math.random()
    // Math.random() returns a number between 0 (inclusive) and 1 (exclusive)
    // Multiply by 100 to get a number between 0 and 99.999...
    // Math.floor() rounds down to the nearest whole number
    // Adding 1 shifts the range from 0-99 to 1-100
    let randomNumber = Math.floor(Math.random() * 100) + 1;
    return randomNumber;
}































