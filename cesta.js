let cesta = [];

function agregarElemento() {
    const nombre = prompt("Introduce el nombre del producto:");
    if (nombre === null || nombre.trim() === "") {
        alert("Operación cancelada. El nombre no puede estar vacío.");
        return;
    }

    let precio;
    while (true) {
        precio = prompt(`Introduce el precio de "${nombre}":`);
        if (precio === null) {
            alert("Operación cancelada.");
            return;
        }
        if (!isNaN(precio) && Number(precio) > 0) {
            precio = Number(precio);
            break;
        } else {
            alert("Por favor, introduce un precio válido (un número mayor que cero).");
        }
    }

    cesta.push({ nombre: nombre, precio: precio });
    alert(`"${nombre}" ha sido añadido a la cesta.`);
}

function mostrarCesta() {
    if (cesta.length === 0) {
        alert("La cesta de la compra está vacía.");
        return;
    }

    let contenidoCesta = "Contenido de la cesta:\n\n";
    cesta.forEach((item, index) => {
        contenidoCesta += `${index + 1}. ${item.nombre} - $${item.precio.toFixed(2)}\n`;
    });

    alert(contenidoCesta);
}

function eliminarElemento() {
    if (cesta.length === 0) {
        alert("La cesta está vacía. No hay nada que eliminar.");
        return;
    }

    let listaParaEliminar = "Elige el número del elemento a eliminar:\n\n";
    cesta.forEach((item, index) => {
        listaParaEliminar += `${index + 1}. ${item.nombre} - $${item.precio.toFixed(2)}\n`;
    });

    let indice;
    while (true) {
        const seleccion = prompt(listaParaEliminar);
        if (seleccion === null) {
            alert("Operación cancelada.");
            return;
        }
        
        indice = parseInt(seleccion) - 1;

        if (!isNaN(indice) && indice >= 0 && indice < cesta.length) {
            break;
        } else {
            alert("Selección no válida. Por favor, introduce un número de la lista.");
        }
    }

    const itemEliminado = cesta.splice(indice, 1);
    alert(`"${itemEliminado[0].nombre}" ha sido eliminado de la cesta.`);
}

function calcularTotal() {
    if (cesta.length === 0) {
        alert("La cesta está vacía. El total es $0.00.");
        return;
    }

    const total = cesta.reduce((acumulador, item) => acumulador + item.precio, 0);
    alert(`El total de la compra es: $${total.toFixed(2)}`);
}

function iniciarSimulador() {
    let continuar = true;

    while (continuar) {
        const menu = `
        Selecciona una opción:
        1. AGREGAR un nuevo elemento
        2. MOSTRAR el contenido de la cesta
        3. ELIMINAR un elemento
        4. CALCULAR el total de la compra
        5. RENUNCIAR
        `;

        const opcion = prompt(menu);

        switch (opcion) {
            case '1':
                agregarElemento();
                break;
            case '2':
                mostrarCesta();
                break;
            case '3':
                eliminarElemento();
                break;
            case '4':
                calcularTotal();
                break;
            case '5':
                continuar = false;
                alert("¡Gracias por usar el simulador! Adiós.");
                break;
            case null:
                continuar = false;
                alert("Has salido del programa. ¡Vuelve pronto!");
                break;
            default:
                alert("Opción no válida. Por favor, elige un número del 1 al 5.");
                break;
        }
    }
}