import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  obtenerLibros,
  buscarPorTitulo,
  buscarPorAutor,
  buscarEntreAnios
} from "../services/libroService";

import type { Libro } from "../types/Libro";

function Libros() {

  const navigate = useNavigate();

  const [libros, setLibros] =
    useState<Libro[]>([]);

  const [titulo, setTitulo] =
    useState("");

  const [autor, setAutor] =
    useState("");

  const [inicio, setInicio] =
    useState<number | "">("");

  const [fin, setFin] =
    useState<number | "">("");

  useEffect(() => {
    cargarLibros();
  }, []);

  const cargarLibros = async () => {
    const data =
      await obtenerLibros();
    setLibros(data);
  };

  const filtrarTitulo = async () => {
    if (!titulo.trim()) {
      cargarLibros();
      return;
    }

    const data =
      await buscarPorTitulo(
        titulo
      );

    setLibros(data);
  };

  const filtrarAutor = async () => {
    if (!autor.trim()) {
      cargarLibros();
      return;
    }

    const data =
      await buscarPorAutor(
        autor
      );

    setLibros(data);
  };

  const filtrarAnios = async () => {

    if (inicio === "" || fin === "") {
      alert(
        "Introduce ambos años"
      );
      return;
    }

    const data =
      await buscarEntreAnios(
        Number(inicio),
        Number(fin)
      );

    setLibros(data);
  };

  return (

    <div className="w-full">

      <div className="p-6">

        <h1 className="text-2xl font-bold mt-4 justify-center items-center ">
          Mi Biblioteca
        </h1>

{/* FILTROS */}
<div className="w-full flex justify-center mt-6">

  <div className="
    flex
    flex-wrap
    justify-center
    items-center
    gap-3
    bg-gray-50
    p-4
    rounded-xl
    shadow-sm
    max-w-5xl
    w-full
  ">

    <input
      type="text"
      placeholder="Buscar por título"
      value={titulo}
      onChange={(e) => setTitulo(e.target.value)}
      className="border p-2 rounded w-56"
    />

    <button
      onClick={filtrarTitulo}
      className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
    >
      Buscar
    </button>

    <input
      type="text"
      placeholder="Buscar por autor"
      value={autor}
      onChange={(e) => setAutor(e.target.value)}
      className="border p-2 rounded w-56"
    />

    <button
      onClick={filtrarAutor}
      className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
    >
      Filtrar
    </button>

    <input
      type="number"
      placeholder="Año inicio"
      value={inicio}
      onChange={(e) =>
        setInicio(e.target.value === "" ? "" : Number(e.target.value))
      }
      className="border p-2 rounded w-32"
    />

    <input
      type="number"
      placeholder="Año fin"
      value={fin}
      onChange={(e) =>
        setFin(e.target.value === "" ? "" : Number(e.target.value))
      }
      className="border p-2 rounded w-32"
    />

    <button
      onClick={filtrarAnios}
      className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
    >
      Filtrar años
    </button>

    <button
      onClick={cargarLibros}
      className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
    >
      Mostrar todos
    </button>

  </div>
</div>

        {/* MENSAJE */}

        {libros.length === 0 && (

          <div className="
            text-center
            text-gray-500
            text-lg
            mt-10
          ">
            No hay libros
          </div>

        )}

{/* CARDS */}
<div className="grid grid-cols-1 gap-4 mt-6">

  {libros.map((libro) => (

    <div
      key={libro.id}
      className="
        flex
        bg-white
        shadow-md
        rounded-xl
        overflow-hidden
        transition
        hover:shadow-xl
        group
      "
    >

      {/* IMAGEN */}
      <div
        onClick={() => navigate(`/libro/${libro.id}`)}
        className="w-40 h-56 flex-shrink-0 cursor-pointer"
      >
        {libro.imagen && (
          <img
            src={libro.imagen}
            alt={libro.titulo}
            className="
              w-full
              h-full
              object-cover
            "
          />
        )}
      </div>

      {/* CONTENIDO */}
      <div className="flex flex-col justify-between p-4 w-full">

        <div>
          <h2 className="text-lg font-bold">
            {libro.titulo}
          </h2>

          <p className="text-gray-600">
            {libro.autor}
          </p>

          <p className="mt-2">
            💰 {libro.precio}€
          </p>

          <p>
            📅 {libro.anio}
          </p>
        </div>

        {/* BOTÓN OCULTO (APARECE EN HOVER) */}
        <div className="flex justify-end">

          <button
            onClick={() =>
              navigate(`/libro/${libro.id}`)
            }
            className="
              opacity-0
              group-hover:opacity-100
              transition
              bg-blue-600
              text-white
              px-4
              py-2
              rounded-md
              hover:bg-blue-700
            "
          >
            Ver ficha
          </button>

        </div>

      </div>

    </div>

  ))}

</div>

      </div>

    </div>

  );

}

export default Libros;