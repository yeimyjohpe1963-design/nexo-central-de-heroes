import type { Heroe } from "../../../packages/dominio/tipos";

interface TarjetaHeroeProps {
  heroe: Heroe;
  reclutado: boolean;
  onReclutar: (heroe: Heroe) => void;
}

export function TarjetaHeroe({ heroe, reclutado, onReclutar }: TarjetaHeroeProps) {
  const arte = heroe.arte;
  const posX = arte && arte.columnas > 1 ? (arte.columna / (arte.columnas - 1)) * 100 : 0;
  const posY = arte && arte.filas > 1 ? (arte.fila / (arte.filas - 1)) * 100 : 0;

  return (
    <article className={reclutado ? "tarjeta reclutado" : "tarjeta"}>
      {arte && (
        <div
          className="retrato"
          role="img"
          aria-label={heroe.nombre}
          style={{
            backgroundImage: `url(${arte.retrato})`,
            backgroundSize: `${arte.columnas * 100}% ${arte.filas * 100}%`,
            backgroundPosition: `${posX}% ${posY}%`,
          }}
        />
      )}
      <div className="ficha">
        <small>{heroe.rol}</small>
        <h3>{heroe.nombre}</h3>
        <p>{heroe.coste} créditos</p>
        <button type="button" onClick={() => onReclutar(heroe)}>
          {reclutado ? "Quitar del equipo" : "Reclutar"}
        </button>
      </div>
    </article>
  );
}