import { getData } from "./api.js";

document.querySelector("h1").textContent = `კერძის დეტალები`;

let id = 43;

async function getDetails() {
  let data = await getData(
    `https://restaurantapi.stepacademy.ge/api/products/${id}`,
  );
  console.log(data);
}

getDetails();
