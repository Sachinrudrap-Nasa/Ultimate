const Submit = document.getElementById("Submit");
const output = document.getElementById("output");

function generatePassword(length, includeUppercase, includeLowercase, includeNumbers, includeSymbols) {
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+[]{}|;:,.<>?';
    let allowedChars = '';

    allowedChars += includeUppercase ? uppercaseChars : '';
    allowedChars += includeLowercase ? lowercaseChars : '';
    allowedChars += includeNumbers ? numberChars : '';
    allowedChars += includeSymbols ? symbolChars : '';

    if (allowedChars.length === 0) {
        return null; // indicate error
    }

    let passwordArray = [];
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        passwordArray.push(allowedChars[randomIndex]);
    }
    return passwordArray.join('');
}

Submit.onclick = function() {
    const passwordLengthInput = document.getElementById("Length");
    const includeUppercase = document.getElementById("Uppercase").checked;
    const includeLowercase = document.getElementById("Lowercase").checked;
    const includeNumbers = document.getElementById("Numbers").checked;
    const includeSymbols = document.getElementById("Symbols").checked;

    const length = parseInt(passwordLengthInput.value, 10);

    if (isNaN(length) || length <= 0) {
        output.textContent = 'Password length must be a number greater than 0';
        return;
    }

    const password = generatePassword(length, includeUppercase, includeLowercase, includeNumbers, includeSymbols);

    if (password === null) {
        window.alert('At least one character type must be selected');
        output.textContent = '';
        return;
    }

    output.textContent = `Your password is: ${password}`;
};
