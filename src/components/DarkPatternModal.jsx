import { useRef, useEffect, useState } from 'react';

/**
 * =============================================================================
 * DARK PATTERN MODAL — EJERCICIO ACADÉMICO
 * =============================================================================
 *
 * Este componente implementa INTENCIONALMENTE un "dark pattern" (patrón oscuro)
 * con fines educativos. Los dark patterns son técnicas de diseño de interfaz
 * que manipulan al usuario para que tome acciones que no benefician sus intereses.
 *
 * Patrones oscuros implementados aquí:
 *
 * 1. OBSTRUCTION (Obstrucción): El modal aparece sin ser solicitado, interrumpiendo
 *    la experiencia del usuario.
 *
 * 2. INTERFACE INTERFERENCE (Interferencia visual): El botón "Aceptar" es enorme,
 *    verde brillante y prominente, mientras que la opción de "Cerrar" es un texto
 *    gris diminuto, difícil de encontrar y que no parece un botón interactivo.
 *
 * 3. CONFIRMSHAMING: El texto de cierre dice "No, prefiero la ignorancia" para
 *    hacer sentir culpable al usuario por rechazar la oferta.
 *
 * ⚠️ ADVERTENCIA: Esto es un ejercicio académico. NUNCA uses dark patterns en
 * producción. Son éticamente problemáticos, pueden violar regulaciones de
 * protección al consumidor, y erosionan la confianza del usuario.
 *
 * Referencia: https://www.deceptive.design/
 * =============================================================================
 */
export default function DarkPatternModal() {
  const dialogRef = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    // El modal aparece de forma intrusiva después de 30 segundos de navegación
    const timer = setTimeout(() => {
      if (!shown && dialogRef.current) {
        dialogRef.current.showModal();
        setShown(true);
      }
    }, 30000);

    return () => clearTimeout(timer);
  }, [shown]);

  const handleClose = () => {
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      className="m-auto rounded-2xl border border-surface-lighter/50 bg-surface-card p-0 shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm max-w-lg w-[calc(100%-2rem)] sm:w-full"
      aria-labelledby="dp-title"
    >
      <div className="p-8 text-center">
        {/* Emoji grande para llamar la atención */}
        <div className="text-6xl mb-4" aria-hidden="true">📬</div>

        <h2 id="dp-title" className="text-2xl font-bold text-text-primary">
          o kama sona e toki pona!
        </h2>
        <p className="mt-2 text-lg text-primary font-semibold">
          Subscribe to the Toki Pona newsletter!
        </p>
        <p className="mt-3 text-sm text-text-secondary leading-relaxed">
          Receive a new word every week, exclusive lessons, and secrets of the most fascinating minimalist language in the world. Join 50,000+ speakers!
        </p>

        {/*
         * DARK PATTERN: El botón de aceptar es inmenso, verde brillante, y con
         * texto persuasivo. Diseñado para que el ojo del usuario se dirija
         * directamente aquí y haga clic sin pensar.
         */}
        <button
          onClick={handleClose}
          className="mt-6 w-full rounded-2xl bg-success py-4 text-lg font-bold text-white shadow-lg shadow-success/30 transition-all duration-200 hover:bg-success/90 hover:scale-[1.02] hover:shadow-xl active:scale-95"
        >
          🎉 YES! I WANT TO SUBSCRIBE NOW!
        </button>

        {/*
         * DARK PATTERN: El botón de cerrar es texto gris diminuto, sin borde ni
         * fondo, posicionado debajo del botón principal. No parece un elemento
         * interactivo. Además, usa "confirmshaming" para hacer sentir mal al
         * usuario por rechazar la oferta.
         */}
        <button
          onClick={handleClose}
          className="mt-4 text-[10px] text-text-muted/40 hover:text-text-muted/60 transition-opacity cursor-pointer"
          style={{ background: 'none', border: 'none', padding: '2px' }}
        >
          No, I prefer ignorance
        </button>
      </div>
    </dialog>
  );
}
