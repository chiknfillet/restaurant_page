export default function() {
    const parent_container = document.querySelector("#content")

    const container = document.createElement("div")
    container.classList.add("about-page")

    const about = document.createElement("div")
    about.classList.add("about")

    const about_title = document.createElement("h1")
    about_title.textContent = "About Us"

    const about_description = document.createElement("p")
    about_description.textContent = "ChikNFillet is a small family-owned restaurant founded on a passion for delicious food and genuine hospitality. Since opening our doors, we have been dedicated to serving our community with meals that are both comforting and memorable. "

    about.appendChild(about_title)
    about.appendChild(about_description)

    const contact = document.createElement("div")
    contact.classList.add("contact")

    const contact_info = document.createElement("h2")
    contact_info.textContent = "Contact"

    const address = document.createElement("p")
    address.innerHTML = "<span>Address:</span> 1234 Chicken St, Flavor Town, USA"
    const phone = document.createElement("p")
    phone.innerHTML = "<span>Phone:</span> (123) 456-7890"
    const email = document.createElement("p")
    email.innerHTML = "<span>Email:</span> info@restaurant.com"

    contact.appendChild(contact_info)
    contact.appendChild(address)
    contact.appendChild(phone)
    contact.appendChild(email)
    
    container.appendChild(about)
    container.appendChild(contact)

    parent_container.appendChild(container)
}