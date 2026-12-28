import { postData, putData } from "./api.js";

// register selectors

let registerBox = document.querySelector(".registerBox");
let registerForm = document.querySelector(".registerForm");
let firstName = document.querySelector("#firstName");
let lastName = document.querySelector("#lastName");
let email = document.querySelector("#email");
let password = document.querySelector("#password");

// verify selectors
let verifyBox = document.querySelector(".verifyBox");
let verifyForm = document.querySelector(".verifyForm");
let code = document.querySelector(".code");

let msg = document.querySelector(".message");

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  let userData = {
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    password: password.value,
  };

  try {
    await postData(
      "https://restaurantapi.stepacademy.ge/api/auth/register",
      userData,
    );

    registerBox.hidden = true;
    verifyBox.hidden = false;
    msg.textContent = "რეგისტრაცია წარმატებით განხორციელდა";
    msg.style.color = "green";
  } catch (error) {
    console.log(error);
    msg.textContent = "რეგისტრაცია ვერ შესრულდა.";
    msg.style.color = "red";
  }
});

verifyForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const userData = {
    email: email.value,
    code: code.value.trim(),
  };

  try {
    await putData(
      "https://restaurantapi.stepacademy.ge/api/auth/verify-email",
      userData,
    );

    setTimeout(() => {
      window.location.href = "signin.html";
    }, 2000);
    msg.textContent = "ვერიფიკაცია წარმატებით განხორციელდა";
    msg.style.color = "green";
  } catch (error) {
    msg.textContent = "ვერიფიკაცია ვერ განხორციელდა";
    msg.style.color = "red";
  }
});
