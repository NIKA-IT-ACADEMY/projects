import { getData } from "./api.js";
const API_KEY = "412a974b-8151-4485-98cf-b4f33289da6c";

// სელექტორები

const productsList = document.querySelector(".products-list");
const guestLink = document.querySelector(".guestLink");
const loggedIn = document.querySelector(".loggedIn");
const logoutBtn = document.querySelector(".logoutBtn");

// pagination სელექტორები
const prevBtn = document.querySelector(".prevBtn");
const nextBtn = document.querySelector(".nextBtn");
const pageNumber = document.querySelector(".pageNumber");

// filter სელექტორები
const filterForm = document.querySelector(".filterForm");
const searchInput = document.querySelector("#searchId");
const resetBtn = document.querySelector("#resetBtn");
const rateId = document.querySelector("#rateId");
const vegId = document.querySelector("#vegId");
const categoryId = document.querySelector("#categoryId");

let page = 1;

function checkUser() {
  if (localStorage.getItem("accessToken")) {
    guestLink.hidden = true;
    loggedIn.hidden = false;
  } else {
    guestLink.hidden = false;
    loggedIn.hidden = true;
  }
}

async function addToCart(productId, btn) {
  let token = localStorage.getItem("accessToken");

  if (!token) {
    window.location.href = "signin.html";
    return;
  }

  try {
    const resp = await fetch(
      "https://restaurantapi.stepacademy.ge/api/cart/add-to-cart",
      {
        method: "POST",
        headers: {
          "X-STEP-KEY": API_KEY,
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId: productId, quantity: 1 }),
      },
    );

    if (!resp.ok) {
      throw new Error("error");
    }
    btn.textContent = "დაემატა";
  } catch (error) {
    console.log(error);
    btn.textContent = "ვერ დაემატა";
  }
}

async function getProducts() {
  let url = `https://restaurantapi.stepacademy.ge/api/products/filter?Page=${page}`;

  if (searchInput.value) url += `&Query=${searchInput.value}`;
  if (categoryId.value) url += `&CategoryId=${categoryId.value}`;
  if (rateId.value) url += `&Rate=${rateId.value}`;
  if (vegId.checked) url += `&Vegetarian=true`;

  const data = await getData(url);
  showProducts(data.data.products);

  // გვერდებზე გადასვლის ფუნქციონალი
  prevBtn.disabled = page === 1;
  nextBtn.disabled = !data.data.hasMore;
  pageNumber.textContent = page;
}

async function getCategories() {
  const data = await getData(
    "https://restaurantapi.stepacademy.ge/api/categories",
  );

  data.data.forEach((el) => {
    const option = document.createElement("option");
    option.textContent = el.name;
    option.value = el.id;
    categoryId.append(option);
  });
}

function showProducts(arr) {
  productsList.replaceChildren();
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
    btn.addEventListener("click", () => addToCart(el.id, btn));

    card.append(img, title, desc, price, btn);

    productsList.append(card);
  });
}

prevBtn.addEventListener("click", () => {
  page--;
  getProducts();
});

nextBtn.addEventListener("click", () => {
  page++;
  getProducts();
});

filterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  page = 1;
  getProducts();
});

resetBtn.addEventListener("click", () => {
  filterForm.reset();
  page = 1;
  getProducts();
});

logoutBtn.addEventListener("click", () => {
  localStorage.clear();
  checkUser();
});

checkUser();
getCategories();
getProducts();
