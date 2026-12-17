
export function tarif(zone, poidsG) {
    if (zone !== 'local' && zone !== 'interville') {
        throw new RangeError('Zone inconnue');
    }

    if (!Number.isInteger(poidsG) || poidsG < 1 || poidsG > 5000) {
        throw new RangeError('Poids hors limites');
    }

    const petitColis = poidsG <= 1000;

    if (zone === 'local') {
        return petitColis ? 1000 : 1500;
    }

    return petitColis ? 2000 : 3000;
}
