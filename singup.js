let registerForm = document.querySelector(".registerForm");
let firstName = document.querySelector("#firstName");
let lastName = document.querySelector("#lastName");
let email = document.querySelector("#email");
let password = document.querySelector("#password");
let msg = document.querySelector(".message")

const API_KEY = "902f919d-1538-4cdd-a53a-baacd14f801d";

registerForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  let userData = {
    firstName: firstName.value,
    lastName: lastName.value,
    email: email.value,
    password: password.value,
  };

  await fetch("https://restaurantapi.stepacademy.ge/api/auth/register", {
    method: "POST",
    headers: {
      "X-STEP-KEY": API_KEY,
      "Content-Type": "application/json",
    },
    body:JSON.stringify(userData)

  }).then(resp => resp.json()).then(resp => {
    if (resp.ok) {
      msg.textContent = "Succsess"
    } else {msg.textContent = "failed"}
  })
});
