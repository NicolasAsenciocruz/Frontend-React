import { useEffect, useState } from "react";
import {
  obtenerLibros,
  crearLibro,
  actualizarLibro,
  eliminarLibro
} from "../services/libroService";

import type { Libro } from "../types/Libro";

function Panel() {

  const [libros, setLibros] = useState<Libro[]>([]);

  const anioActual = new Date().getFullYear();

  const listaAnios = Array.from(
    { length: 100 },
    (_, i) => anioActual - i
  );

  // 🔥 FORM ahora todo string para evitar problemas
  const [form, setForm] = useState({
    titulo: "",
    autor: "",
    precio: "",   // string
    anio: "",
    imagen: ""
  });

  const [editando, setEditando] = useState(false);
  const [idActual, setIdActual] = useState<number | null>(null);

  useEffect(() => {
    cargarLibros();
  }, []);

  const cargarLibros = async () => {
    const data = await obtenerLibros();
    setLibros(data);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault();

    // VALIDACIONES
    if (!form.titulo.trim()) return alert("El título es obligatorio");
    if (!form.autor.trim()) return alert("El autor es obligatorio");

    const precioNum = parseFloat(form.precio);
    if (isNaN(precioNum) || precioNum <= 0)
      return alert("El precio debe ser mayor que 0");

    const anioNum = Number(form.anio);
    if (!anioNum || anioNum <= 0)
      return alert("Selecciona un año válido");

    if (!form.imagen.trim())
      return alert("La imagen es obligatoria");

    const libroAEnviar = {
      ...form,
      precio: precioNum,
      anio: anioNum
    };

    try {
      if (editando && idActual) {
        await actualizarLibro(idActual, libroAEnviar);
      } else {
        await crearLibro(libroAEnviar);
      }

      limpiar();
      cargarLibros();

    } catch (error) {
      console.error(error);
      alert("Error al guardar el libro");
    }
  };

  const editar = (libro: Libro) => {
    setForm({
      titulo: libro.titulo,
      autor: libro.autor,
      precio: String(libro.precio),
      anio: String(libro.anio),
      imagen: libro.imagen
    });

    setEditando(true);
    setIdActual(libro.id ?? null);
  };

  const borrar = async (id?: number) => {
    if (!id) return;
    await eliminarLibro(id);
    cargarLibros();
  };

  const limpiar = () => {
    setForm({
      titulo: "",
      autor: "",
      precio: "",
      anio: "",
      imagen: ""
    });

    setEditando(false);
    setIdActual(null);
  };

  return (
    <div className="p-6">

      <h1 className="text-2xl font-bold mb-6">
        Panel de Administración
      </h1>

      <div className="flex flex-col md:flex-row gap-10">

        {/* FORM */}
        <form
          onSubmit={guardar}
          className="flex flex-col gap-3 w-full md:w-1/2"
        >

          <input
            type="text"
            name="titulo"
            placeholder="Título"
            value={form.titulo}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <input
            type="text"
            name="autor"
            placeholder="Autor"
            value={form.autor}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <input
            type="text"
            name="precio"
            placeholder="Precio"
            value={form.precio}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <select
            name="anio"
            value={form.anio}
            onChange={handleChange}
            className="border p-2 rounded"
          >
            <option value="">Selecciona un año</option>

            {listaAnios.map((anio) => (
              <option key={anio} value={anio}>
                {anio}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="imagen"
            placeholder="URL de imagen"
            value={form.imagen}
            onChange={handleChange}
            className="border p-2 rounded"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
          >
            {editando ? "Actualizar" : "Guardar"}
          </button>

        </form>

        {/* PREVIEW */}
        <div className="w-72">
          <h2 className="font-bold mb-4">Vista previa</h2>

          <div className="bg-white shadow-lg rounded-2xl overflow-hidden">

            {form.imagen && (
              <img
                src={form.imagen}
                className="w-full h-48 object-cover"
              />
            )}

            <div className="p-4">

              <h2 className="font-bold">
                {form.titulo || "Título"}
              </h2>

              <p className="text-gray-600">
                {form.autor || "Autor"}
              </p>

              <p>💰 {form.precio}€</p>
              <p>📅 {form.anio}</p>

            </div>
          </div>
        </div>

      </div>

      {/* LISTA */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">

        {libros.map((libro) => (
          <div key={libro.id} className="bg-white shadow-lg rounded-2xl overflow-hidden">

            {libro.imagen && (
              <img
                src={libro.imagen}
                className="w-full h-48 object-cover"
              />
            )}

            <div className="p-4">

              <h2 className="font-bold">{libro.titulo}</h2>
              <p className="text-gray-600">{libro.autor}</p>
              <p>💰 {libro.precio}€</p>
              <p>📅 {libro.anio}</p>

              <div className="flex gap-2 mt-3">

                <button
                  onClick={() => editar(libro)}
                  className="bg-yellow-400 px-3 py-1 rounded"
                >
                  Editar
                </button>

                <button
                  onClick={() => borrar(libro.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Borrar
                </button>

              </div>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default Panel;