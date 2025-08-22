import LogoImage from "./images/chicken.jpg"

export default function() {
    const parent_container = document.querySelector("#content")

    const container = document.createElement("div")
    container.classList.add("home-page")

    const left_container = document.createElement("div")
    left_container.classList.add("left-container")

    const restaurant_name = document.createElement("h1")
    restaurant_name.textContent = "Welcome to ChikNFillet"

    const restaurant_description = document.createElement("p")
    restaurant_description.textContent = "Welcome to ChikNFillet, where culinary excellence meets a warm and inviting atmosphere. "

    const order_button = document.createElement("button")
    order_button.textContent = "Order Now"

    left_container.appendChild(restaurant_name)
    left_container.appendChild(restaurant_description)
    left_container.appendChild(order_button)

    const logo_image = document.createElement("img")
    logo_image.src = LogoImage
    
    container.appendChild(left_container)
    container.appendChild(logo_image)

    parent_container.appendChild(container)
}

