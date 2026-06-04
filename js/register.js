const form = document.querySelector(".form")
const firstnameEl = document.querySelector(".firstname")
const lastnameEl = document.querySelector(".lastname")
const emailEl = document.querySelector(".email")
const passwordEl = document.querySelector(".password")
const roleEl = document.querySelector(".role")
const submitEl = document.querySelector(".submit")

const baseURL = 'https://shop-co-backend-k5f0.onrender.com'

form.addEventListener("submit", (e) => {
    e.preventDefault()
    regFunc(
        firstnameEl.value.trim(),
        lastnameEl.value.trim(),
        emailEl.value.trim(),
        passwordEl.value.trim(),    
        roleEl.value.trim()
    )

    submitEl.disabled = true
    submitEl.style.opacity = '0.5'
    submitEl.style.cursor = "not-allowed"
    submitEl.textContent = "Registering"
})

async function regFunc(name, surname, gmail, pass, position) {

    if (!name || !surname || !gmail || !pass || !position) {
        iziToast.error({
            title: 'Error',
            message: 'All fields required.',
            timeout: 2000,
            position: "topRight",
            onOpened: submitDef
        });
        return
    }

    if (!(gmail.includes("@") && gmail.includes("."))) {
        iziToast.error({
            title: 'Error',
            message: 'Incorrect Gmail.',
            timeout: 2000,
            position: "topRight",
            onOpened: submitDef
        });
        return
    }

    if (pass.length < 6) {
        iziToast.error({
            title: 'Error',
            message: 'The password must contain 6 or more symbols.',
            timeout: 2000,
            position: "topRight",
            onOpened: submitDef
        });
        return
    }

    if (!(position.toLowerCase() === "user" || position.toLowerCase() === "admin")) {
        iziToast.error({
            title: 'Error',
            message: 'Role must be admin or user.',
            timeout: 2000,
            position: "topRight",
            onOpened: submitDef
        });
        return
    }

    const res = await fetch(`${baseURL}/api/auth/register`, {
        method: 'POST',
        headers: {
            'Content-Type': "application/json"
        },
        body: JSON.stringify({
            firstName: name,
            lastName: surname,
            email: gmail,
            password: pass,
            role: position
        })
    })

    const data = await res.json() 
    console.log(data)

    if (data.message === "Email already in use") {
        iziToast.error({
            title: 'Error',
            message: 'This account has been created.',
            timeout: 2000,
            position: "topRight",
            onOpened: submitDef
        });
        return
    }

    iziToast.success({
        title: 'You Registered',
        message: 'You successfully registered',
        timeout: 2000,
        position: "topRight",
        onOpened: submitDef
    });

    firstnameEl.value = ""
    lastnameEl.value = ""
    emailEl.value = ""
    passwordEl.value = ""
    roleEl.value = ""
}

function submitDef() {
    submitEl.disabled = false
    submitEl.style.opacity = '1'
    submitEl.style.cursor = "default"
    submitEl.textContent = "Sign Up"
}

