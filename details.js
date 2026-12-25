import { getData } from "./api.js";

const detailsContainer = document.querySelector(".detailsContainer");

document.querySelector("h1").textContent = `კერძის დეტალები`;

let id = new URLSearchParams(document.location.search).get("id");

async function getDetails() {
  let data = await getData(
    `https://restaurantapi.stepacademy.ge/api/products/${id}`,
  );
  console.log(data);
  let name = document.createElement("h2");
  let img = document.createElement("img");
  img.src = data.data.image;
  name.textContent = data.data.name;
  detailsContainer.append(name, img);
}

getDetails();
