import { getData } from "./api.js";

const detailsContainer = document.querySelector(".detailsContainer");

document.querySelector("h1").textContent = `კერძის დეტალები`;

let id = new URLSearchParams(document.location.search).get("id");

async function getDetails() {
  const data = await getData(
    `https://restaurantapi.stepacademy.ge/api/products/${id}`,
  );

  console.log(data);
  showDetails(data.data);
}

function showDetails(product) {
  const img = document.createElement("img");
  img.src = product.image;

  const info = document.createElement("div");
  info.classList.add("info");

  const name = document.createElement("h2");
  name.textContent = product.name;

  const desc = document.createElement("p");
  desc.textContent = product.description;

  const rate = document.createElement("p");
  rate.textContent = "რეიტინგი: " + product.rate;

  const spiciness = document.createElement("p");
  spiciness.textContent = "სიცხარე: " + product.spiciness;

  const vegetarian = document.createElement("p");
  vegetarian.textContent = "ვეგეტარიანული: ";
  vegetarian.textContent += product.vegetarian ? "კი" : "არა";

  const features = document.createElement("div");
  features.classList.add("features");
  features.append(rate, spiciness, vegetarian);

  const price = document.createElement("span");
  price.textContent = product.price + " ₾";

  const btn = document.createElement("button");
  btn.textContent = "Add To Cart";

  info.append(name, desc, features, price, btn);
  detailsContainer.append(img, info);

  const ingredients = document.createElement("ul");
  product.ingredients.forEach((el) => {
    const li = document.createElement("li");
    li.textContent = el;
    ingredients.append(li);
  });

  const method = document.createElement("ol");
  product.method.split(". ").forEach((el) => {
    const li = document.createElement("li");
    li.textContent = el;
    method.append(li);
  });

  detailsContainer.append(ingredients, method);
}

getDetails();
