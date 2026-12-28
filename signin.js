import { postData } from "./api.js";

const signinForm = document.querySelector(".signinForm");
const email = document.querySelector(".email");
const password = document.querySelector(".password");
const msg = document.querySelector(".msg");

signinForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const userData = {
    email: email.value,
    password: password.value,
  };

  try {
    let result = await postData(
      "https://restaurantapi.stepacademy.ge/api/auth/login",
      userData,
    );

    localStorage.setItem("accessToken", result.data.accessToken);

    window.location.href = "index.html";
  } catch (error) {
    console.log(error);
    msg.textContent = "ელ.ფოსტა ან პაროლი არასწორია";
  }
});
