# Parcial 1 Programacion III, Tecnicatura Universitaria en Programacion a distancia (UTN)
# ALUMNO: Mendez Roberto

## Descripción del proyecto

Proyecto de una **tienda de comida (Food Store)** hecha con **Vite** y **TypeScript**, con páginas HTML independientes para el catálogo y el carrito. Los productos y categorías se cargan desde datos locales (`src/data/data.ts`). El carrito se persiste en **`localStorage`** bajo la clave `carrito`, de modo que los ítems siguen disponibles al recargar o al pasar de una página a otra.

### Página Home (catálogo)

- Ruta típica: `src/pages/store/home/home.html` (el `index.html` de la raíz redirige hacia allí en desarrollo).
- Muestra el listado de productos en tarjetas con nombre, descripción, precio y categorías.
- **Filtro por categoría** desde el panel lateral y **búsqueda por nombre** en el campo de texto.
- El botón **Agregar** guarda el producto en el carrito (incrementa cantidad si ya estaba) usando la función exportada desde el módulo del carrito.

### Página Cart (carrito)

- Ruta típica: `src/pages/store/cart/cart.html`.
- Lista los productos agregados con cantidad, controles **+ / −**, **Eliminar** por ítem y cálculo de subtotales.
- El panel **Resumen** muestra el **total** y acciones como **Vaciar carrito** (y un botón de pago como placeholder).
- Si no hay nada en `localStorage`, se muestra un **estado vacío** con mensaje y enlace para volver al catálogo.

## 🚀 Instalación y Uso

Se recomienda usar `pnpm` como gestor de paquetes para mayor eficiencia en el manejo de dependencias.

### 1. Instalar pnpm

Si no tienes `pnpm` instalado, puedes hacerlo fácilmente a través de `npm` (que viene con Node.js) ejecutando el siguiente comando en tu terminal:

```bash
npm install -g pnpm
```

### 2. Instalar Dependencias del Proyecto

Una vez en la carpeta raíz del proyecto, instala las dependencias necesarias con `pnpm`:

```bash
pnpm install
```

### 3. Ejecutar el Proyecto

Para iniciar el servidor de desarrollo de Vite, ejecuta:

```bash
pnpm dev
```

La aplicación estará disponible en la URL que aparezca en la terminal (generalmente `http://localhost:5173`).

---

