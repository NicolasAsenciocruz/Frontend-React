package com.example.ProjectSpringBoot.repository;

// Importamos el modelo Libro
import com.example.ProjectSpringBoot.models.Libro;

// JpaRepository proporciona métodos CRUD automáticamente
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

/*
 Esta interfaz es el repositorio de la entidad Libro.

 Su función es comunicarse directamente con la base de datos.

 Extiende JpaRepository, lo que permite usar operaciones
 CRUD (Crear, Leer, Actualizar y Eliminar) sin escribir SQL.

 Spring Data JPA genera automáticamente la implementación
 en tiempo de ejecución.
*/

public interface LibroRepository
        extends JpaRepository<Libro, Long> {

    /*
     MÉTODO: BUSCAR POR TÍTULO

     Busca libros cuyo título contenga el texto indicado.

     "Containing" significa que no tiene que ser exacto.
     "IgnoreCase" significa que no distingue mayúsculas.

     Ejemplo:
     Buscar: "harry"
     Resultado: "Harry Potter"
    */
    List<Libro> findByTituloContainingIgnoreCase(
            String titulo);

    /*
     MÉTODO: BUSCAR POR AUTOR

     Funciona igual que el anterior,
     pero filtrando por el autor.
    */
    List<Libro> findByAutorContainingIgnoreCase(
            String autor);

    /*
     MÉTODO: BUSCAR ENTRE AÑOS

     Devuelve los libros cuyo año esté dentro
     de un rango específico.

     "Between" significa entre dos valores.

     Ejemplo:
     Inicio: 2000
     Fin: 2020
    */
    List<Libro> findByAnioBetween(
            int anioInicio,
            int anioFin);
}