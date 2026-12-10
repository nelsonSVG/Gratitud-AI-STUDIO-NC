import test from 'node:test';
import assert from 'node:assert/strict';
import { escalationReply, scriptedReply } from './assistant-script';

test('Gracia responde por el Kit Navidad con precio, enlace y aclaración de la taza', () => {
  const reply = scriptedReply('gratitud', '¿Qué incluye el Kit Navidad?');
  assert.ok(reply);
  assert.match(reply.text, /199\.900/);
  assert.match(reply.text, /regalos\/kit-navidad/);
  assert.match(reply.text, /taza de la foto no está incluida/i);
});

test('Gracia responde por el envío contra entrega', () => {
  const reply = scriptedReply('gratitud', '¿Cómo funciona el envío?');
  assert.ok(reply);
  assert.match(reply.text, /contra entrega/i);
  assert.match(reply.text, /Modelia/);
});

test('Gracia entiende la pregunta de precio del kit sin acentos', () => {
  const reply = scriptedReply('gratitud', 'Cuanto cuesta el kit de navidad');
  assert.ok(reply);
  assert.match(reply.text, /199\.900/);
});

test('Gracia no responde el catálogo de Almas', () => {
  assert.equal(scriptedReply('almas', '¿Qué incluye el Kit Navidad?'), null);
});

test('Alma responde por tarot y por Magia I', () => {
  const tarot = scriptedReply('almas', 'Quiero una lectura de tarot');
  assert.ok(tarot);
  assert.match(tarot.text, /tarot/i);

  const magia = scriptedReply('almas', '¿Cómo funciona el curso Magia I?');
  assert.ok(magia);
  assert.match(magia.text, /magia-i/);
});

test('Alma no mezcla el catálogo de café', () => {
  assert.equal(scriptedReply('almas', '¿Qué cafés tienen?'), null);
});

test('Una pregunta fuera del guion devuelve null para escalar', () => {
  assert.equal(scriptedReply('gratitud', '¿Tienen parqueadero para bicicletas?'), null);
  assert.equal(scriptedReply('almas', '¿Qué opinas de la astrología china?'), null);
});

test('La escalera no dice que el asistente no está disponible', () => {
  for (const brand of ['gratitud', 'almas'] as const) {
    const reply = escalationReply(brand);
    assert.match(reply.text, /WhatsApp/);
    assert.doesNotMatch(reply.text, /no está disponible/i);
    assert.equal(reply.whatsapp, true);
  }
});
