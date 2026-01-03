const url = "https://fakestoreapi.com/products";

const elProduct = document.querySelector(".product_container_2");
const elLoading = document.querySelector(".loading");
const elButtonHome = document.querySelector(".button_home");

axios.get(url).then((res) => {
  const data = res.data;
  showProducts(data);
});

function showProducts(data) {
  elLoading.innerHTML = "";

  data.forEach((item) => {
    elProduct.innerHTML += `
      <div class="card">
        <img src="${item.image}" alt="${item.title}" class="card_image">
        <h4>${item.title}</h4>
        <p class="category">${item.category}</p>
        <span class="price">$${item.price}</span>
      </div>
    `;
  });
}
