# TecNova

Tienda online estática (HTML + CSS + JavaScript): catálogo, carrito y pedidos por WhatsApp.
Sin base de datos ni servidor: funciona en cualquier hosting gratuito.

## Configuración (única paso obligatoria)

Edita `STORE_CONFIG` al inicio de `js/products.js`:

```js
const STORE_CONFIG = {
  storeName: "Mi Tienda",
  whatsappNumber: "526131141352",
  currency: "MXN",
  locale: "es-MX",
};
```

- `whatsappNumber` ya está configurado con tu número (52 + 10 dígitos).
- También puedes cambiar el nombre `Mi Tienda` en `STORE_CONFIG`, `index.html` y `pedido.html`.

## Cómo agregar productos

Edita el arreglo `PRODUCTS` en `js/products.js` (viene vacío, con un ejemplo comentado):

```js
{
  id: 1,                        // número único
  name: "Nombre del producto",
  price: 599,                   // sin símbolo
  category: "Audio",            // para el filtro
  stock: 10,                    // 0 = agotado
  image: "images/foto.jpg",     // o una URL; vacío = muestra el emoji
  description: "Descripción corta.",
  emoji: "🎧",
}
```

Para las fotos: crea una carpeta `images/` en el repo y sube ahí las imágenes.

## Probar en tu PC

```bash
python -m http.server 8000
# abre http://localhost:8000
```

## Publicar (GitHub Pages)

1. En el repo: Settings → Pages → Source: **Deploy from a branch**
2. Branch: **main**, carpeta **/ (root)** → Save
3. El sitio queda en `https://TU-USUARIO.github.io/TEC-NOVA/`

Cada cambio que se suba a `main` se publica solo.

## Cómo llegan los pedidos

Al confirmar, se abre WhatsApp con el resumen completo (productos, total,
nombre, teléfono y dirección del cliente) dirigido a `STORE_CONFIG.whatsappNumber`.
Además el pedido queda guardado en el navegador del cliente (localStorage).
