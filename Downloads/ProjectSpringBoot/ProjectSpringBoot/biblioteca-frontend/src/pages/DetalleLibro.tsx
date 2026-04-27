import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { obtenerLibroPorId } from "../services/libroService";
import type { Libro } from "../types/Libro";

function DetalleLibro() {

  const { id } = useParams();

  const [libro, setLibro] =
    useState<Libro | null>(null);

  useEffect(() => {

    if (id) {
      cargarLibro();
    }

  }, [id]);

  const cargarLibro = async () => {

    const data =
      await obtenerLibroPorId(Number(id));

    setLibro(data);

  };

  if (!libro) {

    return (
      <div className="p-6">
        Cargando libro...
      </div>
    );

  }

  return (

    <div className="p-6 flex justify-center">

      <div className="bg-white shadow-xl rounded-2xl p-6 max-w-md">

        <img
          src={libro.imagen}
          alt={libro.titulo}
          className="w-full h-64 object-cover rounded"
        />

        <h1 className="text-2xl font-bold mt-4">
          {libro.titulo}
        </h1>

        <p className="text-gray-600">
          {libro.autor}
        </p>

        <p className="mt-2">
          📅 Año: {libro.anio}
        </p>

        <p className="font-semibold">
          💰 Precio: {libro.precio} €
        </p>

      </div>

    </div>

  );

}

export default DetalleLibro;