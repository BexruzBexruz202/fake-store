const url = "https://fakestoreapi.com/products";
const elProductHome = document.querySelector(".product_container_1");
const elLoading = document.querySelector(".loading");
const elButtonStore = document.querySelector(".button_store");
const elButtonHome = document.querySelector(".button_home")

axios.get(url).then((res) => {
  const data = res.data;
  if (elProductHome) {
    showProductHome(data.slice(0, 4));
  }

  if (elProduct) {
    showProduct(data);
  }
});

function showProductHome(data) {
  elLoading.innerHTML = "";
  data.forEach((item) => {
    elProductHome.innerHTML += `
    <div class="card">
          <img
            src="${item.image}"
            alt="${item.category}"
            class="card_image"
          />
          <h4>${item.title}</h4>
          <p class="category">${item.category}</p>
          <span class="price">$${item.price}</span>
    </div>`;
  });
}