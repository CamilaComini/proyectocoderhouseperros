// Constantes y arrays
const perrosAdopcion = [];
const perrosPerdidos = [];

// Función principal (menú)
function menu() {
  let opcion;
  do {
    opcion = prompt(
      "Menú principal\n\n" +
      "1. Registrar perro en adopción\n" +
      "2. Registrar perro perdido\n" +
      "3. Ver listados\n" +
      "4. Salir"
    );

    if (opcion === "1") {
      registrarAdopcion();
    } else if (opcion === "2") {
      registrarPerdido();
    } else if (opcion === "3") {
      mostrarListados();
    } else if (opcion === "4") {
      alert("Gracias por usar la app.");
    } else {
      alert("Opción inválida, intente de nuevo.");
    }
  } while (opcion !== "4");
}

// Función: Registrar perro en adopción
function registrarAdopcion() {
  let nombre = prompt("Ingrese el nombre del perro:");
  let tamaño = prompt("Ingrese el tamaño (chico, mediano o grande):");
  let contacto = prompt("Ingrese un número de contacto:");

  let confirmar = confirm(`¿Desea registrar a ${nombre}?`);
  if (confirmar) {
    perrosAdopcion.push({ nombre, tamaño, contacto });
    alert("Perro en adopción registrado correctamente.");
    console.log("Nuevo perro en adopción:", { nombre, tamaño, contacto });
  } else {
    alert("Registro cancelado.");
  }
}

// Función: Registrar perro perdido
function registrarPerdido() {
  let color = prompt("Ingrese el color del perro:");
  let lugar = prompt("¿Dónde se perdió?");
  let contacto = prompt("Ingrese su número de contacto:");

  perrosPerdidos.push({ color, lugar, contacto });
  alert("Perro perdido registrado.");
  console.log("Nuevo perro perdido:", { color, lugar, contacto });
}

// Función: Mostrar listados
function mostrarListados() {
  let opcion = prompt("1. Ver adopciones\n2. Ver perdidos");

  if (opcion === "1") {
    if (perrosAdopcion.length === 0) {
      alert("No hay perros en adopción.");
    } else {
      let texto = "Perros en adopción:\n";
      for (let i = 0; i < perrosAdopcion.length; i++) {
        let p = perrosAdopcion[i];
        texto += `${i + 1}. ${p.nombre} - ${p.tamaño} - Contacto: ${p.contacto}\n`;
      }
      alert(texto);
      console.log("Listado de adopciones:", perrosAdopcion);
    }
  } else if (opcion === "2") {
    if (perrosPerdidos.length === 0) {
      alert("No hay perros perdidos registrados.");
    } else {
      let texto = "Perros perdidos:\n";
      for (let i = 0; i < perrosPerdidos.length; i++) {
        let p = perrosPerdidos[i];
        texto += `${i + 1}. ${p.color} - Lugar: ${p.lugar} - Contacto: ${p.contacto}\n`;
      }
      alert(texto);
      console.log("Listado de perdidos:", perrosPerdidos);
    }
  } else {
    alert("Opción inválida.");
  }
}


// Iniciar programa
menu();