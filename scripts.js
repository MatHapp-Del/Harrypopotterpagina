// ===== FUNCIONES PARA GUARDAR =====
function guardarEnStorage(clave, valor) {
    localStorage.setItem(clave, JSON.stringify(valor));
}

function leerDeStorage(clave, defecto) {
    const dato = localStorage.getItem(clave);
    return dato ? JSON.parse(dato) : defecto;
}


// ===== MODO OSCURO =====
function cambiarModo() {
    document.body.classList.toggle("oscuro");

    const boton = document.querySelector("header button");

    if (document.body.classList.contains("oscuro")) {
        boton.textContent = "Lumos";
    } else {
        boton.textContent = "Knox";
    }
}


// ===== SALUDO =====
const hora = new Date().getHours();
const saludo = document.createElement("p");

if (hora < 12) {
    saludo.textContent = "Buenos días, Potterhead, bienvenido a mi pagina de APE sobre Harry Potter";
} else if (hora < 19) {
    saludo.textContent = "Buenas tardes, Potterhead, bienvenido a mi pagina de APE sobre Harry Potter";
} else {
    saludo.textContent = "Buenas noches, Potterhead, bienvenido a mi pagina de APE sobre Harry Potter";
}

document.querySelector("header").appendChild(saludo);


// ===== RESALTAR SECCIONES =====
const secciones = document.querySelectorAll("section");

for (let i = 0; i < secciones.length; i++) {

    secciones[i].onclick = function (e) {
        // si hago click en un input no se resalta
        if (e.target.matches("input, textarea")) return;
        this.classList.toggle("seleccionada");
    };

}


// ===== CONTADORES SI / NO =====
function sumarSi(boton) {

    const contador = boton.nextElementSibling;

    contador.textContent = Number(contador.textContent) + 1;

}

function sumarNo(boton) {

    const contador = boton.nextElementSibling;

    contador.textContent = Number(contador.textContent) + 1;

}


// ===== FECHA Y HORA =====
function actualizarFecha() {

    const ahora = new Date();

    const fecha = ahora.toLocaleDateString("es-ES");
    const hora = ahora.toLocaleTimeString("es-ES");

    document.querySelector("footer time").textContent = fecha + " - " + hora;

}

actualizarFecha();

setInterval(actualizarFecha, 1000);


// ===== AJAX: FORMULARIO CON PHP =====
const form = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const mensaje = document.getElementById("mensaje");
const errores = document.getElementById("errores");

form.onsubmit = async function (e) {
    e.preventDefault();

    errores.className = "";
    errores.textContent = "Enviando...";

    // saco las marcas rojas de antes
    nombre.classList.remove("error");
    correo.classList.remove("error");
    mensaje.classList.remove("error");

    try {
        const respuesta = await fetch("php/procesar.php", {
            method: "POST",
            body: new FormData(form)
        });
        const datos = await respuesta.json();

        if (datos.ok) {
            errores.className = "ok";
            errores.textContent = datos.mensaje;
            form.reset();
        } else {
            // el servidor manda un error por cada campo malo
            let texto = "";
            for (const campo in datos.errores) {
                texto += datos.errores[campo] + "<br>";
                document.getElementById(campo).classList.add("error");
            }
            errores.className = "mal";
            errores.innerHTML = texto;
        }
    } catch (error) {
        errores.className = "mal";
        errores.textContent = "No se pudo conectar con el servidor.";
    }
};

// al escribir se saca la marca roja
form.oninput = function (e) {
    e.target.classList.remove("error");
};


// ===== LISTA DINÁMICA =====
const lista = document.getElementById("items");
const items = leerDeStorage("items", []);

function crearItem(texto) {
    const li = document.createElement("li");
    li.textContent = texto + " ";

    const borrar = document.createElement("button");
    borrar.textContent = "✕";

    borrar.onclick = function () {
        li.remove();
        items.splice(items.indexOf(texto), 1);
        guardarEnStorage("items", items);
    };

    li.append(borrar);
    lista.append(li);
}

// al cargar la página se arma la lista con lo guardado
for (let i = 0; i < items.length; i++) {
    crearItem(items[i]);
}

document.getElementById("agregar").onclick = function () {
    const input = document.getElementById("nuevoItem");
    const texto = input.value.trim();

    if (texto === "") return;

    items.push(texto);
    guardarEnStorage("items", items);
    crearItem(texto);
    input.value = "";
};


// ===== BUSCADOR =====
// saca mayúsculas y acentos
function normalizar(texto) {
    return texto.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

document.getElementById("buscar").oninput = function () {
    const busqueda = normalizar(this.value);
    const lugares = document.querySelectorAll("#lugares article");
    let encontrados = 0;

    for (let i = 0; i < lugares.length; i++) {
        const titulo = normalizar(lugares[i].querySelector("h3").textContent);
        const coincide = titulo.includes(busqueda);

        lugares[i].hidden = !coincide;

        if (coincide) encontrados++;
    }

    document.getElementById("sinResultados").hidden = encontrados > 0;
};


// ===== API DE HECHIZOS =====
const estado = document.getElementById("estado");
const listaHechizos = document.getElementById("listaHechizos");

async function cargarHechizos() {
    estado.textContent = "Cargando…";
    listaHechizos.innerHTML = "";

    try {
        const respuesta = await fetch("https://potterapi-fedeperin.vercel.app/es/spells");

        if (!respuesta.ok) {
            throw new Error("Error " + respuesta.status);
        }

        const datos = await respuesta.json();

        // mezclo y me quedo con 3
        const tres = datos.sort(() => Math.random() - 0.5).slice(0, 3);

        for (let i = 0; i < tres.length; i++) {
            const li = document.createElement("li");
            li.textContent = tres[i].spell + ": " + tres[i].use;
            listaHechizos.append(li);
        }

        estado.textContent = "";
    } catch (error) {
        estado.textContent = "No se pudieron cargar los hechizos. Intentá de nuevo.";
    }
}

document.getElementById("recargar").onclick = cargarHechizos;

cargarHechizos();


// ===== AJAX: DATOS CURIOSOS DESDE PHP =====
const dato = document.getElementById("dato");

document.getElementById("muggles").onclick = async function () {
    dato.className = "";
    dato.textContent = "Cargando…";

    try {
        const respuesta = await fetch("php/dato.php");

        if (!respuesta.ok) {
            throw new Error("Error " + respuesta.status);
        }

        const datos = await respuesta.json();
        dato.textContent = datos.dato;
    } catch (error) {
        dato.className = "mal";
        dato.textContent = "No se pudo cargar el dato. Intentá de nuevo.";
    }
};


// ===== VOLVER ARRIBA =====
const arriba = document.getElementById("arriba");

window.onscroll = function () {
    arriba.hidden = window.scrollY <= 300;
};

arriba.onclick = function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
};
