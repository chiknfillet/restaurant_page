import LogoImage from "./images/resto-logo.png"

const container = document.querySelector("#content")
const logo_image = document.createElement("img")
logo_image.src = LogoImage

const restaurant_name = document.createElement("h1")
restaurant_name.textContent = "Restaurant"

const restaurant_description = document.createElement("p")
restaurant_description.textContent = "This is a nice restuarant"

container.appendChild(logo_image)
container.appendChild(restaurant_name)
container.appendChild(restaurant_description)

