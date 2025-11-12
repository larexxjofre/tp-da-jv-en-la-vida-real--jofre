/* 
TP Integrador – JavaScript aplicado a una realidad cotidiana
Temática: Tienda de maquillaje "reboKT"
Autora: Lara Ailen Jofre
Fecha de entrega: 10/11/2025
*/

// ===========================================
// 🔹 VARIABLES Y TIPOS DE DATOS
// ===========================================

let nombreTienda = "reboKT";
let abierto = true;
let descuento = 0.10;
let saludo = "Bienvenida a " + nombreTienda;

console.log(saludo);
console.log("¿La tienda está abierta?", abierto ? "Sí, podés comprar 💅" : "No, estamos cerrados ❌");

// ===========================================
// 🔹 OBJETO LITERAL (Producto principal)
// ===========================================

const productoPrincipal = {
  nombre: "Base líquida",
  marca: "LuxeGlow",
  precio: 5000,
  stock: 12,

  mostrarInfo: function() {
    console.log(`💄 ${this.nombre} (${this.marca}) - $${this.precio} | Stock: ${this.stock}`);
  }
};

productoPrincipal.mostrarInfo();

// ===========================================
// 🔹 ARRAY y recorrido con forEach()
// ===========================================

const productos = [
  { nombre: "Labial mate", precio: 2500, stock: 8 },
  { nombre: "Rímel waterproof", precio: 4200, stock: 5 },
  { nombre: "Rubor en polvo", precio: 3100, stock: 6 },
  { nombre: "Delineador líquido", precio: 2000, stock: 10 },
];

console.log("\n🛍️ Productos disponibles en reboKT:");
productos.forEach((p, i) => {
  console.log(`${i + 1}. ${p.nombre} - $${p.precio} | Stock: ${p.stock}`);
});

// ===========================================
// 🔹 FUNCIONES (tradicional y flecha)
// ===========================================

function calcularTotal(precio, cantidad) {
  return precio * cantidad;
}

const aplicarDescuento = (total) => total - total * descuento;

let cantidadComprada = 2;
let totalCompra = calcularTotal(productoPrincipal.precio, cantidadComprada);
let totalConDescuento = aplicarDescuento(totalCompra);

console.log(`\n💰 Total sin descuento: $${totalCompra}`);
console.log(`✨ Total con descuento del ${descuento * 100}%: $${totalConDescuento}`);

// ===========================================
// 🔹 CONTROL DE FLUJO (if / else / switch)
// ===========================================

if (productoPrincipal.stock > 0) {
  console.log(`✅ Hay ${productoPrincipal.stock} unidades disponibles de ${productoPrincipal.nombre}.`);
} else {
  console.log(`❌ No hay stock disponible de ${productoPrincipal.nombre}.`);
}

let opcion = 2;
switch (opcion) {
  case 1:
    console.log("Seleccionaste el Labial mate 💋");
    break;
  case 2:
    console.log("Seleccionaste el Rímel waterproof 👁️");
    break;
  case 3:
    console.log("Seleccionaste el Rubor en polvo 🌸");
    break;
  case 4:
    console.log("Seleccionaste el Delineador líquido 🖤");
    break;
  default:
    console.log("Opción inválida ❌");
}

// ===========================================
// 🔹 CICLO DO...WHILE (menú interactivo)
// ===========================================

let opcionMenu;
do {
  console.log("\n===== MENÚ DE OPCIONES - Tienda reboKT =====");
  console.log("1. Ver productos");
  console.log("2. Realizar una compra");
  console.log("3. Salir");

  opcionMenu = parseInt(prompt("Elegí una opción:"));

  switch (opcionMenu) {
    case 1:
      console.log("📋 Listado de productos:");
      productos.forEach((p) => console.log(`${p.nombre} - $${p.precio}`));
      break;

    case 2:
      console.log("🛒 Gracias por tu compra. ¡Esperamos verte pronto en reboKT!");
      break;

    case 3:
      console.log("👋 Saliendo del sistema. ¡Hasta luego!");
      break;

    default:
      console.log("⚠️ Opción inválida, intentá nuevamente.");
  }
} while (opcionMenu !== 3);
