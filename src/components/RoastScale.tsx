import React from 'react';
import { RoastLevel } from '../types';

interface RoastScaleProps {
  roastLevel: RoastLevel | null;
  roastRank: number;
  compact?: boolean;
}

export const RoastScale: React.FC<RoastScaleProps> = ({
  roastLevel,
  roastRank,
  compact = false,
}) => {
  if (!roastLevel || roastRank === 0) {
    return (
      <span className="label-kicker text-[10px] text-[#C0A27E]">
        Studio Object
      </span>
    );
  }

  return (
    <div className="inline-flex items-center gap-3">
      <div
        className="flex items-center gap-1"
        aria-label={`Roast intensity ${roastRank} out of 5 (${roastLevel})`}
      >
        {[1, 2, 3, 4, 5].map((tick) => {
          const active = tick <= roastRank;
          return (
            <span
              key={tick}
              className={`block transition-colors duration-300 ${
                compact ? 'h-[3px] w-2.5' : 'h-[3px] w-3.5'
              } ${active ? 'bg-[#C0A27E]' : 'bg-[#E8DFD1]/15'}`}
            />
          );
        })}
      </div>
      <span className="label-kicker text-[10px] text-[#E8DFD1]/70">
        {roastLevel}
      </span>
    </div>
  );
};
