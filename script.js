let secretNumber = Math.floor(Math.random() * 100) + 1;

function checkGuess() {

    let userGuess =
        Number(document.getElementById("guessInput").value);

    let message =
        document.getElementById("message");

    // Check if the input is empty
    if (document.getElementById("guessInput").value === "") {
        message.textContent = "⚠️ Please enter a number.";
        return;
    }

    // Check if the number is outside the range 1-100
    if (userGuess < 1 || userGuess > 100) {
        message.textContent =
            "❌ Invalid number! Please enter a number between 1 and 100.";
        return;
    }

    //let difference = Math.abs(userGuess - secretNumber);

    if (userGuess === secretNumber) {
        message.textContent = "🎉 Correct! You won!";
    }
    else if (userGuess > secretNumber) {
        message.textContent =
          "📈 Too High!" //"📈 Too High! You are " + difference + " numbers away.";
    }
    else {
        message.textContent =
        "📉 Too Low!"    //"📉 Too Low! You are " + difference + " numbers away.";
    }
}

//let secretNumber = Math.floor(Math.random() * 100) + 1;

//function checkGuess() {

    //let userGuess =
        //Number(document.getElementById("guessInput").value);

    //let message =
        //document.getElementById("message");

    // Calculate how far the guess is from the secret number
    //let difference = Math.abs(userGuess - secretNumber);

    //if (userGuess === secretNumber) {
        //message.textContent = "🎉 Correct! You won!";
     //message.textContent = "🎉 Correct! You won!";
    //}
    //else {
        //message.textContent =
           // "❌ Wrong! You are " +
          //  difference +
           // " numbers away from the correct answer.";
    //}
//}