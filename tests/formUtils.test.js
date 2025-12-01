const { validarCampoValor, obtenerColorSeleccionado } = require('./formUtils');

describe('validarCampoValor', () => {
    const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúñÑ ]{3,30}$/;
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    test('valida nombres correctos', () => {
        expect(validarCampoValor("Juan Pérez", regexNombre)).toBe(true);
    });

    test('rechaza nombres demasiado cortos o con números', () => {
        expect(validarCampoValor("Jo", regexNombre)).toBe(false);
        expect(validarCampoValor("Juan123", regexNombre)).toBe(false);
    });

    test('valida emails correctos', () => {
        expect(validarCampoValor("usuario@mail.com", regexEmail)).toBe(true);
    });

    test('rechaza emails incorrectos', () => {
        expect(validarCampoValor("usuario@mail"), "usuario@.com").toBeFalsy;
    });
});

describe('obtenerColorSeleccionado', () => {
    test('devuelve el valor seleccionado', () => {
        const radios = [
            { checked: false, value: 'blancas' },
            { checked: true, value: 'negras' }
        ];
        expect(obtenerColorSeleccionado(radios)).toBe('negras');
    });

    test('devuelve vacío si ninguno está seleccionado', () => {
        const radios = [
            { checked: false, value: 'blancas' },
            { checked: false, value: 'negras' }
        ];
        expect(obtenerColorSeleccionado(radios)).toBe('');
    });
});
