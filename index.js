

let passwordbox = document.getElementById("password");
const allChars =
  "abcdefghijklmnopqrstuvwxyz0123456789ABCDEFGHIJKLMNOPQRSTUVWXZ!!£$%^*()_-+=[]{}/\|@#~<>,.";
let length = 20;

const genPassword = () => {
  let password = "";
  while (length > password.length) {
    password += allChars.charAt(Math.floor(Math.random() * allChars.length));
  }
  passwordbox.value = password;
};

const clearPassword = () => {
  passwordbox.value = "";
};

const copyPassword = () => {
  passwordbox.select();
  document.execCommand("copy");
}