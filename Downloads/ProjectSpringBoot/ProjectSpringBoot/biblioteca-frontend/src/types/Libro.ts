export interface Libro {
  id?: number;
  titulo: string;
  autor: string;
  precio: number;
  anio: number;
  imagen: string;
}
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