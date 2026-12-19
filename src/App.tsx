import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutServices } from './components/AboutServices';
import { DarkDropSection } from './components/DarkDropSection';
import { CollectionSection } from './components/CollectionSection';
import { ReserveSection, ReservationDraft } from './components/ReserveSection';
import { ProductDrawer } from './components/ProductDrawer';
import { SofaPiece } from './data/catalog';

export function App() {
  const [activePiece, setActivePiece] = useState<SofaPiece | null>(null);
  const [draft, setDraft] = useState<ReservationDraft>({
    pieceId: 'togo',
    optionIndex: 1,
    material: 'Gamuza',
    color: 'Terracotta',
  });

  const scrollToReserve = () => {
    const el = document.getElementById('reserve');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#E8E6E1] text-[#111111] overflow-x-clip">
        <Navbar />
        <main>
          <Hero onSelectPiece={setActivePiece} />
          <AboutServices />
          <DarkDropSection onSelectPiece={setActivePiece} />
          <CollectionSection
            onSelectPiece={setActivePiece}
            onPickMaterial={(material) => {
              setDraft((prev) => ({ ...prev, material }));
              scrollToReserve();
            }}
            onPickColor={(color) => {
              setDraft((prev) => ({ ...prev, color }));
              scrollToReserve();
            }}
          />
          <ReserveSection draft={draft} onChangeDraft={setDraft} />
        </main>

        <ProductDrawer
          piece={activePiece}
          onClose={() => setActivePiece(null)}
          onReserveConfig={(config) => {
            setDraft(config);
            window.setTimeout(scrollToReserve, 120);
          }}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
