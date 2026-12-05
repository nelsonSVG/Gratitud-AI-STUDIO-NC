import assert from 'node:assert/strict';
import test from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { EventsAdminView } from '../components/admin/EventsAdminView';

test('event editor labels Bogota, organizer, channels and explicit draft/publication actions', () => {
  const html = renderToStaticMarkup(React.createElement(EventsAdminView, { events: [], canEdit: true }));
  for (const text of ['America/Bogota', 'Marca organizadora', 'Mostrar en Gratitud', 'Mostrar en Almas',
    'Guardar borrador', 'Publicar', 'Biblioteca', 'Galería pendiente']) assert.ok(html.includes(text), text);
  assert.match(html, /type="datetime-local"/);
  assert.match(html, /aria-live="polite"/);
});
test('read-only roles see no editing form', () => {
  const html = renderToStaticMarkup(React.createElement(EventsAdminView, { events: [], canEdit: false }));
  assert.doesNotMatch(html, /<form/);
  assert.match(html, /Solo lectura/);
});
