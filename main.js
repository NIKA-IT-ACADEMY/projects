import { getData } from "./api.js";

const productsList = document.querySelector(".products-list");

async function getProducts() {
  const data = await getData(
    "https://restaurantapi.stepacademy.ge/api/products",
  );

  console.log(data);
  showProducts(data.data.products);
}

function showProducts(arr) {
  arr.forEach((el) => {
    const card = document.createElement("div");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = el.image;

    const title = document.createElement("a");
    title.textContent = el.name;
    title.href = `details.html?id=${el.id}`;

    const desc = document.createElement("p");
    desc.textContent = el.description;

    const price = document.createElement("span");
    price.textContent = el.price + " ₾";

    const btn = document.createElement("button");
    btn.textContent = "Add To Cart";

    card.append(img, title, desc, price, btn);

    productsList.append(card);
  });
}

getProducts();
