const productos = [
  { nombre: "Heladito de Leche", precio: 1, imagen: "heladito-leche.jpg" },
  { nombre: "Heladito de Chocolate", precio: 2, imagen: "heladito-chocolate.jpg" },
  { nombre: "Arroz con Leche", precio: 3, imagen: "arroz-leche.jpg" },
  { nombre: "Flan", precio: 3, imagen: "flan.jpg" },
  { nombre: "Budín", precio: 3, imagen: "Budin.jpg" },
  { nombre: "Gelatina", precio: 3, imagen: "gelatina.jpg" }
];

let carrito = [];

function mostrarProductos() {
  const contenedor = document.getElementById("productos");
  contenedor.innerHTML = "";
  productos.forEach((p, i) => {
    contenedor.innerHTML += `
      <div class="producto">
        <img src="${p.imagen}" alt="${p.nombre}" style="width:100%; height:140px; object-fit:cover; border-radius:12px;">
        <h3>${p.nombre}</h3>
        <p>${p.precio} Bs</p>
        <button onclick="agregarAlCarrito(${i})">Agregar 🛒</button>
      </div>
    `;
  });
}

function agregarAlCarrito(i) {
  carrito.push(productos[i]);
  mostrarCarrito();
  document.getElementById("carrito").scrollIntoView({ behavior: "smooth" });
}

function mostrarCarrito() {
  const lista = document.getElementById("lista-carrito");
  const totalSpan = document.getElementById("total");
  if (carrito.length === 0) {
    lista.innerHTML = "Tu carrito está vacío.";
    totalSpan.textContent = "0";
    return;
  }
  let total = 0;
  let html = "<ul>";
  carrito.forEach((p) => {
    total += p.precio;
    html += `<li>${p.nombre} - ${p.precio} Bs</li>`;
  });
  html += "</ul>";
  lista.innerHTML = html;
  totalSpan.textContent = total;
}

function vaciarCarrito() {
  carrito = [];
  mostrarCarrito();
}

function hacerPedido() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío, agrega algo dulce primero 💗");
    return;
  }
  let total = carrito.reduce((sum, p) => sum + p.precio, 0);
  let mensaje = "Hola Dulce Capricho, quiero pedir:%0A";
  carrito.forEach(p => { mensaje += `- ${p.nombre} - ${p.precio} Bs%0A`; });
  mensaje += `%0ATotal: ${total} Bs`;
  window.open("https://wa.me/59174767335?text=" + mensaje, "_blank");
}

mostrarProductos();
