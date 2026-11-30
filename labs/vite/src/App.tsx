import { useEffect, useState } from "react";
import { TarjetaHeroe } from "./TarjetaHeroe";
import type { Heroe } from "../../../packages/dominio/tipos";

export function App() {
  const [heroes, setHeroes] = useState<Heroe[]>([]);
  const [equipo, setEquipo] = useState<Heroe[]>([]);
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(true);
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setCargando(true);
    setError("");
    fetch(
      (import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") +
        "/catalogo",
      { signal: controller.signal }
    )
      .then((r) => {
        if (!r.ok) throw new Error("No pudimos cargar los héroes");
        return r.json();
      })
      .then((datos) => {
        if (!Array.isArray(datos.heroes)) throw new Error("Catálogo inválido");
        setHeroes(datos.heroes);
      })
      .catch((e) => {
        if (!controller.signal.aborted) setError(String(e));
      })
      .finally(() => {
        if (!controller.signal.aborted) setCargando(false);
      });
    return () => controller.abort();
  }, [intento]);

  function handleReclutar(heroe: Heroe) {
    setAviso("");
    setEquipo((actual) => {
      const yaEsta = actual.some((h) => h.id === heroe.id);
      if (yaEsta) {
        return actual.filter((h) => h.id !== heroe.id);
      }
      if (actual.length >= 4) {
        setAviso("El equipo ya tiene el máximo de 4 héroes. Quita uno para reclutar otro.");
        return actual;
      }
      return [...actual, heroe];
    });
  }

  return (
    <main>
      <header>
        <p>RETO 04 / MI LABORATORIO</p>
        <h1>NEXO</h1>
        <p>Tu central empieza aquí. Completa cada paso y mira cómo crece.</p>
      </header>

      <section aria-label="Equipo seleccionado">
        <h2>Equipo seleccionado ({equipo.length}/4)</h2>
        {aviso && <p role="status">{aviso}</p>}
        {equipo.length === 0 ? (
          <p>Aún no has reclutado héroes. Pulsa &ldquo;Reclutar&rdquo; en una tarjeta.</p>
        ) : (
          <ul>
            {equipo.map((miembro) => (
              <li key={miembro.id}>
                <strong>{miembro.nombre}</strong> ({miembro.rol} · {miembro.coste} créditos){" "}
                <button type="button" onClick={() => handleReclutar(miembro)}>
                  Quitar
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      {cargando ? (
        <p role="status">Buscando héroes…</p>
      ) : error ? (
        <div role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => setIntento((n) => n + 1)}>
            Reintentar
          </button>
        </div>
      ) : (
        <>
          <h2>{heroes.length} héroes disponibles</h2>
          <div className="catalogo">
            {heroes.map((heroe) => (
              <TarjetaHeroe
                key={heroe.id}
                heroe={heroe}
                reclutado={equipo.some((h) => h.id === heroe.id)}
                onReclutar={handleReclutar}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
}