import axios from "axios";
import type { Libro } from "../types/Libro";

const API_URL = "http://localhost:8080/libros";

export const obtenerLibros = async (): Promise<Libro[]> => {
  const res = await axios.get(API_URL);
  return res.data;
};
export const obtenerLibroPorId =
  async (id: number) => {

    const response =
      await fetch(
        `http://localhost:8080/libros/${id}`
      );

    return response.json();

};

export const crearLibro = async (
  libro: Libro
): Promise<Libro> => {
  const res = await axios.post(API_URL, libro);
  return res.data;
};

export const eliminarLibro = async (
  id: number
): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};

export const actualizarLibro = async (
  id: number,
  libro: Libro
): Promise<Libro> => {
  const res = await axios.put(
    `${API_URL}/${id}`,
    libro
  );
  return res.data;
};
export const buscarPorTitulo = async (
  titulo: string
) => {
  const response = await fetch(
    `http://localhost:8080/libros/titulo/${titulo}`
  );
  return response.json();
};

export const buscarPorAutor = async (
  autor: string
) => {
  const response = await fetch(
    `http://localhost:8080/libros/autor/${autor}`
  );
  return response.json();
};

export const buscarEntreAnios = async (
  inicio: number,
  fin: number
) => {
  const response = await fetch(
    `http://localhost:8080/libros/anios?inicio=${inicio}&fin=${fin}`
  );
  return response.json();
};