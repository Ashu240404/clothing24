/* =========================
   EXTRA ANIMATION JS
========================= */

let oldCartCount = 0;


/* Cart counter animation */

function animateCartCount() {

    const counter =
        document.getElementById("cartCount");

    if (!counter) return;

    counter.classList.remove("cart-pop");

    void counter.offsetWidth;

    counter.classList.add("cart-pop");
}


/* Detect cart changes */

setInterval(() => {

    if (typeof cart === "undefined") {
        return;
    }

    const count =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );

    if (count > oldCartCount) {
        animateCartCount();
    }

    oldCartCount = count;

}, 300);


/* Button click animation */

document.addEventListener(
    "click",
    event => {

        const button =
            event.target.closest("button");

        if (!button) return;

        button.style.transform =
            "scale(.96)";

        setTimeout(() => {

            button.style.transform = "";

        }, 150);

    }
);


/* Product mouse movement */

document.addEventListener(
    "mousemove",
    event => {

        document
            .querySelectorAll(".product")
            .forEach(card => {

                const rect =
                    card.getBoundingClientRect();

                const x =
                    event.clientX - rect.left;

                const y =
                    event.clientY - rect.top;

                if (
                    x >= 0 &&
                    x <= rect.width &&
                    y >= 0 &&
                    y <= rect.height
                ) {

                    const rotateX =
                        ((y / rect.height) - .5) * -3;

                    const rotateY =
                        ((x / rect.width) - .5) * 3;

                    card.style.transform =
                        `
                        translateY(-8px)
                        perspective(700px)
                        rotateX(${rotateX}deg)
                        rotateY(${rotateY}deg)
                        `;

                } else {

                    card.style.transform = "";

                }

            });

    }
);
