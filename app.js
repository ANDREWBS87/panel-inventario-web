const productos = [
  { nombre: "Teclado", precio: 25, stock: 10 },
  { nombre: "Mouse", precio: 15, stock: 5 },
  { nombre: "Monitor", precio: 180, stock: 2 }
];
// 1. Atrapamos los elementos del HTML
const listaHTML = document.querySelector("#lista");
const btnPocoStock = document.querySelector("#btn-poco-stock");
const btnTodos = document.querySelector("#btn-todos");



// 3. Mostramos todos apenas abre la página
function mostrarProductos(arregloADibujar) {
    listaHTML.innerHTML = "";

    arregloADibujar.forEach((item, index) => {
        const li = document.createElement("li");
        li.classList.add("tarjeta-producto");

        li.innerHTML = `
      <span><strong>${item.nombre}</strong> - Precio: $${item.precio} - Stock: ${item.stock}</span>
      <div>
        <button onclick="cambiarStock(${index}, 1)">+1</button>
        <button onclick="cambiarStock(${index}, -1)">-1</button>
        <button onclick="eliminarProducto(${index})">Eliminar</button>
      </div>
    `;
    listaHTML.appendChild(li);
    });
}
// Mostrar todo apenas abra la página
mostrarProductos(productos);
// 4. AQUÍ VA EL FILTER: cuando hacen clic en "Ver poco stock"

btnPocoStock.addEventListener("click" , () =>{
    const filtrados = productos.filter((item) => item.stock < 6);
    mostrarProductos(filtrados);
});

// 5. Cuando hacen clic en "Ver todos"
btnTodos.addEventListener("click" , () =>{
    mostrarProductos(productos);
});

//6. CREATE: Agregar un producto nuevo desde el formulario (SE AGREGA DEBAJO)
const formProducto = document.querySelector("#form-producto");

formProducto.addEventListener("submit", (evento) => {
 evento.preventDefault();

const nombre = document.querySelector("#input-nombre").value;
const precio = Number(document.querySelector("#input-precio").value);
const stock = Number(document.querySelector("#input-stock").value);

const nuevoProducto = {nombre, precio, stock};
productos.push(nuevoProducto);

mostrarProductos(productos);
formProducto.reset();

});

// 7. UPDATE: Sumar o restar stock de un producto específico
 function cambiarStock(indice, cambio) {
    if (productos[indice].stock + cambio >= 0){
        productos[indice].stock += cambio;
        mostrarProductos(productos);
    }
 }

 // 8. DELETE: Eliminar un producto del arreglo usando su posición
 function eliminarProducto(indice){
    productos.splice(indice, 1);
    mostrarProductos(productos);
 }
