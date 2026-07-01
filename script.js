function actualizarContador() {
  const anioGolpe = 1976;
  const fechaGolpe = new Date(anioGolpe, 2, 24); // 24 de marzo de 1976
  const hoy = new Date();

  let anios = hoy.getFullYear() - fechaGolpe.getFullYear();

  // Si todavía no pasó el 24 de marzo de este año, restamos uno
  const yaPasoAniversario =
    hoy.getMonth() > fechaGolpe.getMonth() ||
    (hoy.getMonth() === fechaGolpe.getMonth() && hoy.getDate() >= fechaGolpe.getDate());

  if (!yaPasoAniversario) {
    anios--;
  }

  const contadorTexto = document.getElementById("contador-texto");
  contadorTexto.textContent = `Van ${anios} años de Memoria, Verdad y Justicia`;
}

const testimonios = [
  {
    nombre: "Estela",
    anio: "1977",
    texto: "Empecé a caminar la Plaza buscando a mi hija, sin saber que esa marcha se convertiría en un símbolo de lucha para todo el país."
  },
  {
    nombre: "Julio",
    anio: "1978",
    texto: "Estuve detenido en un centro clandestino. Sobreviví para poder contarlo, para que la memoria no se pierda."
  },
  {
    nombre: "Marta",
    anio: "1980",
    texto: "Mi hermano fue uno de los desaparecidos. Durante años no supimos nada, hasta que la verdad empezó a salir a la luz."
  },
  {
    nombre: "Ricardo",
    anio: "1985",
    texto: "Participé como testigo en el Juicio a las Juntas. Fue la primera vez que sentí que la justicia era posible."
  },
  {
    nombre: "Silvia",
    anio: "2005",
    texto: "Recuperar la identidad después de tantos años fue devolverme una parte de mi historia que me habían robado."
  },
  {
    nombre: "Horacio",
    anio: "2015",
    texto: "Como hijo de desaparecidos, crecí con preguntas. La memoria colectiva me ayudó a encontrar respuestas."
  }
];

function renderTestimonios(lista) {
  const contenedor = document.getElementById("lista-testimonios");
  contenedor.innerHTML = "";

  if (lista.length === 0) {
    contenedor.innerHTML = `<p class="col-12 text-center text-muted fst-italic">No se encontraron testimonios para esa búsqueda.</p>`;
    return;
  }

  lista.forEach((t) => {
    const columna = document.createElement("div");
    columna.className = "col-md-6";
    columna.innerHTML = `
      <div class="testimonio-card bg-white rounded shadow-sm p-3">
        <h3>${t.nombre}</h3>
        <span class="testimonio-anio d-block mb-2">${t.anio}</span>
        <p class="mb-0">${t.texto}</p>
      </div>
    `;
    contenedor.appendChild(columna);
  });
}

function inicializarBuscador() {
  renderTestimonios(testimonios);

  const input = document.getElementById("buscador");
  input.addEventListener("input", () => {
    const consulta = input.value.trim().toLowerCase();

    const filtrados = testimonios.filter((t) => {
      return (
        t.nombre.toLowerCase().includes(consulta) ||
        t.texto.toLowerCase().includes(consulta) ||
        t.anio.includes(consulta)
      );
    });

    renderTestimonios(filtrados);
  });
}

function inicializarGeneradorTarjeta() {
  const boton = document.getElementById("btn-generar-tarjeta");
  const resultado = document.getElementById("tarjeta-resultado");

  boton.addEventListener("click", () => {
    const nombre = document.getElementById("input-nombre").value.trim();
    const mensaje = document.getElementById("input-mensaje").value.trim();

    const mensajeFinal = mensaje !== "" ? mensaje : "Memoria, Verdad y Justicia";
    const nombreFinal = nombre !== "" ? `— ${nombre}` : "— Anónimo";
    const fechaHoy = new Date().toLocaleDateString("es-AR");

    resultado.innerHTML = `
      <div class="tarjeta-generada">
        <p class="tarjeta-titulo">50 años · Memoria Activa</p>
        <p class="tarjeta-mensaje">"${mensajeFinal}"</p>
        <p class="tarjeta-nombre">${nombreFinal}</p>
        <p class="tarjeta-fecha">${fechaHoy}</p>
      </div>
    `;
  });
}


function inicializarFormulario() {
  const form = document.getElementById("form-adhesion");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", (evento) => {
    evento.preventDefault();

    let esValido = true;

    // Validar nombre
    const nombreInput = document.getElementById("nombre");
    const errorNombre = document.getElementById("error-nombre");
    if (nombreInput.value.trim().length < 3) {
      errorNombre.textContent = "El nombre debe tener al menos 3 caracteres.";
      nombreInput.classList.add("invalido");
      esValido = false;
    } else {
      errorNombre.textContent = "";
      nombreInput.classList.remove("invalido");
    }

    const emailInput = document.getElementById("email");
    const errorEmail = document.getElementById("error-email");
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(emailInput.value.trim())) {
      errorEmail.textContent = "Ingresá un correo electrónico válido.";
      emailInput.classList.add("invalido");
      esValido = false;
    } else {
      errorEmail.textContent = "";
      emailInput.classList.remove("invalido");
    }

    if (esValido) {
      status.textContent = "¡Gracias por sumarte! Tu adhesión fue registrada.";
      status.className = "form-status exito";
      form.reset();
    } else {
      status.textContent = "Revisá los campos marcados antes de enviar.";
      status.className = "form-status error";
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  actualizarContador();
  inicializarBuscador();
  inicializarGeneradorTarjeta();
  inicializarFormulario();
});
