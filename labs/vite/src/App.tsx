import { useEffect, useState } from "react";
import { z } from "zod";
import { TarjetaHeroe } from "./TarjetaHeroe";
import { esObjeto, type EstadoCarga } from "../../../packages/dominio/estado";
import type { Heroe } from "../../../packages/dominio/tipos";

const esquemaHeroe = z.object({
  id: z.union([z.number(), z.string()]),
  nombre: z.string().min(1),
  rol: z.string().min(1),
  coste: z.number().finite().nonnegative(),
  fuerza: z.number().finite(),
  inteligencia: z.number().finite(),
  velocidad: z.number().finite(),
});

const esquemaCatalogo = z.object({
  heroes: z.array(esquemaHeroe),
});

function parsearHeroes(raw: unknown): Heroe[] {
  if (!esObjeto(raw)) {
    throw new Error("Respuesta del catálogo inválida: no es un objeto");
  }
  const resultado = esquemaCatalogo.safeParse(raw);
  if (!resultado.success) {
    const detalle = resultado.error.issues[0]?.message ?? "Estructura inválida";
    throw new Error(`Catálogo inválido: ${detalle}`);
  }
  return raw.heroes as Heroe[];
}

export function App() {
  const [estadoCarga, setEstadoCarga] = useState<EstadoCarga<Heroe[]>>({
    estado: "cargando",
  });
  const [equipo, setEquipo] = useState<Heroe[]>([]);
  const [aviso, setAviso] = useState("");
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setEstadoCarga({ estado: "cargando" });
    setAviso("");

    fetch(
      (import.meta.env.VITE_API_URL || "https://frontend-ucaldas-yanethm.fly.dev/api/nexo/v1") +
        "/catalogo",
      { signal: controller.signal }
    )
      .then((r) => {
        if (!r.ok) {
          throw new Error("No pudimos cargar los héroes");
        }
        return r.json();
      })
      .then((datos: unknown) => {
        const heroesValidados = parsearHeroes(datos);
        setEstadoCarga({ estado: "listo", datos: heroesValidados });
      })
      .catch((e: unknown) => {
        if (!controller.signal.aborted) {
          const mensaje = e instanceof Error ? e.message : String(e);
          setEstadoCarga({ estado: "error", mensaje });
        }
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

      {estadoCarga.estado === "cargando" ? (
        <p role="status">Buscando héroes…</p>
      ) : estadoCarga.estado === "error" ? (
        <div role="alert">
          <p>{estadoCarga.mensaje}</p>
          <button type="button" onClick={() => setIntento((n) => n + 1)}>
            Reintentar
          </button>
        </div>
      ) : (
        <>
          <h2>{estadoCarga.datos.length} héroes disponibles</h2>
          <div className="catalogo">
            {estadoCarga.datos.map((heroe) => (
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