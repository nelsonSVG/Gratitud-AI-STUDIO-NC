import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import { INITIAL_COFFEES } from './data/coffees';
import { MEDITATION_KIT, SHARED_EVENTS, ALMAS_SERVICES, ALMAS_ALIADAS_PILLARS, MAGIA_I_TRAINING, TASTING_MODALITIES } from './data/shared';
import {
  applyPriceListToCoffees,
  containsRestrictedSourceInfo,
  filterPublicCoffees,
  formatStockDisplay,
  groupDuplicateReviewCoffees,
  parsePriceListText,
  sanitizeCatalogForPublic,
} from './catalog-logic';
import {
  buildLabelSvg,
  ETIQUETA_LOGO_VIEWBOX,
  labelConfigFromCoffee,
  resolveEffectiveLabelStyle,
  validateLabelOverflow,
} from './label-svg';
import { ASSETS } from './links';
import {
  applyHomography,
  computeProjectiveMatrix,
  isChristmasEdition,
  isTransparentBlendEdition,
  OFFICIAL_CARD_QUAD,
  resolveAllowedBagFinish,
  toCssMatrix3d,
} from './mockup-warp';

test('Catálogo base contiene exactamente los 18 cafés de Papayo Christmas.pdf', () => {
  assert.equal(INITIAL_COFFEES.length, 18);
  const pages = INITIAL_COFFEES.map((_, index) => index + 1);
  assert.deepEqual(pages, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);
});

test('Regla estricta de empaques en los 18 cafés: solo Ancestros es transparente y solo PAPAYO Christmas es rojo', () => {
  const transparentCoffees = INITIAL_COFFEES.filter((c) => c.recommendedBag === 'transparente');
  const redCoffees = INITIAL_COFFEES.filter((c) => c.recommendedBag === 'navidad-rojo');
  const blueCoffees = INITIAL_COFFEES.filter((c) => c.recommendedBag === 'azul-petroleo');

  assert.deepEqual(transparentCoffees.map((c) => c.id), ['ancestros-blend']);
  assert.deepEqual(redCoffees.map((c) => c.id), ['papayo-christmas-edition']);
  assert.equal(blueCoffees.length, 16);
});

test('Pentacle y Ombligón Decaf están marcados para revisión sin duplicar stock y mantienen arquetipos fieles al PDF', () => {
  const groups = groupDuplicateReviewCoffees(INITIAL_COFFEES);
  assert.equal(groups.length, 1);
  assert.equal(groups[0].length, 2);
  const ids = groups[0].map((c) => c.id).sort();
  assert.deepEqual(ids, ['ombligon-decaf', 'pentacle-ombligon-decaf']);
  assert.equal(groups[0][0].stockUnits, null);
  assert.equal(groups[0][1].stockUnits, null);

  const pentacle = INITIAL_COFFEES.find((c) => c.id === 'pentacle-ombligon-decaf')!;
  const ombligonDecaf = INITIAL_COFFEES.find((c) => c.id === 'ombligon-decaf')!;
  assert.equal(resolveEffectiveLabelStyle(labelConfigFromCoffee(pentacle)).specialVariant, 'none');
  assert.equal(resolveEffectiveLabelStyle(labelConfigFromCoffee(ombligonDecaf)).specialVariant, 'decaf-ropes');
});

test('La sanitización pública elimina CREATOR, FARM y valores de productor/finca', () => {
  const publicCatalog = sanitizeCatalogForPublic(INITIAL_COFFEES);
  assert.equal(publicCatalog.length, 18);
  for (const item of publicCatalog) {
    assert.equal('internalSourceOnly' in item, false);
    const serialized = JSON.stringify(item);
    assert.equal(containsRestrictedSourceInfo(serialized), false);
  }
});

test('Inventario desconocido se muestra como Pendiente de registrar y nunca como cero confirmado', () => {
  assert.equal(formatStockDisplay(null), 'Pendiente de registrar');
  assert.equal(formatStockDisplay(undefined), 'Pendiente de registrar');
  assert.equal(formatStockDisplay(0), '0 unidades (agotado confirmado)');
  assert.equal(formatStockDisplay(12), '12 unidades');
});

test('SVG de etiqueta usa ETIQUETA_LOGO, fuentes del PDF y excluye footer/proveedor/sentinels', () => {
  const sudan = INITIAL_COFFEES.find((c) => c.id === 'competencia-sudan-rume');
  assert.ok(sudan);
  const config = {
    ...labelConfigFromCoffee(sudan, 'es'),
    widthMm: 72,
    heightMm: 112,
  };
  const svg = buildLabelSvg(config);

  assert.match(svg, /width="72mm"/);
  assert.match(svg, /height="112mm"/);
  assert.match(svg, /viewBox="0 0 720 1120"/);
  assert.ok(svg.includes('M644.7272,624.10279'));
  assert.match(svg, /Poppins/);
  assert.match(svg, /Advent Pro/);
  assert.match(svg, /Sudán Rumé/);
  assert.match(svg, /té de rosas/);
  assert.equal(containsRestrictedSourceInfo(svg), false);
  assert.equal(svg.includes('Built by SVG'), false);
  assert.equal(svg.includes('All Rights Reserved'), false);
  assert.equal(svg.includes('<image'), false);

  const ombligonDecaf = INITIAL_COFFEES.find((c) => c.id === 'ombligon-decaf')!;
  const decafSvg = buildLabelSvg(labelConfigFromCoffee(ombligonDecaf, 'es'));
  assert.equal(decafSvg.includes('Proceso pendiente de especificar'), false);
  assert.equal(decafSvg.includes('Sin notas impresas'), false);
  assert.match(decafSvg, /Decaf/);
});

test('Todos los 6 arquetipos del PDF generan SVG limpio sin información restringida', () => {
  assert.equal(ETIQUETA_LOGO_VIEWBOX, '0 0 1694.7895 816.60985');
  const sampleIds = [
    'samsara-ombligon',
    'ancestros-blend',
    'competencia-papayo',
    'sidra-hidrohoney',
    'ombligon-decaf',
    'papayo-christmas-edition',
  ];
  for (const id of sampleIds) {
    const coffee = INITIAL_COFFEES.find((c) => c.id === id);
    assert.ok(coffee, `Falta café ${id}`);
    const svg = buildLabelSvg(labelConfigFromCoffee(coffee, 'es'));
    assert.ok(svg.includes('M644.7272,624.10279'));
    assert.equal(containsRestrictedSourceInfo(svg), false);
  }
});

test('Validador detecta textos largos y desbordamiento vertical', () => {
  const base = labelConfigFromCoffee(INITIAL_COFFEES[0], 'es');
  const validResult = validateLabelOverflow(base);
  assert.equal(validResult.isValid, true);

  const overflowResult = validateLabelOverflow({
    ...base,
    widthMm: 45,
    heightMm: 65,
    notes:
      'Notas extensas de frutas tropicales, maracuyá, mango maduro, panela orgánica, cacao tostado, flores blancas, jazmín, bergamota, miel silvestre, frambuesa y especias dulces interminables.',
    process:
      'Natural Anaerobic · Double Fermentation · 72h Mossto Anaerobic · Thermalshock · Slow Sun Dried on Raised Beds',
  });
  assert.equal(overflowResult.isValid, false);
  assert.ok(overflowResult.issues.length > 0);
});

test('Validador bloquea intento de introducir CREATOR o FARM en una etiqueta o insignia personalizada', () => {
  const base = labelConfigFromCoffee(INITIAL_COFFEES[0], 'es');
  const blocked = validateLabelOverflow({
    ...base,
    notes: 'CREATOR ejemplo · FARM ejemplo',
  });
  assert.equal(blocked.isValid, false);
  assert.ok(blocked.issues.some((i) => i.field === 'security'));

  const blockedBadge = validateLabelOverflow({
    ...base,
    designMode: 'canvas',
    customBadgeText: 'CREATOR ejemplo',
  });
  assert.equal(blockedBadge.isValid, false);
  assert.ok(blockedBadge.issues.some((i) => i.field === 'security'));
});

test('Modo Lienzo flexible genera SVG centrado con insignia personalizada y color propio', () => {
  const base = labelConfigFromCoffee(INITIAL_COFFEES[0], 'es');
  const svg = buildLabelSvg({
    ...base,
    designMode: 'canvas',
    align: 'center',
    showRightStrip: true,
    accentColor: '#FF6100',
    customBadgeText: 'Microlote Modelia',
  });
  assert.match(svg, /MICROLOTE MODELIA/);
  assert.match(svg, /text-anchor="middle"/);
  assert.match(svg, /#FF6100/);
  assert.equal(containsRestrictedSourceInfo(svg), false);
});

test('Homografía proyectiva mapea las 4 esquinas exactamente sobre la tarjeta oficial', () => {
  const srcW = 300;
  const srcH = 475;
  const H = computeProjectiveMatrix(srcW, srcH, OFFICIAL_CARD_QUAD);
  const corners = [
    { src: { x: 0, y: 0 }, dst: OFFICIAL_CARD_QUAD.tl },
    { src: { x: srcW, y: 0 }, dst: OFFICIAL_CARD_QUAD.tr },
    { src: { x: srcW, y: srcH }, dst: OFFICIAL_CARD_QUAD.br },
    { src: { x: 0, y: srcH }, dst: OFFICIAL_CARD_QUAD.bl },
  ];
  for (const { src, dst } of corners) {
    const mapped = applyHomography(H, src.x, src.y);
    assert.ok(Math.abs(mapped.x - dst.x) < 0.01);
    assert.ok(Math.abs(mapped.y - dst.y) < 0.01);
  }
  const css = toCssMatrix3d(srcW, srcH, OFFICIAL_CARD_QUAD, 0.5);
  assert.match(css, /^matrix3d\(/);
});

test('Regla de marca: empaque rojo exclusivo Navidad y empaque transparente exclusivo Blend Ancestros', () => {
  assert.equal(
    isChristmasEdition({ templateStyle: 'editorial', edition: '', commercialName: 'SAMSARA' }),
    false
  );
  assert.equal(
    isChristmasEdition({ templateStyle: 'christmas', edition: 'Christmas Edition', commercialName: 'PAPAYO' }),
    true
  );
  assert.equal(
    isTransparentBlendEdition({ templateStyle: 'editorial', edition: 'Blend', commercialName: 'Golden' }),
    false
  );
  assert.equal(
    isTransparentBlendEdition({ templateStyle: 'blend', edition: 'Blend', commercialName: 'Ancestros' }),
    true
  );

  const nonChristmasAttempt = resolveAllowedBagFinish('navidad-rojo', {
    templateStyle: 'editorial',
    edition: '',
    commercialName: 'SAMSARA',
  });
  assert.equal(nonChristmasAttempt.finish, 'azul-petroleo');
  assert.equal(nonChristmasAttempt.wasRestricted, true);

  const nonAncestrosTransparentAttempt = resolveAllowedBagFinish('transparente', {
    templateStyle: 'editorial',
    edition: 'Blend',
    commercialName: 'Golden',
  });
  assert.equal(nonAncestrosTransparentAttempt.finish, 'azul-petroleo');
  assert.equal(nonAncestrosTransparentAttempt.wasRestricted, true);

  const ancestrosTransparentAllowed = resolveAllowedBagFinish('transparente', {
    templateStyle: 'blend',
    edition: 'Blend',
    commercialName: 'Ancestros',
  });
  assert.equal(ancestrosTransparentAllowed.finish, 'transparente');
  assert.equal(ancestrosTransparentAllowed.wasRestricted, false);

  const christmasAllowed = resolveAllowedBagFinish('navidad-rojo', {
    templateStyle: 'christmas',
    edition: 'Christmas Edition',
    commercialName: 'PAPAYO',
  });
  assert.equal(christmasAllowed.finish, 'navidad-rojo');
  assert.equal(christmasAllowed.wasRestricted, false);
});

test('Editar una etiqueta no modifica el stock ni muta el producto fuente', () => {
  const source = INITIAL_COFFEES[0];
  const label = labelConfigFromCoffee(source, 'en');
  label.commercialReference = 'SAMSARA EDITADO';
  label.weight = '500g';
  assert.equal(source.commercialName, 'SAMSARA');
  assert.equal(source.presentation, '250g');
  assert.equal(source.stockUnits, null);
});

test('Fixtures compartidos: Meditation Kit, 7 servicios de Almas, Magia I y eventos coherentes', () => {
  assert.equal(MEDITATION_KIT.contents.length, 7);
  assert.equal(ALMAS_SERVICES.length, 7);
  assert.ok(ALMAS_SERVICES.every((s) => Boolean(s.motifId)));
  assert.equal(new Set(ALMAS_SERVICES.map((s) => s.motifId)).size, 7);
  assert.deepEqual(
    TASTING_MODALITIES.map((t) => t.id),
    ['personal', 'regalo', 'familia', 'empresa']
  );
  assert.equal(MAGIA_I_TRAINING.modulesCount, 8);
  assert.equal(MAGIA_I_TRAINING.moduleDetails?.length, 8);
  assert.equal(MAGIA_I_TRAINING.classMoments?.length, 4);
  assert.ok(SHARED_EVENTS.some((e) => e.id === 'ritual-solsticio-invierno' && e.organizerBrand === 'almas'));
  assert.ok(SHARED_EVENTS.some((e) => e.id === 'inauguracion-armonia' && e.organizerBrand === 'gratitud'));
  assert.equal(SHARED_EVENTS.length, 2);
  assert.ok(SHARED_EVENTS.every((e) => Boolean(e.imagePath) && Boolean(e.dateShortDay) && Boolean(e.dateShortMonth)));
  assert.equal(Object.values(ASSETS.generated).length, 11);
  assert.equal(Object.values(ASSETS.mockups).length, 3);
  const venuePhotos = [
    ASSETS.photos.barraOrigamiWide,
    ASSETS.photos.estanteriaPosters,
    ASSETS.photos.rinconTarotVertical,
    ASSETS.photos.salaHolisticaWide,
    ASSETS.photos.puertaMesas,
  ];
  assert.equal(venuePhotos.length, 5);
  assert.ok(venuePhotos.every((src) => src.includes('/assets/gratitud/fotos/IMG_129')));
  assert.equal(Object.values(ASSETS.photos).some((src) => src.includes('IMG_1293')), false);
  const filtered = filterPublicCoffees(sanitizeCatalogForPublic(INITIAL_COFFEES), 'Christmas', 'christmas');
  assert.equal(filtered.length, 1);
  assert.equal(filtered[0].id, 'papayo-christmas-edition');
});

import {
  buildConciergeSystemPrompt,
  CHAT_SHORTCUTS,
  WHATSAPP_ESCALATION_MARKER,
} from './chatbot-knowledge';

test('System prompt del chatbot contiene la información completa de Gratitud y excluye productor/finca', () => {
  const prompt = buildConciergeSystemPrompt();
  assert.ok(CHAT_SHORTCUTS.length >= 6);
  assert.equal(containsRestrictedSourceInfo(prompt), false);
  assert.ok(prompt.startsWith('Eres Gracia,'));
  assert.ok(prompt.includes('SAMSARA'));
  assert.ok(prompt.includes('PAPAYO'));
  assert.ok(prompt.includes('Meditation Kit'));
  assert.ok(prompt.includes('Magia I'));
  assert.ok(prompt.includes('Solsticio'));
  assert.ok(prompt.includes('318 479 6097'));
  assert.ok(prompt.includes(WHATSAPP_ESCALATION_MARKER));
});



test('Sin datos de proveedor ni fuentes internas en código público o archivos servidos', () => {
  const roots = ['app', 'components', 'lib/data', 'public'];
  const forbidden = ['oswaldo', 'los cedros'];
  const files: string[] = [];
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir)) {
      const full = join(dir, entry);
      if (statSync(full).isDirectory()) walk(full);
      else files.push(full);
    }
  };
  for (const root of roots) walk(root);

  for (const file of files) {
    assert.notEqual(extname(file).toLowerCase(), '.pdf', `${file} no debe servirse desde public/`);
    const content = readFileSync(file, 'latin1').toLowerCase();
    for (const term of forbidden) {
      assert.equal(content.includes(term), false, `${file} contiene datos de proveedor restringidos`);
    }
  }
});

test('Footer y headers mantienen el credit SVG, acceso sutil y navegación limpia entre marcas en nueva pestaña', () => {
  const footer = readFileSync('components/shared/BrandFooter.tsx', 'utf8');
  const gratitudHeader = readFileSync('components/gratitud/GratitudHeader.tsx', 'utf8');
  const almasHeader = readFileSync('components/almas/AlmasHeader.tsx', 'utf8');
  const chatWidget = readFileSync('components/shared/ConciergeChatWidget.tsx', 'utf8');

  assert.ok(footer.includes('Built by'));
  assert.ok(footer.includes('ROUTES.admin.home'));
  assert.ok(footer.includes('Acceso equipo'));
  assert.ok(gratitudHeader.includes('Acceso equipo'));
  assert.ok(almasHeader.includes('Acceso equipo'));
  assert.ok(almasHeader.includes('ROUTES.almas.aliadas'));
  assert.ok(footer.includes('ROUTES.almas.aliadas'));
  assert.equal(gratitudHeader.includes('role="group"'), false);
  assert.equal(almasHeader.includes('role="group"'), false);
  assert.ok(gratitudHeader.includes('target="_blank"'));
  assert.ok(almasHeader.includes('target="_blank"'));
  assert.ok(chatWidget.includes('assistantIdentity'));
});

test('Importador de lista de precios normaliza COP, empareja referencias y respeta datos privados', () => {
  assert.equal(ALMAS_ALIADAS_PILLARS.length, 3);
  assert.equal(ALMAS_ALIADAS_PILLARS.some((p) => p.id === 'circulos-y-talleres'), false);
  const parsed = parsePriceListText(
    'SAMSARA: 54000\nAncestros | $42.000 COP\nReferencia Desconocida: $99.000'
  );
  assert.equal(parsed.length, 3);
  assert.equal(parsed[0].priceLabel, '$54.000 COP');

  const applied = applyPriceListToCoffees(INITIAL_COFFEES, parsed);
  assert.equal(applied.updatedCount, 2);
  assert.equal(applied.unmatchedLines.length, 1);
  const samsara = applied.nextCoffees.find((c) => c.id === 'samsara-ombligon');
  const ancestros = applied.nextCoffees.find((c) => c.id === 'ancestros-blend');
  assert.equal(samsara?.priceLabel, '$54.000 COP');
  assert.equal(ancestros?.priceLabel, '$42.000 COP');
});

test('Almas en Gratitud: portada despejada, podcast destacado y accesos a las seis secciones', () => {
  const artworkFile = readFileSync('components/almas/almas-artwork.ts', 'utf8');
  const almasHome = readFileSync('components/almas/AlmasHomeView.tsx', 'utf8');
  assert.ok(artworkFile.includes('almasSanacionLotusGold'));
  assert.ok(artworkFile.includes('almasLimpiezaBowlGold'));
  assert.ok(artworkFile.includes('almasTarotConstellationsGold'));
  assert.ok(artworkFile.includes('almasConstelacionFamiliaGold'));
  assert.ok(artworkFile.includes('almasHolisticEmblemGold'));
  assert.ok(artworkFile.includes('almasTrabajosEspiritualesGold'));
  assert.ok(artworkFile.includes('almasSomaticBreathGold'));
  assert.ok(almasHome.includes('name="almasHolisticEmblem"'));
  assert.ok(almasHome.includes('Un espacio para sanarte'));
  assert.ok(almasHome.includes('El autoconocimiento genera soberanía interior'));
  assert.ok(almasHome.includes('PodcastEmbed'));
  assert.ok(almasHome.includes('El espacio de'));
  assert.equal(almasHome.includes('Quién acompaña'), false);
  assert.equal(almasHome.includes('Siete caminos de'), false);
  assert.equal(almasHome.includes('Consultar una sesión'), false);
});

test('Almas en Gratitud: podcast con embed de Spotify y galería con visor', () => {
  const podcastView = readFileSync('components/almas/PodcastView.tsx', 'utf8');
  const podcastData = readFileSync('lib/data/almas-podcast.ts', 'utf8');
  const gallery = readFileSync('components/almas/AlmasGallery.tsx', 'utf8');
  const galleryData = readFileSync('lib/data/almas-gallery.ts', 'utf8');
  const experiences = readFileSync('components/almas/AlmasExperiencesView.tsx', 'utf8');
  assert.ok(podcastData.includes('63kFRY3r9w4KNoZRu8jXSm'));
  assert.ok(podcastData.includes('open.spotify.com/show/'));
  assert.equal((podcastData.match(/open\.spotify\.com\/episode\//g) ?? []).length, 7);
  assert.ok(podcastView.includes('PodcastEmbed'));
  assert.ok(gallery.includes('activeIndex'));
  assert.ok(gallery.includes('PhotoLightbox'));
  assert.ok(galleryData.includes('/assets/almas/galeria/'));
  assert.ok(experiences.includes("organizerBrand === 'almas'"));
  assert.ok(experiences.includes('AlmasGallery'));
});

test('Almas en Gratitud: podcast en modo claro y servicios como atajos con ilustraciones 1:1', () => {
  const almasHome = readFileSync('components/almas/AlmasHomeView.tsx', 'utf8');
  const bio = readFileSync('components/almas/FelipeBioView.tsx', 'utf8');
  const shortcuts = readFileSync('components/almas/AlmasServicesShortcuts.tsx', 'utf8');
  const podcastEmbed = readFileSync('components/almas/PodcastEmbed.tsx', 'utf8');
  const services = readFileSync('components/almas/AlmasServicesView.tsx', 'utf8');
  const podcastPlayer = readFileSync('components/almas/PodcastPlayer.tsx', 'utf8');
  const almasLayout = readFileSync('app/almas/layout.tsx', 'utf8');
  assert.equal(almasHome.includes('tone="night"'), false);
  assert.ok(almasHome.includes('lineartPodcastSoulGold'));
  assert.equal(almasHome.includes('ALMAS_PODCAST_EPISODES'), false);
  assert.ok(almasHome.includes('AlmasServicesShortcuts'));
  assert.ok(bio.includes('AlmasServicesShortcuts'));
  assert.ok(shortcuts.includes('aspect-square'));
  assert.ok(shortcuts.includes('getAlmasServiceArtwork'));
  assert.ok(shortcuts.includes('Consultar una sesión'));
  assert.ok(podcastEmbed.includes('usePodcastPlayer'));
  assert.ok(podcastEmbed.includes('slice(0, 5)'));
  assert.ok(podcastEmbed.includes('ALMAS_PODCAST_EPISODES'));
  assert.ok(podcastEmbed.includes('Últimos episodios'));
  assert.ok(services.includes('Modalidad virtual y presencial'));
  assert.ok(services.includes('Video'));
  assert.ok(services.includes('MapPin'));
  assert.ok(podcastPlayer.includes('IFrameAPI'));
  assert.ok(podcastPlayer.includes('createController'));
  assert.ok(podcastPlayer.includes('togglePlay'));
  assert.ok(podcastPlayer.includes('Episodio siguiente'));
  assert.ok(podcastPlayer.includes('Episodio anterior'));
  assert.ok(podcastPlayer.includes('Cargando episodio'));
  assert.ok(podcastPlayer.includes('LoaderCircle'));
  assert.ok(podcastPlayer.includes('onPointerDown'));
  assert.ok(podcastPlayer.includes('seekGuardUntilRef'));
  assert.equal(podcastPlayer.includes('1DB954'), false);
  assert.ok(podcastEmbed.includes('LoaderCircle'));
  assert.ok(almasLayout.includes('PodcastPlayerProvider'));
});

test('Almas en Gratitud: espacio en retícula editorial con visor y miniaturas', () => {
  const espacioGallery = readFileSync('components/almas/EspacioGallery.tsx', 'utf8');
  const espacioData = readFileSync('lib/data/espacio-photos.ts', 'utf8');
  const lightbox = readFileSync('components/shared/PhotoLightbox.tsx', 'utf8');
  const almasHome = readFileSync('components/almas/AlmasHomeView.tsx', 'utf8');
  assert.ok(espacioGallery.includes('PhotoLightbox'));
  assert.ok(espacioGallery.includes('row-span-2'));
  assert.equal(espacioGallery.includes('rotate'), false);
  assert.ok(almasHome.includes('EspacioGallery'));
  assert.ok(lightbox.includes('Miniaturas de fotografías'));
  assert.ok(lightbox.includes('ChevronRight'));
  assert.ok(espacioData.includes('https://9fdrzz9xg44cqkxu.public.blob.vercel-storage.com/assets/almas/galeria/encuentro-guitarra.jpg'));
  assert.ok(espacioData.includes('venue-room.webp'));
  assert.ok(espacioData.includes('ASSETS.photos.barraOrigamiWide'));
  assert.ok(espacioData.includes('ASSETS.photos.espacioInterior'));
});
