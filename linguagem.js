function linguagemDosGatosECachorros(animal) {
    if(animal.toLowerCase() === 'cachorro') {
        return 'au au';
    }else if(animal.toLowerCase() === 'gato') {
        return 'miau';
    }else {
        return 'informe gato ou cachorro';
    }
}
