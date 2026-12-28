const TELEFONO_WHATSAPP = "5491164496763"; // Reemplazá con tu número

const inflables = [
  {
    nombre: "Mega Tobogán Selva",
    categoria: "tobogan",
    medidas: "7m largo x 4m ancho x 5m alto",
    precio: 85000,
    imagen: "./assets/camara/Inflables/images (1).jpg"
  },
  {
    nombre: "Castillo Medieval Gigante",
    categoria: "castillo",
    medidas: "5m largo x 5m ancho x 4m alto",
    precio: 65000,
    imagen: "./assets/camara/Inflables/images (2).jpg"
  },
  {
    nombre: "Deslizador Acuático Extremo",
    categoria: "acuatico",
    medidas: "10m largo x 3.5m ancho x 3m alto",
    precio: 95000,
    imagen: "./assets/camara/Inflables/images (3).jpg"
  },
  {
    nombre: "Mega Tobogán Selva",
    categoria: "tobogan",
    medidas: "7m largo x 4m ancho x 5m alto",
    precio: 85000,
    imagen: "./assets/camara/Inflables/images (4).jpg"
  },
  {
    nombre: "Castillo Medieval Gigante",
    categoria: "castillo",
    medidas: "5m largo x 5m ancho x 4m alto",
    precio: 65000,
    imagen: "./assets/camara/Inflables/images (5).jpg"
  },
  {
    nombre: "Deslizador Acuático Extremo",
    categoria: "acuatico",
    medidas: "10m largo x 3.5m ancho x 3m alto",
    precio: 95000,
    imagen: "./assets/camara/Inflables/images (6).jpg"
  },
  {
    nombre: "Mega Tobogán Selva",
    categoria: "tobogan",
    medidas: "7m largo x 4m ancho x 5m alto",
    precio: 85000,
    imagen: "./assets/camara/Inflables/images (7).jpg"
  },
  {
    nombre: "Castillo Medieval Gigante",
    categoria: "castillo",
    medidas: "5m largo x 5m ancho x 4m alto",
    precio: 65000,
    imagen: "./assets/camara/Inflables/images (8).jpg"
  },
  {
    nombre: "Deslizador Acuático Extremo",
    categoria: "acuatico",
    medidas: "10m largo x 3.5m ancho x 3m alto",
    precio: 95000,
    imagen: "./assets/camara/Inflables/images (9).jpg"
  },
  {
    nombre: "Mega Tobogán Selva",
    categoria: "tobogan",
    medidas: "7m largo x 4m ancho x 5m alto",
    precio: 85000,
    imagen: "./assets/camara/Inflables/images (10).jpg"
  },
  {
    nombre: "Castillo Medieval Gigante",
    categoria: "castillo",
    medidas: "5m largo x 5m ancho x 4m alto",
    precio: 65000,
    imagen: "./assets/camara/Inflables/images (11).jpg"
  },
  {
    nombre: "Deslizador Acuático Extremo",
    categoria: "acuatico",
    medidas: "10m largo x 3.5m ancho x 3m alto",
    precio: 95000,
    imagen: "./assets/camara/Inflables/images (12).jpg"
  }
];

const contenedorCatalogo = document.getElementById("catalogo");
const botonesFiltro = document.querySelectorAll("#filtros button");

// Crear el visor modal en el documento automáticamente
const modal = document.createElement("div");
modal.className = "modal-visor";
modal.innerHTML = `
    <span class="cerrar-modal">&times;</span>
    <img class="modal-contenido" id="img-ampliada" alt="Vista previa">
  `;
document.body.appendChild(modal);

const imgAmpliada = document.getElementById("img-ampliada");
const btnCerrarModal = modal.querySelector(".cerrar-modal");

function abrirVisor(src, alt) {
  imgAmpliada.src = src;
  imgAmpliada.alt = alt;
  modal.classList.add("abierto");
}

btnCerrarModal.addEventListener("click", () => modal.classList.remove("abierto"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.remove("abierto");
});

function renderizarCatalogo(categoria = "todos") {
  contenedorCatalogo.innerHTML = "";

  const filtrados = categoria === "todos"
    ? inflables
    : inflables.filter(item => item.categoria === categoria);

  filtrados.forEach((item, index) => {
    const mensaje = encodeURIComponent(
      `¡Hola! Quiero consultar disponibilidad para el inflable "${item.nombre}" (${item.medidas}).`
    );

    const card = document.createElement("article");
    card.className = "card";
    // Efecto cascada: cada tarjeta espera unos milisegundos más que la anterior
    card.style.animationDelay = `${index * 0.06}s`;

    card.innerHTML = `
        <div class="img-wrapper" title="Clic para ampliar">
          <img src="${item.imagen}" alt="${item.nombre}" loading="lazy">
        </div>
        <div class="card-body">
          <div>
            <h3>${item.nombre}</h3>
            <p><strong>Medidas:</strong> ${item.medidas}</p>
          </div>
          <div>
            <div class="precio">$${item.precio.toLocaleString("es-AR")} / día</div>
            <a class="btn-wsp" href="https://wa.me{TELEFONO_WHATSAPP}?text=${mensaje}" target="_blank" rel="noopener">
              Consultar por WhatsApp
            </a>
          </div>
        </div>
      `;

    // Activar el visor al hacer clic en la imagen
    card.querySelector(".img-wrapper").addEventListener("click", () => {
      abrirVisor(item.imagen, item.nombre);
    });

    contenedorCatalogo.appendChild(card);

    // Disparar la animación de rebote
    requestAnimationFrame(() => {
      card.classList.add("visible");
    });
  });
}

botonesFiltro.forEach(btn => {
  btn.addEventListener("click", () => {
    botonesFiltro.forEach(b => b.classList.remove("activo"));
    btn.classList.add("activo");
    renderizarCatalogo(btn.dataset.cat);
  });
});

renderizarCatalogo();
