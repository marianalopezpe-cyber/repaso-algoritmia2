const nombre = "Cuaderno argollado";
const precio = 8500;
const disponible = true;
let stock = 12;

console.log(`Producto: ${nombre}`);
console.log(`Precio: $${precio}`);
console.log(`Stock: ${stock} unidades`);

console.log(`typeof nombre: ${typeof nombre}`);
console.log(`typeof precio: ${typeof precio}`);
console.log(`typeof disponible: ${typeof disponible}`);

const cantidad = 3;
const subtotal = precio * cantidad;
const iva = Math.round(subtotal * 0.19);

const total = subtotal + iva;
console.log(`Subtotal: $${subtotal}`);
console.log(`IVA: $${iva}`);
console.log(`Total: $${total}`);

stock -= cantidad;
console.log(`Stock después de la venta: ${stock}`);

const capacidadCaja = 5;

const cajasCompletas = Math.floor(stock / capacidadCaja);
const cuadernosSueltos = stock % capacidadCaja;

console.log(`Cajas completas: ${cajasCompletas}`);
console.log(`Cuadernos sueltos: ${cuadernosSueltos}`);

const esClienteFrecuente = true;

const envioGratis = total >= 50000 || esClienteFrecuente;

console.log(`¿Tiene envío gratis?: ${envioGratis}`);