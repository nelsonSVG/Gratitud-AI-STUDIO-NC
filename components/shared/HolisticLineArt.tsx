import React from 'react';
import { HolisticMotifId, TastingModality } from '@/lib/types';

export interface LineArtProps {
  className?: string;
}

/**
 * Marco editorial espacioso que da aire propio e importancia visual
 * a cada ilustración holística line-art dentro de la paleta clara con naranja predominante (#FF6100).
 */
export function HolisticPlate({
  children,
  className = '',
  tone = 'orange',
  label,
}: {
  children: React.ReactNode;
  className?: string;
  tone?: 'orange' | 'ivory' | 'night';
  label?: string;
}) {
  const surfaceStyles =
    tone === 'night'
      ? 'bg-[#332D25] border-[#FF6100]/40 text-[#FAF7F2]'
      : tone === 'ivory'
        ? 'bg-[#FFF7F1] border-[#FF6100]/35 text-[#29251F]'
        : 'bg-[#FFF1E8] border-[#FF6100]/35 text-[#222220]';

  return (
    <div
      className={`relative rounded-[14px] border border-dashed flex flex-col items-center justify-center p-4 overflow-hidden ${surfaceStyles} ${className}`}
    >
      {/* Marcas astronómicas sutiles en las esquinas */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-2 w-2 h-2 border-t border-l border-[#FF6100]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-2 w-2 h-2 border-t border-r border-[#FF6100]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2 w-2 h-2 border-b border-l border-[#FF6100]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#FF6100]/55"
      />

      {children}

      {label && (
        <span
          className={`mt-2 oryzo-label text-[9px] tracking-[0.14em] text-center ${
            tone === 'night' ? 'text-[#FFB98C]' : 'text-[#C24600]'
          }`}
        >
          {label}
        </span>
      )}
    </div>
  );
}

/* ============================================================================
 * 1. ILUSTRACIÓN INSIGNIA DE GRATITUD COFFEE: TAZA, SOL ASTROLÓGICO Y RAMAS
 * ========================================================================== */
export function CoffeeSunMandalaArt({ className = 'w-32 h-32' }: LineArtProps) {
  return (
    <svg viewBox="0 0 160 160" fill="none" className={className} aria-hidden="true">
      {/* Halo astral suave en naranja Gratitud */}
      <circle cx="80" cy="70" r="56" fill="#FF6100" fillOpacity="0.06" />
      <circle
        cx="80"
        cy="70"
        r="58"
        stroke="#FF6100"
        strokeOpacity="0.4"
        strokeWidth="1.1"
        strokeDasharray="3 4"
      />
      <circle cx="80" cy="70" r="46" stroke="#FF6100" strokeOpacity="0.7" strokeWidth="1.2" />

      {/* 12 rayos solares alrededor del horizonte */}
      <path
        d="M80 6 V16 M80 124 V134 M16 70 H26 M134 70 H144 M34.7 24.7 L41.8 31.8 M118.2 108.2 L125.3 115.3 M125.3 24.7 L118.2 31.8 M41.8 108.2 L34.7 115.3 M51 13 L55 21 M109 13 L105 21 M23 41 L31 45 M137 41 L129 45"
        stroke="#FF6100"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Media esfera solar detrás de la taza */}
      <path d="M52 74 A28 28 0 0 1 108 74" stroke="#FF6100" strokeWidth="1.6" fill="#FFF1E8" />
      <path d="M62 74 A18 18 0 0 1 98 74" stroke="#FF6100" strokeOpacity="0.6" strokeWidth="1.1" />

      {/* Vapor consciente en forma de espiral y onda */}
      <path
        d="M71 58 C69 52 74 49 71 43 C69 39 73 36 72 33"
        stroke="#222220"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M81 56 C79 49 85 46 82 39 C80 35 84 32 83 28"
        stroke="#FF6100"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M90 58 C88 53 92 49 90 44"
        stroke="#222220"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Taza cerámica y plato */}
      <path
        d="M48 77 H106 L101.5 104 C100.3 111.5 93.8 117 86.2 117 H67.8 C60.2 117 53.7 111.5 52.5 104 Z"
        fill="#FFFFFF"
        stroke="#222220"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Asa orgánica */}
      <path
        d="M105.5 82 H112.5 C118.5 82 122 86 122 91.5 C122 97 118.5 101 112.5 101 H102.8"
        stroke="#222220"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Plato ceremonial */}
      <path d="M40 121 H114" stroke="#222220" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M52 126 H102" stroke="#FF6100" strokeWidth="1.25" strokeLinecap="round" />

      {/* Detalle simbólico sobre la taza: grano de café / semilla solar */}
      <ellipse cx="77" cy="96" rx="5.5" ry="8" stroke="#FF6100" strokeWidth="1.3" />
      <path d="M77 88.5 C75.2 93 78.8 98 77 103.5" stroke="#FF6100" strokeWidth="1.2" strokeLinecap="round" />

      {/* Hojas de cafeto a los costados */}
      <path d="M26 116 C32 106 39 104 46 108 C39 114 33 116 26 116 Z" stroke="#222220" strokeWidth="1.2" fill="#FFFFFF" />
      <path d="M134 116 C128 106 121 104 114 108 C121 114 127 116 134 116 Z" stroke="#222220" strokeWidth="1.2" fill="#FFFFFF" />
      <circle cx="34" cy="48" r="2.2" fill="#FF6100" />
      <circle cx="126" cy="48" r="2.2" fill="#FF6100" />
    </svg>
  );
}

/* ============================================================================
 * 2. ORIGEN, MONTAÑAS ANDINAS Y FERMENTACIÓN ALQUÍMICA
 * ========================================================================== */
export function OriginMountainSunArt({ className = 'w-28 h-28' }: LineArtProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <circle cx="70" cy="70" r="56" stroke="#FF6100" strokeOpacity="0.4" strokeWidth="1.1" strokeDasharray="3 3" />
      <circle cx="70" cy="46" r="18" fill="#FFF1E8" stroke="#FF6100" strokeWidth="1.5" />
      <path
        d="M70 18 V24 M44 26 L48 30 M96 26 L92 30 M35 46 H42 M98 46 H105"
        stroke="#FF6100"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Montañas en terrazas */}
      <path
        d="M22 98 L54 58 L74 82 L94 64 L118 98 Z"
        fill="#FFFFFF"
        stroke="#222220"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M40 98 L65 72 L86 98" stroke="#222220" strokeOpacity="0.55" strokeWidth="1.15" />
      {/* Rama de cafeto y cerezas en naranja */}
      <path d="M34 114 Q70 104 108 114" stroke="#222220" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="52" cy="112" r="4.5" fill="#FF6100" fillOpacity="0.2" stroke="#FF6100" strokeWidth="1.4" />
      <circle cx="70" cy="108" r="5" fill="#FF6100" fillOpacity="0.25" stroke="#FF6100" strokeWidth="1.4" />
      <circle cx="88" cy="112" r="4.5" fill="#FF6100" fillOpacity="0.2" stroke="#FF6100" strokeWidth="1.4" />
      <path d="M60 116 C64 124 76 124 80 116" stroke="#222220" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/* ============================================================================
 * 3. MEDITATION KIT: ALTAR DE 7 ELEMENTOS EN LINE-ART
 * ========================================================================== */
export function MeditationKitAltarArt({ className = 'w-32 h-32' }: LineArtProps) {
  return (
    <svg viewBox="0 0 160 140" fill="none" className={className} aria-hidden="true">
      {/* Halo zodiacal de calma */}
      <circle cx="80" cy="64" r="50" fill="#FF6100" fillOpacity="0.06" />
      <path
        d="M26 78 A54 54 0 0 1 134 78"
        stroke="#FF6100"
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
      {/* Cuenco artesanal central */}
      <path
        d="M48 82 H112 C110 104 97 114 80 114 C63 114 50 104 48 82 Z"
        fill="#FFFFFF"
        stroke="#222220"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <ellipse cx="80" cy="82" rx="32" ry="5" fill="#FFF1E8" stroke="#FF6100" strokeWidth="1.3" />
      {/* Palo santo y humo espiral */}
      <path d="M18 112 L42 104" stroke="#222220" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="42" cy="104" r="2.2" fill="#FF6100" />
      <path
        d="M42 98 C39 90 46 86 43 78 C40 72 47 68 44 61"
        stroke="#FF6100"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Cono de incienso y hoja de salvia */}
      <polygon
        points="132,112 126,112 129,98"
        fill="#FFF1E8"
        stroke="#222220"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M129 94 C132 88 125 83 128 76 C131 70 124 65 127 59"
        stroke="#FF6100"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Taza pequeña de café ritual encima / junto */}
      <path
        d="M66 56 H94 L91 71 C90.4 73.8 87.8 76 85 76 H75 C72.2 76 69.6 73.8 69 71 Z"
        fill="#FFFFFF"
        stroke="#222220"
        strokeWidth="1.4"
      />
      <path d="M93.5 60 H97.5 C99.5 60 101 61.5 101 63.5 C101 65.5 99.5 67 97.5 67 H92.5" stroke="#222220" strokeWidth="1.2" />
      {/* Sol arriba / llama de presencia */}
      <circle cx="80" cy="36" r="8" stroke="#FF6100" strokeWidth="1.4" />
      <path
        d="M80 21 V25 M66 26 L69 29 M94 26 L91 29 M61 36 H66 M94 36 H99"
        stroke="#FF6100"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Base del altar */}
      <path d="M16 122 H144" stroke="#222220" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M36 127 H124" stroke="#FF6100" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/* ============================================================================
 * 4. TRES PASOS DEL RITUAL DEL MEDITATION KIT (01, 02, 03)
 * ========================================================================== */
export function RitualStepIllustration({
  stepIndex,
  className = 'w-16 h-16',
}: {
  stepIndex: number;
  className?: string;
}) {
  if (stepIndex === 0) {
    // 01. Preparar el espacio: cuenco, palo santo y vela
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <circle cx="40" cy="40" r="32" fill="#FFF1E8" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="2 3" />
        <path d="M22 48 H58 C56 58 49 63 40 63 C31 63 24 58 22 48 Z" fill="#FFFFFF" stroke="#222220" strokeWidth="1.45" />
        <ellipse cx="40" cy="48" rx="18" ry="3.2" stroke="#FF6100" strokeWidth="1.25" />
        <path d="M40 24 C43 29 43 34 40 37 C37 34 37 29 40 24 Z" fill="#FF6100" fillOpacity="0.22" stroke="#FF6100" strokeWidth="1.3" />
        <path d="M28 36 C26 30 31 27 29 21 M51 36 C53 30 49 27 51 21" stroke="#222220" strokeWidth="1.15" strokeLinecap="round" />
      </svg>
    );
  }
  if (stepIndex === 1) {
    // 02. Despertar los sentidos: vial de granos + ondas aromáticas
    return (
      <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
        <circle cx="40" cy="40" r="32" fill="#FFF1E8" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="2 3" />
        <rect x="33" y="25" width="14" height="36" rx="7" fill="#FFFFFF" stroke="#222220" strokeWidth="1.45" />
        <path d="M35 25 H45" stroke="#FF6100" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="40" cy="40" rx="3" ry="4.2" stroke="#FF6100" strokeWidth="1.2" />
        <ellipse cx="39" cy="51" rx="3" ry="4.2" stroke="#222220" strokeWidth="1.2" />
        <path d="M22 36 C25 32 25 26 22 22 M58 36 C55 32 55 26 58 22" stroke="#FF6100" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }
  // 03. Escuchar y contemplar: QR / ondas sonoras lunares
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      <circle cx="40" cy="40" r="32" fill="#FFF1E8" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="2 3" />
      <circle cx="40" cy="40" r="20" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" />
      <circle cx="40" cy="40" r="12" stroke="#FF6100" strokeWidth="1.35" />
      <path d="M32 45 A10 10 0 1 0 32 33 A7.5 10 0 1 1 32 45 Z" stroke="#222220" strokeWidth="1.4" />
      <path d="M46 31 C50 35 50 45 46 49 M52 26 C57 32 57 48 52 54" stroke="#FF6100" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  );
}

/* ============================================================================
 * 5. CUATRO MODALIDADES DE CATA: PERSONAL, REGALO, FAMILIA, EMPRESA
 * ========================================================================== */
export function TastingModalityIllustration({
  modalityId,
  inverted = false,
  className = 'w-16 h-16',
}: {
  modalityId: TastingModality['id'];
  inverted?: boolean;
  className?: string;
}) {
  const ink = inverted ? '#FAF7F2' : '#222220';
  const accent = inverted ? '#FF8A42' : '#FF6100';
  const haloFill = inverted ? 'rgba(255, 97, 0, 0.14)' : '#FFF1E8';

  switch (modalityId) {
    case 'regalo':
      return (
        <svg viewBox="0 0 84 84" fill="none" className={className} aria-hidden="true">
          <circle cx="42" cy="42" r="34" fill={haloFill} stroke={accent} strokeOpacity="0.5" strokeWidth="1.1" strokeDasharray="2 3" />
          {/* Caja regalo */}
          <rect x="23" y="36" width="38" height="26" rx="3" stroke={ink} strokeWidth="1.5" />
          <path d="M20 31 H64 V37 H20 Z" fill={haloFill} stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M42 31 V62" stroke={accent} strokeWidth="1.5" />
          {/* Lazo y sello solar arriba */}
          <path d="M42 31 C35 23 28 24 30 30 C32 33 38 31 42 31 Z" stroke={accent} strokeWidth="1.4" />
          <path d="M42 31 C49 23 56 24 54 30 C52 33 46 31 42 31 Z" stroke={accent} strokeWidth="1.4" />
          <circle cx="42" cy="20" r="2.2" fill={accent} />
        </svg>
      );
    case 'familia':
      return (
        <svg viewBox="0 0 84 84" fill="none" className={className} aria-hidden="true">
          <circle cx="42" cy="42" r="34" fill={haloFill} stroke={accent} strokeOpacity="0.5" strokeWidth="1.1" strokeDasharray="2 3" />
          {/* Mesa compartida circular */}
          <circle cx="42" cy="44" r="21" stroke={ink} strokeWidth="1.4" />
          <circle cx="42" cy="44" r="10" stroke={accent} strokeOpacity="0.55" strokeWidth="1.1" strokeDasharray="2 2" />
          {/* Tres tazas compartiendo */}
          <circle cx="42" cy="30" r="4.5" fill={haloFill} stroke={accent} strokeWidth="1.4" />
          <circle cx="30" cy="51" r="4.5" fill={haloFill} stroke={ink} strokeWidth="1.4" />
          <circle cx="54" cy="51" r="4.5" fill={haloFill} stroke={ink} strokeWidth="1.4" />
          <circle cx="42" cy="44" r="2.5" fill={accent} />
        </svg>
      );
    case 'empresa':
      return (
        <svg viewBox="0 0 84 84" fill="none" className={className} aria-hidden="true">
          <circle cx="42" cy="42" r="34" fill={haloFill} stroke={accent} strokeOpacity="0.5" strokeWidth="1.1" strokeDasharray="2 3" />
          {/* Brújula / retícula global e intercambio */}
          <circle cx="42" cy="42" r="19" stroke={ink} strokeWidth="1.4" />
          <ellipse cx="42" cy="42" rx="9" ry="19" stroke={accent} strokeWidth="1.25" />
          <path d="M23 42 H61 M27 32 H57 M27 52 H57" stroke={ink} strokeOpacity="0.65" strokeWidth="1.1" />
          <circle cx="42" cy="42" r="3.5" fill={accent} />
        </svg>
      );
    case 'personal':
    default:
      return (
        <svg viewBox="0 0 84 84" fill="none" className={className} aria-hidden="true">
          <circle cx="42" cy="42" r="34" fill={haloFill} stroke={accent} strokeOpacity="0.5" strokeWidth="1.1" strokeDasharray="2 3" />
          {/* Loto sensorial + cuchara de catación + sol */}
          <path d="M42 20 C36 28 36 37 42 44 C48 37 48 28 42 20 Z" stroke={accent} strokeWidth="1.45" />
          <path d="M42 44 C32 40 28 33 29 26 C34 29 38 35 42 44 Z" stroke={ink} strokeWidth="1.3" />
          <path d="M42 44 C52 40 56 33 55 26 C50 29 46 35 42 44 Z" stroke={ink} strokeWidth="1.3" />
          {/* Cuchara / taza abajo */}
          <path d="M27 50 H57 C55 58 49 62 42 62 C35 62 29 58 27 50 Z" stroke={ink} strokeWidth="1.45" />
          <circle cx="42" cy="14" r="2" fill={accent} />
        </svg>
      );
  }
}

/* ============================================================================
 * 6. EL ESPACIO EN MODELIA: ARCO CONTEMPLATIVO, DRIPPER Y RAMA
 * ========================================================================== */
export function SpaceSanctuaryArt({ className = 'w-28 h-28' }: LineArtProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <path d="M26 118 V62 A44 44 0 0 1 114 62 V118 Z" fill="#FFF1E8" stroke="#FF6100" strokeWidth="1.4" />
      <path d="M36 118 V64 A34 34 0 0 1 104 64 V118" stroke="#222220" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="3 3" />
      {/* Sol encima del umbral */}
      <circle cx="70" cy="42" r="10" fill="#FFFFFF" stroke="#FF6100" strokeWidth="1.4" />
      <path d="M70 26 V29 M55 32 L58 35 M85 32 L82 35 M52 42 H56 M84 42 H88" stroke="#FF6100" strokeWidth="1.25" strokeLinecap="round" />
      {/* Dripper Origami geométrico y server */}
      <polygon points="56,64 84,64 76,80 64,80" fill="#FFFFFF" stroke="#222220" strokeWidth="1.45" strokeLinejoin="round" />
      <path d="M64 64 L68 80 M76 64 L72 80" stroke="#FF6100" strokeWidth="1.1" />
      <path d="M62 84 H78 L82 104 C82 108 78 111 70 111 C62 111 58 108 58 104 Z" fill="#FFFFFF" stroke="#222220" strokeWidth="1.45" />
      <path d="M20 118 H120" stroke="#222220" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/* ============================================================================
 * 7. LOS 7 SERVICIOS DE ALMAS EN GRATITUD (ESPIRITUALIDAD, ZEN, TAROT, ASTROLOGÍA)
 * ========================================================================== */
export function AlmasServiceIllustration({
  motifId = 'sun',
  className = 'w-20 h-20',
}: {
  motifId?: HolisticMotifId;
  className?: string;
}) {
  switch (motifId) {
    case 'lotus':
      // 01. Sanaciones energéticas: Loto budista, manos / mudra y aura solar
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#FFF1E8" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="3 3" />
          <circle cx="48" cy="40" r="22" stroke="#FF6100" strokeOpacity="0.4" strokeWidth="1.1" />
          {/* Flor de loto */}
          <path d="M48 18 C40 30 40 44 48 56 C56 44 56 30 48 18 Z" fill="#FFFFFF" stroke="#FF6100" strokeWidth="1.5" />
          <path d="M48 56 C34 50 28 40 30 28 C38 33 43 42 48 56 Z" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.4" />
          <path d="M48 56 C62 50 68 40 66 28 C58 33 53 42 48 56 Z" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.4" />
          <path d="M48 58 C31 58 21 51 19 42 C29 44 38 49 48 58 Z" stroke="#29251F" strokeWidth="1.3" />
          <path d="M48 58 C65 58 75 51 77 42 C67 44 58 49 48 58 Z" stroke="#29251F" strokeWidth="1.3" />
          {/* Centro solar */}
          <circle cx="48" cy="39" r="3" fill="#FF6100" />
          {/* Base agua serena / cuenco */}
          <path d="M26 67 Q48 75 70 67" stroke="#FF6100" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M35 73 Q48 77 61 73" stroke="#29251F" strokeOpacity="0.6" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );

    case 'sun':
      // 02. Limpiezas energéticas: Umbral del hogar, ramo de salvia y sol purificador
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#FFF1E8" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="3 3" />
          {/* Casa / umbral sagrado */}
          <path d="M24 44 L48 24 L72 44 V72 H24 V44 Z" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M39 72 V53 A9 9 0 0 1 57 53 V72" stroke="#29251F" strokeWidth="1.3" />
          {/* Sol radiante interior */}
          <circle cx="48" cy="46" r="8" fill="#FFF1E8" stroke="#FF6100" strokeWidth="1.5" />
          <path
            d="M48 31 V35 M36 36 L39 39 M60 36 L57 39 M33 46 H37 M59 46 H63"
            stroke="#FF6100"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          {/* Humo espiral ascendente */}
          <path d="M48 64 C44 59 52 55 48 50" stroke="#FF6100" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="48" cy="14" r="2.2" fill="#FF6100" />
        </svg>
      );

    case 'tarot':
      // 03. Tarot terapéutico y evolutivo: Trío de arcanos con El Sol y lunas
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#FFF1E8" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="3 3" />
          {/* Carta trasera izquierda inclinada */}
          <rect
            x="20"
            y="24"
            width="28"
            height="46"
            rx="3.5"
            transform="rotate(-10 20 24)"
            fill="#FFFFFF"
            stroke="#29251F"
            strokeWidth="1.3"
          />
          {/* Carta trasera derecha inclinada */}
          <rect
            x="48"
            y="20"
            width="28"
            height="46"
            rx="3.5"
            transform="rotate(10 48 20)"
            fill="#FFFFFF"
            stroke="#29251F"
            strokeWidth="1.3"
          />
          {/* Carta central principal El Sol */}
          <rect x="31" y="18" width="34" height="54" rx="4" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.6" />
          <rect x="35" y="22" width="26" height="46" rx="2" stroke="#FF6100" strokeOpacity="0.55" strokeWidth="1" />
          <circle cx="48" cy="42" r="7.5" fill="#FFF1E8" stroke="#FF6100" strokeWidth="1.45" />
          <path
            d="M48 29 V32 M48 52 V55 M35 42 H38 M58 42 H61 M39 33 L41.5 35.5 M54.5 48.5 L57 51 M57 33 L54.5 35.5 M41.5 48.5 L39 51"
            stroke="#FF6100"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <circle cx="48" cy="61" r="1.8" fill="#29251F" />
        </svg>
      );

    case 'constellation':
      // 04. Constelaciones familiares: Órbitas generacionales, nodos y árbol sistémico
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#FFF1E8" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="3 3" />
          <circle cx="48" cy="48" r="28" stroke="#29251F" strokeOpacity="0.28" strokeWidth="1.1" />
          <circle cx="48" cy="48" r="17" stroke="#FF6100" strokeOpacity="0.55" strokeWidth="1.15" />
          {/* Líneas del sistema */}
          <path d="M48 21 L25 56 L48 75 L71 56 Z" stroke="#29251F" strokeWidth="1.35" />
          <path d="M48 21 V75 M25 56 H71" stroke="#FF6100" strokeOpacity="0.65" strokeWidth="1.15" strokeDasharray="2 2" />
          {/* Nodos ancestrales */}
          <circle cx="48" cy="21" r="4" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.45" />
          <circle cx="25" cy="56" r="4" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.45" />
          <circle cx="71" cy="56" r="4" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.45" />
          <circle cx="48" cy="75" r="4" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.45" />
          {/* Centro del presente en naranja */}
          <circle cx="48" cy="48" r="5.5" fill="#FF6100" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );

    case 'sacred-circle':
      // 05. Constelaciones tarológicas: Geometría sagrada + naipe arquetípico
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#FFF1E8" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="3 3" />
          <circle cx="48" cy="48" r="30" stroke="#FF6100" strokeWidth="1.3" />
          <polygon points="48,18 74,63 22,63" stroke="#29251F" strokeWidth="1.3" />
          <polygon points="48,78 74,33 22,33" stroke="#FF6100" strokeOpacity="0.7" strokeWidth="1.2" />
          {/* Carta interna arquetípica */}
          <rect x="38" y="33" width="20" height="30" rx="2.5" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.45" />
          <circle cx="48" cy="48" r="4.5" stroke="#FF6100" strokeWidth="1.4" />
          <circle cx="48" cy="48" r="1.8" fill="#FF6100" />
        </svg>
      );

    case 'moon':
      // 06. Trabajos energéticos y espirituales: Cuenco tibetano, prisma/cuarzo y fases lunares
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#FFF1E8" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="3 3" />
          {/* Arco de tres fases lunares */}
          <path d="M27 28 A6 6 0 1 0 27 38 A4.5 6 0 1 1 27 28 Z" stroke="#29251F" strokeWidth="1.25" />
          <circle cx="48" cy="24" r="5" fill="#FFF1E8" stroke="#FF6100" strokeWidth="1.4" />
          <path d="M69 28 A6 6 0 1 1 69 38 A4.5 6 0 1 0 69 28 Z" stroke="#29251F" strokeWidth="1.25" />
          {/* Péndulo / cristal central */}
          <path d="M48 31 V40" stroke="#FF6100" strokeWidth="1.2" />
          <polygon points="48,39 54,48 48,57 42,48" fill="#FFFFFF" stroke="#FF6100" strokeWidth="1.45" />
          {/* Cuenco tibetano + baqueta */}
          <path d="M25 60 H71 C69 72 60 77 48 77 C36 77 27 72 25 60 Z" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.5" />
          <path d="M56 54 L72 48" stroke="#29251F" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'spiral':
    default:
      // 07. Liberaciones energético-somáticas: Silueta serena y espiral de respiración/desbloqueo
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#FFF1E8" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="3 3" />
          {/* Silueta contemplativa en loto */}
          <circle cx="48" cy="28" r="6" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.45" />
          <path
            d="M48 36 C37 36 33 46 31 58 L24 67 H72 L65 58 C63 46 59 36 48 36 Z"
            fill="#FFFFFF"
            stroke="#29251F"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
          {/* Espiral somática naranja en el plexo/corazón + ondas hacia afuera */}
          <path
            d="M48 49 C48 46.5 51.5 46.5 51.5 49.5 C51.5 53 45 53 45 48.5 C45 43.5 54 43.5 54 49.5 C54 55 43 56 42 49"
            stroke="#FF6100"
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <path d="M23 36 C19 42 19 50 23 56 M73 36 C77 42 77 50 73 56" stroke="#FF6100" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
  }
}

/* ============================================================================
 * 8. SOLSTICIO DE INVIERNO: ECLIPSE Y POLARIDADES
 * ========================================================================== */
export function SolsticePolarityArt({ className = 'w-28 h-28' }: LineArtProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <circle cx="70" cy="70" r="56" fill="#FF6100" fillOpacity="0.06" />
      <circle cx="70" cy="70" r="52" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="3 4" />
      {/* Eje vertical y horizontal */}
      <path d="M70 10 V130 M10 70 H130" stroke="#29251F" strokeOpacity="0.25" strokeWidth="1" />
      {/* Sol en naranja */}
      <circle cx="56" cy="70" r="22" fill="#FFF1E8" stroke="#FF6100" strokeWidth="1.6" />
      {/* Luna creciente superpuesta */}
      <path
        d="M84 48 A22 22 0 1 0 84 92 A17 22 0 1 1 84 48 Z"
        fill="#FFFFFF"
        stroke="#29251F"
        strokeWidth="1.6"
      />
      <circle cx="70" cy="70" r="3" fill="#FF6100" />
      <circle cx="70" cy="24" r="2.2" fill="#FF6100" />
      <circle cx="70" cy="116" r="2.2" fill="#FF6100" />
    </svg>
  );
}

/* ============================================================================
 * 9. MAGIA I: GRIMORIO ABIERTO, PLUMA Y ASTROLABIO PLANETARIO
 * ========================================================================== */
export function MagiaAlchemyArt({ className = 'w-28 h-28' }: LineArtProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <circle cx="70" cy="54" r="42" fill="#FF6100" fillOpacity="0.06" />
      <circle cx="70" cy="54" r="38" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.1" strokeDasharray="3 3" />
      {/* Astrolabio superior */}
      <circle cx="70" cy="46" r="19" stroke="#FF6100" strokeWidth="1.4" />
      <circle cx="70" cy="46" r="10" stroke="#29251F" strokeWidth="1.2" />
      <path d="M70 21 V71 M45 46 H95" stroke="#FF6100" strokeWidth="1.15" />
      <circle cx="70" cy="46" r="2.5" fill="#FF6100" />
      {/* Libro / grimorio abierto debajo */}
      <path
        d="M24 86 Q47 78 70 86 Q93 78 116 86 V116 Q93 108 70 116 Q47 108 24 116 Z"
        fill="#FFFFFF"
        stroke="#29251F"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M70 86 V116" stroke="#FF6100" strokeWidth="1.35" />
      <path d="M34 96 H58 M34 103 H54 M82 96 H106 M86 103 H106" stroke="#29251F" strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

/* ============================================================================
 * 10. PODCAST: MICRÓFONO, ONDAS ARMÓNICAS Y LUNA
 * ========================================================================== */
export function PodcastVoiceAuraArt({ className = 'w-28 h-28' }: LineArtProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <circle cx="70" cy="64" r="46" fill="#FF6100" fillOpacity="0.06" />
      {/* Ondas sonoras concéntricas en naranja */}
      <path d="M35 42 C24 54 24 76 35 88" stroke="#FF6100" strokeWidth="1.45" strokeLinecap="round" />
      <path d="M105 42 C116 54 116 76 105 88" stroke="#FF6100" strokeWidth="1.45" strokeLinecap="round" />
      <path d="M24 33 C10 49 10 81 24 97" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.15" strokeLinecap="round" />
      <path d="M116 33 C130 49 130 81 116 97" stroke="#FF6100" strokeOpacity="0.45" strokeWidth="1.15" strokeLinecap="round" />
      {/* Micrófono de estudio */}
      <rect x="57" y="34" width="26" height="44" rx="13" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.6" />
      <path d="M57 52 H83 M57 60 H83" stroke="#FF6100" strokeWidth="1.2" />
      <path d="M47 64 A23 23 0 0 0 93 64" stroke="#29251F" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M70 87 V110 M54 110 H86" stroke="#29251F" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="70" cy="20" r="2.2" fill="#FF6100" />
    </svg>
  );
}

/* ============================================================================
 * 11. FILOSOFÍA Y ACOMPAÑAMIENTO (FELIPE BIO & RUEDA ASTROLÓGICA CICLO 2027)
 * ========================================================================== */
export function AstrolabeCycle2027Art({ className = 'w-28 h-28' }: LineArtProps) {
  return (
    <svg viewBox="0 0 140 140" fill="none" className={className} aria-hidden="true">
      <circle cx="70" cy="70" r="56" stroke="#FF6100" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="3 4" />
      <circle cx="70" cy="70" r="46" stroke="#FF6100" strokeWidth="1.4" />
      <circle cx="70" cy="70" r="32" stroke="#FAF7F2" strokeOpacity="0.35" strokeWidth="1.1" />
      {/* Estrella de 8 puntas / rosa de los ciclos */}
      <polygon points="70,22 77,63 118,70 77,77 70,118 63,77 22,70 63,63" stroke="#FF6100" strokeWidth="1.3" fill="#FF6100" fillOpacity="0.12" />
      <circle cx="70" cy="70" r="9" fill="#29251F" stroke="#FF6100" strokeWidth="1.5" />
      <circle cx="70" cy="70" r="3" fill="#FF6100" />
    </svg>
  );
}

export function PhilosophySymbolArt({ className = 'w-24 h-24' }: LineArtProps) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <circle cx="60" cy="60" r="48" fill="#FFF1E8" stroke="#FF6100" strokeOpacity="0.4" strokeWidth="1.1" strokeDasharray="3 3" />
      {/* Balanza / discernimiento + ojo solar */}
      <path d="M60 22 V96 M40 96 H80" stroke="#29251F" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M26 44 H94" stroke="#FF6100" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M26 44 L18 68 H34 Z" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M94 44 L86 68 H102 Z" fill="#FFFFFF" stroke="#29251F" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="60" cy="22" r="5" fill="#FFF1E8" stroke="#FF6100" strokeWidth="1.5" />
      <path d="M48 64 Q60 54 72 64 Q60 74 48 64 Z" fill="#FFFFFF" stroke="#FF6100" strokeWidth="1.3" />
      <circle cx="60" cy="64" r="2.2" fill="#FF6100" />
    </svg>
  );
}
