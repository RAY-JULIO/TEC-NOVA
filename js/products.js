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
const PRODUCTS = [
  {
    id: 1,
    name: "Audífonos Bluetooth TecNova Air",
    price: 499,
    category: "Audio",
    stock: 15,
    image: "",
    description: "Audífonos inalámbricos con micrófono y 20 horas de batería.",
    emoji: "🎧",
  },
  {
    id: 2,
    name: "Parlante Bluetooth TecNova Boom",
    price: 649,
    category: "Audio",
    stock: 8,
    image: "",
    description: "Parlante portátil resistente al agua con sonido potente.",
    emoji: "🔊",
  },
  {
    id: 3,
    name: "Teclado mecánico RGB TecNova Type",
    price: 899,
    category: "Accesorios",
    stock: 10,
    image: "",
    description: "Teclado mecánico con retroiluminación RGB y switches azules.",
    emoji: "⌨️",
  },
  {
    id: 4,
    name: "Mouse inalámbrico TecNova Glide",
    price: 249,
    category: "Accesorios",
    stock: 20,
    image: "",
    description: "Mouse ergonómico silencioso con receptor USB de 2.4 GHz.",
    emoji: "🖱️",
  },
  {
    id: 5,
    name: "Cargador rápido 20W USB-C",
    price: 199,
    category: "Carga",
    stock: 30,
    image: "",
    description: "Carga rápida compatible con celulares y tablets.",
    emoji: "🔌",
  },
  {
    id: 6,
    name: "Power bank TecNova 10000 mAh",
    price: 399,
    category: "Carga",
    stock: 12,
    image: "",
    description: "Batería portátil con dos salidas USB e indicador LED.",
    emoji: "🔋",
  },
  {
    id: 7,
    name: "Smartwatch TecNova Fit",
    price: 1199,
    category: "Wearables",
    stock: 6,
    image: "",
    description: "Reloj inteligente con monitor cardíaco, pasos y notificaciones.",
    emoji: "⌚",
  },
  {
    id: 8,
    name: "Memoria USB TecNova 64 GB",
    price: 129,
    category: "Almacenamiento",
    stock: 40,
    image: "",
    description: "Memoria USB 3.0 de alta velocidad con conector doble.",
    emoji: "💾",
  },
];
