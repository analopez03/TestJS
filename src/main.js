document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("formTorneo");

    // Campos
    const jugadorBlancas = document.getElementById("jugadorBlancas");
    const jugadorNegras = document.getElementById("jugadorNegras");
    const email = document.getElementById("email");
    const colorRadios = document.getElementsByName("color");
    const resultado = document.getElementById("resultado");
    const fecha = document.getElementById("fecha");
    const comentario = document.getElementById("comentario");

    // Errores
    const errBlancas = document.getElementById("errBlancas");
    const errNegras = document.getElementById("errNegras");
    const errEmail = document.getElementById("errEmail");
    const errColor = document.getElementById("errColor");
    const errResultado = document.getElementById("errResultado");
    const errFecha = document.getElementById("errFecha");
    const errComentario = document.getElementById("errComentario");

    // Mensaje final
    const mensajeFinal = document.getElementById("mensajeFinal");

    // Expresiones regulares
    const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúñÑ ]{3,30}$/;
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexComentario = /^.{5,200}$/;

    /** Limpia todos los mensajes de error y mensaje final */
    function limpiarErrores() {
        errBlancas.textContent = "";
        errNegras.textContent = "";
        errEmail.textContent = "";
        errColor.textContent = "";
        errResultado.textContent = "";
        errFecha.textContent = "";
        errComentario.textContent = "";
        mensajeFinal.textContent = "";
    }

    /** Valida un campo con regex */
    function validarCampo(campo, regex, errorBox, msgError) {
        if (!regex.test(campo.value.trim())) {
            errorBox.textContent = msgError;
            return false;
        }
        errorBox.textContent = "";
        return true;
    }

    /** Devuelve el valor seleccionado de los radio buttons */
    function obtenerColorSeleccionado() {
        for (let radio of colorRadios) {
            if (radio.checked) return radio.value;
        }
        return "";
    }

    // Validación dinámica
    jugadorBlancas.addEventListener("input", () => validarCampo(jugadorBlancas, regexNombre, errBlancas, "Nombre no válido."));
    jugadorNegras.addEventListener("input", () => validarCampo(jugadorNegras, regexNombre, errNegras, "Nombre no válido."));
    email.addEventListener("input", () => validarCampo(email, regexEmail, errEmail, "Correo inválido."));
    comentario.addEventListener("input", () => validarCampo(comentario, regexComentario, errComentario, "Mínimo 5 caracteres."));

    for (let radio of colorRadios) {
        radio.addEventListener("change", () => {
            errColor.textContent = obtenerColorSeleccionado() === "" ? "Selecciona un color." : "";
        });
    }

    resultado.addEventListener("change", () => {
        errResultado.textContent = resultado.value === "" ? "Selecciona un resultado." : "";
    });

    /** Evento submit */
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        limpiarErrores();

        let valido = true;

        if (!validarCampo(jugadorBlancas, regexNombre, errBlancas, "Nombre no válido.")) valido = false;
        if (!validarCampo(jugadorNegras, regexNombre, errNegras, "Nombre no válido.")) valido = false;
        if (!validarCampo(email, regexEmail, errEmail, "Correo inválido.")) valido = false;
        if (!validarCampo(comentario, regexComentario, errComentario, "Mínimo 5 caracteres.")) valido = false;

        if (obtenerColorSeleccionado() === "") {
            errColor.textContent = "Selecciona un color.";
            valido = false;
        }

        if (resultado.value === "") {
            errResultado.textContent = "Selecciona un resultado.";
            valido = false;
        }

        if (fecha.value === "") {
            errFecha.textContent = "Selecciona una fecha.";
            valido = false;
        }

        if (!valido) return;

        // Guardar en localStorage
        const partida = {
            blancas: jugadorBlancas.value.trim(),
            negras: jugadorNegras.value.trim(),
            email: email.value.trim(),
            color: obtenerColorSeleccionado(),
            resultado: resultado.value,
            fecha: fecha.value,
            comentario: comentario.value.trim()
        };

        const partidasGuardadas = JSON.parse(localStorage.getItem("partidas")) || [];
        partidasGuardadas.push(partida);
        localStorage.setItem("partidas", JSON.stringify(partidasGuardadas));

        // Limpiar formulario
        form.reset();

        // Mensaje final
        mensajeFinal.textContent = "Partida guardada correctamente.";
        mensajeFinal.style.color = "green";
    });

});

