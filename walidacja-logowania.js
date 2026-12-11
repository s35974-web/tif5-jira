// KAN-2: puste haslo nie moze trafic do serwera
const czyHasloPoprawne = (haslo) => typeof haslo === 'string' && haslo.trim().length > 0;
module.exports = czyHasloPoprawne;
