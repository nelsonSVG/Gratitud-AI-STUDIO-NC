import {
  CoffeeProduct,
  LabelConfig,
  LabelTemplateStyle,
  PublicCoffeeProduct,
} from './types';
import { containsRestrictedSourceInfo } from './catalog-logic';

export interface LabelOverflowIssue {
  field: keyof LabelConfig | 'dimensions' | 'security';
  message: string;
}

export interface LabelValidationResult {
  isValid: boolean;
  issues: LabelOverflowIssue[];
  estimatedLinesUsed: number;
  maxSafeLines: number;
}

export const ETIQUETA_LOGO_VIEWBOX = '0 0 1694.7895 816.60985';
export const ETIQUETA_LOGO_WIDTH = 1694.7895;
export const ETIQUETA_LOGO_HEIGHT = 816.60985;

/**
 * Paths vectoriales exactos del logotipo oficial de etiquetas
 * (/public/assets/aistudio/ETIQUETA_LOGO_75b55813.svg, viewBox 0 0 1694.7895 816.60985),
 * con COFFEE y el símbolo φ proporcionalmente más grandes bajo GRATITUD.
 * No redibujar ni alterar los trazos.
 */
export const ETIQUETA_LOGO_PATHS = `
  <g>
    <g>
      <path d="M644.7272,624.10279l7.79294,47.7076c-14.98611,5.80848-29.97223,9.93439-44.95431,12.38176-9.78948,1.83553-19.57896,2.75329-29.36843,2.75329-4.88669,0-9.93036-.30592-15.13505-.91776-14.67617-1.22368-27.59329-4.81423-38.75538-10.77165-11.16612-5.96546-20.1908-15.44902-27.08208-28.45067-6.88323-12.99763-10.32081-29.13094-10.32081-48.39995v-147.2608c0-23.23793,3.28865-40.82035,9.86998-52.74725,6.57731-11.93495,16.5922-22.03035,30.04468-30.2862,13.7584-7.63998,30.12519-11.46399,49.0923-11.46399h5.95741c21.41448.91374,41.14237,5.95741,59.1877,15.13505l-14.21728,45.87208c-14.07237-5.19261-29.52139-7.79294-46.33901-7.79294-12.84869,0-23.25001,3.51809-31.20396,10.54623-7.9459,7.03216-11.91483,15.90388-11.91483,26.61514v150.46492c0,5.50658.61184,10.4778,1.83553,14.90963,1.22368,4.43586,3.20815,8.03043,5.95741,10.78775,2.74524,2.74927,5.49451,5.19663,8.24377,7.34211,2.75732,2.13742,6.58536,3.51004,11.4801,4.12189s9.02065,1.15123,12.38176,1.61011c3.36916.45083,8.03446.22139,13.99187-.69235,5.96546-.92179,10.63076-1.61011,13.99187-2.06094,3.36916-.45888,8.18742-1.45313,14.4588-2.97871,6.26736-1.53363,10.62674-2.60838,13.07411-3.22022,2.44737-.61184,6.42435-1.67854,11.93093-3.20412Z" fill="#444444"/>
      <path d="M875.44328,450.22685v147.2608c0,30.89401-9.4111,53.60061-28.22526,68.12382-18.8061,14.52321-41.36377,21.78481-67.67299,21.78481-26.30117,0-49.00777-7.2616-68.12382-21.78481-19.108-14.52321-28.65999-37.2298-28.65999-68.12382v-147.71163c0-31.50183,8.63825-55.35966,25.9228-71.56946,17.28052-16.20577,41.05784-24.31268,71.32794-24.31268,30.27815,0,53.75357,8.56579,70.42628,25.69738,16.66868,17.12354,25.00503,40.66739,25.00503,70.63559ZM824.98239,587.85918v-121.11259c0-19.57896-2.98676-34.18267-8.95222-43.81113-5.96949-9.63652-18.28282-14.4588-36.93596-14.4588-18.65717,0-30.9705,4.6653-36.93596,13.99187-5.95741,9.3306-8.93612,23.93431-8.93612,43.81113v122.49729c0,14.67617,3.74351,26.22067,11.23858,34.6335,7.49104,8.40478,19.03554,12.60717,34.6335,12.60717,14.37025,0,25.60882-4.43183,33.71574-13.29952,8.11496-8.86366,12.17244-20.48464,12.17244-34.85891Z" fill="#444444"/>
      <path d="M1476.50041,682.35663h-152.31655v-321.12064h153.23431v50.4609h-102.77342v81.19792h62.85875l-14.21728,48.15844h-48.64147v95.43131h101.85566v45.87208Z" fill="#444444"/>
      <path d="M1689.7793,682.35663h-152.31655v-321.12064h153.23431v50.4609h-102.77342v81.19792h62.85875l-14.21728,48.15844h-48.64147v95.43131h101.85566v45.87208Z" fill="#444444"/>
    </g>
    <path d="M1061.2822,353.93625v12.06376c-49.36199,12.73196-74.04098,59.40909-74.04098,140.03945,0,87.33245,30.70885,138.70306,92.13058,154.11183v-194.65041c0-28.36614,1.78722-49.02387,5.36167-61.97722,3.57042-13.17876,11.39154-24.68301,23.45127-34.50872,12.28515-10.05112,27.02572-15.07869,44.22171-15.07869,30.15336,0,58.0727,14.18508,83.758,42.55122,25.90669,28.36614,38.86407,65.33028,38.86407,110.89241,0,42.65991-13.29147,80.74307-39.87039,114.24546-26.3535,33.5024-66.22389,52.59832-119.60311,57.28777v137.69674h-36.18323v-137.69674c-46.45574-4.01723-83.758-21.32995-111.89873-51.9261-27.91933-30.82559-41.879-70.80465-41.879-119.94123,0-44.22171,12.73196-80.29626,38.19185-108.2156,25.46391-28.14072,57.95999-43.10671,97.49628-44.89393ZM1115.55503,660.15129c70.35382-10.49793,105.53074-55.94735,105.53074-136.35632,0-37.07282-7.59168-68.11979-22.77905-93.1369-14.96599-25.2385-32.60878-37.85775-52.93644-37.85775-7.37029,0-13.62154,2.68084-18.76182,8.04251-4.91084,5.13626-8.03848,11.27883-9.3789,18.4237-1.115,7.1489-1.67452,21.22127-1.67452,42.21712v198.66764Z" fill="#ff6100"/>
    <g>
      <path d="M179.15454,309.05542h-45.33125l-2.61731-3.48975c-15.11337,5.23462-28.19106,7.85193-39.23128,7.85193-25.57375,0-47.29601-7.26499-65.17032-21.79673C8.93361,277.09089,0,255.43957,0,226.67043V89.79715C0,52.59801,12.63969,26.29723,37.91908,10.89482,50.99854,3.63161,66.54636,0,84.56253,0h5.66729c20.34267.87066,39.08588,5.66552,56.23316,14.38457l-14.38457,43.1537c-13.95012-5.2293-27.17321-7.84484-39.67105-7.84484-13.95012,0-24.84672,2.54461-32.69155,7.63205-7.84484,5.08389-11.76726,14.6009-11.76726,28.54925v141.66813c0,13.95012,3.70431,23.68701,11.1147,29.2089,7.40862,5.51834,18.23251,8.27751,32.47167,8.27751,26.44618,0,39.67105-12.35066,39.67105-37.05374v-3.92242h-24.84672l-15.257-45.77101h88.05228v130.77331Z" fill="#444444"/>
      <path d="M442.44107,309.05542h-48.821l-29.2089-85.0023h-63.63824v85.0023h-47.94856V3.92242h103.30929c28.18751,0,49.54448,9.955,64.07091,29.86145,14.52997,19.90291,21.79673,44.52974,21.79673,73.8805,0,14.24271-.36529,25.57729-1.09232,34.00376-.72348,8.42646-3.70076,19.32483-8.93006,32.69155-5.23107,13.3685-13.07769,24.5559-23.54161,33.56399l34.00376,101.13174ZM300.77293,178.28211h44.02614c9.00809,0,16.63482-1.74133,22.88196-5.22753,6.25069-3.48975,10.82744-7.34124,13.73201-11.55447,2.90812-4.21323,5.23107-10.16779,6.9724-17.86722,1.74487-7.70298,2.69001-13.73379,2.83719-18.0942.14541-4.35864.21988-10.31674.21988-17.87432,0-22.37481-4.50759-37.1956-13.51922-44.45881-9.00809-7.26676-22.95644-10.90191-41.8415-10.90191h-35.30887v125.97846Z" fill="#444444"/>
      <path d="M703.11235,309.05542h-57.1056l-17.87432-79.76768h-70.17797l-17.00188,79.76768h-54.04852L558.38714,3.92242h67.56775l77.15746,305.133ZM616.79785,178.28211l-24.84672-94.15225-22.66208,94.15225h47.50879Z" fill="#444444"/>
      <path d="M802.49686,309.05542h-47.94856V52.30365h-62.77289V3.92242h175.23212v48.38123h-64.51067v256.75177Z" fill="#444444"/>
      <path d="M981.65001,309.05542h-47.94856V50.99854l-27.02426-.87244V3.92242h74.97282v305.133Z" fill="#444444"/>
      <path d="M1140.32182,309.05542h-47.94856V52.30365h-62.77289V3.92242h175.23212v48.38123h-64.51067v256.75177Z" fill="#444444"/>
      <path d="M1385.73752,208.79612V3.48265h47.94856v224.49289c0,15.40241-2.68824,28.76914-8.06472,40.10372s-12.64324,20.05541-21.79673,26.15892c-9.15527,6.09996-18.81768,10.60401-28.98902,13.51213-10.17134,2.9028-21.0697,4.35509-32.69155,4.35509-11.62362,0-22.59469-1.45229-32.91144-4.35509-10.31852-2.90812-20.05541-7.41217-29.2089-13.51213-9.14995-6.10351-16.41316-14.82433-21.78964-26.15892s-8.06472-24.70131-8.06472-40.10372V3.48265h47.94856v205.31346c0,19.76105,2.97905,34.07469,8.93716,42.94091,5.95811,8.86268,17.50903,13.29225,34.65631,13.29225,17.43455,0,29.13088-4.42957,35.08898-13.29225,5.95811-8.86623,8.93716-23.17987,8.93716-42.94091Z" fill="#444444"/>
      <path d="M1602.37504,309.05542h-90.6625V3.48265h81.94522c32.84051,0,57.90356,9.01163,75.1927,27.03136,17.29269,18.01617,25.93904,41.99045,25.93904,71.92284v119.43873c0,58.1199-30.80482,87.17984-92.41446,87.17984ZM1646.84094,226.23067V98.07466c0-15.98226-3.9969-27.67859-11.98714-35.08898-7.99202-7.40862-20.26997-11.1147-36.83386-11.1147h-38.35885v213.1583h35.74154c7.26676,0,13.37027-.36174,18.30699-1.08523,4.94026-.72703,10.24404-2.25557,15.90956-4.58207,5.66907-2.3265,9.955-6.24892,12.85958-11.76726,2.90812-5.52189,4.36218-12.64324,4.36218-21.36406Z" fill="#444444"/>
    </g>
  </g>
`;

const ETIQUETA_STANDALONE_SVG = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ETIQUETA_LOGO_VIEWBOX}">${ETIQUETA_LOGO_PATHS}</svg>`;

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function wrapTextLines(text: string, maxCharsPerLine: number): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const words = cleaned.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (word.length > maxCharsPerLine && current.length === 0) {
      lines.push(word);
      continue;
    }
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function getArchetypeDefaults(
  templateStyle: LabelTemplateStyle,
  coffeeId?: string
): Partial<LabelConfig> {
  if (templateStyle === 'decaf' && coffeeId === 'pentacle-ombligon-decaf') {
    return {
      align: 'left',
      logoAlign: 'left',
      logoScale: 1,
      titleScale: 1,
      titleTracking: 0.24,
      titleWeight: 'light',
      bodyScale: 1,
      stripVariant: 'none',
      showRightStrip: false,
      specialVariant: 'none',
      accentText: '',
      kickerText: '',
      accentColor: '#34483C',
      showStars: false,
    };
  }

  switch (templateStyle) {
    case 'blend':
      return {
        align: 'center',
        logoAlign: 'right',
        logoScale: 0.9,
        titleScale: 1,
        titleTracking: 0.28,
        titleWeight: 'bold',
        bodyScale: 1,
        stripVariant: 'none',
        showRightStrip: false,
        specialVariant: 'none',
        accentText: '',
        kickerText: 'Blend',
        accentColor: '#444444',
        showStars: false,
      };
    case 'competencia':
      return {
        align: 'center',
        logoAlign: 'right',
        logoScale: 0.88,
        titleScale: 1,
        titleTracking: 0.22,
        titleWeight: 'bold',
        bodyScale: 1,
        stripVariant: 'none',
        showRightStrip: false,
        specialVariant: 'competencia-header',
        accentText: 'COMPETENCIA',
        kickerText: 'Limited Edition',
        accentColor: '#111111',
        showStars: false,
      };
    case 'hidro-honey':
      return {
        align: 'left',
        logoAlign: 'left',
        logoScale: 0.94,
        titleScale: 1.05,
        titleTracking: 0.01,
        titleWeight: 'black',
        bodyScale: 1,
        stripVariant: 'hidro-pastel',
        showRightStrip: true,
        specialVariant: 'hidro-honey-script',
        accentText: 'Honey',
        kickerText: 'Hidro',
        accentColor: '#FF6100',
        showStars: false,
      };
    case 'decaf':
      return {
        align: 'center',
        logoAlign: 'center',
        logoScale: 0.96,
        titleScale: 1.15,
        titleTracking: 0.01,
        titleWeight: 'black',
        bodyScale: 1,
        stripVariant: 'none',
        showRightStrip: false,
        specialVariant: 'decaf-ropes',
        accentText: 'Decaf',
        kickerText: '',
        accentColor: '#5B8DF0',
        showStars: false,
      };
    case 'christmas':
      return {
        align: 'left',
        logoAlign: 'left',
        logoScale: 0.95,
        titleScale: 1.1,
        titleTracking: 0.02,
        titleWeight: 'black',
        bodyScale: 1,
        stripVariant: 'christmas-bokeh',
        showRightStrip: true,
        specialVariant: 'christmas-script',
        accentText: 'Christmas Edition',
        kickerText: '',
        accentColor: '#B5121B',
        showStars: true,
      };
    case 'editorial':
    default:
      return {
        align: 'left',
        logoAlign: 'left',
        logoScale: 1,
        titleScale: 1,
        titleTracking: 0.28,
        titleWeight: 'light',
        bodyScale: 1,
        stripVariant: 'none',
        showRightStrip: false,
        specialVariant: 'none',
        accentText: '',
        kickerText: '',
        accentColor: '#34483C',
        showStars: false,
      };
  }
}

export function cleanPublicProcessValue(process: string): string {
  const t = process.trim();
  if (/proceso pendiente de especificar/i.test(t)) return '';
  return t;
}

export function cleanPublicNotesValue(notes: string): string {
  const t = notes.trim();
  if (/sin notas impresas/i.test(t)) return '';
  return t;
}

export function labelConfigFromCoffee(
  coffee: CoffeeProduct | PublicCoffeeProduct,
  language: 'es' | 'en' = 'es'
): LabelConfig {
  const defaults = getArchetypeDefaults(coffee.templateStyle, coffee.id);
  const cleanProcess = cleanPublicProcessValue(coffee.process);
  const cleanNotes = cleanPublicNotesValue(coffee.tastingNotes);

  return {
    id: `label-${coffee.id}`,
    linkedCoffeeId: coffee.id,
    commercialReference:
      coffee.templateStyle === 'hidro-honey'
        ? coffee.variety
        : coffee.templateStyle === 'decaf' && coffee.id === 'ombligon-decaf'
          ? 'OMBLIGÓN'
          : coffee.templateStyle === 'christmas'
            ? coffee.variety
            : coffee.templateStyle === 'competencia'
              ? coffee.variety
              : coffee.commercialName,
    variety: coffee.variety,
    process: cleanProcess,
    edition: coffee.edition ?? '',
    notes: cleanNotes,
    region: coffee.region ?? '',
    country: coffee.country ?? '',
    weight: coffee.presentation,
    language,
    templateStyle: coffee.templateStyle,
    widthMm: 60,
    heightMm: 95,
    designMode: 'template',
    contentOffsetX: 0,
    contentOffsetY: 0,
    customBadgeText: '',
    customArtworkFit: 'cover',
    visibleSections: {
      edition: true,
      variety: true,
      process: true,
      notes: true,
      region: true,
      weight: true,
    },
    ...defaults,
  };
}

/**
 * Resuelve los flags visuales efectivos respetando tanto el modo Plantilla fiel al PDF
 * como los ajustes granulares del Editor HTML / Lienzo flexible.
 */
export function resolveEffectiveLabelStyle(config: LabelConfig) {
  const defaults = getArchetypeDefaults(config.templateStyle, config.linkedCoffeeId);
  const specialVariant = config.specialVariant ?? defaults.specialVariant ?? 'none';
  const stripVariant =
    config.showRightStrip === false
      ? 'none'
      : (config.stripVariant ?? defaults.stripVariant ?? 'none');
  const hasRightStrip = stripVariant !== 'none';
  const logoAlign = config.logoAlign ?? defaults.logoAlign ?? 'left';
  const contentAlign =
    config.align ??
    defaults.align ??
    (config.templateStyle === 'blend' ||
    config.templateStyle === 'competencia' ||
    specialVariant === 'decaf-ropes'
      ? 'center'
      : 'left');
  const titleTracking = config.titleTracking ?? defaults.titleTracking ?? 0.26;
  const titleWeight = config.titleWeight ?? defaults.titleWeight ?? 'light';
  const accentColor = config.accentColor ?? defaults.accentColor ?? '#34483C';
  const accentText =
    config.accentText !== undefined ? config.accentText : defaults.accentText ?? '';
  const kickerText =
    config.kickerText !== undefined ? config.kickerText : defaults.kickerText ?? '';
  const showStars = config.showStars ?? defaults.showStars ?? false;
  const visible = {
    edition: config.visibleSections?.edition ?? true,
    variety: config.visibleSections?.variety ?? true,
    process: config.visibleSections?.process ?? true,
    notes: config.visibleSections?.notes ?? true,
    region: config.visibleSections?.region ?? true,
    weight: config.visibleSections?.weight ?? true,
  };

  return {
    specialVariant,
    stripVariant,
    hasRightStrip,
    logoAlign,
    contentAlign,
    titleTracking,
    titleWeight,
    accentColor,
    accentText,
    kickerText,
    showStars,
    visible,
  };
}

/**
 * Calcula líneas y valida si los textos exceden las dimensiones configuradas
 * o si intentan introducir datos restringidos (CREATOR / FARM).
 */
export function validateLabelOverflow(config: LabelConfig): LabelValidationResult {
  const issues: LabelOverflowIssue[] = [];

  if (config.widthMm < 40 || config.widthMm > 140 || config.heightMm < 60 || config.heightMm > 180) {
    issues.push({
      field: 'dimensions',
      message: 'Dimensiones fuera de rango seguro (ancho 40–140 mm, alto 60–180 mm).',
    });
  }

  const combinedText = [
    config.commercialReference,
    config.variety,
    config.process,
    config.edition,
    config.notes,
    config.region,
    config.country,
    config.accentText ?? '',
    config.kickerText ?? '',
    config.customBadgeText ?? '',
  ].join(' ');

  if (containsRestrictedSourceInfo(combinedText)) {
    issues.push({
      field: 'security',
      message:
        'Las etiquetas públicas no deben incluir bloques CREATOR, FARM ni nombres de proveedor restringidos.',
    });
  }

  const eff = resolveEffectiveLabelStyle(config);
  const vbW = Math.max(400, config.widthMm * 10);
  const vbH = Math.max(600, config.heightMm * 10);
  const usableWidthUnits = eff.hasRightStrip ? vbW * 0.66 - 68 : vbW - 84;

  const titleScale = config.titleScale ?? 1;
  const bodyScale = config.bodyScale ?? 1;
  const charsTitle = Math.max(8, Math.floor(usableWidthUnits / (24 * titleScale)));
  const charsBody = Math.max(14, Math.floor(usableWidthUnits / (14.5 * bodyScale)));
  const charsNotes = Math.max(18, Math.floor(usableWidthUnits / 12.8));

  const titleLines = wrapTextLines(config.commercialReference, charsTitle);
  const editionLines = wrapTextLines(config.edition, charsBody);
  const varietyLines = wrapTextLines(config.variety, charsBody);
  const processLines = wrapTextLines(
    cleanPublicProcessValue(config.process).replace(/·/g, '\n'),
    charsBody
  ).flatMap((seg) => wrapTextLines(seg, charsBody));
  const notesLines = wrapTextLines(cleanPublicNotesValue(config.notes), charsNotes);
  const regionLines = wrapTextLines(
    [config.region, config.country].filter(Boolean).join(', '),
    charsNotes
  );

  const checkLongWord = (field: keyof LabelConfig, text: string, maxChars: number, label: string) => {
    for (const word of text.split(/\s+/)) {
      if (word.length > maxChars) {
        issues.push({
          field,
          message: `La palabra "${word.slice(0, 18)}…" en ${label} supera el ancho útil de ${config.widthMm} mm.`,
        });
        break;
      }
    }
  };

  checkLongWord('commercialReference', config.commercialReference, charsTitle + 2, 'Referencia comercial');
  checkLongWord('variety', config.variety, charsBody + 2, 'Variedad');
  checkLongWord('process', cleanPublicProcessValue(config.process), charsBody + 2, 'Proceso');
  checkLongWord('notes', cleanPublicNotesValue(config.notes), charsNotes + 2, 'Notas de cata');

  const availableVerticalUnits = vbH - 300;
  const estimatedVerticalUnits =
    titleLines.length * 46 +
    (editionLines.length > 0 ? editionLines.length * 26 + 10 : 0) +
    varietyLines.length * 30 +
    processLines.length * 26 +
    notesLines.length * 24 +
    regionLines.length * 22 +
    48;

  const estimatedLinesUsed =
    titleLines.length +
    editionLines.length +
    varietyLines.length +
    processLines.length +
    notesLines.length +
    regionLines.length;

  const maxSafeLines = Math.max(6, Math.floor(availableVerticalUnits / 28));

  if (estimatedVerticalUnits > availableVerticalUnits) {
    issues.push({
      field: 'notes',
      message: `Desbordamiento vertical estimado (${Math.round(estimatedVerticalUnits / 10)} mm de contenido en ${Math.round(availableVerticalUnits / 10)} mm útiles). Reduce texto o aumenta el alto de la etiqueta.`,
    });
  }

  return {
    isValid: issues.length === 0,
    issues,
    estimatedLinesUsed,
    maxSafeLines,
  };
}

function getTitleWeightNumber(weight: LabelConfig['titleWeight']): number {
  switch (weight) {
    case 'light':
      return 300;
    case 'regular':
      return 400;
    case 'bold':
      return 700;
    case 'black':
      return 900;
    default:
      return 300;
  }
}

/**
 * Construye el SVG vectorial autónomo fiel a las 18 etiquetas originales del PDF,
 * usando ETIQUETA_LOGO_75b55813.svg y omitiendo CREATOR y FARM.
 */
export function buildLabelSvg(config: LabelConfig): string {
  const vbW = Math.round(config.widthMm * 10);
  const vbH = Math.round(config.heightMm * 10);
  const eff = resolveEffectiveLabelStyle(config);

  const offsetX = Math.round((config.contentOffsetX ?? 0) * 10);
  const offsetY = Math.round((config.contentOffsetY ?? 0) * 10);
  const logoScaleUser = Math.max(0.7, Math.min(1.25, config.logoScale ?? 1));
  const titleScale = Math.max(0.75, Math.min(1.3, config.titleScale ?? 1));
  const bodyScale = Math.max(0.8, Math.min(1.25, config.bodyScale ?? 1));

  const padX = 44;
  const stripWidth = eff.hasRightStrip
    ? Math.round(vbW * (eff.stripVariant === 'christmas-bokeh' ? 0.35 : 0.33))
    : 0;
  const usableW = vbW - padX * 2 - (eff.hasRightStrip ? stripWidth - 14 : 0);

  // Stacked logo (1694.79 x 816.61)
  const baseLogoRatio = eff.logoAlign === 'right' ? 0.56 : eff.logoAlign === 'center' ? 0.66 : 0.68;
  const maxLogoW = Math.min((vbW - padX * 2) * baseLogoRatio * logoScaleUser, vbW - padX * 1.4);
  const logoScale = maxLogoW / ETIQUETA_LOGO_WIDTH;
  const logoH = ETIQUETA_LOGO_HEIGHT * logoScale;
  const logoX =
    (eff.logoAlign === 'right'
      ? vbW - padX - maxLogoW
      : eff.logoAlign === 'center'
        ? (vbW - maxLogoW) / 2
        : padX) + offsetX;
  const logoY = 38 + offsetY;

  const isEs = config.language === 'es';
  const regionLabel = isEs ? 'REGIÓN' : 'REGION';

  const anchorAttr = eff.contentAlign === 'center' ? 'middle' : 'start';
  const textX =
    (eff.contentAlign === 'center'
      ? eff.hasRightStrip
        ? padX + usableW / 2
        : vbW / 2
      : padX) + offsetX;

  const charsTitle = Math.max(7, Math.floor(usableW / (26 * titleScale)));
  const charsBody = Math.max(13, Math.floor(usableW / (14 * bodyScale)));
  const charsNotes = Math.max(15, Math.floor(usableW / (12.5 * bodyScale)));

  const cleanProcess = cleanPublicProcessValue(config.process);
  const cleanNotes = cleanPublicNotesValue(config.notes);

  const rawProcessSegments = cleanProcess
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);
  const processLines = rawProcessSegments.flatMap((seg) => wrapTextLines(seg, charsBody));
  const rawVarietySegments = (config.variety || '')
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);
  const varietyLines =
    rawVarietySegments.length > 1
      ? rawVarietySegments
      : wrapTextLines(config.variety, charsBody);
  const notesLines = wrapTextLines(cleanNotes, charsNotes);
  const locationLines = [config.region, config.country].filter(Boolean);

  // Strip SVG definitions
  let defsXml = '';
  let stripXml = '';
  const stripX = vbW - stripWidth;
  if (eff.hasRightStrip) {
    if (eff.stripVariant === 'hidro-pastel') {
      defsXml = `
        <linearGradient id="hidroStrip" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#D7CBFA"/>
          <stop offset="38%" stop-color="#EAC6E3"/>
          <stop offset="72%" stop-color="#D8D9FB"/>
          <stop offset="100%" stop-color="#C4F1F4"/>
        </linearGradient>
        <radialGradient id="hidroGlow" cx="90%" cy="35%" r="75%">
          <stop offset="0%" stop-color="#BFF1F3" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#E7C8ED" stop-opacity="0"/>
        </radialGradient>`;
      stripXml = `
        <rect x="${stripX}" y="22" width="${stripWidth}" height="${vbH - 22}" fill="url(#hidroStrip)"/>
        <rect x="${stripX}" y="22" width="${stripWidth}" height="${vbH - 22}" fill="url(#hidroGlow)"/>`;
    } else if (eff.stripVariant === 'christmas-bokeh') {
      defsXml = `
        <linearGradient id="xmasStrip" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#A61C24"/>
          <stop offset="48%" stop-color="#C96452"/>
          <stop offset="100%" stop-color="#144F42"/>
        </linearGradient>
        <radialGradient id="xmasTealTop" cx="95%" cy="8%" r="48%">
          <stop offset="0%" stop-color="#185B57" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#185B57" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="xmasCoralMid" cx="22%" cy="48%" r="55%">
          <stop offset="0%" stop-color="#F1987D" stop-opacity="0.72"/>
          <stop offset="100%" stop-color="#F1987D" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="xmasRubyLow" cx="15%" cy="94%" r="46%">
          <stop offset="0%" stop-color="#C9242B" stop-opacity="0.85"/>
          <stop offset="100%" stop-color="#C9242B" stop-opacity="0"/>
        </radialGradient>`;
      stripXml = `
        <rect x="${stripX}" y="22" width="${stripWidth}" height="${vbH - 22}" fill="url(#xmasStrip)"/>
        <rect x="${stripX}" y="22" width="${stripWidth}" height="${vbH - 22}" fill="url(#xmasTealTop)"/>
        <rect x="${stripX}" y="22" width="${stripWidth}" height="${vbH - 22}" fill="url(#xmasCoralMid)"/>
        <rect x="${stripX}" y="22" width="${stripWidth}" height="${vbH - 22}" fill="url(#xmasRubyLow)"/>`;
    } else {
      stripXml = `<rect x="${stripX}" y="22" width="${stripWidth}" height="${vbH - 22}" fill="${escapeXml(eff.accentColor)}"/>`;
    }
  }

  if (eff.showStars && eff.hasRightStrip) {
    const s1x = vbW - Math.round(stripWidth * 0.24);
    const s2x = vbW - Math.round(stripWidth * 0.28);
    const s2y = vbH - 180;
    stripXml += `
      <g fill="#F0CF8E" opacity="0.9">
        <path d="M${s1x} 52 L${s1x + 2.5} 72 L${s1x + 20} 74.5 L${s1x + 2.5} 77 L${s1x} 97 L${s1x - 2.5} 77 L${s1x - 20} 74.5 L${s1x - 2.5} 72 Z"/>
        <path d="M${s2x} ${s2y - 22} L${s2x + 2.5} ${s2y - 2.5} L${s2x + 20} ${s2y} L${s2x + 2.5} ${s2y + 2.5} L${s2x} ${s2y + 22} L${s2x - 2.5} ${s2y + 2.5} L${s2x - 20} ${s2y} L${s2x - 2.5} ${s2y - 2.5} Z"/>
      </g>`;
  }

  const textBlocks: string[] = [];
  let y = Math.round(logoY + logoH + 54);

  // Custom badge if set in flexible editor
  const badgeText = (config.customBadgeText ?? '').trim();
  if (badgeText) {
    const badgeW = Math.min(usableW, Math.max(120, badgeText.length * 12 + 30));
    const badgeX = eff.contentAlign === 'center' ? textX - badgeW / 2 : padX + offsetX;
    textBlocks.push(
      `<rect x="${badgeX}" y="${y - 26}" width="${badgeW}" height="26" rx="4" fill="${escapeXml(eff.accentColor)}"/>` +
        `<text x="${badgeX + badgeW / 2}" y="${y - 8}" text-anchor="middle" font-family="'Archivo', Arial, sans-serif" font-size="13" font-weight="700" letter-spacing="1.4" fill="#FFFFFF">${escapeXml(badgeText.toUpperCase())}</text>`
    );
    y += 22;
  }

  if (eff.specialVariant === 'competencia-header') {
    if (eff.visible.edition && (eff.kickerText || config.edition)) {
      textBlocks.push(
        `<text x="${vbW / 2 + offsetX}" y="${y}" text-anchor="middle" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(30 * titleScale)}" font-weight="400" letter-spacing="1" fill="#111111">${escapeXml(eff.kickerText || 'Limited Edition')}</text>`
      );
      y += Math.round(52 * titleScale);
    }
    textBlocks.push(
      `<text x="${padX + offsetX}" y="${y}" text-anchor="start" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(20 * bodyScale)}" font-weight="400" fill="#111111">Café de</text>`
    );
    y += Math.round(42 * titleScale);
    const compText = (eff.accentText || 'COMPETENCIA').toUpperCase();
    textBlocks.push(
      `<text x="${vbW / 2 + offsetX}" y="${y}" text-anchor="middle" font-family="'Advent Pro', 'Archivo', Arial, sans-serif" font-size="${Math.round(48 * titleScale)}" font-weight="700" letter-spacing="8.5" fill="#111111">${escapeXml(compText)}</text>`
    );
    y += Math.round(74 * titleScale);

    if (eff.visible.variety) {
      const heroVar = config.commercialReference || config.variety;
      textBlocks.push(
        `<text x="${vbW / 2 + offsetX}" y="${y}" text-anchor="middle" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(40 * bodyScale)}" font-weight="700" font-style="italic" fill="#0F0F0F">${escapeXml(heroVar)}</text>`
      );
      y += Math.round(42 * bodyScale);
    }
    if (eff.visible.process && processLines.length > 0) {
      for (const line of processLines) {
        textBlocks.push(
          `<text x="${vbW / 2 + offsetX}" y="${y}" text-anchor="middle" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(19 * bodyScale)}" font-weight="400" fill="#111111">${escapeXml(line)}</text>`
        );
        y += Math.round(25 * bodyScale);
      }
    }
    if (eff.visible.notes && notesLines.length > 0) {
      y += 42;
      for (const line of notesLines) {
        textBlocks.push(
          `<text x="${vbW / 2 + offsetX}" y="${y}" text-anchor="middle" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(18 * bodyScale)}" font-style="italic" fill="#1A1A1A">${escapeXml(line)}</text>`
        );
        y += Math.round(24 * bodyScale);
      }
    }
  } else if (eff.specialVariant === 'hidro-honey-script') {
    const heroName = (config.commercialReference || config.variety || 'SIDRA').toUpperCase();
    textBlocks.push(
      `<text x="${padX + offsetX}" y="${y + 24}" text-anchor="start" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(62 * titleScale)}" font-weight="800" letter-spacing="0.5" fill="#0A0A0A">${escapeXml(heroName)}</text>`
    );
    y += Math.round(86 * titleScale);
    const scriptWord = eff.accentText || 'Honey';
    const prefixWord = eff.kickerText || 'Hidro';
    textBlocks.push(
      `<text x="${padX + 104 + offsetX}" y="${y}" text-anchor="start" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(50 * bodyScale)}" font-weight="300" fill="#111111">${escapeXml(prefixWord)}</text>` +
        `<text x="${padX + 228 + offsetX}" y="${y + 2}" text-anchor="start" font-family="'Fredoka', 'Poppins', Arial, sans-serif" font-size="${Math.round(56 * bodyScale)}" font-weight="700" fill="${escapeXml(eff.accentColor)}">${escapeXml(scriptWord)}</text>`
    );
    y += 88;
    if (eff.visible.notes && notesLines.length > 0) {
      for (const line of notesLines) {
        textBlocks.push(
          `<text x="${padX + offsetX}" y="${y}" text-anchor="start" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(21 * bodyScale)}" font-style="italic" fill="#1A1A1A">${escapeXml(line)}</text>`
        );
        y += Math.round(28 * bodyScale);
      }
    }
  } else if (eff.specialVariant === 'decaf-ropes') {
    const heroName = (config.commercialReference || config.variety || 'OMBLIGÓN').toUpperCase();
    y += 18;
    textBlocks.push(
      `<text x="${vbW / 2 + offsetX}" y="${y}" text-anchor="middle" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(66 * titleScale)}" font-weight="800" letter-spacing="0.4" fill="#090909">${escapeXml(heroName)}</text>`
    );
    const ropeYTop = y - 10;
    const ropeYBot = y + 66;
    const decafY = y + 124;
    const lx = padX + 58 + offsetX;
    const rx = vbW - padX - 66 + offsetX;
    textBlocks.push(
      `<g>
        <path d="M${lx} ${ropeYTop} C${lx - 4} ${ropeYTop + 26}, ${lx + 6} ${ropeYBot - 22}, ${lx} ${ropeYBot}" stroke="#B38B62" stroke-width="11" stroke-linecap="round" fill="none"/>
        <path d="M${lx} ${ropeYTop} C${lx - 4} ${ropeYTop + 26}, ${lx + 6} ${ropeYBot - 22}, ${lx} ${ropeYBot}" stroke="#D8BE9E" stroke-width="5" stroke-dasharray="6 5" stroke-linecap="round" fill="none"/>
        <ellipse cx="${lx}" cy="${ropeYBot - 6}" rx="11" ry="8" fill="#8C6743"/>
        <path d="M${rx} ${ropeYTop} C${rx + 4} ${ropeYTop + 26}, ${rx - 6} ${ropeYBot - 22}, ${rx} ${ropeYBot}" stroke="#B38B62" stroke-width="11" stroke-linecap="round" fill="none"/>
        <path d="M${rx} ${ropeYTop} C${rx + 4} ${ropeYTop + 26}, ${rx - 6} ${ropeYBot - 22}, ${rx} ${ropeYBot}" stroke="#D8BE9E" stroke-width="5" stroke-dasharray="6 5" stroke-linecap="round" fill="none"/>
        <ellipse cx="${rx}" cy="${ropeYBot - 6}" rx="11" ry="8" fill="#8C6743"/>
        <text x="${vbW / 2 + offsetX}" y="${decafY}" transform="rotate(-4 ${vbW / 2 + offsetX} ${decafY})" text-anchor="middle" font-family="'Fredoka', 'Poppins', Arial, sans-serif" font-size="${Math.round(92 * bodyScale)}" font-weight="700" fill="${escapeXml(eff.accentColor)}">${escapeXml(eff.accentText || 'Decaf')}</text>
        <circle cx="${lx}" cy="${ropeYBot + 10}" r="4.5" fill="#1F2937"/>
        <circle cx="${rx}" cy="${ropeYBot + 4}" r="4.5" fill="#1F2937"/>
      </g>`
    );
  } else if (eff.specialVariant === 'christmas-script') {
    const heroName = (config.commercialReference || config.variety || 'PAPAYO').toUpperCase();
    textBlocks.push(
      `<text x="${padX - 10 + offsetX}" y="${y + 18}" text-anchor="start" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(66 * titleScale)}" font-weight="800" letter-spacing="0.4" fill="#090909">${escapeXml(heroName)}</text>`
    );
    y += Math.round(74 * titleScale);
    textBlocks.push(
      `<text x="${padX + 148 + offsetX}" y="${y}" text-anchor="start" font-family="'Dancing Script', 'Brush Script MT', cursive" font-size="${Math.round(48 * bodyScale)}" font-weight="700" fill="${escapeXml(eff.accentColor)}">${escapeXml(eff.accentText || 'Christmas Edition')}</text>`
    );
    y += 40;
    const panelW = stripX - padX + 26;
    const panelH = 174;
    textBlocks.push(`<rect x="${padX - 24}" y="${y}" width="${panelW}" height="${panelH}" fill="#FFFFFF"/>`);
    const panelCenterX = padX - 24 + panelW / 2 + offsetX;
    let py = y + 36;
    if (eff.visible.process && processLines.length > 0) {
      for (const line of processLines) {
        textBlocks.push(
          `<text x="${panelCenterX}" y="${py}" text-anchor="middle" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(21 * bodyScale)}" font-weight="700" fill="#111111">${escapeXml(line)}</text>`
        );
        py += 28;
      }
      py += 16;
    }
    if (eff.visible.notes && notesLines.length > 0) {
      for (const line of notesLines) {
        textBlocks.push(
          `<text x="${panelCenterX}" y="${py}" text-anchor="middle" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(19.5 * bodyScale)}" font-style="italic" fill="#1A1A1A">${escapeXml(line)}</text>`
        );
        py += 26;
      }
    }
  } else if (config.templateStyle === 'blend') {
    if (eff.visible.edition && (eff.kickerText || config.edition)) {
      textBlocks.push(
        `<text x="${vbW / 2 + offsetX}" y="${y}" text-anchor="middle" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(32 * bodyScale)}" font-weight="400" fill="#111111">${escapeXml(eff.kickerText || config.edition)}</text>`
      );
      y += Math.round(52 * titleScale);
    }
    const letterSpacingPx = (eff.titleTracking * 42).toFixed(1);
    textBlocks.push(
      `<text x="${vbW / 2 + offsetX}" y="${y}" text-anchor="middle" font-family="'Advent Pro', 'Archivo', Arial, sans-serif" font-size="${Math.round(52 * titleScale)}" font-weight="700" letter-spacing="${letterSpacingPx}" fill="#111111">${escapeXml(config.commercialReference)}</text>`
    );
    y += Math.round(68 * titleScale);
    if (eff.visible.variety) {
      for (const line of varietyLines) {
        textBlocks.push(
          `<text x="${vbW / 2 + offsetX}" y="${y}" text-anchor="middle" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(26 * bodyScale)}" font-weight="700" font-style="italic" fill="#0F0F0F">${escapeXml(line)}</text>`
        );
        y += Math.round(35 * bodyScale);
      }
    }
    if (eff.visible.process && processLines.length > 0) {
      y += 14;
      for (const line of processLines) {
        textBlocks.push(
          `<text x="${vbW / 2 + offsetX}" y="${y}" text-anchor="middle" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(19 * bodyScale)}" font-weight="400" fill="#1A1A1A">${escapeXml(line)}</text>`
        );
        y += Math.round(25 * bodyScale);
      }
    }
    if (eff.visible.notes && notesLines.length > 0) {
      y += 42;
      for (const line of notesLines) {
        textBlocks.push(
          `<text x="${vbW / 2 + offsetX}" y="${y}" text-anchor="middle" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(18 * bodyScale)}" font-style="italic" fill="#1A1A1A">${escapeXml(line)}</text>`
        );
        y += Math.round(24 * bodyScale);
      }
    }
  } else {
    if (eff.visible.edition && config.edition && config.edition.toUpperCase() !== 'DECAF') {
      textBlocks.push(
        `<text x="${textX}" y="${y - 26}" text-anchor="${anchorAttr}" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(17 * bodyScale)}" font-weight="600" letter-spacing="2" fill="${escapeXml(eff.accentColor)}">${escapeXml(config.edition.toUpperCase())}</text>`
      );
      y += 8;
    }

    const titleFontSize = Math.round(48 * titleScale);
    const letterSpacingPx = (eff.titleTracking * 36).toFixed(1);
    const titleX = eff.contentAlign === 'center' ? textX : padX + 24 + offsetX;
    const titleLines = wrapTextLines(config.commercialReference || 'GRATITUD', charsTitle);
    for (const line of titleLines) {
      textBlocks.push(
        `<text x="${titleX}" y="${y}" text-anchor="${anchorAttr}" font-family="'Advent Pro', 'Archivo', Arial, sans-serif" font-size="${titleFontSize}" font-weight="${getTitleWeightNumber(eff.titleWeight)}" letter-spacing="${letterSpacingPx}" fill="#111111">${escapeXml(line)}</text>`
      );
      y += Math.round(48 * titleScale);
    }

    y += 12;

    if (eff.visible.variety) {
      for (const line of varietyLines) {
        textBlocks.push(
          `<text x="${textX}" y="${y}" text-anchor="${anchorAttr}" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(24 * bodyScale)}" font-weight="700" font-style="italic" fill="#0F0F0F">${escapeXml(line)}</text>`
        );
        y += Math.round(32 * bodyScale);
      }
    }

    if (config.edition.toUpperCase() === 'DECAF') {
      textBlocks.push(
        `<text x="${textX}" y="${y}" text-anchor="${anchorAttr}" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(24 * bodyScale)}" font-weight="700" font-style="italic" fill="#0F0F0F">DECAF</text>`
      );
      y += Math.round(32 * bodyScale);
    }

    if (eff.visible.process && processLines.length > 0) {
      for (const line of processLines) {
        textBlocks.push(
          `<text x="${textX}" y="${y}" text-anchor="${anchorAttr}" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(23.5 * bodyScale)}" font-weight="700" font-style="italic" fill="#0F0F0F">${escapeXml(line)}</text>`
        );
        y += Math.round(31 * bodyScale);
      }
    }

    if (eff.visible.notes && notesLines.length > 0) {
      y += 22;
      for (const line of notesLines) {
        textBlocks.push(
          `<text x="${textX}" y="${y}" text-anchor="${anchorAttr}" font-family="'Poppins', Arial, sans-serif" font-size="${Math.round(20 * bodyScale)}" font-style="italic" fill="#1F1F1D">${escapeXml(line)}</text>`
        );
        y += Math.round(26 * bodyScale);
      }
    }
  }

  // Bottom Metadata (Region & Weight — strictly NO CREATOR / NO FARM)
  const footerBaseline = vbH - 42;
  const bottomXml: string[] = [];

  if (eff.visible.region && locationLines.length > 0) {
    const regionStartY = footerBaseline - Math.max(0, locationLines.length - 1) * 24 - 26;
    bottomXml.push(
      `<text x="${padX}" y="${regionStartY}" font-family="'Poppins', Arial, sans-serif" font-size="18" font-weight="400" letter-spacing="0.6" fill="#1F1F1D">${regionLabel}</text>`
    );
    let locY = regionStartY + 24;
    for (const line of locationLines) {
      bottomXml.push(
        `<text x="${padX}" y="${locY}" font-family="'Poppins', Arial, sans-serif" font-size="21" font-weight="700" fill="#111111">${escapeXml(line)}</text>`
      );
      locY += 24;
    }
  }

  if (eff.visible.weight) {
    bottomXml.push(
      `<text x="${vbW - padX}" y="${footerBaseline}" text-anchor="end" font-family="'Poppins', Arial, sans-serif" font-size="25" font-weight="400" fill="#111111">${escapeXml(config.weight || '250g')}</text>`
    );
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${config.widthMm}mm" height="${config.heightMm}mm" viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="Etiqueta ${escapeXml(config.commercialReference)}">
  <defs>${defsXml}</defs>
  <rect x="0" y="0" width="${vbW}" height="${vbH}" fill="#FFFFFF"/>
  ${stripXml}
  <g transform="translate(${logoX}, ${logoY}) scale(${logoScale.toFixed(6)})">
    ${ETIQUETA_LOGO_PATHS}
  </g>
  ${textBlocks.join('\n  ')}
  ${bottomXml.join('\n  ')}
</svg>`;
}

/**
 * Rasteriza el SVG vectorial a un Canvas 2D con resolución objetivo para exportación PNG / mockups.
 */
async function loadLogoImage(): Promise<HTMLImageElement> {
  const blob = new Blob([ETIQUETA_STANDALONE_SVG], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  try {
    const img = new window.Image();
    img.decoding = 'async';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('No fue posible cargar ETIQUETA_LOGO'));
      img.src = url;
    });
    return img;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/**
 * Dibuja la etiqueta directamente en Canvas 2D usando las fuentes web ya cargadas
 * (`document.fonts`) + el logotipo SVG vectorial exacto, garantizando 100% fidelidad tipográfica
 * en descargas PNG y en el compositor proyectivo de mockups oficiales.
 */
export async function drawLabelToCanvas2D(
  ctx: CanvasRenderingContext2D,
  config: LabelConfig,
  widthPx: number,
  heightPx: number
): Promise<void> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready;
  }

  const vbW = Math.round(config.widthMm * 10);
  const vbH = Math.round(config.heightMm * 10);
  const sx = widthPx / vbW;
  const sy = heightPx / vbH;

  ctx.save();
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, widthPx, heightPx);
  ctx.scale(sx, sy);

  const eff = resolveEffectiveLabelStyle(config);
  const offsetX = (config.contentOffsetX ?? 0) * 10;
  const offsetY = (config.contentOffsetY ?? 0) * 10;
  const logoScaleUser = Math.max(0.7, Math.min(1.25, config.logoScale ?? 1));
  const titleScale = Math.max(0.75, Math.min(1.3, config.titleScale ?? 1));
  const bodyScale = Math.max(0.8, Math.min(1.25, config.bodyScale ?? 1));

  const padX = 44;
  const stripWidth = eff.hasRightStrip
    ? Math.round(vbW * (eff.stripVariant === 'christmas-bokeh' ? 0.35 : 0.33))
    : 0;
  const stripX = vbW - stripWidth;
  const usableW = vbW - padX * 2 - (eff.hasRightStrip ? stripWidth - 14 : 0);

  // Resolve CSS font family strings computed on <html> (exact PDF fonts)
  const cs = typeof document !== 'undefined' ? getComputedStyle(document.documentElement) : null;
  const poppinsFamily = cs?.getPropertyValue('--font-poppins').trim() || 'Poppins, Arial, sans-serif';
  const adventFamily = cs?.getPropertyValue('--font-advent').trim() || 'Advent Pro, Archivo, Arial, sans-serif';
  const scriptFamily = cs?.getPropertyValue('--font-script').trim() || 'Dancing Script, cursive';
  const decafFamily = cs?.getPropertyValue('--font-decaf').trim() || 'Fredoka, Poppins, sans-serif';

  // 1. Right decorative strip
  if (eff.hasRightStrip) {
    if (eff.stripVariant === 'hidro-pastel') {
      const g = ctx.createLinearGradient(stripX, 22, vbW, vbH);
      g.addColorStop(0, '#D7CBFA');
      g.addColorStop(0.38, '#EAC6E3');
      g.addColorStop(0.72, '#D8D9FB');
      g.addColorStop(1, '#C4F1F4');
      ctx.fillStyle = g;
      ctx.fillRect(stripX, 22, stripWidth, vbH - 22);

      const glow = ctx.createRadialGradient(vbW - 10, vbH * 0.34, 10, vbW - 10, vbH * 0.34, stripWidth * 1.4);
      glow.addColorStop(0, 'rgba(191, 241, 243, 0.85)');
      glow.addColorStop(1, 'rgba(191, 241, 243, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(stripX, 22, stripWidth, vbH - 22);
    } else if (eff.stripVariant === 'christmas-bokeh') {
      const g = ctx.createLinearGradient(stripX, 22, vbW, vbH);
      g.addColorStop(0, '#A61C24');
      g.addColorStop(0.48, '#C96452');
      g.addColorStop(1, '#144F42');
      ctx.fillStyle = g;
      ctx.fillRect(stripX, 22, stripWidth, vbH - 22);

      const tealTop = ctx.createRadialGradient(vbW - 8, 80, 10, vbW - 8, 80, stripWidth * 0.9);
      tealTop.addColorStop(0, 'rgba(24, 91, 87, 0.92)');
      tealTop.addColorStop(1, 'rgba(24, 91, 87, 0)');
      ctx.fillStyle = tealTop;
      ctx.fillRect(stripX, 22, stripWidth, vbH - 22);

      const coral = ctx.createRadialGradient(stripX + stripWidth * 0.25, vbH * 0.5, 10, stripX + stripWidth * 0.25, vbH * 0.5, stripWidth * 0.95);
      coral.addColorStop(0, 'rgba(241, 152, 125, 0.72)');
      coral.addColorStop(1, 'rgba(241, 152, 125, 0)');
      ctx.fillStyle = coral;
      ctx.fillRect(stripX, 22, stripWidth, vbH - 22);
    } else {
      ctx.fillStyle = eff.accentColor;
      ctx.fillRect(stripX, 22, stripWidth, vbH - 22);
    }
  }

  // Stars
  const drawStar = (cx: number, cy: number, r: number) => {
    ctx.save();
    ctx.fillStyle = 'rgba(240, 207, 142, 0.92)';
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + 2.5, cy - 2.5);
    ctx.lineTo(cx + r * 0.85, cy);
    ctx.lineTo(cx + 2.5, cy + 2.5);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - 2.5, cy + 2.5);
    ctx.lineTo(cx - r * 0.85, cy);
    ctx.lineTo(cx - 2.5, cy - 2.5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };
  if (eff.showStars && eff.hasRightStrip) {
    drawStar(vbW - stripWidth * 0.24, 74, 22);
    drawStar(vbW - stripWidth * 0.28, vbH - 180, 22);
  }

  // 2. Stacked ETIQUETA_LOGO
  const baseLogoRatio = eff.logoAlign === 'right' ? 0.56 : eff.logoAlign === 'center' ? 0.66 : 0.68;
  const maxLogoW = Math.min((vbW - padX * 2) * baseLogoRatio * logoScaleUser, vbW - padX * 1.4);
  const logoH = (ETIQUETA_LOGO_HEIGHT / ETIQUETA_LOGO_WIDTH) * maxLogoW;
  const logoX =
    (eff.logoAlign === 'right'
      ? vbW - padX - maxLogoW
      : eff.logoAlign === 'center'
        ? (vbW - maxLogoW) / 2
        : padX) + offsetX;
  const logoY = 38 + offsetY;

  const logoImg = await loadLogoImage();
  ctx.drawImage(logoImg, logoX, logoY, maxLogoW, logoH);

  // Helper to draw tracked text on Canvas 2D
  const drawTrackedText = (
    text: string,
    x: number,
    yPos: number,
    align: CanvasTextAlign,
    letterSpacingPx: number
  ) => {
    if (letterSpacingPx <= 0.1) {
      ctx.textAlign = align;
      ctx.fillText(text, x, yPos);
      return;
    }
    const chars = Array.from(text);
    const widths = chars.map((ch) => ctx.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) + letterSpacingPx * Math.max(0, chars.length - 1);
    let curX = align === 'center' ? x - totalW / 2 : align === 'right' ? x - totalW : x;
    ctx.textAlign = 'left';
    chars.forEach((ch, idx) => {
      ctx.fillText(ch, curX, yPos);
      curX += widths[idx] + letterSpacingPx;
    });
  };

  let y = Math.round(logoY + logoH + 54);

  const badgeText = (config.customBadgeText ?? '').trim();
  if (badgeText) {
    const badgeW = Math.min(usableW, Math.max(120, badgeText.length * 12 + 30));
    const badgeX =
      eff.contentAlign === 'center' ? (eff.hasRightStrip ? padX + usableW / 2 : vbW / 2) - badgeW / 2 : padX + offsetX;
    ctx.fillStyle = eff.accentColor;
    ctx.fillRect(badgeX, y - 26, badgeW, 26);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 13px ${poppinsFamily}`;
    drawTrackedText(badgeText.toUpperCase(), badgeX + badgeW / 2, y - 8, 'center', 1.4);
    y += 22;
  }

  const charsTitle = Math.max(7, Math.floor(usableW / (26 * titleScale)));
  const charsBody = Math.max(13, Math.floor(usableW / (14 * bodyScale)));
  const charsNotes = Math.max(15, Math.floor(usableW / (12.5 * bodyScale)));

  const cleanProcess = cleanPublicProcessValue(config.process);
  const cleanNotes = cleanPublicNotesValue(config.notes);
  const processLines = cleanProcess
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean)
    .flatMap((seg) => wrapTextLines(seg, charsBody));
  const rawVarSegs = (config.variety || '').split('·').map((s) => s.trim()).filter(Boolean);
  const varietyLines = rawVarSegs.length > 1 ? rawVarSegs : wrapTextLines(config.variety, charsBody);
  const notesLines = wrapTextLines(cleanNotes, charsNotes);
  const locationLines = [config.region, config.country].filter(Boolean);

  if (eff.specialVariant === 'competencia-header') {
    if (eff.visible.edition && (eff.kickerText || config.edition)) {
      ctx.fillStyle = '#111111';
      ctx.font = `400 ${Math.round(30 * titleScale)}px ${poppinsFamily}`;
      drawTrackedText(eff.kickerText || 'Limited Edition', vbW / 2 + offsetX, y, 'center', 1);
      y += Math.round(52 * titleScale);
    }
    ctx.fillStyle = '#111111';
    ctx.font = `400 ${Math.round(20 * bodyScale)}px ${poppinsFamily}`;
    drawTrackedText('Café de', padX + offsetX, y, 'left', 0);
    y += Math.round(42 * titleScale);
    ctx.font = `700 ${Math.round(48 * titleScale)}px ${adventFamily}`;
    drawTrackedText((eff.accentText || 'COMPETENCIA').toUpperCase(), vbW / 2 + offsetX, y, 'center', 8.5);
    y += Math.round(74 * titleScale);

    if (eff.visible.variety) {
      ctx.font = `italic 700 ${Math.round(40 * bodyScale)}px ${poppinsFamily}`;
      drawTrackedText(config.commercialReference || config.variety, vbW / 2 + offsetX, y, 'center', 0);
      y += Math.round(42 * bodyScale);
    }
    if (eff.visible.process) {
      ctx.font = `400 ${Math.round(19 * bodyScale)}px ${poppinsFamily}`;
      for (const line of processLines) {
        drawTrackedText(line, vbW / 2 + offsetX, y, 'center', 0);
        y += Math.round(25 * bodyScale);
      }
    }
    if (eff.visible.notes && notesLines.length > 0) {
      y += 42;
      ctx.fillStyle = '#1A1A1A';
      ctx.font = `italic 400 ${Math.round(18 * bodyScale)}px ${poppinsFamily}`;
      for (const line of notesLines) {
        drawTrackedText(line, vbW / 2 + offsetX, y, 'center', 0);
        y += Math.round(24 * bodyScale);
      }
    }
  } else if (eff.specialVariant === 'hidro-honey-script') {
    const heroName = (config.commercialReference || config.variety || 'SIDRA').toUpperCase();
    ctx.fillStyle = '#0A0A0A';
    ctx.font = `800 ${Math.round(62 * titleScale)}px ${poppinsFamily}`;
    drawTrackedText(heroName, padX + offsetX, y + 24, 'left', 0.5);
    y += Math.round(86 * titleScale);

    ctx.fillStyle = '#111111';
    ctx.font = `300 ${Math.round(50 * bodyScale)}px ${poppinsFamily}`;
    drawTrackedText(eff.kickerText || 'Hidro', padX + 104 + offsetX, y, 'left', 0);

    ctx.fillStyle = eff.accentColor;
    ctx.font = `700 ${Math.round(56 * bodyScale)}px ${decafFamily}`;
    drawTrackedText(eff.accentText || 'Honey', padX + 228 + offsetX, y + 2, 'left', 0);

    y += 88;
    if (eff.visible.notes && notesLines.length > 0) {
      ctx.fillStyle = '#1A1A1A';
      ctx.font = `italic 400 ${Math.round(21 * bodyScale)}px ${poppinsFamily}`;
      for (const line of notesLines) {
        drawTrackedText(line, padX + offsetX, y, 'left', 0);
        y += Math.round(28 * bodyScale);
      }
    }
  } else if (eff.specialVariant === 'decaf-ropes') {
    const heroName = (config.commercialReference || config.variety || 'OMBLIGÓN').toUpperCase();
    y += 18;
    ctx.fillStyle = '#090909';
    ctx.font = `800 ${Math.round(66 * titleScale)}px ${poppinsFamily}`;
    drawTrackedText(heroName, vbW / 2 + offsetX, y, 'center', 0.4);

    const ropeYTop = y - 10;
    const ropeYBot = y + 66;
    const decafY = y + 124;
    const lx = padX + 58 + offsetX;
    const rx = vbW - padX - 66 + offsetX;

    const drawRope = (xPos: number) => {
      ctx.strokeStyle = '#B38B62';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(xPos, ropeYTop);
      ctx.bezierCurveTo(xPos - 4, ropeYTop + 26, xPos + 6, ropeYBot - 22, xPos, ropeYBot);
      ctx.stroke();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = '#D8BE9E';
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#8C6743';
      ctx.beginPath();
      ctx.ellipse(xPos, ropeYBot - 6, 11, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    };
    drawRope(lx);
    drawRope(rx);

    ctx.save();
    ctx.translate(vbW / 2 + offsetX, decafY);
    ctx.rotate((-4 * Math.PI) / 180);
    ctx.fillStyle = eff.accentColor;
    ctx.font = `700 ${Math.round(92 * bodyScale)}px ${decafFamily}`;
    ctx.textAlign = 'center';
    ctx.fillText(eff.accentText || 'Decaf', 0, 0);
    ctx.restore();

    ctx.fillStyle = '#1F2937';
    ctx.beginPath();
    ctx.arc(lx, ropeYBot + 10, 4.5, 0, Math.PI * 2);
    ctx.arc(rx, ropeYBot + 4, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (eff.specialVariant === 'christmas-script') {
    const heroName = (config.commercialReference || config.variety || 'PAPAYO').toUpperCase();
    ctx.fillStyle = '#090909';
    ctx.font = `800 ${Math.round(66 * titleScale)}px ${poppinsFamily}`;
    drawTrackedText(heroName, padX - 10 + offsetX, y + 18, 'left', 0.4);
    y += Math.round(74 * titleScale);

    ctx.fillStyle = eff.accentColor;
    ctx.font = `700 ${Math.round(48 * bodyScale)}px ${scriptFamily}`;
    drawTrackedText(eff.accentText || 'Christmas Edition', padX + 148 + offsetX, y, 'left', 0);
    y += 40;

    const panelW = stripX - padX + 26;
    const panelH = 174;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(padX - 24, y, panelW, panelH);

    const panelCenterX = padX - 24 + panelW / 2 + offsetX;
    let py = y + 36;
    if (eff.visible.process && processLines.length > 0) {
      ctx.fillStyle = '#111111';
      ctx.font = `700 ${Math.round(21 * bodyScale)}px ${poppinsFamily}`;
      for (const line of processLines) {
        drawTrackedText(line, panelCenterX, py, 'center', 0);
        py += 28;
      }
      py += 16;
    }
    if (eff.visible.notes && notesLines.length > 0) {
      ctx.fillStyle = '#1A1A1A';
      ctx.font = `italic 400 ${Math.round(19.5 * bodyScale)}px ${poppinsFamily}`;
      for (const line of notesLines) {
        drawTrackedText(line, panelCenterX, py, 'center', 0);
        py += 26;
      }
    }
  } else if (config.templateStyle === 'blend') {
    if (eff.visible.edition && (eff.kickerText || config.edition)) {
      ctx.fillStyle = '#111111';
      ctx.font = `400 ${Math.round(32 * bodyScale)}px ${poppinsFamily}`;
      drawTrackedText(eff.kickerText || config.edition, vbW / 2 + offsetX, y, 'center', 0);
      y += Math.round(52 * titleScale);
    }
    ctx.fillStyle = '#111111';
    ctx.font = `700 ${Math.round(52 * titleScale)}px ${adventFamily}`;
    drawTrackedText(config.commercialReference, vbW / 2 + offsetX, y, 'center', eff.titleTracking * 42);
    y += Math.round(68 * titleScale);

    if (eff.visible.variety) {
      ctx.fillStyle = '#0F0F0F';
      ctx.font = `italic 700 ${Math.round(26 * bodyScale)}px ${poppinsFamily}`;
      for (const line of varietyLines) {
        drawTrackedText(line, vbW / 2 + offsetX, y, 'center', 0);
        y += Math.round(35 * bodyScale);
      }
    }
    if (eff.visible.process && processLines.length > 0) {
      y += 14;
      ctx.fillStyle = '#1A1A1A';
      ctx.font = `400 ${Math.round(19 * bodyScale)}px ${poppinsFamily}`;
      for (const line of processLines) {
        drawTrackedText(line, vbW / 2 + offsetX, y, 'center', 0);
        y += Math.round(25 * bodyScale);
      }
    }
    if (eff.visible.notes && notesLines.length > 0) {
      y += 42;
      ctx.font = `italic 400 ${Math.round(18 * bodyScale)}px ${poppinsFamily}`;
      for (const line of notesLines) {
        drawTrackedText(line, vbW / 2 + offsetX, y, 'center', 0);
        y += Math.round(24 * bodyScale);
      }
    }
  } else {
    const alignMode: CanvasTextAlign = eff.contentAlign === 'center' ? 'center' : 'left';
    const textX = (eff.contentAlign === 'center' ? (eff.hasRightStrip ? padX + usableW / 2 : vbW / 2) : padX) + offsetX;
    if (eff.visible.edition && config.edition && config.edition.toUpperCase() !== 'DECAF') {
      ctx.fillStyle = eff.accentColor;
      ctx.font = `600 ${Math.round(17 * bodyScale)}px ${poppinsFamily}`;
      drawTrackedText(config.edition.toUpperCase(), textX, y - 26, alignMode, 2);
      y += 8;
    }

    const titleX = eff.contentAlign === 'center' ? textX : padX + 24 + offsetX;
    ctx.fillStyle = '#111111';
    ctx.font = `${getTitleWeightNumber(eff.titleWeight)} ${Math.round(48 * titleScale)}px ${adventFamily}`;
    for (const line of wrapTextLines(config.commercialReference || 'GRATITUD', charsTitle)) {
      drawTrackedText(line, titleX, y, alignMode, eff.titleTracking * 36);
      y += Math.round(48 * titleScale);
    }
    y += 12;

    if (eff.visible.variety) {
      ctx.fillStyle = '#0F0F0F';
      ctx.font = `italic 700 ${Math.round(24 * bodyScale)}px ${poppinsFamily}`;
      for (const line of varietyLines) {
        drawTrackedText(line, textX, y, alignMode, 0);
        y += Math.round(32 * bodyScale);
      }
    }
    if (config.edition.toUpperCase() === 'DECAF') {
      ctx.fillStyle = '#0F0F0F';
      ctx.font = `italic 700 ${Math.round(24 * bodyScale)}px ${poppinsFamily}`;
      drawTrackedText('DECAF', textX, y, alignMode, 0);
      y += Math.round(32 * bodyScale);
    }
    if (eff.visible.process && processLines.length > 0) {
      ctx.fillStyle = '#0F0F0F';
      ctx.font = `italic 700 ${Math.round(23.5 * bodyScale)}px ${poppinsFamily}`;
      for (const line of processLines) {
        drawTrackedText(line, textX, y, alignMode, 0);
        y += Math.round(31 * bodyScale);
      }
    }
    if (eff.visible.notes && notesLines.length > 0) {
      y += 22;
      ctx.fillStyle = '#1F1F1D';
      ctx.font = `italic 400 ${Math.round(20 * bodyScale)}px ${poppinsFamily}`;
      for (const line of notesLines) {
        drawTrackedText(line, textX, y, alignMode, 0);
        y += Math.round(26 * bodyScale);
      }
    }
  }

  // Bottom Metadata (Region & Weight)
  const footerBaseline = vbH - 42;
  const regionLabel = config.language === 'es' ? 'REGIÓN' : 'REGION';
  if (eff.visible.region && locationLines.length > 0) {
    const regionStartY = footerBaseline - Math.max(0, locationLines.length - 1) * 24 - 26;
    ctx.fillStyle = '#1F1F1D';
    ctx.font = `400 18px ${poppinsFamily}`;
    drawTrackedText(regionLabel, padX, regionStartY, 'left', 0.6);
    let locY = regionStartY + 24;
    ctx.fillStyle = '#111111';
    ctx.font = `700 21px ${poppinsFamily}`;
    for (const line of locationLines) {
      drawTrackedText(line, padX, locY, 'left', 0);
      locY += 24;
    }
  }

  if (eff.visible.weight) {
    ctx.fillStyle = '#111111';
    ctx.font = `400 25px ${poppinsFamily}`;
    drawTrackedText(config.weight || '250g', vbW - padX, footerBaseline, 'right', 0);
  }

  ctx.restore();
}

/**
 * Rasteriza la etiqueta imprimible a PNG de alta resolución en navegador (soporta plantilla fiel al PDF,
 * editor HTML/lienzo flexible o imagen personalizada subida).
 */
export async function exportLabelPngBlob(
  config: LabelConfig,
  _svgMarkup: string,
  pngScale: 1 | 2 | 3 = 3
): Promise<{ blob: Blob; widthPx: number; heightPx: number }> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready;
  }

  const pxPerMm = 3.7795275591 * pngScale;
  const widthPx = Math.round(config.widthMm * pxPerMm);
  const heightPx = Math.round(config.heightMm * pxPerMm);

  const canvas = document.createElement('canvas');
  canvas.width = widthPx;
  canvas.height = heightPx;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas no disponible');

  if (config.designMode === 'custom_image' && config.customArtworkDataUrl) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, widthPx, heightPx);
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('No se pudo cargar el arte personalizado'));
      img.src = config.customArtworkDataUrl!;
    });
    const fit = config.customArtworkFit ?? 'cover';
    const scale =
      fit === 'contain'
        ? Math.min(widthPx / img.width, heightPx / img.height)
        : Math.max(widthPx / img.width, heightPx / img.height);
    const drawW = img.width * scale;
    const drawH = img.height * scale;
    ctx.drawImage(img, (widthPx - drawW) / 2, (heightPx - drawH) / 2, drawW, drawH);
  } else {
    await drawLabelToCanvas2D(ctx, config, widthPx, heightPx);
  }

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((b) => resolve(b), 'image/png')
  );
  if (!blob) throw new Error('Error generando PNG');

  return { blob, widthPx, heightPx };
}
