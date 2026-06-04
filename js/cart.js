let cartList = document.querySelector(".cart-list");
let cartCount = document.querySelector(".cart-count");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cartCount.textContent = cart.length;

if (cart.length === 0) {
  cartList.innerHTML = "<p>Cart is empty</p>";
} else {
  cartList.innerHTML = cart
    .map(
      (product) => `
        <div class="cart-item">
          <img src="${product.image}" alt="" />

          <div>
            <h3>${product.title}</h3>
            <p>${product.price}</p>
          </div>
        </div>
      `,
    )
    .join("");
}
