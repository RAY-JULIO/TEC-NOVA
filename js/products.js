/*
 * CONFIGURACIÓN DE LA TIENDA — edita solo este bloque.
 * whatsappNumber: tu número en formato internacional sin "+" ni espacios
 * (México: 5215512345678 = 52 + 1 + 10 dígitos).
 * Los pedidos se envían a ese WhatsApp.
 */
const STORE_CONFIG = {
  storeName: "TecNova",
  whatsappNumber: "526131141352",
  currency: "MXN",
  locale: "es-MX",
};

const formatPrice = new Intl.NumberFormat(STORE_CONFIG.locale, {
  style: "currency",
  currency: STORE_CONFIG.currency,
});

/*
 * CATÁLOGO DE PRODUCTOS — agrega aquí tus productos. Ejemplo:
 *
 * {
 *   id: 1,                          // número único, no se repite
 *   name: "Nombre del producto",
 *   price: 599,                     // número, sin símbolo
 *   category: "Audio",              // categoría para el filtro
 *   stock: 10,                      // 0 = se muestra como agotado
 *   image: "images/mi-foto.jpg",    // ruta o URL de la foto (vacío = emoji)
 *   description: "Descripción corta del producto.",
 *   emoji: "🎧",                    // se muestra si no hay foto
 * },
 */
const PRODUCTS = [];
