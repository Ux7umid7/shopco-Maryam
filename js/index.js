document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.querySelector(".name").value.trim();
    const number = form.querySelector(".number").value.trim();
    const message = form.querySelector(".textarea").value.trim();

    if (name === "") {
      Swal.fire({
        title: "Xatolik",
        text: "Ismni kiriting",
        icon: "warning",
      });
      return;
    }

    if (!number.startsWith("998")) {
      Swal.fire({
        title: "Xatolik",
        text: "Telefon raqam +998 bilan boshlanishi kerak",
        icon: "warning",
      });
      return;
    }

    if (number.length !== 12) {
      Swal.fire({
        title: "Xatolik",
        text: "Telefon raqamingizni toliq kiriting",
        icon: "warning",
      });
      return;
    }

    if (message === "") {
      Swal.fire({
        title: "Xatolik",
        text: "Izohni kiriting",
        icon: "warning",
      });
      return;
    }

    // Telegram API uchun kerakli ma’lumotlar
    const token = "8680820440:AAE1mvLQmgidp3A6MHBIuSsayACG8yl-ffo";
    const chat_id = "6125481136";
    const telegramUrl = `https://api.telegram.org/bot${token}/sendMessage`;

    const text = `
📩 *Yangi ariza!*
👤 Ismi: *${name}*
📞 Telefon: *${number}*
💬 Izoh: ${message}
    `;
    console.log(text);

    // API orqali yuborish
    fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chat_id,
        text: text,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);

        if (data.ok) {
          Swal.fire({
            title: "Yuborildi",
            text: "Xabar muvaffaqiyatli jo'natildi",
            icon: "success",
          });
          form.reset();
        } else {
          Swal.fire({
            title: "Xatolik",
            text: data.description || "Xatolik yuz berdi",
            icon: "error",
          });
        }
      })
      .catch((error) => {
        console.error(error);
        Swal.fire({
          title: "Xatolik",
          text: "Server bilan ulanishda muammo",
          icon: "error",
        });
      });
  });
});

async function getProducts() {
  const res = await fetch(
    "https://shop-co-backend-k5f0.onrender.com/api/products",
    {
      method: "GET",
    },
  );

  const data = await res.json();
  console.log(res);
  productsRender(data, topEl);
  productsRender(data, newEl);
  console.log(data);
}
getProducts();

const topEl = document.querySelector(".top-cards");
const newEl = document.querySelector(".new-cards");

function productsRender(arr, parent) {
  parent.innerHTML = arr
    .map(
      (product) => `

                  <a href="/pages/details.html?id=${product._id}">
                    <div class="pr-card">
                        <div class="pr-card-img">
                            <img src="${product.images[0]}" alt="">
                        </div>
                        <h4>${product.title}</h4>
                        <div class="card-info">
                            <div class="stars">
                                <i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i
                                    class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i>
                                <i class="fa-solid fa-star-half"></i>
                            </div>
                            <div class="card-rate"><span class="rate"> 4.5/</span>5</div>
                        </div>

                        <b>
                            <div class="card-numbers">${product.price} <span class="old">$160</span> <span
                                    class="card-sale">-20%</span> </div>
                        </b>

                    </div>

                  </a>

`,
    )

    .join("");
}

function showCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartCount = document.querySelector(".cart-count");

  if (cartCount) {
    cartCount.textContent = cart.length;
  }
}

showCartCount();
