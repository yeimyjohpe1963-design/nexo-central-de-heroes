import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { z } from "zod";
import { esObjeto, type EstadoCarga } from "../packages/dominio/estado.ts";
import type { Heroe } from "../packages/dominio/tipos.ts";


const esquemaHeroe = z.object({
  id: z.number(),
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

describe("Paso 03 · Validación de catálogo y EstadoCarga<Heroe[]>", () => {
  it("rechaza un fixture donde coste es texto", () => {
    const fixtureCosteTexto = {
      heroes: [
        {
          id: 1,
          nombre: "Voltaria",
          rol: "Vanguardia",
          coste: "18",
          fuerza: 45,
          inteligencia: 50,
          velocidad: 40,
        },
      ],
    };

    assert.throws(() => parsearHeroes(fixtureCosteTexto), /Catálogo inválido/i);
  });

  it("acepta un catálogo válido y modela EstadoCarga<Heroe[]>", () => {
    const fixtureValido = {
      heroes: [
        {
          id: 1,
          nombre: "Voltaria",
          rol: "Vanguardia",
          coste: 18,
          fuerza: 45,
          inteligencia: 50,
          velocidad: 40,
        },
      ],
    };

    const heroes = parsearHeroes(fixtureValido);
    const estadoListo: EstadoCarga<Heroe[]> = {
      estado: "listo",
      datos: heroes,
    };

    assert.equal(estadoListo.estado, "listo");
    if (estadoListo.estado === "listo") {
      assert.equal(estadoListo.datos.length, 1);
      assert.equal(estadoListo.datos[0].coste, 18);
    }
  });
});