import type { CartItem, Product } from "../../../types/product";

const listaCarrito = document.getElementById("lista-carrito") as HTMLElement;
const asideResumen = document.getElementById("aside-resumen") as HTMLElement;

export function agregarAlCarrito(producto: Product) {
    const dataLocal = localStorage.getItem("carrito");
    let carrito: CartItem[] = dataLocal ? JSON.parse(dataLocal) : [];
    const itemExistente = carrito.find(item => item.id === producto.id);

    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        const elementoNuevo: CartItem = {
            ...producto,
            cantidad: 1
        }
        carrito.push(elementoNuevo)
    }

    localStorage.setItem("carrito", JSON.stringify(carrito))
    console.log(carrito)
    alert(`${producto.nombre} Agregado exitosamente!`)
}

function eliminarItem(id: number) {
    const dataLocal = localStorage.getItem("carrito");
    const carrito: CartItem[] = dataLocal ? JSON.parse(dataLocal) : [];

    const carActualizado = carrito.filter(e => e.id != id);

    localStorage.setItem("carrito", JSON.stringify(carActualizado));
    renderCarrito();
}

function actualizarCantidad(id: number, nuevaCantidad: number) {
    if (nuevaCantidad < 1 || nuevaCantidad > 100) return;

    const carrito: CartItem[] = JSON.parse(localStorage.getItem("carrito") ?? "[]");
    const item = carrito.find(p => p.id === id);

    if (item) {
        item.cantidad = nuevaCantidad;
        localStorage.setItem("carrito", JSON.stringify(carrito));
        renderCarrito();
    }
}

function limpiarCarrito() {
    localStorage.removeItem("carrito")
    renderCarrito()
}

function renderCarrito() {
    const dataLocal = localStorage.getItem("carrito");
    const productos: CartItem[] = dataLocal ? JSON.parse(dataLocal) : [];

    listaCarrito!.innerHTML = "";
    let totalAcumulado = 0;

    if (productos.length === 0) {
        listaCarrito!.innerHTML = `
        <div class="carrito-vacio" role="status">
            <div class="carrito-vacio__icon" aria-hidden="true">
                <svg xmlns="http://www.w3.org/2000/svg" width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="9" cy="21" r="1"/>
                    <circle cx="20" cy="21" r="1"/>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                </svg>
            </div>
            <h2 class="carrito-vacio__titulo">Tu carrito está vacío</h2>
            <p class="carrito-vacio__texto">Agregá productos desde el catálogo y los vas a ver listados acá.</p>
            <a class="carrito-vacio__cta" href="../home/home.html">Ir al catálogo</a>
        </div>`;
        asideResumen!.innerHTML = `
        <div class="aside-vacio">
            <h3>Resumen</h3>
            <p class="aside-vacio__hint">Cuando tengas ítems en el carrito, el total y las acciones van a mostrarse en este panel.</p>
        </div>`;
    } else {
        productos.forEach((item) => {
            const article = document.createElement("article");
            article.classList.add("item-carrito");
            article.innerHTML = `
            <div class="item-carrito__media">
                <div class="item-carrito__thumb">
                    <img src="https://blocks.astratic.com/img/general-img-square.png" alt="${item.nombre}">
                </div>
            </div>
            <div class="item-carrito__datos">
                <h4 class="item-carrito__nombre">${item.nombre}</h4>
                <p class="item-carrito__categorias">${item.categorias.map(c => c.nombre).join(", ")}</p>
                <p class="item-carrito__desc">${item.descripcion}</p>
                <p class="item-carrito__subtotal">Precio unitario: $${item.precio} Subtotal: $${item.precio * item.cantidad}</p>
            </div>
            <div class="item-carrito__acciones">
                <div class="contador">
                    <button type="button" aria-label="Disminuir cantidad">−</button>
                    <input type="number" class="input-cantidad" value="${item.cantidad}" min="1" readonly>
                    <button type="button" aria-label="Aumentar cantidad">+</button>
                </div>
                <button type="button" class="item-carrito__eliminar">Eliminar</button>
            </div>
            `;

            const botonEliminarItem = article.querySelector(".item-carrito__eliminar") as HTMLButtonElement;
            const botonMenos = article.querySelector("[aria-label='Disminuir cantidad']") as HTMLButtonElement;
            const botonMas = article.querySelector("[aria-label='Aumentar cantidad']") as HTMLButtonElement;

            if (botonEliminarItem) {
                console.log(item.id)
                botonEliminarItem.onclick = () => eliminarItem(item.id);
            }

            if (botonMenos) {
                botonMenos.onclick = () => actualizarCantidad(item.id, item.cantidad - 1);
            }

            if (botonMas) {
                botonMas.onclick = () => actualizarCantidad(item.id, item.cantidad + 1);
            }
            totalAcumulado += item.precio * item.cantidad;
            listaCarrito?.appendChild(article)
        })

        asideResumen!.innerHTML = `<h3>Resumen</h3>
        <p>Total: $${totalAcumulado}</p>
        <button>Proceder al Pago</button>
        <button class="btn-vaciar">Vaciar Carrito</button>`;

        const btnVaciar = document.querySelector(".btn-vaciar") as HTMLButtonElement;
        if (btnVaciar) {
            btnVaciar.onclick = () => limpiarCarrito()
        }
    }
}



if (listaCarrito) {
    renderCarrito()
}

