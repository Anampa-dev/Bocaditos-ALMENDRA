/*
 * Carta y datos del negocio — este es el ÚNICO archivo que hay que editar
 * para cambiar precios, productos, fotos o datos de contacto.
 *
 * Fotos de productos
 * - Hoy cada producto muestra una foto REFERENCIAL de banco (Unsplash), guardada
 *   en img/referencial/carta/<id>.webp; la página la rotula como "Foto referencial".
 * - Para usar una foto real: guardarla en img/productos/ (ej. img/productos/tequenos-queso.webp,
 *   unos 720 × 540 px) y añadir al producto  img: "img/productos/tequenos-queso.webp".
 *   Con `img` la etiqueta de foto referencial desaparece para ese producto.
 */
window.ALMENDRA = {
  negocio: {
    nombre: "Postres Artesanales Almendra",
    lema: "Hechos con amor, sabor y arte",
    whatsapp: "51933670129", // formato internacional, sin + ni espacios
    whatsappVisible: "933 670 129",
    instagramUsuario: "postresalmendra.pe",
    anticipacionDias: 2,
  },

  // Imágenes generales. `referencial: true` muestra la etiqueta "Foto referencial".
  // Diapositivas de la portada (cambian solas cada pocos segundos).
  // `producto` enlaza la diapositiva con la carta; `categoria` la enlaza con una pestaña.
  portada: [
    { src: "img/referencial/portada/slide-mesa.webp", alt: "Mesa dulce con macarons, mini postres y cupcakes", titulo: "Mesas dulces para tu evento", categoria: "packs", referencial: true },
    { src: "img/referencial/portada/slide-tortas.webp", alt: "Torta de chocolate de tres pisos con cerezas", producto: "torta-chocolate", referencial: true },
    { src: "img/referencial/portada/slide-salados.webp", alt: "Mini hamburguesas con palitos sobre una tabla", producto: "mini-hamburguesa", referencial: true },
    { src: "img/referencial/portada/slide-alfajores.webp", alt: "Alfajores rellenos apilados junto a un vaso de leche", producto: "alfajorcitos", referencial: true },
    { src: "img/referencial/portada/slide-cheesecake.webp", alt: "Mini cheesecakes con crema y fresa", producto: "mini-cheesecake-fresa", referencial: true },
  ],

  fotos: {
    historia: { src: "img/referencial/historia.webp", alt: "Manos amasando sobre una mesa enharinada", referencial: true },
  },
  carpetaFotosReferenciales: "img/referencial/carta/",

  // Fotos reales para la galería. Mientras esté vacía, la sección no aparece.
  galeria: [
    // { src: "img/galeria/mesa-dulce.jpg", alt: "Mesa dulce para cumpleaños" },
  ],

  // El orden aquí es el orden en la carta.
  categorias: [
    { id: "packs", nombre: "Packs para eventos", corto: "Packs", color: "fresa", foto: "pack-60",
      descripcion: "Bocaditos ya combinados, de 60 a 400 unidades, para que no armes todo desde cero." },
    { id: "salados", nombre: "Bocaditos salados", corto: "Salados", color: "mostaza", foto: "empanaditas-pollo-carne",
      descripcion: "Tequeños, empanaditas, petipanes, sanguchitos y mini hamburguesas por 25, 50 o 100." },
    { id: "dulces", nombre: "Bocaditos dulces", corto: "Dulces", color: "pistacho", foto: "mini-pie-limon",
      descripcion: "Pies, alfajores, tartaletas, cheesecakes y cupcakes para armar la mesa dulce." },
    { id: "tortas", nombre: "Tortas", corto: "Tortas", color: "cacao", foto: "torta-zanahoria",
      descripcion: "De chocolate o de zanahoria, enteras para compartir." },
  ],

  // "¿Sabías que…?" — datos curiosos de la carta. Solo datos comprobables; si es una teoría, decirlo.
  datosCuriosos: [
    { producto: "tequenos-queso", titulo: "Tequeños", texto: "Nacieron en Venezuela, y su nombre se suele relacionar con Los Teques, una ciudad cercana a Caracas." },
    { producto: "alfajorcitos", titulo: "Alfajor", texto: "Llegó a América con los españoles y su nombre viene del árabe andalusí. En Perú se rellena con manjar blanco." },
    { producto: "mini-conos-manjar", titulo: "Manjar blanco", texto: "Es lo que en otros países llaman dulce de leche: leche y azúcar cocidas a fuego lento hasta tomar color." },
    { producto: "causitas-de-pollo", titulo: "Causa", texto: "Una de las teorías dice que su nombre viene del quechua kausay, “lo que da vida”, porque la papa era el sustento." },
    { producto: "sanguchito-chicharron", titulo: "Pan con chicharrón", texto: "Es uno de los desayunos más queridos de Lima: chicharrón de cerdo, camote frito y salsa criolla." },
    { producto: "mini-piononitos", titulo: "Pionono", texto: "Una teoría cuenta que su nombre es un homenaje al papa Pío IX, a quien llamaban “Pío Nono”." },
    { producto: "milhojitas-manjar-blanco", titulo: "Milhojas", texto: "El nombre lo dice todo: la masa hojaldre se dobla una y otra vez hasta formar cientos de capas finas." },
    { producto: "mini-choripan", titulo: "Choripán", texto: "Es la unión de “chorizo” y “pan”, y nació en las parrillas de Argentina y Uruguay." },
  ],

  // precios: [cantidad, precio en soles]
  productos: [
    // --- Tortas ---
    { id: "torta-chocolate", cat: "tortas", nombre: "Torta de chocolate", precios: [["Unidad", 65]] },
    { id: "torta-zanahoria", cat: "tortas", nombre: "Torta de zanahoria", precios: [["Unidad", 70]] },

    // --- Bocaditos salados ---
    { id: "empanaditas-pollo-carne", cat: "salados", nombre: "Empanaditas de pollo y carne", precios: [["25 uds", 45], ["50 uds", 80]] },
    { id: "brochetas-choclo-queso", cat: "salados", nombre: "Brochetas de choclo y queso", precios: [["25 uds", 25], ["50 uds", 45]] },
    { id: "tequenos-queso", cat: "salados", nombre: "Tequeños de queso", precios: [["25 uds", 40], ["50 uds", 60], ["100 uds", 100]] },
    { id: "tequenos-jamon", cat: "salados", nombre: "Tequeños de jamón", precios: [["25 uds", 40], ["50 uds", 60], ["100 uds", 100]] },
    { id: "tequenos-mixtos", cat: "salados", nombre: "Tequeños mixtos", detalle: "Queso y jamón", precios: [["25 uds", 40], ["50 uds", 60], ["100 uds", 100]] },
    { id: "mini-pizza-pepperoni", cat: "salados", nombre: "Mini pizza americana y pepperoni", precios: [["25 uds", 40], ["50 uds", 60], ["100 uds", 100]] },
    { id: "panuelitos-queso", cat: "salados", nombre: "Pañuelitos de queso", precios: [["25 uds", 35], ["50 uds", 60]] },
    { id: "enrolladitos-hotdog", cat: "salados", nombre: "Enrolladitos de hot dog", precios: [["25 uds", 35], ["50 uds", 60], ["100 uds", 110]] },
    { id: "petipan-jamon-queso", cat: "salados", nombre: "Petipán de jamón y queso", precios: [["25 uds", 45], ["50 uds", 90], ["100 uds", 170]] },
    { id: "petipan-pollo", cat: "salados", nombre: "Petipán de pollo", precios: [["25 uds", 45], ["50 uds", 80], ["100 uds", 160]] },
    { id: "petipan-huevo-tocino", cat: "salados", nombre: "Petipán de huevo y tocino", precios: [["25 uds", 45], ["50 uds", 80], ["100 uds", 160]] },
    { id: "petipan-pollo-durazno", cat: "salados", nombre: "Petipán de pollo y durazno", precios: [["25 uds", 45], ["50 uds", 80], ["100 uds", 160]] },
    { id: "mini-triple-clasico", cat: "salados", nombre: "Mini triple clásico", detalle: "Pollo, jamón y queso", precios: [["25 uds", 45], ["50 uds", 80], ["100 uds", 160]] },
    { id: "mini-frankfurter", cat: "salados", nombre: "Mini frankfurter", detalle: "Incluye papas", precios: [["25 uds", 55], ["50 uds", 100], ["100 uds", 200]] },
    { id: "mini-choripan", cat: "salados", nombre: "Mini choripán", detalle: "Incluye papas", precios: [["25 uds", 55], ["50 uds", 110], ["100 uds", 200]] },
    { id: "mini-hamburguesa", cat: "salados", nombre: "Mini hamburguesa", detalle: "Con cheddar", precios: [["25 uds", 60], ["50 uds", 110], ["100 uds", 210]] },
    { id: "mini-crispy-chicken", cat: "salados", nombre: "Mini crispy chicken", precios: [["25 uds", 60], ["50 uds", 110], ["100 uds", 210]] },
    { id: "mini-chicken-ciabattitas", cat: "salados", nombre: "Mini chicken ciabattitas", detalle: "Pollo crispy y lechuga", precios: [["25 uds", 60], ["50 uds", 100], ["100 uds", 200]] },
    { id: "mini-croissant-pollo", cat: "salados", nombre: "Mini croissant de pollo", precios: [["25 uds", 60], ["50 uds", 100], ["100 uds", 210]] },
    { id: "mini-croissant-mixto", cat: "salados", nombre: "Mini croissant mixto", detalle: "Jamón y queso", precios: [["25 uds", 60], ["50 uds", 100], ["100 uds", 210]] },
    { id: "arabito-de-pollo", cat: "salados", nombre: "Arabito de pollo", detalle: "Lechuga y mayonesa", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 160]] },
    { id: "sanguchito-chicharron", cat: "salados", nombre: "Sanguchito de chicharrón", detalle: "Camote y salsa criolla", precios: [["25 uds", 65], ["50 uds", 110], ["100 uds", 230]] },
    { id: "sanguchito-pollo-brasa", cat: "salados", nombre: "Sanguchito de pollo a la brasa", precios: [["25 uds", 50], ["50 uds", 100], ["100 uds", 200]] },
    { id: "sanguchito-lomo-saltado", cat: "salados", nombre: "Sanguchito de lomo saltado", precios: [["25 uds", 65], ["50 uds", 110], ["100 uds", 230]] },
    { id: "alitas-bouchet", cat: "salados", nombre: "Alitas bouchet", precios: [["25 uds", 50], ["50 uds", 95], ["100 uds", 180]] },
    { id: "causitas-de-pollo", cat: "salados", nombre: "Causitas de pollo", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 160]] },
    { id: "brochetitas-de-pollo", cat: "salados", nombre: "Brochetitas de pollo", precios: [["25 uds", 60], ["50 uds", 100], ["100 uds", 210]] },
    { id: "mini-butifarras", cat: "salados", nombre: "Mini butifarras", detalle: "Jamón del país y lechuga", precios: [["25 uds", 65], ["50 uds", 115], ["100 uds", 230]] },

    // --- Bocaditos dulces ---
    { id: "mini-pie-manzana", cat: "dulces", nombre: "Mini pie de manzana", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "mini-pie-limon", cat: "dulces", nombre: "Mini pie de limón", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "mini-pie-maracuya", cat: "dulces", nombre: "Mini pie de maracuyá", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "alfajorcitos", cat: "dulces", nombre: "Alfajorcitos", precios: [["25 uds", 35], ["50 uds", 60], ["100 uds", 120]] },
    { id: "mini-brownies", cat: "dulces", nombre: "Mini brownies", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "trufitas", cat: "dulces", nombre: "Trufitas", precios: [["25 uds", 35], ["50 uds", 60], ["100 uds", 120]] },
    { id: "cocaditas", cat: "dulces", nombre: "Cocaditas", precios: [["25 uds", 30], ["50 uds", 60], ["100 uds", 130]] },
    { id: "mini-conos-manjar", cat: "dulces", nombre: "Mini conos de manjar", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "relampaguitos-chocolate", cat: "dulces", nombre: "Relampaguitos de chocolate", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "milhojitas-manjar-blanco", cat: "dulces", nombre: "Milhojitas de manjar blanco", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "milhojitas-crema", cat: "dulces", nombre: "Milhojitas con crema pastelera", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "tartaletas-fresa", cat: "dulces", nombre: "Tartaletitas de fresa", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "tartaletas-durazno", cat: "dulces", nombre: "Tartaletitas de durazno", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "tartaletas-chocolate", cat: "dulces", nombre: "Tartaletitas de chocolate", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "mini-karamanduca", cat: "dulces", nombre: "Mini karamanduca", precios: [["25 uds", 35], ["50 uds", 70], ["100 uds", 130]] },
    { id: "mini-empanada-dulce", cat: "dulces", nombre: "Mini empanada dulce", precios: [["25 uds", 30], ["50 uds", 50], ["100 uds", 100]] },
    { id: "mini-niditos-de-amor", cat: "dulces", nombre: "Mini niditos de amor", precios: [["25 uds", 35], ["50 uds", 70], ["100 uds", 130]] },
    { id: "mini-orejitas", cat: "dulces", nombre: "Mini orejitas", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "mini-piononitos", cat: "dulces", nombre: "Mini piononitos", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "galleta-chocochips", cat: "dulces", nombre: "Galleta chocochips", precios: [["25 uds", 40], ["50 uds", 70], ["100 uds", 150]] },
    { id: "mini-cheesecake-fresa", cat: "dulces", nombre: "Mini cheesecake de fresa", precios: [["25 uds", 40], ["50 uds", 80], ["100 uds", 150]] },
    { id: "mini-cheesecake-maracuya", cat: "dulces", nombre: "Mini cheesecake de maracuyá", precios: [["25 uds", 40], ["50 uds", 70], ["100 uds", 130]] },
    { id: "alfajores-chocolate", cat: "dulces", nombre: "Alfajores cubiertos de chocolate", precios: [["50 uds", 65], ["100 uds", 130]] },
    { id: "alfajores-chispas", cat: "dulces", nombre: "Alfajores con chispas de chocolate", precios: [["25 uds", 40], ["50 uds", 70], ["100 uds", 120]] },
    { id: "cupcakes-banados", cat: "dulces", nombre: "Cupcakes bañados en chocolate", detalle: "Con grageas · vainilla o chocolate", precios: [["12 uds", 50], ["50 uds", 175]] },
    { id: "muffins-vainilla-chips", cat: "dulces", nombre: "Muffins de vainilla", detalle: "Con chispas de chocolate", precios: [["12 uds", 50], ["50 uds", 175]] },

    // --- Packs ---
    { id: "pack-60", cat: "packs", nombre: "Pack 60 bocaditos", detalle: "Mixto", precios: [["60 uds", 85]] },
    { id: "pack-125", cat: "packs", nombre: "Pack 125 bocaditos", precios: [["125 uds", 140]] },
    { id: "megapack-237", cat: "packs", nombre: "Mega pack 237 bocaditos", precios: [["237 uds", 350]] },
    { id: "megapack-275", cat: "packs", nombre: "Mega pack 275 bocaditos", precios: [["275 uds", 450]] },
    { id: "supermega-400", cat: "packs", nombre: "Super mega pack 400 bocaditos", precios: [["400 uds", 520]] },
  ],
};
