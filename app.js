const productAPI_URL = "https://dummyjson.com/products?limit=20";
const searchURL = "https://dummyjson.com/products/search?q=";

const main = document.querySelector(".section3");
const empty = document.querySelector(".empty");
const searchInput = document.querySelector("input");
const form = document.querySelector("form");
const footer= document.querySelector("footer span");

const getproducts = async (url) => {
  empty.style.display = "none";
  main.innerHTML = "";
  const response = await fetch(url);
  const data = await response.json();
  console.log(data);
  if (data.products.length > 0) {
    displayproducts(data.products);
  } else {
    empty.style.display = "block";
  }
};
getproducts(productAPI_URL);

// display product

function displayproducts(products) {
  main.innerHTML = "";
  products.forEach((product) => {
    const { availabilityStatus, price, thumbnail, title } = product;
    const productDiv = document.createElement("div");
    productDiv.className = "w-[300px] bg-white rounded-sm shadow ";
    productDiv.innerHTML = ` <img src="${thumbnail}" alt="${title}" class="w-full">
                <div class="p-2">
                    <h1 class="font-bold">${title}</h1>
                    <p>$${price}</p>
                    <p class="text-emerald-600">${availabilityStatus}</p>
                </div>`;
    main.appendChild(productDiv);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const searchValue = searchInput.value.trim();
  if (searchValue) {
    getproducts(searchURL + searchValue);
    searchInput.value = "";
  }
});

const year = new Date().getFullYear();
footer.textContent = year;