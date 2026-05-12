// 1. Crear array inicial
let productos = ["Mouse", "Teclado", "Monitor", "Audifonos"];


// 2. Mostrar inventario
function mostrarInventario() {
    for (let i = 0; i < productos.length; i++) {
        console.log(productos[i]);
    }
}


// 3. Agregar producto
function agregarProducto(producto) {
    productos.push(producto);
    console.log("Producto agregado:", producto);
}


// 4. Eliminar último producto
function eliminarUltimoProducto() {
    let eliminado = productos.pop();
    console.log("Producto eliminado:", eliminado);
}


// 5. Reemplazar producto
function reemplazarProducto(indice, nuevoProducto) {
    productos.splice(indice, 1, nuevoProducto);
    console.log("Producto reemplazado en índice", indice);
}


// 6. Buscar producto
function buscarProducto(nombre) {
    let indice = productos.indexOf(nombre);

    if (indice !== -1) {
        console.log("Producto encontrado en índice:", indice);
    } else {
        console.log("Ese producto no existe ❌");
    }
}


// 7. Ordenar inventario
function ordenarInventario() {
    productos.sort();
    console.log("Inventario ordenado");
}


// 8. Mostrar cantidad
function mostrarCantidad() {
    console.log("Cantidad total de productos:", productos.length);
}



///  (PRUEBA)
console.log("Inventario inicial:");
mostrarInventario();

agregarProducto("PC");
agregarProducto("Cable");

eliminarUltimoProducto();

reemplazarProducto(1, "Laptop");

buscarProducto("Mouse");

ordenarInventario();

console.log("Inventario final:");
mostrarInventario();

mostrarCantidad();