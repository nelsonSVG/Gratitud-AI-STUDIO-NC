import {ARCANOS_2027} from './arcanos-data';

export function randomArcanoNumbers(count: number): number[] {
  const pool = ARCANOS_2027.map((arcano) => arcano.guideNumber);
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}
