const params = new URLSearchParams(window.location.search);
const id = params.get("id");

let details_wr = document.querySelector(".details-wr");
let commentListEl = document.querySelector(".comment-list");

// GET PRODUCT BY ID
async function getProductById(productId) {
  try {
    const res = await fetch(
      `https://shop-co-backend-k5f0.onrender.com/api/products/${productId}`
    );

    const data = await res.json();

    console.log(data);

    productRender(data, details_wr);

    renderComments(data.comments, commentListEl);
  } catch (error) {
    console.log(error);
  }
}

getProductById(id);

showCartCount();

// RENDER PRODUCT
function productRender(obj, parent) {
  parent.innerHTML = `
    <div class="wrapper">
      
      <div class="left">
        <div class="small-images">
          ${renderImgs(obj.images)}
        </div>

        <div class="big-image">
          <img 
            class="main-image"
            src="${
              obj.images?.[0]
                ? obj.images[0]
                : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbI14h_eVWJX-nxJBNKALv2LGp5tN3swS7Aw&s"
            }"
            alt=""
          />
        </div>
      </div>

      <div class="right">
        <h1 class="title">${obj.title}</h1>

        <div class="rating">
          <div class="stars">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
          </div>

          <p>4.5/5</p>
        </div>

        <div class="price">
          <div class="new-price">$${obj.price}</div>
          <div class="old-price">$300</div>
          <div class="discount">-40%</div>
        </div>

        <p class="desc">
          This graphic t-shirt which is perfect for any occasion.
          Crafted from a soft and breathable fabric.
        </p>

        <hr />

        <div class="colors-wrapper">
          <span>Select Colors</span>

          <div class="colors">
            ${renderColors(obj.colors)}
          </div>
        </div>

        <hr />

        <div class="label">Choose Size</div>

        <div class="sizes">
          <div class="size">Small</div>
          <div class="size">Medium</div>
          <div class="size active">Large</div>
          <div class="size">X-Large</div>
        </div>

        <hr />

        <div class="bottom">
          <div class="count">
            <span class="minus">-</span>
            <span class="count-number">1</span>
            <span class="plus">+</span>
          </div>

          <button class="cart">
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  `;

  // IMAGE CHANGE
  const smallImages = document.querySelectorAll(".small-box img");
  const mainImage = document.querySelector(".main-image");

  smallImages.forEach((img) => {
    img.addEventListener("click", () => {
      mainImage.src = img.src;
    });
  });

  // SIZE SELECT
  const sizeEls = document.querySelectorAll(".size");

  let selectedSize = "Large";

  sizeEls.forEach((sizeEl) => {
    sizeEl.addEventListener("click", () => {
      sizeEls.forEach((item) => item.classList.remove("active"));

      sizeEl.classList.add("active");

      selectedSize = sizeEl.textContent;
    });
  });

  // COLOR SELECT
  let selectedColor = obj.colors?.[0] || "black";

  const colorInputs = document.querySelectorAll(".radio-input");

  colorInputs.forEach((input) => {
    input.addEventListener("change", () => {
      selectedColor = input.id;
    });
  });

  // COUNT
  let quantity = 1;

  const minusBtn = document.querySelector(".minus");
  const plusBtn = document.querySelector(".plus");
  const countNumber = document.querySelector(".count-number");

  plusBtn.addEventListener("click", () => {
    quantity++;

    countNumber.textContent = quantity;
  });

  minusBtn.addEventListener("click", () => {
    if (quantity > 1) {
      quantity--;

      countNumber.textContent = quantity;
    }
  });

  // ADD TO CART
  const cartBtn = document.querySelector(".cart");

  cartBtn.addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const product = {
      id: obj._id,
      title: obj.title,
      price: obj.price,
      image: obj.images?.[0],
      color: selectedColor,
      size: selectedSize,
      quantity: quantity,
    };

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    showCartCount();

 
  });
}

// SHOW CART COUNT
function showCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  let cartCount = document.querySelector(".cart-count");

  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

// RENDER IMAGES
function renderImgs(imgsArr) {
  return imgsArr
    .map(
      (img) => `
        <div class="small-box">
          <img src="${img}" alt="">
        </div>
      `
    )
    .join("");
}


function renderColors(colorsArr) {
  return colorsArr
    .map(
      (color) => `
        <input
          hidden
          class="radio-input"
          name="color"
          type="radio"
          id="${color}"
        />

        <label
          class="color-label"
          for="${color}"
          style="background-color:${color}"
        ></label>
      `
    )
    .join("");
}

const tabs = document.querySelectorAll(".tab");
const contentTabsEl = document.querySelectorAll(".content-tab");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const tabId = tab.dataset.id;

    tabs.forEach((item) => {
      item.classList.remove("active");
    });

    tab.classList.add("active");

    contentTabsEl.forEach((contentTab) => {
      contentTab.classList.remove("active");
    });

    document.getElementById(tabId).classList.add("active");
  });
});


function renderComments(arr, parent) {
  if (!arr) return;

  parent.innerHTML = arr
    .map(
      (comment) => `
        <li class="comment-item">
          <span>${comment.userRate}</span>

          <h3>${comment.user}</h3>

          <p>
            ${comment.comment}
          </p>

          <p>
            ${formatDate(comment.posted)}
          </p>
        </li>
      `
    )
    .join("");
}


function formatDate(ISO) {
  const date = new Date(ISO);

  const formattedDate = new Intl.DateTimeFormat("en-EN", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);

  return formattedDate;
}



const addCommentBtn = document.querySelector(".add-comment");
const addCommentModalEl = document.querySelector(".add-comment__modal");
const commentCloseBtn = document.querySelector(".comment-close");
const userCommentEl = document.querySelector(".user-comment");
const userRateEl = document.querySelector(".user-rate");

addCommentBtn.addEventListener("click", () => {
  addCommentModalEl.classList.add("active");
});

commentCloseBtn.addEventListener("click", () => {
  addCommentModalEl.classList.remove("active");
});

async function addComment(productId) {

  const res = await fetch(
    `https://shop-co-backend-k5f0.onrender.com/api/products/${productId}/comments`,
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZDViYmYxYTc0Zjc1YzExODNhZTM5ZiIsImVtYWlsIjoiYWxpQGV4YW1wbGUuY29tIiwiZmlyc3ROYW1lIjoiQWxpIiwibGFzdE5hbWUiOiJWYWxpeWV2Iiwicm9sZSI6InVzZXIiLCJpYXQiOjE3Nzk0NDcxOTQsImV4cCI6MTc3OTUzMzU5NH0.XoePw7cdCs9pG2OvR4FaSy7BnDxJKuzof8_Y2Nssw48",
      },

      body: JSON.stringify({
        userRate: userRateEl.value,
        comment: userCommentEl.value,
      }),
    }
  );

  console.log(await res);

  const data = await res.json();

  console.log(data);
}

addCommentModalEl.addEventListener("submit", (e) => {
  e.preventDefault();

  addComment(id);
});

