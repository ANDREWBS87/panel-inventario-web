const productos = [
  { nombre: "Teclado", precio: 25, stock: 10 },
  { nombre: "Mouse", precio: 15, stock: 5 },
  { nombre: "Monitor", precio: 180, stock: 2 }
];
// 1. Atrapamos los elementos del HTML
const listaHTML = document.querySelector("#lista");
const btnPocoStock = document.querySelector("#btn-poco-stock");
const btnTodos = document.querySelector("#btn-todos");

// 2. Creamos una función reutilizable para dibujar cualquier lista que le pasemos
function mostrarProductos(arregloADibujar){
    listaHTML.innerHTML = "";

    arregloADibujar.forEach((item) => {
        const li = document.createElement("li");
        li.textContent = `${item.nombre} - precio: $${item.precio} - stock: ${item.stock}`;
        li.classList.add("tarjeta-producto");
        listaHTML.appendChild(li);

    });
}

// 3. Mostramos todos apenas abre la página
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