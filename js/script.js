const botones = document.querySelectorAll(".agregar")
const contador = document.getElementById("contador")

function actualizarContador(){

let carrito = JSON.parse(localStorage.getItem("carrito")) || []

if(contador){
contador.textContent = carrito.length
}

}

botones.forEach(boton => {

boton.addEventListener("click", () => {

const nombre = boton.dataset.nombre
const precio = boton.dataset.precio

const producto = {
nombre:nombre,
precio:precio
}

let carrito = JSON.parse(localStorage.getItem("carrito")) || []

carrito.push(producto)

localStorage.setItem("carrito", JSON.stringify(carrito))

actualizarContador()

})

})

actualizarContador()