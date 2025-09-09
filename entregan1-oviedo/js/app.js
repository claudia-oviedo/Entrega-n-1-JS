/*Entrega 1- simulador tienda trajes de baño */
/*definir constantes */
const IVA = 0.19;

let cliente = "";

//Catálogo

const catalogo =[
    {
        id: 1,
        nombre: "bikini Río",
        valor: 21990,
        tallas: ["s", "m", "l", "xl"],
        },
    {
         id: 2,
        nombre: "Trikini Amazona",
        valor: 28990,
        tallas: ["s", "m", "l", "xl"],
    },
    {
        id: 3,
        nombre: "Entero Oceano",
        valor: 35990,
        tallas: ["s", "m", "l", "xl"], 
    },
];

let carrito = []; //{id, nombre, talla, valor, cantidad}

function pedirnombrecliente() {
    let nombrecliente;
    do {
        nombrecliente = prompt("Hola! cuál es tu nombre?");
        if (nombrecliente === null) {
            alert("Ingresar como invitad@");
            nombrecliente = "Invitad@";
            break;
        }
        nombrecliente = nombrecliente.trim();
    }
    while (nombrecliente.length ===0);

    cliente = nombrecliente;

    console.log (`cliente: ${cliente}`);
    alert(`Bienvenid@, ${cliente}!!!`);
}


function mostrarcatalogo () {
    console.log("=== Catálogo de trajes de baño");
    const vista = catalogo.map ((p) => ({
        id: p.id,
        producto: p.nombre,
        valor: p.valor,
        talla: p.tallas.join(","),
    }));
    console.table(vista);
    console.log("comandos: Agregaralcarrito(), eliminardelcarrito(), vermicarrito()");
}



//------------------ver carrito---------------------------
function vermicarrito() {
    console.log("=== Mi carrito");
    if (carrito.length === 0) {
        console.log("Vacío. Deseas agregaralcarrito().");
        return;
    }
    const vista = carrito.map((item, i) => ({
        idx: i,
        id: item.id,
        producto: item.nombre,
        valor_unidad: item.valor,
        cantidad: item.cantidad,
        subtotal: item.valor * item.cantidad,
    }));
    console.table(vista);

    const totalSinIVA = vista.reduce((acc, v) => acc + v.subtotal, 0);
    console.log(`Total sin IVA: $${totalSinIVA}`);
}


/*CARRITO */

function agregarAlCarrito() {
  const idStr = prompt("Ingresa el ID del producto a agregar");

  if (idStr === null) return;

  const id = Number(idStr);
  if (Number.isNaN(id)) {
    alert("El ID debe ser un número");
    return;
  } 


  const producto = catalogo.find((p) => p.id === id);
  if (!producto) {
    alert("No existe un producto con ese ID.");
    return;
  } 

   const cantStr = prompt(`¿Cuántas unidades de "${producto.nombre}" quieres agregar?`);
  if (cantStr === null) return;
  const cantidad = Number(cantStr);
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    alert("La cantidad debe ser un entero positivo.");
    return;
}



    const existente = carrito.find((i) => i.id === producto.id);
    if (existente) {
    existente.cantidad += cantidad;
  } else {
    carrito.push({ id: producto.id, nombre: producto.nombre, valor: producto.valor, cantidad });
  }

  alert(`Agregado: ${cantidad} x ${producto.nombre}`);
  vermicarrito();

}

//---------eliminar de mi carrito--------------

  function eliminarDelCarrito() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }

  const idStr = prompt("Ingresa el ID del producto a eliminar del carrito:");
  if (idStr === null) return;

  const id = Number(idStr);
  if (!Number.isInteger(id)) {
    alert("El ID debe ser un número entero.");
    return;
  }

  const idx = carrito.findIndex((i) => i.id === id);
  if (idx === -1) {
    alert("Ese ID no está en tu carrito.");
    return;
  }

  const confirmar = confirm(
    `¿Eliminar ${carrito[idx].cantidad} x ${carrito[idx].nombre} del carrito?`
  );
  if (!confirmar) {
    alert("Operación cancelada.");
    return;
  }

  carrito.splice(idx, 1);
  alert("Producto eliminado del carrito.");
  vermicarrito();
}


  // ---------- Totales y pagar ----------
function calcularTotal() {
  let items = 0;
  let subtotal = 0;
  for (const item of carrito) {
    items += item.cantidad;
    subtotal += item.valor * item.cantidad;
  }
  const impuesto = Math.round(subtotal * IVA);
  const total = subtotal + impuesto;

  return { subtotal, impuesto, total };
}

function checkout() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }

  const d = calcularTotal();
  const msg =
    `Resumen para ${cliente}\n` +
    `------------------------------\n` +
    `Subtotal: $${d.subtotal}\n` +
    `IVA (19%): $${d.impuesto}\n` +
    `TOTAL: $${d.total}\n\n` +
    `¿Confirmas la compra?`;

  const confirmar = confirm(msg);
  if (confirmar) {
    alert(`¡Gracias por tu compra, ${cliente}!`);
    console.log("Compra confirmada. Vaciando carrito...");
    carrito = [];
  } else {
    alert("Compra cancelada. Puedes seguir editando tu carrito.");
  }
  vermicarrito();
}

// --- Flujo principal ---
function iniciarSimulador() {
  console.clear();
  console.log("Tienda de Trajes de Baño");
  pedirnombrecliente();
  alert("Se mostrará el catálogo en la Consola.");
  mostrarcatalogo();

  let seguir = true;
  while (seguir) {
    const op = prompt(
      "Elige una opción:\n" +
      "1) Ver catálogo\n" +
      "2) Agregar al carrito\n" +
      "3) Eliminar del carrito\n" +
      "4) Ver carrito\n" +
      "5) Pagar (checkout)\n" +
      "0) Salir"
    );
    if (op === null) break;
    console.log("Elegiste opción:", op);

    switch (op) {
      case "1": mostrarcatalogo(); break;
      case "2": agregarAlCarrito(); break;
      case "3": eliminarDelCarrito(); break;
      case "4": vermicarrito(); break;
      case "5": checkout(); break;
      case "0": seguir = false; break;
      default: alert("Opción inválida.");
    }
  }
  alert("Gracias por visitar nuestra tienda. ¡Hasta la próxima!");

}