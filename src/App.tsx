/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MASTERS_DATA } from "./data";
import { GalleryHall } from "./components/GalleryHall";
import { DossierDetail } from "./components/DossierDetail";

export default function App() {
  const [selectedMasterId, setSelectedMasterId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeMaster = MASTERS_DATA.find((m) => m.id === selectedMasterId);
  const viewKey = activeMaster ? `dossier-${activeMaster.id}` : "gallery";
  const pageTransition = shouldReduceMotion
    ? { duration: 0.12 }
    : { duration: 0.42, ease: [0.22, 1, 0.36, 1] };

  return (
    <div className="min-h-screen bg-[#060708] text-stone-100 font-sans selection:bg-amber-500/20 selection:text-white">
      <AnimatePresence
        mode="wait"
        initial={false}
        onExitComplete={() => window.scrollTo({ top: 0, behavior: "instant" })}
      >
        <motion.div
          key={viewKey}
          className="min-h-screen"
          initial={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : 14,
            filter: shouldReduceMotion ? "none" : "blur(6px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
          }}
          exit={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : -10,
            filter: shouldReduceMotion ? "none" : "blur(8px)",
          }}
          transition={pageTransition}
        >
          {selectedMasterId && activeMaster ? (
            <DossierDetail
              master={activeMaster}
              onBack={() => setSelectedMasterId(null)}
            />
          ) : (
            <GalleryHall onSelectMaster={(id) => setSelectedMasterId(id)} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
