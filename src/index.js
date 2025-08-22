import "./style.css";
import initial_page from "./initial_page.js";
import menu_page from "./menu_page.js";
import about_page from "./about_page.js"


(function() {
    const home = document.querySelector("#home");
    const menu = document.querySelector("#menu");
    const about = document.querySelector("#about");

    home.addEventListener("click", () => {
        clear_page();
        initial_page();
    });
    menu.addEventListener("click", () => {
        clear_page();
        menu_page();
    });
    about.addEventListener("click", () => {
        clear_page();
        about_page();
    });

    function clear_page() {
        const content = document.querySelector("#content");
        content.innerHTML = "";
    }
})();