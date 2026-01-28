/*
● Ejercicio 3: Gestión Compleja de Arrays
A partir del siguiente array de productos, escriba la función 
‘gestionarProductos’ que realice las siguientes tareas:
1. Añada un nuevo producto al array.
2. Elimine el último producto del array.
3. Encuentre el índice de un producto específico.
 En este punto pueden usar forEach o investigar el método “fi ndIndex()”
https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fi ndIndex

*/


let productos = [
    { nombre: "Leche", precio: 40 },
    { nombre: "Pan", precio: 35 },
    { nombre: "Yogur", precio: 55 },
    { nombre: "Queso", precio: 70 }
]

function gestionarProductos(productos) {
    
   productos.push({ nombre: "Huevos", precio: 60 })
    
   productos.pop()

   let indicePan = productos.findIndex(producto => producto.nombre === "Pan")

   let existePrecioMayor50 = productos.some(producto => producto.precio > 50)

    let nombresProductos = productos.map(producto => producto.nombre).join(", ")

    console.log("Índice del Pan:", indicePan)
    console.log("¿Hay precio mayor a 50?:", existePrecioMayor50)
    console.log("Lista de productos:", nombresProductos)
}

gestionarProductos(productos)