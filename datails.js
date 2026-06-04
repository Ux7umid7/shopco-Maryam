const tabs = document.querySelectorAll(".tab");
const contentTabsEl = document.querySelectorAll(".contant-tab");
tabs.forEach((tab)=>{
    tab.addEventListener("click", ()=>{
        const tabId = tab.dataset.id;

        tabs.forEach((tab)=>{
            tab.classList.remove("active");
        });

        tab.classList.add("active");

        contentTabsEl.forEach((contentTab)=>{
            contentTab.classList.remove("active");
        });

        document.getElementById(tabId).classList.add("active");
    });
});
card.addEventListener('click', () => {
    window.location.href = `products.html?id=${product.id}`;
});