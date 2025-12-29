const passwordBox = document.getElementById("password");
const generatePassword = document.getElementById("genrate"); // ✅ fixed ID
const copy = document.getElementById("copy");

const length = 16;

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%&*()_-=|\\{}[]";

const allChars = uppercase + lowercase + numbers + symbols;

function createPassword() {
  let password = "";

  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];

  while (password.length < length) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }

  passwordBox.value = password;
}

function copyPassword() {
  if (!passwordBox.value) return;
  navigator.clipboard.writeText(passwordBox.value);
  alert("Password copied!");
}

generatePassword.addEventListener("click", createPassword);
copy.addEventListener("click", copyPassword);
