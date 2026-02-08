function newPrice(currentPrice, discount) {

    if (typeof currentPrice !== "number" || typeof discount !== "number" || discount < 0 || discount > 100) {
        return "Invalid input";
    }

    const discountPrice = currentPrice - (currentPrice * discount / 100);

    return discountPrice.toFixed(3);

}


function validOtp(otp) {
    if (typeof otp !== "string") {
        return "Invalid";
    }

    if (otp.length !== 8) {
        return false;
    }

    if (!otp.startsWith("ph-")) {
        return false;
    }

    return true;
}



function finalScore(omr) {
    if (typeof omr !== "object" || omr === null || Array.isArray(omr)) {
        return "Invalid";
    }

    const { right, wrong, skip } = omr;

    if (typeof right !== "number" || typeof wrong !== "number" || typeof skip !== "number") {
        return "Invalid";
    }

    if (right + wrong + skip !== 100) {
        return "Invalid";
    }

    const score = right - (wrong * 0.5);
    return Math.round(score);
}


function gonoVote(array) {
    if (!Array.isArray(array)) {
        return "Invalid";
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

    return yesVot > noVot ? true : yesVot === noVot ? "equal" : false;

}
function analyzeText(string) {
    if (typeof string !== "string" || string.trim() === "") {
        return "Invalid";
    }

    const words = string.split(' ');
    let longWords = "";

    for (let index = 0; index < words.length; index++) {
         if (words[i].length > longWords.length) {
            longWords = words[i];
        }
    }

    const token = str.split(" ").join("").length;

    return { longWords, token };
}

