'use client';

import Image from 'next/image';
import {motion, useReducedMotion} from 'motion/react';
import {arcanoImage} from '@/lib/almas/arcanos-data';

export default function CardFan({
  cards,
  className = '',
  cardWidth = '44%',
  spread = 44,
  rotateStep = 7,
  lift = 7,
}: {
  cards: number[];
  className?: string;
  cardWidth?: string;
  spread?: number;
  rotateStep?: number;
  lift?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <div className={`relative mx-auto aspect-square w-full ${className}`} aria-hidden="true">
      {cards.map((guideNumber, index) => {
        const offset = index - (cards.length - 1) / 2;
        return (
          <div
            key={guideNumber}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
            style={{width: cardWidth, zIndex: index + 1}}
          >
            <motion.div
              initial={reduce ? {opacity: 1} : {opacity: 0, x: 0, y: 0, rotate: 0, scale: 0.92}}
              whileInView={
                reduce
                  ? {opacity: 1}
                  : {
                      opacity: 1,
                      x: offset * spread,
                      y: Math.abs(offset) * lift,
                      rotate: offset * rotateStep,
                      scale: 1,
                    }
              }
              viewport={{once: true, amount: 0.4}}
              transition={{duration: 0.65, delay: index * 0.08, ease: 'easeOut'}}
              className="overflow-hidden rounded-xl border border-[#E3B65C]/30 shadow-2xl"
            >
              <Image src={arcanoImage(guideNumber)} alt="" width={417} height={700} className="h-auto w-full" />
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
