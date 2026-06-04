const cartArr = JSON.parse(localStorage.getItem(""))|| [];
const cartListEl = document.querySelector ("");


function cartRender(arr,parent){
    parent.innerHTML = arr
    .map(
        (product)=>`
        <li class="cart-item">
        <img src="${product.imgs[0]}" alt="" />
          <h3>${product.title}</h3>
          <p>${product.price}</p>
        </li>
        `,
    )
    .join("");
}

cartRender(cartArr,cartListEl);