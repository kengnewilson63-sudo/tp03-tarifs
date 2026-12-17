import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tarif } from '../src/tarif.js';

test('Tarif local pour 1000 g', () => {
    assert.equal(tarif('local', 1000), 1000);
});

test('Tarif local pour 1001 g', () => {
    assert.equal(tarif('local', 1001), 1500);
});

test('Tarif interville pour 1 g', () => {
    assert.equal(tarif('interville', 1), 2000);
});

test('Tarif interville pour 5000 g', () => {
    assert.equal(tarif('interville', 5000), 3000);
});

test('Une zone inconnue doit provoquer une erreur', () => {
    assert.throws(() => tarif('international', 500), RangeError);
});

test('Un poids inférieur à 1 g doit provoquer une erreur', () => {
    assert.throws(() => tarif('local', 0), RangeError);
});

test('Un poids supérieur à 5000 g doit provoquer une erreur', () => {
    assert.throws(() => tarif('local', 5001), RangeError);
});

test('Un poids décimal doit provoquer une erreur', () => {
    assert.throws(() => tarif('local', 500.5), RangeError);
});