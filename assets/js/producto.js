document.addEventListener("DOMContentLoaded", () => {
    const botones = document.querySelectorAll(".add-to-cart");
    const listaCarrito = document.getElementById("cart-items");
    const totalElemento = document.getElementById("total");
    const cartIcons = document.querySelectorAll("#cart-icon, .cart-icon-mobile");
    const cartModal = document.getElementById("cart-modal");
    const closeCartBtn = document.querySelector(".close-cart");
    const checkoutBtn = document.getElementById("checkout");
    const purchaseModal = document.getElementById("purchase-modal");
    const closePurchaseBtn = document.getElementById("close-purchase");
    const cartCount = document.getElementById("cart-count");

    let carrito = [];

    cartIcons.forEach(icon => {
        icon.addEventListener("click", (e) => {
            e.preventDefault();
            cartModal.style.display = "flex";
        });
    });

    closeCartBtn.addEventListener("click", () => {
        cartModal.style.display = "none";
    });

    closePurchaseBtn.addEventListener("click", () => {
        purchaseModal.style.display = "none";
    });

    botones.forEach((boton, index) => {
        boton.addEventListener("click", (e) => {
            e.preventDefault();
            const card = boton.closest(".card-product");
            const nombre = card.querySelector("h3").textContent.trim();
            const precioTexto = card.querySelector(".price").textContent.trim();

            const precio = parseInt(precioTexto.replace(/[^\d]/g, ""), 10);
            const id = "prod-" + index;

            const productoExistente = carrito.find(prod => prod.id === id);

            if (productoExistente) {
                productoExistente.cantidad++;
            } else {
                carrito.push({ id, nombre, precio, cantidad: 1 });
            }

            actualizarCarrito();
            mostrarMensajeAgregado();
        });
    });

    listaCarrito.addEventListener("click", (e) => {
        if (e.target.classList.contains("eliminar")) {
            const id = e.target.dataset.id;
            const producto = carrito.find(prod => prod.id === id);

            if (producto) {
                producto.cantidad--;
                if (producto.cantidad <= 0) {
                    carrito = carrito.filter(prod => prod.id !== id);
                }
                mostrarMensajeEliminado();
            }
            actualizarCarrito();
        }
    });

    checkoutBtn.addEventListener("click", () => {
        if (carrito.length === 0) {
            alert("El carrito está vacío. Agrega productos antes de finalizar la compra.");
            return;
        }

        carrito = [];
        actualizarCarrito();
        cartModal.style.display = "none";
        purchaseModal.style.display = "flex";
    });

    function actualizarCarrito() {
        listaCarrito.innerHTML = "";
        let total = 0;
        let cantidadTotal = 0;

        carrito.forEach(prod => {
            total += prod.precio * prod.cantidad;
            cantidadTotal += prod.cantidad;

            const li = document.createElement("li");
            li.innerHTML = `
        ${prod.nombre} x${prod.cantidad} - $${(prod.precio * prod.cantidad).toLocaleString("es-CL")}
        <button class="btn-small red eliminar" data-id="${prod.id}">x</button>`;
            listaCarrito.appendChild(li);
        });

        totalElemento.textContent = "Total: $" + total.toLocaleString("es-CL");
        cartCount.textContent = cantidadTotal;
    }

    window.addEventListener("click", (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = "none";
        }
        if (e.target === purchaseModal) {
            purchaseModal.style.display = "none";
        }
    });

    function mostrarMensajeAgregado() {
        const mensaje = document.getElementById("mensaje-agregado");
        if (!mensaje) return;
        mensaje.classList.add("show");
        setTimeout(() => {
            mensaje.classList.remove("show");
        }, 2000);
    }

    function mostrarMensajeEliminado() {
        const mensaje = document.getElementById("mensaje-eliminado");
        if (!mensaje) return;
        mensaje.classList.add("show");
        setTimeout(() => {
            mensaje.classList.remove("show");
        }, 2000);
    }
});