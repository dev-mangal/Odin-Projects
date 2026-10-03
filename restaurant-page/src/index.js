import "./styles.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

const content = document.querySelector("#content");
const buttons = document.querySelectorAll("nav button");

//contains references to the actual functions
const pages = {
    home: loadHome,
    menu: loadMenu,
    contact: loadContact,
};

function showTab(tabName) {
    //removes the dom child nodes from content, so we can simply replace that html with the current page
    content.replaceChildren();
    pages[tabName](content);

    buttons.forEach((button) => {
        //removes class "active" if condition false, adds it if condition true
        button.classList.toggle(
            "active",
            button.dataset.tab === tabName
        );
    });
}

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        showTab(button.dataset.tab);
    });
});

//event delegation
content.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tab]");

    if (button && content.contains(button)) {
        showTab(button.dataset.tab);
    }
});

showTab("home");