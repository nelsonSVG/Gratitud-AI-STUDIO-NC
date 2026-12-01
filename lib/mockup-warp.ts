import { BagFinish, LabelConfig, LabelTemplateStyle } from './types';
import { ASSETS } from './links';
import { drawLabelToCanvas2D } from './label-svg';

export interface Point2D {
  x: number;
  y: number;
}

export interface Quad2D {
  tl: Point2D;
  tr: Point2D;
  br: Point2D;
  bl: Point2D;
}

/** Resolución nativa de los tres mockups oficiales aportados */
export const OFFICIAL_MOCKUP_WIDTH = 1426;
export const OFFICIAL_MOCKUP_HEIGHT = 1103;

/**
 * Coordenadas sub-píxel medidas de la etiqueta colgante blanca en los 3 PNG oficiales
 * (`gratitud_azul_32f18d1f.png`, `gratitud_rojo_512a6761.png`, `gratitud_transparente_257da25d.png`).
 */
export const OFFICIAL_CARD_QUAD: Quad2D = {
  tl: { x: 73.1, y: 417.8 },
  tr: { x: 380.9, y: 306.7 },
  br: { x: 568.5, y: 795.3 },
  bl: { x: 257.7, y: 931.6 },
};

/** Centro medido del ojal metálico y cordón sobre la esquina superior derecha de la tarjeta */
export const OFFICIAL_GROMMET_CENTER: Point2D = { x: 359.7, y: 356.9 };

export const OFFICIAL_MOCKUP_ASSETS: Record<
  BagFinish,
  {
    name: string;
    src: string;
    christmasOnly?: boolean;
    blendAncestrosOnly?: boolean;
  }
> = {
  'azul-petroleo': {
    name: 'Azul petróleo',
    src: ASSETS.mockups.azul,
  },
  transparente: {
    name: 'Transparente (exclusivo Blend Ancestros)',
    src: ASSETS.mockups.transparente,
    blendAncestrosOnly: true,
  },
  'navidad-rojo': {
    name: 'Rojo Navidad (exclusivo Navidad)',
    src: ASSETS.mockups.navidad,
    christmasOnly: true,
  },
};

/**
 * Determina si una referencia pertenece a una edición navideña.
 * Regla de marca: el empaque rojo se utiliza únicamente para PAPAYO Christmas Edition / Navidad.
 */
export function isChristmasEdition(input: {
  templateStyle?: LabelTemplateStyle;
  edition?: string;
  commercialName?: string;
}): boolean {
  if (input.templateStyle === 'christmas') return true;
  const hay = `${input.edition ?? ''} ${input.commercialName ?? ''}`.toLowerCase();
  return /christmas|navidad|navideñ|xmas/.test(hay);
}

/**
 * Determina si una referencia corresponde al Blend Ancestros.
 * Regla de marca: el empaque transparente se utiliza únicamente para el Blend Ancestros.
 */
export function isTransparentBlendEdition(input: {
  templateStyle?: LabelTemplateStyle;
  edition?: string;
  commercialName?: string;
}): boolean {
  if (input.templateStyle === 'blend') return true;
  const hay = `${input.edition ?? ''} ${input.commercialName ?? ''}`.toLowerCase();
  return /ancestros/.test(hay);
}

/**
 * Garantiza la asignación oficial de empaques:
 * - Rojo Navidad: exclusivo PAPAYO Christmas Edition / Navidad.
 * - Transparente: exclusivo Blend Ancestros.
 * - Azul petróleo: resto del catálogo.
 */
export function resolveAllowedBagFinish(
  requestedBag: BagFinish,
  context: {
    templateStyle?: LabelTemplateStyle;
    edition?: string;
    commercialName?: string;
  }
): { finish: BagFinish; wasRestricted: boolean } {
  if (requestedBag === 'navidad-rojo' && !isChristmasEdition(context)) {
    return { finish: 'azul-petroleo', wasRestricted: true };
  }
  if (requestedBag === 'transparente' && !isTransparentBlendEdition(context)) {
    return { finish: 'azul-petroleo', wasRestricted: true };
  }
  return { finish: requestedBag, wasRestricted: false };
}

/**
 * Resuelve un sistema lineal 8x8 por eliminación gaussiana con pivoteo parcial.
 */
function solveLinear8(A: number[][], b: number[]): number[] {
  const n = 8;
  const M = A.map((row, idx) => [...row, b[idx]]);

  for (let col = 0; col < n; col++) {
    let pivot = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(M[r][col]) > Math.abs(M[pivot][col])) pivot = r;
    }
    [M[col], M[pivot]] = [M[pivot], M[col]];

    const div = M[col][col];
    if (Math.abs(div) < 1e-12) {
      throw new Error('Matriz singular al calcular homografía');
    }
    for (let j = col; j <= n; j++) M[col][j] /= div;

    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = M[r][col];
      for (let j = col; j <= n; j++) {
        M[r][j] -= factor * M[col][j];
      }
    }
  }
  return M.map((row) => row[n]);
}

/**
 * Calcula los 8 parámetros de la transformación proyectiva 2D (x, y) -> (X, Y)
 * mapeando un rectángulo de tamaño (srcW, srcH) sobre las 4 esquinas dstQuad.
 */
export function computeProjectiveMatrix(
  srcW: number,
  srcH: number,
  dst: Quad2D
): [number, number, number, number, number, number, number, number] {
  const src: Point2D[] = [
    { x: 0, y: 0 },
    { x: srcW, y: 0 },
    { x: srcW, y: srcH },
    { x: 0, y: srcH },
  ];
  const targets: Point2D[] = [dst.tl, dst.tr, dst.br, dst.bl];

  const A: number[][] = [];
  const b: number[] = [];

  for (let i = 0; i < 4; i++) {
    const { x, y } = src[i];
    const { x: X, y: Y } = targets[i];
    A.push([x, y, 1, 0, 0, 0, -x * X, -y * X]);
    b.push(X);
    A.push([0, 0, 0, x, y, 1, -x * Y, -y * Y]);
    b.push(Y);
  }

  const h = solveLinear8(A, b);
  return [h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7]];
}

/**
 * Aplica una homografía H a un punto 2D (x, y).
 */
export function applyHomography(
  h: [number, number, number, number, number, number, number, number],
  x: number,
  y: number
): Point2D {
  const [h0, h1, h2, h3, h4, h5, h6, h7] = h;
  const denom = h6 * x + h7 * y + 1;
  return {
    x: (h0 * x + h1 * y + h2) / denom,
    y: (h3 * x + h4 * y + h5) / denom,
  };
}

/**
 * Genera el string CSS `matrix3d(...)` para transformar un elemento HTML/SVG de (srcW x srcH)
 * exactamente sobre el cuadrilátero dstQuad escalado por `scale`.
 */
export function toCssMatrix3d(
  srcW: number,
  srcH: number,
  dst: Quad2D,
  scale = 1
): string {
  const scaledDst: Quad2D = {
    tl: { x: dst.tl.x * scale, y: dst.tl.y * scale },
    tr: { x: dst.tr.x * scale, y: dst.tr.y * scale },
    br: { x: dst.br.x * scale, y: dst.br.y * scale },
    bl: { x: dst.bl.x * scale, y: dst.bl.y * scale },
  };
  const [h0, h1, h2, h3, h4, h5, h6, h7] = computeProjectiveMatrix(srcW, srcH, scaledDst);

  // Column-major 4x4 para CSS matrix3d
  const vals = [
    h0, h3, 0, h6,
    h1, h4, 0, h7,
    0,  0,  1, 0,
    h2, h5, 0, 1,
  ].map((n) => Number(n.toFixed(8)));

  return `matrix3d(${vals.join(', ')})`;
}

function loadBrowserImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`No se pudo cargar imagen: ${src}`));
    img.src = src;
  });
}

/**
 * Dibuja un triángulo texturizado afín desde `srcCanvas` al canvas destino `ctx`.
 */
function drawTexturedTriangle(
  ctx: CanvasRenderingContext2D,
  src: HTMLCanvasElement,
  s0: Point2D,
  s1: Point2D,
  s2: Point2D,
  d0: Point2D,
  d1: Point2D,
  d2: Point2D
) {
  ctx.save();
  ctx.beginPath();
  // Ligero solape de 0.35px hacia el centroide para evitar micro-costuras entre triángulos
  const cx = (d0.x + d1.x + d2.x) / 3;
  const cy = (d0.y + d1.y + d2.y) / 3;
  const expand = (p: Point2D) => {
    const vx = p.x - cx;
    const vy = p.y - cy;
    const len = Math.hypot(vx, vy) || 1;
    return { x: p.x + (vx / len) * 0.45, y: p.y + (vy / len) * 0.45 };
  };
  const e0 = expand(d0);
  const e1 = expand(d1);
  const e2 = expand(d2);

  ctx.moveTo(e0.x, e0.y);
  ctx.lineTo(e1.x, e1.y);
  ctx.lineTo(e2.x, e2.y);
  ctx.closePath();
  ctx.clip();

  const denom = s0.x * (s2.y - s1.y) - s1.x * s2.y + s2.x * s1.y + (s1.x - s2.x) * s0.y;
  if (Math.abs(denom) < 1e-6) {
    ctx.restore();
    return;
  }

  const m11 = -(s0.y * (d2.x - d1.x) - s1.y * d2.x + s2.y * d1.x + (s1.y - s2.y) * d0.x) / denom;
  const m12 = (s1.y * d2.y + s0.y * (d1.y - d2.y) - s2.y * d1.y + (s2.y - s1.y) * d0.y) / denom;
  const m21 = (s0.x * (d2.x - d1.x) - s1.x * d2.x + s2.x * d1.x + (s1.x - s2.x) * d0.x) / denom;
  const m22 = -(s1.x * d2.y + s0.x * (d1.y - d2.y) - s2.x * d1.y + (s2.x - s1.x) * d0.y) / denom;
  const dx = (s0.x * (s2.y * d1.x - s1.y * d2.x) + s0.y * (s1.x * d2.x - s2.x * d1.x) + (s2.x * s1.y - s1.x * s2.y) * d0.x) / denom;
  const dy = (s0.x * (s2.y * d1.y - s1.y * d2.y) + s0.y * (s1.x * d2.y - s2.x * d1.y) + (s2.x * s1.y - s1.x * s2.y) * d0.y) / denom;

  ctx.transform(m11, m12, m21, m22, dx, dy);
  ctx.drawImage(src, 0, 0);
  ctx.restore();
}

/**
 * Rasteriza la etiqueta activa (estándar HTML/SVG fiel al PDF o imagen personalizada subida) sobre un canvas limpio.
 */
export async function renderLabelToCanvas(
  labelConfig: LabelConfig,
  _svgMarkup: string,
  targetW: number,
  targetH: number
): Promise<HTMLCanvasElement> {
  const canvas = document.createElement('canvas');
  canvas.width = targetW;
  canvas.height = targetH;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Contexto 2D no disponible');

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, targetW, targetH);

  if (labelConfig.designMode === 'custom_image' && labelConfig.customArtworkDataUrl) {
    const artImg = await loadBrowserImage(labelConfig.customArtworkDataUrl);
    const fit = labelConfig.customArtworkFit ?? 'cover';
    const scale =
      fit === 'contain'
        ? Math.min(targetW / artImg.width, targetH / artImg.height)
        : Math.max(targetW / artImg.width, targetH / artImg.height);
    const drawW = artImg.width * scale;
    const drawH = artImg.height * scale;
    const dx = (targetW - drawW) / 2;
    const dy = (targetH - drawH) / 2;
    ctx.drawImage(artImg, dx, dy, drawW, drawH);
    return canvas;
  }

  await drawLabelToCanvas2D(ctx, labelConfig, targetW, targetH);
  return canvas;
}

/**
 * Compone el mockup oficial final (1426x1103 PNG transparente) mapeando la etiqueta
 * sobre el cuadrilátero exacto de la tarjeta y conservando el ojal metálico y cordón encima.
 */
export async function composeOfficialMockupBlob(params: {
  finish: BagFinish;
  labelConfig: LabelConfig;
  svgMarkup: string;
}): Promise<Blob> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready;
  }

  const asset = OFFICIAL_MOCKUP_ASSETS[params.finish];
  const bagImg = await loadBrowserImage(asset.src);

  // Canvas original para extraer la capa original del cordón y ojal metálico
  const baseCanvas = document.createElement('canvas');
  baseCanvas.width = OFFICIAL_MOCKUP_WIDTH;
  baseCanvas.height = OFFICIAL_MOCKUP_HEIGHT;
  const baseCtx = baseCanvas.getContext('2d');
  if (!baseCtx) throw new Error('Canvas base no disponible');
  baseCtx.drawImage(bagImg, 0, 0, OFFICIAL_MOCKUP_WIDTH, OFFICIAL_MOCKUP_HEIGHT);

  // Capturar píxeles originales en la esquina superior derecha donde pasan el cordón y el ojal
  const grommetBox = { x: 305, y: 270, w: 120, h: 145 };
  const origPatch = baseCtx.getImageData(grommetBox.x, grommetBox.y, grommetBox.w, grommetBox.h);

  // Rasterizar etiqueta de alta resolución proporcional a la tarjeta
  const srcW = 900;
  const srcH = Math.round((srcW * params.labelConfig.heightMm) / params.labelConfig.widthMm);
  const labelCanvas = await renderLabelToCanvas(
    params.labelConfig,
    params.svgMarkup,
    srcW,
    srcH
  );

  // Deformación proyectiva por malla de triángulos (18 x 28) sobre OFFICIAL_CARD_QUAD
  const outCanvas = document.createElement('canvas');
  outCanvas.width = OFFICIAL_MOCKUP_WIDTH;
  outCanvas.height = OFFICIAL_MOCKUP_HEIGHT;
  const ctx = outCanvas.getContext('2d');
  if (!ctx) throw new Error('Canvas de salida no disponible');

  ctx.drawImage(bagImg, 0, 0, OFFICIAL_MOCKUP_WIDTH, OFFICIAL_MOCKUP_HEIGHT);

  // Clip ligero dentro de las 4 esquinas redondeadas de la tarjeta física
  const { tl, tr, br, bl } = OFFICIAL_CARD_QUAD;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(tl.x + 3, tl.y + 1);
  ctx.lineTo(tr.x - 3, tr.y + 1);
  ctx.lineTo(br.x - 3, br.y - 2);
  ctx.lineTo(bl.x + 3, bl.y - 2);
  ctx.closePath();
  ctx.clip();

  const H = computeProjectiveMatrix(srcW, srcH, OFFICIAL_CARD_QUAD);
  const cols = 18;
  const rows = 28;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const u0 = (c / cols) * srcW;
      const v0 = (r / rows) * srcH;
      const u1 = ((c + 1) / cols) * srcW;
      const v1 = ((r + 1) / rows) * srcH;

      const s00 = { x: u0, y: v0 };
      const s10 = { x: u1, y: v0 };
      const s11 = { x: u1, y: v1 };
      const s01 = { x: u0, y: v1 };

      const d00 = applyHomography(H, u0, v0);
      const d10 = applyHomography(H, u1, v0);
      const d11 = applyHomography(H, u1, v1);
      const d01 = applyHomography(H, u0, v1);

      drawTexturedTriangle(ctx, labelCanvas, s00, s10, s11, d00, d10, d11);
      drawTexturedTriangle(ctx, labelCanvas, s00, s11, s01, d00, d11, d01);
    }
  }

  // Sombreado sutil realista de papel físico sobre el área proyectada
  const grad = ctx.createLinearGradient(tl.x, tl.y, br.x, br.y);
  grad.addColorStop(0, 'rgba(0,0,0,0.03)');
  grad.addColorStop(0.5, 'rgba(255,255,255,0.01)');
  grad.addColorStop(1, 'rgba(0,0,0,0.06)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, OFFICIAL_MOCKUP_WIDTH, OFFICIAL_MOCKUP_HEIGHT);
  ctx.restore();

  // Restaurar ojal metálico y cordón trenzado reales POR ENCIMA de la etiqueta proyectada
  const composedPatch = ctx.getImageData(grommetBox.x, grommetBox.y, grommetBox.w, grommetBox.h);
  const oData = origPatch.data;
  const cData = composedPatch.data;

  for (let i = 0; i < oData.length; i += 4) {
    const r = oData[i];
    const g = oData[i + 1];
    const b = oData[i + 2];
    const a = oData[i + 3];
    // Los píxeles del ojal metálico, sombra interior y cordón trenzado son claramente más oscuros o cálidos que el papel blanco
    const brightness = (r + g + b) / 3;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    if (a > 120 && (brightness < 216 || chroma > 14)) {
      cData[i] = r;
      cData[i + 1] = g;
      cData[i + 2] = b;
      cData[i + 3] = a;
    }
  }
  ctx.putImageData(composedPatch, grommetBox.x, grommetBox.y);

  return new Promise<Blob>((resolve, reject) => {
    outCanvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error('No fue posible exportar el PNG del mockup'));
    }, 'image/png');
  });
}
