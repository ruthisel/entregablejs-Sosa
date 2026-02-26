// 1. DECLARACIÓN DE DATOS (Variables, Constantes y Arrays)
const IVA = 1.21;
const productos = [
    "Agitador (LG/Electrolux)", 
    "Amortiguadores (Juego x4)", 
    "Blocapuerta / Seguro", 
    "Base de canasto grande", 
    "Bimetal sensor No Frost"
];
const precios = [13000, 57000, 27900, 24400, 6460];
let carrito = [];
let total = 0;

// 2. FUNCIONES DE INTERACCIÓN Y PROCESAMIENTO 

// Función para mostrar el menú (Entrada de datos) 
function mostrarCatalogo() {
    let menu = "REPUESTOS LAVARROPAS - Seleccione para agregar:\n";
    for (let i = 0; i < productos.length; i++) {
        menu += (i + 1) + ". " + productos[i] + " - $" + precios[i] + "\n";
    }
    menu += "0. Finalizar pedido";
    return parseInt(prompt(menu));
}

// Función para procesar el precio con IVA (Procesamiento)
function sumarAlTotal(precioBase) {
    return precioBase * IVA;
}

// Función para mostrar el cierre (Salida de datos) 
    console.log("--- RESUMEN DE PEDIDO ---");
    console.log("Repuestos: " + carrito.join(" | "));
    console.log("Total Final (IVA incl.): $" + total.toFixed(2));
    alert("Pedido registrado con éxito.\nTotal a abonar: $" + total.toFixed(2) + "\nRevise la consola para el detalle.");


// 3. LÓGICA DEL SIMULADOR (Ciclos y Condicionales) 

let seleccion;

while (seleccion !== 0) {
    seleccion = mostrarCatalogo();

    if (seleccion > 0 && seleccion <= productos.length) {
        let indice = seleccion - 1;
        
        // Procesamiento y actualización de estado
        let precioFinal = sumarAlTotal(precios[indice]);
        carrito.push(productos[indice]);
        total += precioFinal;

        console.log("Añadido: " + productos[indice] + " (Subtotal: $" + total.toFixed(2) + ")");
    } else if (seleccion !== 0) {
        alert("Opción inválida. Por favor, elija un número del catálogo.");
    }
}

// funciones de salida 
if (carrito.length > 0) {
    finalizarCompra();
} else {
    alert("No se realizaron selecciones.");
}