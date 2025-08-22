export default function() {
    const parent_container = document.querySelector("#content")
    const about_title = document.createElement("h1")
    about_title.textContent = "About Us"

    const about_description = document.createElement("p")
    about_description.textContent = "We are a small family-owned restaurant."

    const contact_info = document.createElement("p")
    contact_info.textContent = "Contact us at: info@restaurant.com"

    parent_container.appendChild(about_title)
    parent_container.appendChild(about_description)
    parent_container.appendChild(contact_info)
}