// formUtils.js

//Valida un campo con regex
function validarCampoValor(valor, regex) {
    return regex.test(valor.trim());
}

//Devuelve el valor seleccionado de un array de radios simulados
function obtenerColorSeleccionado(radios) {
    for (let radio of radios) {
        if (radio.checked) return radio.value;
    }
    return "";
}

module.exports = { validarCampoValor, obtenerColorSeleccionado };
