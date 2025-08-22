export default function() {
    const parent_container = document.querySelector("#content")
    const menu_title = document.createElement("h1")
    menu_title.textContent = "Menu"

    const menu_description = document.createElement("p")
    menu_description.textContent = "Explore our diverse menu, thoughtfully crafted to satisfy every palate."

    const container = document.createElement("div")
    container.classList.add("menu-page")

    const menu_item_container = document.createElement("div")
    menu_item_container.classList.add("menu-items")

    container.appendChild(menu_title)
    container.appendChild(menu_description)
    container.appendChild(menu_item_container)

    menu_item_container.appendChild(create_menu_item("Pizza", "Cheesy pizza with tomato sauce", "$10"))
    menu_item_container.appendChild(create_menu_item("Pasta", "Pasta with marinara sauce", "$12"))
    menu_item_container.appendChild(create_menu_item("Salad", "Fresh garden salad with vinaigrette", "$8"))
    menu_item_container.appendChild(create_menu_item("Burger", "Juicy beef burger with fries", "$11"))

    parent_container.appendChild(container)
}

function create_menu_item(name, description, price) {
    const item = document.createElement("div")
    item.classList.add("menu-item")

    const item_name = document.createElement("h2")
    item_name.textContent = name

    const item_description = document.createElement("p")
    item_description.textContent = description

    const item_price = document.createElement("p")
    item_price.textContent = price

    item.appendChild(item_name)
    item.appendChild(item_description)
    item.appendChild(item_price)

    return item
}