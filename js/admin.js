const form = document.querySelector(".form");
const price = document.querySelector(".price");
const title = document.querySelector(".title");
const size = document.querySelector(".size");
const colors = document.querySelector(".colors");
const image = document.querySelector(".file");
const type = document.querySelector(".type");
const category = document.querySelector(".category");
const description = document.querySelector(".description");
const tbody = document.querySelector("tbody");

const baseUrl = "https://shop-co-backend-k5f0.onrender.com";

const TOKEN =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ZDVjODM1ZGFlZDE3OGE1NTQyYzdlZCIsImVtYWlsIjoiYWRtaW5AZ21haWwuY29tIiwiZmlyc3ROYW1lIjoiYWRtaW4iLCJsYXN0TmFtZSI6ImFkbWluIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzgwNDc1NjUxLCJleHAiOjE3ODA1NjIwNTF9.9vp_fFxW-lVfCiU0uWEI9o7cfVJuTQ5xeIm6wUvUaag";

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addProduct();
});

async function addProduct() {
  try {
    const formData = new FormData();

    formData.append("title", title.value);
    formData.append("price", price.value);
    formData.append("size", size.value);
    formData.append("colors", colors.value);
    formData.append("type", type.value);
    formData.append("category", category.value);
    formData.append("description", description.value);

    if (image.files[0]) {
      formData.append("images", image.files[0]);
    }

    const res = await fetch(`${baseUrl}/api/products/with-images`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
      body: formData,
    });

    if (!res.ok) {
      throw new Error("Mahsulot qo'shilmadi");
    }

    console.log("Mahsulot qo'shildi");
    getProducts();
    form.reset();
  } catch (error) {
    console.log(error);
  }
}

async function getProducts() {
  try {
    const res = await fetch(`${baseUrl}/api/products`);
    const data = await res.json();

    tbody.innerHTML = "";

    data.forEach((product, index) => {
      tbody.innerHTML += `
        <tr class="table-row" data-id="${product._id}">
          <td>${index + 1}</td>

          <td>
            <img
              src="${product.images?.[0] || ""}"
              width="50"
              alt="${product.title}"
            >
          </td>

          <td>${product.title}</td>
          <td>${product.price}$</td>
          <td>${product.discount || "-"}%</td>
          <td>${product.rating || 5}⭐️</td>

          <td>
            <button class="edit-btn" data-id="${product._id}">✏️</button>
            <button class="delete">🗑</button>
          </td>
        </tr>
      `;
    });

    editProduct()
  } catch (error) {
    console.log(error);
  }
}

getProducts();


const tableEl = document.querySelector(".table");
const delModal = document.querySelector(".del-modal");

let selectedId = null;

tableEl.addEventListener("click", (e) => {
  if (!e.target.classList.contains("delete")) return;

  const row = e.target.closest(".table-row");

  if (!row) return;

  selectedId = row.dataset.id;

  delModal.classList.add("show");
});

const confirmCancel = delModal.querySelector(".confirm-cencel");

confirmCancel.addEventListener("click", () => {
  delModal.classList.remove("show");
});

const confirmDel = delModal.querySelector(".confirm-del");

confirmDel.addEventListener("click", async () => {
  if (selectedId) {
    await delProduct(selectedId);
    await getProducts();
  }

  delModal.classList.remove("show");
});

async function delProduct(productId) {
  try {
    const url = `${baseUrl}/api/products/${productId}`;

    const res = await fetch(url, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${TOKEN}`,
      },
    });

    if (!res.ok) {
      throw new Error("Mahsulot o'chirilmadi");
    }

    console.log("Mahsulot o'chirildi");
  } catch (error) {
    console.log(error);
  }
}




const editTitle = document.querySelector(".edit-title")
const editPrice = document.querySelector(".edit-price")
const editColors = document.querySelector(".edit-colors")
const editModal = document.querySelector(".edit-modal")
const editForm = document.querySelector(".edit-form")
let editItemId = null



function editProduct(){
  const editBtns = document.querySelectorAll(".edit-btn")

  editBtns.forEach(editBtn =>{
    editBtn.addEventListener("click",()=>{
      editItemId = editBtn.dataset.id
      editModal.style.display = "flex"
    })
  })
}
editForm.addEventListener("submit",async(e) =>{
  e.preventDefault()
  const res = await fetch(`${baseUrl}/api/products/${editItemId}`,
  {
    method:"PUT",
    headers:{
      "Content-Type":"application/json",
      Authorization:`Bearer ${TOKEN}`
    },
    body:JSON.stringify({
      "title":editTitle.value,
      "price":editPrice.value,
      "colors":editColors.value
    })
  } )

  const data = await res.json()
  console.log(data);
  editForm.reset()
  editModal.style.display= "none"

  editProduct()
  getProducts()
})
