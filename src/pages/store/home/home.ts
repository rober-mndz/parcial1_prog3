import type { Product } from "../../../types/product";
import type { ICategory } from "../../../types/category";
import { PRODUCTS, getCategories } from "../../../data/data";
import { agregarAlCarrito } from "../cart/cart";

const listaProductos = document.getElementById("section-productos");
const listaCategorias = document.getElementById("lista-categorias");
const inputBuscador = document.getElementById("input-buscador") as HTMLInputElement

// Funciones principales de renderizado

function renderProductos(productos: Product[]) {
    listaProductos!.innerHTML = ``;
    if (productos.length === 0) {
        listaProductos!.innerHTML = "<p>No se encontraron productos que coincidan con la busqueda.</p>";
        return
    };
    productos.forEach((p) => {
        const article = document.createElement("article");
        article.classList.add("producto-card");
        article.innerHTML = `
        <img src="https://blocks.astratic.com/img/general-img-square.png" alt="${p.nombre}" width="150px">
        <p>${p.categorias.map(c => c.nombre).join(", ")}</p>
        <h4>${p.nombre}</h4>
        <p>${p.descripcion}</p>
        <p>$${p.precio}</p>
        <button class="btn-agregar">Agregar</button>
        `;

        const boton = article.querySelector(".btn-agregar") as HTMLButtonElement;

        if (boton) {
            boton.onclick = () => agregarAlCarrito(p)
        }

        listaProductos?.appendChild(article)
    })
}

function renderCategorias(categorias: ICategory[]) {
    listaCategorias!.innerHTML = ``;

    const liTodas = document.createElement("li");
    liTodas.innerHTML = `
    <button class="categoria-btn" data-id="all">Todas Las Categorias</button>
    `;
    listaCategorias?.appendChild(liTodas);

    categorias.forEach((c) => {
        const li = document.createElement("li");
        li.innerHTML = `<button class="categoria-btn" data-id="${c.id}">${c.nombre}</button>`;
        listaCategorias?.appendChild(li)
    })
}

//Event Listeners

listaCategorias?.addEventListener("click", (e) => {
    const elemento = e.target as HTMLElement

    if (elemento.classList.contains("categoria-btn")) {
        const id = elemento.dataset.id;

        if (id === "all") {
            renderProductos(PRODUCTS)
        } else {
            const filtrados = PRODUCTS.filter(p =>
                p.categorias.some(cat => cat.id === Number(id))
            );
            console.log(filtrados)
            renderProductos(filtrados)
        }
    }
})

inputBuscador?.addEventListener("input", () =>{
    const textoBuscador = inputBuscador.value.toLowerCase()
    const filtrados = PRODUCTS.filter((p) => {
        return p.nombre.toLowerCase().includes(textoBuscador)
    });
    renderProductos(filtrados)
})


const iniciarApp = () => {
    const categorias = getCategories()
    renderCategorias(categorias)
    renderProductos(PRODUCTS)
}

iniciarApp()