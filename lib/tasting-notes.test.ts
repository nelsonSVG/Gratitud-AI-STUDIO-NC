import assert from 'node:assert/strict';
import test from 'node:test';
import { parseTastingNotes } from './tasting-notes';

test('asigna icono a las notas que tienen dibujo propio', () => {
  const notes = parseTastingNotes('Cuerpo cremoso, Cereza, Uva, Chocolate');
  assert.deepEqual(notes.map(note => note.label), ['Cuerpo cremoso', 'Cereza', 'Uva', 'Chocolate']);
  assert.deepEqual(notes.map(note => note.slug), ['note-creamy-body', 'note-cherry', 'note-grape', 'note-chocolate']);
});

test('distingue familias de frutos', () => {
  const notes = parseTastingNotes('Red fruits, fresa, mora, raspberry, uva');
  assert.deepEqual(notes.map(note => note.slug), [
    'note-red-fruits',
    'note-strawberry',
    'note-blackberry',
    'note-raspberry',
    'note-grape',
  ]);
});

test('sandía y maracuyá tienen icono propio, no uno prestado', () => {
  const notes = parseTastingNotes('Watermelon, passion fruit');
  assert.deepEqual(notes.map(note => note.slug), ['note-watermelon', 'note-passion-fruit']);
});

test('cítricos, flores y especias se separan', () => {
  const notes = parseTastingNotes('orange, flor de jamaica, cardamom, saffron, chile');
  assert.deepEqual(notes.map(note => note.slug), [
    'note-orange',
    'note-hibiscus',
    'note-cardamom',
    'note-saffron',
    'note-chile',
  ]);
});

test('coconut lemonade no se confunde con limón ni con coco suelto', () => {
  const notes = parseTastingNotes('Coconut Lemonade');
  assert.equal(notes[0].slug, 'note-coconut');
});

test('una nota sin dibujo se muestra sin icono, nunca con uno equivocado', () => {
  const notes = parseTastingNotes('Fermentación láctica');
  assert.equal(notes[0].slug, undefined);
});

test('separa notas compuestas con guion y quita repetidas', () => {
  const notes = parseTastingNotes('Cherry - Orange, , uva, Uva', 3);
  assert.deepEqual(notes.map(note => note.label), ['Cherry', 'Orange', 'uva']);
});

test('cuerpo sedoso y brillante tienen icono propio', () => {
  const notes = parseTastingNotes('Cuerpo sedoso, cuerpo brillante');
  assert.deepEqual(notes.map(note => note.slug), ['note-silky-body', 'note-bright-body']);
});

test('una cadena vacía no produce badges', () => {
  assert.deepEqual(parseTastingNotes('   '), []);
});
