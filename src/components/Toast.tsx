import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Toast: React.FC = () => {
  const { toast, dismissToast } = useStore();

  return (
    <div
      className="pointer-events-none fixed bottom-6 left-6 right-6 z-50 flex justify-start sm:right-auto"
      aria-live="polite"
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto flex w-full max-w-sm items-center justify-between gap-5 border border-[#E8DFD1]/12 border-l-2 border-l-[#C0A27E] bg-[#1D1A17]/95 px-5 py-4 shadow-2xl backdrop-blur-md"
          >
            <div className="min-w-0">
              <p className="font-editorial text-lg leading-tight text-[#E8DFD1]">
                {toast.title}
              </p>
              {toast.subtitle && (
                <p className="mt-0.5 truncate text-xs text-[#E8DFD1]/60">
                  {toast.subtitle}
                </p>
              )}
            </div>
            <div className="flex shrink-0 items-center gap-3">
              {toast.actionLabel && toast.onAction && (
                <button
                  type="button"
                  onClick={() => {
                    toast.onAction?.();
                    dismissToast();
                  }}
                  className="label-kicker text-[10px] text-[#C0A27E] transition-colors hover:text-[#E8DFD1]"
                >
                  {toast.actionLabel}
                </button>
              )}
              <button
                type="button"
                onClick={dismissToast}
                aria-label="Dismiss notification"
                className="text-[#E8DFD1]/45 transition-colors hover:text-[#E8DFD1]"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.3} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
