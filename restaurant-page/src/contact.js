export default function loadContact(content) {
    const page = document.createElement("main");
    page.classList.add("page");

    page.innerHTML = `
        <section class="page-heading">
            <p class="eyebrow">WE'D LOVE TO SEE YOU</p>
            <h1>Contact Us</h1>
            <p>We look forward to welcoming you.</p>
        </section>

        <section class="contact-card">
            <h2>Visit Us</h2>
            <p>42 Garden Lane, Melbourne</p>

            <h2>Opening Hours</h2>
            <p>Monday-Friday: 11 am-9 pm</p>
            <p>Saturday-Sunday: 9 am-10 pm</p>

            <h2>Get in Touch</h2>
            <p>hello@example.com</p>
        </section>
    `;

    content.appendChild(page);
}
