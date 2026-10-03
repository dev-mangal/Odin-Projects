export default function loadHome(content) {
    const page = document.createElement("main");
    page.classList.add("page", "home-page");

    page.innerHTML = `
        <section class="hero">
            <p class="eyebrow">GOOD FOOD. GOOD COMPANY.</p>
            <h1>Gather around something wonderful.</h1>
            <p>Seasonal ingredients, comforting flavours,
            and dishes made to be shared.</p>
            <button type="button" class="hero-button" data-tab="menu">
                Explore our menu
            </button>
        </section>

        <section class="intro">
            <h2>Made with care, served with warmth.</h2>
            <p>Come for the food, stay for the atmosphere.</p>
        </section>
    `;

    content.appendChild(page);
}
