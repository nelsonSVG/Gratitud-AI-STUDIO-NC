'use client';

import Image from 'next/image';
import {motion, useReducedMotion} from 'motion/react';
import {arcanoImage} from '@/lib/almas/arcanos-data';

export default function CardRow({cards, className = ''}: {cards: number[]; className?: string}) {
  const reduce = useReducedMotion();

  return (
    <div className={`relative mx-auto flex h-[190px] w-full max-w-[440px] items-center justify-center sm:h-[210px] ${className}`} aria-hidden="true">
      {cards.map((guideNumber, index) => {
        const offset = index - (cards.length - 1) / 2;
        return (
          <div
            key={guideNumber}
            className="absolute left-1/2 top-1/2 w-[24%] -translate-x-1/2 -translate-y-1/2"
            style={{zIndex: index + 1}}
          >
            <motion.div
              initial={reduce ? {opacity: 1} : {opacity: 0, x: 0, y: 0, rotate: 0, scale: 0.9}}
              whileInView={
                reduce
                  ? {opacity: 1}
                  : {
                      opacity: 1,
                      x: offset * 54,
                      y: Math.abs(offset) * 5,
                      rotate: offset * 4,
                      scale: 1,
                    }
              }
              viewport={{once: true, amount: 0.3}}
              transition={{duration: 0.6, delay: index * 0.07, ease: 'easeOut'}}
              className="overflow-hidden rounded-lg border border-[#E3B65C]/30 shadow-2xl"
            >
              <Image src={arcanoImage(guideNumber)} alt="" width={417} height={700} className="h-auto w-full" />
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
