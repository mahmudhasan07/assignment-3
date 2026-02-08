function newPrice(currentPrice, discount) {

    if (typeof currentPrice !== "number" || typeof discount !== "number" || discount < 0 || discount > 100) {
        return "Invalid input";
    }

    const discountPrice = currentPrice - (currentPrice * discount / 100);

    return discountPrice.toFixed(3);

}

// newPrice(2000, 17.17)


function validOtp(otp) {
    let otpCheck = "ph-071988"
    if (typeof otp !== "string") {
        console.log("Invalid OTP type");

        return "Invalid OTP type";
    }

    if (otp.length < 8) {
        console.log("Invalid OTP length");

        return "Invalid OTP length";
    }

    if (!otp.startsWith("ph")) {
        console.log("Invalid OTP prefix");
        return "Invalid OTP prefix";
    }

    if (otp !== otpCheck) {
        console.log("Invalid OTP");

        return "Invalid OTP";
    }

    return true

}

// validOtp("ph-071988")


function finalScore({ right, wrong, skip }) {
    if (typeof right !== "number" || typeof wrong !== "number" || typeof skip !== "number") {
        return "Invalid input";
    }

    if (right < 0 || wrong < 0 || skip < 0) {
        return "Invalid input";
    }

    const total = right + wrong + skip;
    if (total > 100) {
        return "Invalid input";
    }

    const score = (right * 1 - wrong * 0.5) / total;
    return Math.round(score);
}

function gonoVote(array) {
    if (!Array.isArray(array)) {
        return "Invalid input";
    }

    let yesVot = 0
    let noVot = 0

    for (let index = 0; index < array.length; index++) {
        const element = array[index];
        if (element === "ha") {
            yesVot++;
        } else if (element === "na") {
            noVot++;
        } else {
            return "Invalid input";
        }
    }

    return yesVot > noVot ? true : yesVot == noVot ? "equal" : false;

}
function analyzeText(obj) {
  const { longwords, token } = obj;
  
  // Split the longwords string into an array of words
  const words = longwords.split(' ');
  
  // Find the longest word(s) in the array
  const longestWords = words.reduce((acc, word) => {
    if (word.length > acc[0].length) {
      return [word];
    } else if (word.length === acc[0].length) {
      acc.push(word);
    }
    return acc;
  }, []);
  
  // Calculate the total length of the sentence without spaces
  const sentenceLength = token.split(' ').reduce((acc, word) => acc + word.length, 0);
  
  return { longestWords, sentenceLength };
}

// Example usage
const input = {
  longwords: 'This is a sample text with some really long words',
  token: 'This is a sample text with some really long words'
};

const result = analyzeText(input);
console.log(result);
