const form = document.querySelector(".form");
const emailEl = document.querySelector(".email");
const passwordEl = document.querySelector(".password");
const submitBtn = document.querySelector(".submit");

async function login(email, pass) {
  try {
    const res = await fetch(
      "https://shop-co-backend-s5g0.onrender.com/api/auth/login",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          email: email,
          password: pass,
        }),
      }
    );

    const data = await res.json();

    console.log(data);

    if (!res.ok) {
      throw new Error("Bu account yo'q");
    } else {
      iziToast.success({
        title: "Success",
        message: "Tizimga kirdingiz",

        position: "topRight",
      });

      localStorage.setItem("token", data.token);

      setTimeout(() => {
        window.location.href = "/index.html";
      }, 1500);
    }
  } catch (error) {
    console.log(error);

    iziToast.error({
      title: "Error",
      message: error.message,

      position: "topRight",
    });

    submitBtn.style.opacity = "1";
    submitBtn.textContent = "Login";
    submitBtn.disabled = false;
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  submitBtn.style.opacity = "0.6";
  submitBtn.textContent = "loading...";
  submitBtn.disabled = true;

  login(
    emailEl.value.trim(),
    passwordEl.value.trim()
  );
});