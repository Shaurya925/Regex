const input = document.getElementById("Email")
const form = document.getElementById("regexForm")
const h1 = document.querySelector("h1")

const regex = /^[a-zA-Z0-9._%+-]+@kristujayanti\.com$/

form.addEventListener("submit", (e) => {
    e.preventDefault()
    const inputValue = input.value
    const userName = inputValue.split("@")[0]

    if (regex.test(inputValue)) {
        h1.style.color = "green"
        h1.textContent = `Welcome ${userName}`
        input.value = ""
        setTimeout(() => {
            h1.style.color = "white"
            input.style.border = ""
            h1.textContent = "Enter College Email"
        }, 1000);
    } else {
        h1.style.color = "red"
        h1.textContent = "Invalid Email"
        input.value = ""
        setTimeout(() => {
            h1.style.color = "white"
            input.style.border = ""
            h1.textContent = "Enter College Email"
        }, 1000);
    }

})

input.addEventListener("input", (e) => {
    const inputValue = e.target.value
    if (regex.test(inputValue)) {
        input.style.borderColor = "green"
    } else {
        input.style.borderColor = "red"
    }

})


