import { CoffeeProduct, LabelConfig, PublicCoffeeProduct } from './types';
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

/**
 * Paths exactos del logotipo oficial GRATITUD_1_79d495e9.svg (viewBox 0 0 1694.7895 557.73293).
 * Embebidos directamente en el SVG exportable para garantizar fidelidad vectorial sin redibujo
 * y exportación 100% autónoma a SVG/PNG.
 */
const GRATITUD_LOGO_PATHS = `
  <g>
    <g>
      <path d="M1229.9187,472.9283l3.433,21.01651c-6.60179,2.55879-13.20359,4.37637-19.80361,5.4545-4.31253.8086-8.62507,1.2129-12.9376,1.2129-2.15272,0-4.3746-.13477-6.6674-.4043-6.46525-.53907-12.1556-2.1208-17.07281-4.74521-4.91898-2.62795-8.8946-6.80572-11.9304-12.5333-3.03225-5.72581-4.5466-12.83298-4.5466-21.3215v-64.87241c0-10.23695,1.44874-17.98248,4.348-23.23661,2.89748-5.25767,7.30932-9.70497,13.2355-13.3419,6.06095-3.36562,13.27097-5.0502,21.6265-5.0502h2.6244c9.43367.40253,18.12434,2.6244,26.0738,6.6674l-6.2631,20.20791c-6.19927-2.28749-13.00498-3.433-20.4136-3.433-5.6602,0-10.24227,1.54982-13.7462,4.6459-3.50039,3.09786-5.24881,7.00609-5.24881,11.7247v66.28392c0,2.4258.26953,4.61576.8086,6.5681.53907,1.95412,1.41328,3.53762,2.6244,4.7523,1.20935,1.21113,2.42048,2.28926,3.63161,3.2344,1.21467.94159,2.90103,1.54627,5.0573,1.8158s3.97384.50715,5.4545.7093c1.48421.1986,3.5394.09753,6.1638-.305,2.62795-.40607,4.68314-.7093,6.1638-.9079,1.48421-.20215,3.60678-.64014,6.3695-1.3122,2.76094-.67561,4.68137-1.14906,5.7595-1.4186s2.8301-.73944,5.2559-1.4115Z" fill="#444444"/>
      <path d="M1331.55545,396.33119v64.87241c0,13.60966-4.14585,23.61254-12.434,30.01041-8.2846,6.39787-18.22187,9.5968-29.8118,9.5968-11.58639,0-21.58926-3.19893-30.01041-9.5968-8.4176-6.39787-12.62551-16.40075-12.62551-30.01041v-65.07102c0-13.87742,3.80538-24.38745,11.4197-31.52831,7.61254-7.13909,18.0871-10.7104,31.42191-10.7104,13.33835,0,23.67992,3.77347,31.0247,11.3204,7.34301,7.54339,11.0154,17.9151,11.0154,31.11691ZM1309.32605,456.962v-53.35341c0-8.62507-1.31575-15.0584-3.9437-19.3-2.62972-4.24515-8.05408-6.3695-16.2713-6.3695-8.21899,0-13.64335,2.05519-16.2713,6.1638-2.6244,4.11038-3.93661,10.54372-3.93661,19.3v53.96341c0,6.46525,1.64912,11.55092,4.9509,15.257,3.30001,3.70254,8.38568,5.55381,15.257,5.55381,6.33049,0,11.28139-1.95234,14.8527-5.8588,3.57486-3.90469,5.36229-9.02405,5.36229-15.35631Z" fill="#444444"/>
      <path d="M1596.33758,498.59071h-67.09961v-141.46244h67.50391v22.22941h-45.27451v35.76991h27.691l-6.2631,21.21511h-21.4279v42.04011h44.87021v20.20791Z" fill="#444444"/>
      <path d="M1690.29277,498.59071h-67.09961v-141.46244h67.50391v22.22941h-45.27451v35.76991h27.691l-6.2631,21.21511h-21.4279v42.04011h44.87021v20.20791Z" fill="#444444"/>
    </g>
    <path d="M1413.42258,353.91254v5.31442c-21.74531,5.60878-32.61708,26.17133-32.61708,61.69121,0,38.47234,13.52809,61.10249,40.58604,67.89048v-85.74883c0-12.49606.78732-21.59636,2.36196-27.30266,1.57287-5.80561,5.01828-10.87354,10.33093-15.20203,5.41195-4.42779,11.90557-6.64258,19.48088-6.64258,13.28338,0,25.58261,6.24892,36.89769,18.74498,11.41261,12.49606,17.12069,28.77978,17.12069,48.85114,0,18.79286-5.85526,35.56953-17.564,50.32825-11.60944,14.75872-29.17344,23.171-52.68844,25.23683v60.65918h-15.9397v-60.65918c-20.46503-1.7697-36.89769-9.39643-49.29445-22.87487-12.29923-13.57951-18.44885-31.19139-18.44885-52.8374,0-19.48088,5.60878-35.3727,16.82455-47.67193,11.21755-12.39676,25.53296-18.98969,42.94978-19.77701ZM1437.33125,488.80865c30.99279-4.62462,46.48918-24.64634,46.48918-60.06869,0-16.33159-3.34434-30.00863-10.0348-41.02936-6.59293-11.11825-14.36506-16.67737-23.31995-16.67737-3.24681,0-6.00066,1.18098-8.2651,3.54294-2.16336,2.26266-3.54117,4.96863-4.13166,8.11614-.49119,3.14928-.73767,9.34855-.73767,18.5978v87.51853Z" fill="#ff6100"/>
    <g>
      <path d="M179.15454,309.05542h-45.33125l-2.61731-3.48975c-15.11337,5.23462-28.19106,7.85193-39.23128,7.85193-25.57375,0-47.29601-7.26499-65.17032-21.79673C8.93361,277.09089,0,255.43957,0,226.67043V89.79715C0,52.59801,12.63969,26.29723,37.91908,10.89482,50.99854,3.63161,66.54636,0,84.56253,0h5.66729c20.34267.87066,39.08588,5.66552,56.23316,14.38457l-14.38457,43.1537c-13.95012-5.2293-27.17321-7.84484-39.67105-7.84484-13.95012,0-24.84672,2.54461-32.69155,7.63205-7.84484,5.08389-11.76726,14.6009-11.76726,28.54925v141.66813c0,13.95012,3.70431,23.68701,11.1147,29.2089,7.40862,5.51834,18.23251,8.27751,32.47167,8.27751,26.44618,0,39.67105-12.35066,39.67105-37.05374v-3.92242h-24.84672l-15.257-45.77101h88.05228v130.77331Z" fill="#444444"/>
      <path d="M442.44107,309.05542h-48.821l-29.2089-85.0023h-63.63824v85.0023h-47.94856V3.92242h103.30929c28.18751,0,49.54448,9.955,64.07091,29.86145,14.52997,19.90291,21.79673,44.52974,21.79673,73.8805,0,14.24271-.36529,25.57729-1.09232,34.00376-.72348,8.42646-3.70076,19.32483-8.93006,32.69155-5.23107,13.3685-13.07769,24.5559-23.54161,33.56399l34.00376,101.13174ZM300.77293,178.28211h44.02614c9.00809,0,16.63482-1.74133,22.88196-5.22753,6.25069-3.48975,10.82744-7.34124,13.73201-11.55447,2.90812-4.21323,5.23107-10.16779,6.9724-17.86722,1.74487-7.70298,2.69001-13.73379,2.83719-18.0942.14541-4.35864.21988-10.31674.21988-17.87432,0-22.37481-4.50759-37.1956-13.51922-44.45881-9.00809-7.26676-22.95644-10.90191-41.8415-10.90191h-35.30887v125.97846Z" fill="#444444"/>
      <path d="M703.11235,309.05542h-57.1056l-17.87432-79.76768h-70.17797l-17.00188,79.76768h-54.04852L558.38714,3.92242h67.56775l77.15746,305.133ZM616.79785,178.28211l-24.84672-94.15225-22.66208,94.15225h47.50879Z" fill="#444444"/>
      <path d="M802.49686,309.05542h-47.94856V52.30365h-62.77289V3.92242h175.23212v48.38123h-64.51067v256.75177Z" fill="#444444"/>
      <path d="M981.65001,309.05542h-47.94856V50.99854l-27.02426-.87244V3.92242h74.97282v305.133Z" fill="#444444"/>
      <path d="M1140.32182,309.05542h-47.94856V52.30365h-62.77289V3.92242h175.23212v48.38123h-64.51067v256.75177Z" fill="#444444"/>
      <path d="M1385.73752,208.79612V3.48265h47.94856v224.49289c0,15.40241-2.68824,28.76914-8.06472,40.10372-5.37648,11.33459-12.64324,20.05541-21.79673,26.15892-9.15527,6.09996-18.81768,10.60401-28.98902,13.51213-10.17134,2.9028-21.0697,4.35509-32.69155,4.35509-11.62362,0-22.59469-1.45229-32.91144-4.35509-10.31852-2.90812-20.05541-7.41217-29.2089-13.51213-9.14995-6.10351-16.41316-14.82433-21.78964-26.15892-5.37648-11.33459-8.06472-24.70131-8.06472-40.10372V3.48265h47.94856v205.31346c0,19.76105,2.97905,34.07469,8.93716,42.94091,5.95811,8.86268,17.50903,13.29225,34.65631,13.29225,17.43455,0,29.13088-4.42957,35.08898-13.29225,5.95811-8.86623,8.93716-23.17987,8.93716-42.94091Z" fill="#444444"/>
      <path d="M1602.37504,309.05542h-90.6625V3.48265h81.94522c32.84051,0,57.90356,9.01163,75.1927,27.03136,17.29269,18.01617,25.93904,41.99045,25.93904,71.92284v119.43873c0,58.1199-30.80482,87.17984-92.41446,87.17984ZM1646.84094,226.23067V98.07466c0-15.98226-3.9969-27.67859-11.98714-35.08898-7.99202-7.40862-20.26997-11.1147-36.83386-11.1147h-38.35885v213.1583h35.74154c7.26676,0,13.37027-.36174,18.30699-1.08523,4.94026-.72703,10.24404-2.25557,15.90956-4.58207,5.66907-2.3265,9.955-6.24892,12.85958-11.76726,2.90812-5.52189,4.36218-12.64324,4.36218-21.36406Z" fill="#444444"/>
    </g>
  </g>
`;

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

export function labelConfigFromCoffee(
  coffee: CoffeeProduct | PublicCoffeeProduct,
  language: 'es' | 'en' = 'es'
): LabelConfig {
  return {
    id: `label-${coffee.id}`,
    linkedCoffeeId: coffee.id,
    commercialReference: coffee.commercialName,
    variety: coffee.variety,
    process: coffee.process,
    edition: coffee.edition ?? '',
    notes: coffee.tastingNotes,
    region: coffee.region ?? '',
    country: coffee.country ?? '',
    weight: coffee.presentation,
    language,
    templateStyle: coffee.templateStyle,
    widthMm: 60,
    heightMm: 95,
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
  ].join(' ');

  if (containsRestrictedSourceInfo(combinedText)) {
    issues.push({
      field: 'security',
      message:
        'Las etiquetas públicas no deben incluir bloques CREATOR, FARM ni nombres de proveedor restringidos.',
    });
  }

  // Factor de ancho útil en viewBox (10 unidades = 1 mm)
  const vbW = Math.max(400, config.widthMm * 10);
  const vbH = Math.max(600, config.heightMm * 10);
  const isAccentStrip =
    config.templateStyle === 'hidro-honey' || config.templateStyle === 'christmas';
  const usableWidthUnits = isAccentStrip ? vbW * 0.72 - 76 : vbW - 88;

  const charsTitle = Math.max(10, Math.floor(usableWidthUnits / 24));
  const charsBody = Math.max(16, Math.floor(usableWidthUnits / 14.5));
  const charsNotes = Math.max(18, Math.floor(usableWidthUnits / 12.8));

  const titleLines = wrapTextLines(config.commercialReference, charsTitle);
  const editionLines = wrapTextLines(config.edition, charsBody);
  const varietyLines = wrapTextLines(config.variety, charsBody);
  const processLines = wrapTextLines(config.process.replace(/·/g, '\n'), charsBody).flatMap(
    (seg) => wrapTextLines(seg, charsBody)
  );
  const notesLines = wrapTextLines(config.notes, charsNotes);
  const regionLines = wrapTextLines(
    [config.region, config.country].filter(Boolean).join(', '),
    charsNotes
  );

  // Check overly long unbroken words that exceed usable width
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
  checkLongWord('process', config.process, charsBody + 2, 'Proceso');
  checkLongWord('notes', config.notes, charsNotes + 2, 'Notas de cata');

  // Vertical space budget (logo top ~ 195u, bottom footer ~ 115u)
  const availableVerticalUnits = vbH - 315;
  const estimatedVerticalUnits =
    titleLines.length * 46 +
    (editionLines.length > 0 ? editionLines.length * 28 + 14 : 0) +
    varietyLines.length * 32 +
    processLines.length * 26 +
    notesLines.length * 24 +
    regionLines.length * 22 +
    56;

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

/**
 * Construye una etiqueta SVG real, autónoma y lista para impresión o exportación PNG.
 * NO incluye controles del panel, footer de sitio ni bloques CREATOR/FARM.
 */
export function buildLabelSvg(config: LabelConfig): string {
  const vbW = Math.round(config.widthMm * 10);
  const vbH = Math.round(config.heightMm * 10);
  const padX = 46;
  const isStrip =
    config.templateStyle === 'hidro-honey' || config.templateStyle === 'christmas';
  const stripWidth = isStrip ? Math.round(vbW * 0.24) : 0;
  const contentWidth = vbW - padX * 2 - stripWidth;

  const isEs = config.language === 'es';
  const labels = {
    region: isEs ? 'REGIÓN' : 'REGION',
    varietyFallback: isEs ? 'Especialidad' : 'Specialty',
    decafBadge: 'DECAF',
  };

  // Logo scale fitted cleanly inside content area
  const maxLogoW = Math.min(contentWidth * 0.78, 360);
  const logoScale = maxLogoW / 1694.7895;
  const logoH = 557.73293 * logoScale;
  const logoX = padX;
  const logoY = 38;

  // Typography line wrapping
  const charsTitle = Math.max(10, Math.floor(contentWidth / 24));
  const charsBody = Math.max(16, Math.floor(contentWidth / 14.5));
  const charsNotes = Math.max(18, Math.floor(contentWidth / 12.8));

  const titleLines = wrapTextLines(config.commercialReference || 'GRATITUD', charsTitle);
  const editionLines = wrapTextLines(config.edition, charsBody);
  const varietyLines = wrapTextLines(config.variety || labels.varietyFallback, charsBody);

  // Split process on '·' for clean editorial lines
  const rawProcessSegments = config.process
    .split('·')
    .map((s) => s.trim())
    .filter(Boolean);
  const processLines = rawProcessSegments.flatMap((seg) => wrapTextLines(seg, charsBody));
  const notesLines = wrapTextLines(config.notes, charsNotes);
  const locationText = [config.region, config.country].filter(Boolean).join(', ');
  const locationLines = wrapTextLines(locationText, charsNotes);

  // Strip accent definitions
  let defsXml = '';
  let stripXml = '';
  if (config.templateStyle === 'hidro-honey') {
    defsXml = `
      <linearGradient id="hidroStrip" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#D8CBE8"/>
        <stop offset="55%" stop-color="#E7C2B0"/>
        <stop offset="100%" stop-color="#FF6100" stop-opacity="0.72"/>
      </linearGradient>`;
    stripXml = `<rect x="${vbW - stripWidth}" y="0" width="${stripWidth}" height="${vbH}" fill="url(#hidroStrip)"/>`;
  } else if (config.templateStyle === 'christmas') {
    defsXml = `
      <linearGradient id="christmasStrip" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#9B1C1C"/>
        <stop offset="52%" stop-color="#C24600"/>
        <stop offset="100%" stop-color="#1E4A3B"/>
      </linearGradient>`;
    stripXml = `
      <rect x="${vbW - stripWidth}" y="0" width="${stripWidth}" height="${vbH}" fill="url(#christmasStrip)"/>
      <path d="M${vbW - stripWidth * 0.5} 56 L${vbW - stripWidth * 0.5 + 4} 68 L${vbW - stripWidth * 0.5 + 16} 72 L${vbW - stripWidth * 0.5 + 4} 76 L${vbW - stripWidth * 0.5} 88 L${vbW - stripWidth * 0.5 - 4} 76 L${vbW - stripWidth * 0.5 - 16} 72 L${vbW - stripWidth * 0.5 - 4} 68 Z" fill="#FAF7F2" opacity="0.9"/>
    `;
  }

  let y = Math.round(logoY + logoH + 46);
  const textBlocks: string[] = [];

  // Optional Edition / Limited kicker
  if (config.templateStyle === 'competencia') {
    textBlocks.push(
      `<text x="${padX}" y="${y}" font-family="'Archivo', 'Helvetica Neue', Arial, sans-serif" font-size="22" font-weight="500" letter-spacing="1.5" fill="#444444">${escapeXml(config.edition || 'Limited Edition')}</text>`
    );
    y += 30;
  } else if (editionLines.length > 0) {
    const editionColor = config.templateStyle === 'christmas' ? '#9B1C1C' : '#C24600';
    for (const line of editionLines) {
      textBlocks.push(
        `<text x="${padX}" y="${y}" font-family="'Archivo', 'Helvetica Neue', Arial, sans-serif" font-size="21" font-weight="600" letter-spacing="1.8" fill="${editionColor}">${escapeXml(line.toUpperCase())}</text>`
      );
      y += 26;
    }
    y += 8;
  }

  // Commercial Reference Title
  for (const line of titleLines) {
    textBlocks.push(
      `<text x="${padX}" y="${y}" font-family="'Archivo', 'Helvetica Neue', Arial, sans-serif" font-size="38" font-weight="700" letter-spacing="2.2" fill="#222220">${escapeXml(line)}</text>`
    );
    y += 44;
  }

  y += 10;

  // Variety
  for (const line of varietyLines) {
    textBlocks.push(
      `<text x="${padX}" y="${y}" font-family="'Archivo', 'Helvetica Neue', Arial, sans-serif" font-size="25" font-weight="700" font-style="italic" fill="#222220">${escapeXml(line)}</text>`
    );
    y += 30;
  }

  // Process lines
  y += 4;
  for (const line of processLines) {
    textBlocks.push(
      `<text x="${padX}" y="${y}" font-family="'Source Sans 3', 'Helvetica Neue', Arial, sans-serif" font-size="21" font-weight="600" fill="#444444">${escapeXml(line)}</text>`
    );
    y += 25;
  }

  // Tasting notes
  if (notesLines.length > 0) {
    y += 14;
    for (const line of notesLines) {
      textBlocks.push(
        `<text x="${padX}" y="${y}" font-family="'Source Sans 3', Georgia, serif" font-size="20" font-style="italic" fill="#333330">${escapeXml(line)}</text>`
      );
      y += 24;
    }
  }

  // Decaf marker when applicable
  if (config.templateStyle === 'decaf') {
    y += 8;
    textBlocks.push(
      `<rect x="${padX}" y="${y - 20}" width="92" height="28" rx="4" fill="#34483C"/>` +
        `<text x="${padX + 46}" y="${y}" text-anchor="middle" font-family="'Archivo', Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="2" fill="#FFFFFF">${labels.decafBadge}</text>`
    );
  }

  // Bottom Metadata (Region & Weight — strictly NO CREATOR / NO FARM)
  const footerBaseline = vbH - 44;
  const regionStartY = footerBaseline - Math.max(0, locationLines.length - 1) * 22 - 22;

  const bottomXml: string[] = [];
  bottomXml.push(
    `<line x1="${padX}" y1="${regionStartY - 24}" x2="${padX + contentWidth}" y2="${regionStartY - 24}" stroke="#444444" stroke-opacity="0.18" stroke-width="1.5"/>`
  );

  if (locationLines.length > 0) {
    bottomXml.push(
      `<text x="${padX}" y="${regionStartY}" font-family="'Archivo', Arial, sans-serif" font-size="16" font-weight="600" letter-spacing="1.6" fill="#555552">${labels.region}</text>`
    );
    let locY = regionStartY + 22;
    for (const line of locationLines) {
      bottomXml.push(
        `<text x="${padX}" y="${locY}" font-family="'Source Sans 3', Arial, sans-serif" font-size="19" font-weight="700" fill="#222220">${escapeXml(line)}</text>`
      );
      locY += 22;
    }
  }

  // Weight right-aligned
  const weightX = padX + contentWidth;
  bottomXml.push(
    `<text x="${weightX}" y="${footerBaseline}" text-anchor="end" font-family="'Archivo', Arial, sans-serif" font-size="26" font-weight="700" fill="#222220">${escapeXml(config.weight || '250g')}</text>`
  );

  // Subtle corner hole punch guide (for hanging cord) when width/height represent hang tag
  const grommetXml = `<circle cx="${vbW - stripWidth - 26}" cy="34" r="7" fill="none" stroke="#444444" stroke-opacity="0.22" stroke-width="1.5"/>`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${config.widthMm}mm" height="${config.heightMm}mm" viewBox="0 0 ${vbW} ${vbH}" role="img" aria-label="Etiqueta ${escapeXml(config.commercialReference)}">
  <defs>${defsXml}</defs>
  <rect x="0" y="0" width="${vbW}" height="${vbH}" fill="#FFFFFF"/>
  ${stripXml}
  ${grommetXml}
  <g transform="translate(${logoX}, ${logoY}) scale(${logoScale.toFixed(6)})">
    ${GRATITUD_LOGO_PATHS}
  </g>
  ${textBlocks.join('\n  ')}
  ${bottomXml.join('\n  ')}
</svg>`;
}
