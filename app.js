// Lista para guardar los nombres
let amigos = [];

// Función para añadir un amigo
function agregarAmigo() {
    let input = document.getElementById("amigo");
    let nombre = input.value.trim();

    // Validar si el campo está vacío
    if (nombre === "") {
        alert("⚠️ Por favor, ingresa un nombre válido.");
        return;
    }

    // Agregar el nombre al array
    amigos.push(nombre);

    // Limpiar campo de entrada
    input.value = "";

    // Actualizar lista visual
    mostrarLista();
}

// Función para mostrar la lista en el HTML
function mostrarLista() {
    let lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; // Limpia antes de agregar

    amigos.forEach(nombre => {
        let li = document.createElement("li");
        li.textContent = nombre;
        lista.appendChild(li);
    });
}

// Función para sortear un amigo secreto
function sortearAmigo() {
    let resultado = document.getElementById("resultado");

    // Validar si hay amigos en la lista
    if (amigos.length === 0) {
        alert("⚠️ La lista está vacía. Agrega al menos un nombre.");
        return;
    }

    // Elegir un nombre aleatorio
    let indice = Math.floor(Math.random() * amigos.length);
    let amigoElegido = amigos[indice];

    // Mostrar resultado
    resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoElegido}</strong></li>`;
}
