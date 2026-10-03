export default function loadMenu(content) {
    const page = document.createElement("main");
    page.classList.add("page");

    page.innerHTML = `
        <section class="page-heading">
            <p class="eyebrow">FRESH FROM OUR KITCHEN</p>
            <h1>Our Menu</h1>
            <p>Simple ingredients. Thoughtful cooking.</p>
        </section>

        <section class="menu-section">
            <h2>Starters</h2>
            <article class="menu-item">
                <div>
                    <h3>Garlic Butter Mushrooms</h3>
                    <p>Mushrooms, garlic butter and toasted bread.</p>
                </div>
                <span>$12</span>
            </article>
        </section>

        <section class="menu-section">
            <h2>Mains</h2>
            <article class="menu-item">
                <div>
                    <h3>Creamy Mushroom Pasta</h3>
                    <p>Pasta with a creamy mushroom and herb sauce.</p>
                </div>
                <span>$24</span>
            </article>
        </section>

        <section class="menu-section">
            <h2>Desserts</h2>
            <article class="menu-item">
                <div>
                    <h3>Chocolate Brownie</h3>
                    <p>Warm brownie with vanilla ice cream.</p>
                </div>
                <span>$11</span>
            </article>
        </section>
    `;

    content.appendChild(page);
}
