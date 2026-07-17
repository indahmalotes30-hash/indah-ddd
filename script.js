// ============================
// Portfolio Website JavaScript
// ============================

// Pesan Selamat Datang
window.addEventListener("load", function () {
    alert("Selamat Datang di Website Portfolio Indah Rante Malotes");
});

// Navbar berubah saat scroll
const header = document.querySelector("header");

window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
        header.style.background = "#084298";
        header.style.boxShadow = "0 4px 10px rgba(0,0,0,0.3)";
    } else {
        header.style.background = "#0d6efd";
        header.style.boxShadow = "none";
    }
});

// Animasi muncul saat scroll
const sections = document.querySelectorAll("section");

const reveal = () => {
    sections.forEach((section) => {
        const top = section.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 120) {
            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
};

sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "1s";
});

window.addEventListener("scroll", reveal);
reveal();

// Efek klik Gallery
const images = document.querySelectorAll(".gallery img");

images.forEach((img) => {
    img.addEventListener("click", function () {
        const newWindow = window.open("");
        newWindow.document.write(`
            <html>
            <head>
                <title>Gallery</title>
                <style>
                    body{
                        margin:0;
                        display:flex;
                        justify-content:center;
                        align-items:center;
                        background:#111;
                        height:100vh;
                    }
                    img{
                        max-width:90%;
                        max-height:90%;
                        border-radius:10px;
                    }
                </style>
            </head>
            <body>
                <img src="${img.src}">
            </body>
            </html>
        `);
    });
});

// Tombol Back To Top
const button = document.createElement("button");
button.innerHTML = "↑";
button.id = "topBtn";
document.body.appendChild(button);

button.style.position = "fixed";
button.style.bottom = "20px";
button.style.right = "20px";
button.style.padding = "12px 18px";
button.style.fontSize = "20px";
button.style.border = "none";
button.style.borderRadius = "50%";
button.style.background = "#0d6efd";
button.style.color = "white";
button.style.cursor = "pointer";
button.style.display = "none";
button.style.boxShadow = "0 5px 15px rgba(0,0,0,0.3)";

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        button.style.display = "block";
    } else {
        button.style.display = "none";
    }
});

button.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Efek hover pada card portfolio
const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
        card.style.transform = "translateY(-10px) scale(1.03)";
    });

    card.addEventListener("mouseleave", function () {
        card.style.transform = "translateY(0)";
    });
});