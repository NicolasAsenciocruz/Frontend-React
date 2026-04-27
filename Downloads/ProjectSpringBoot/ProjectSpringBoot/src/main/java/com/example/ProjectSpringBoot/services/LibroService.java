package com.example.ProjectSpringBoot.services;

// Importamos el modelo Libro
import com.example.ProjectSpringBoot.models.Libro;

// Importamos el repositorio
import com.example.ProjectSpringBoot.repository.LibroRepository;

// Anotación que indica que esta clase es un servicio
import org.springframework.stereotype.Service;

import java.util.List;

/*
 Esta clase representa la capa de servicio.

 Su función es contener la lógica de negocio
 y actuar como intermediario entre:

 Controlador (Controller)
        ↓
 Servicio (Service)
        ↓
 Repositorio (Repository)
        ↓
 Base de datos

 Aquí se gestionan las operaciones sobre los libros.
*/

@Service
public class LibroService {

    /*
     Repositorio que se utilizará para acceder
     a la base de datos.
    */
    private final LibroRepository repository;

    /*
     Constructor para inyectar el repositorio.

     Spring lo crea automáticamente.
    */
    public LibroService(
            LibroRepository repository) {

        this.repository = repository;
    }

    /*
     MÉTODO: LISTAR TODOS LOS LIBROS

     Llama al repositorio para obtener
     todos los registros de la base de datos.
    */
    public List<Libro> listar() {
        return repository.findAll();
    }

    /*
     MÉTODO: GUARDAR UN LIBRO

     Inserta un nuevo libro en la base de datos.

     Si el libro no tiene ID → se crea.
    */
    public Libro guardar(
            Libro libro) {

        return repository.save(libro);
    }

    /*
     MÉTODO: ACTUALIZAR UN LIBRO

     Se asigna el ID al libro
     y luego se guarda nuevamente.

     Si el ID existe → se actualiza.
    */
    public Libro actualizar(
            Long id,
            Libro libro) {

        libro.setId(id);

        return repository.save(libro);
    }

    /*
     MÉTODO: BORRAR UN LIBRO

     Elimina un libro según su ID.
    */
    public void borrar(Long id) {

        repository.deleteById(id);
    }

    /*
     MÉTODO: BUSCAR POR TÍTULO

     Devuelve los libros que contienen
     el texto indicado en el título.
    */
    public List<Libro> buscarPorTitulo(
            String titulo) {

        return repository
                .findByTituloContainingIgnoreCase(
                        titulo
                );
    }

    /*
     MÉTODO: BUSCAR POR AUTOR

     Devuelve los libros de un autor específico.
    */
    public List<Libro> buscarPorAutor(
            String autor) {

        return repository
                .findByAutorContainingIgnoreCase(
                        autor
                );
    }

    /*
     MÉTODO: BUSCAR ENTRE AÑOS

     Devuelve los libros publicados
     dentro de un rango de años.
    */
    public List<Libro> buscarEntreAnios(
            int inicio,
            int fin) {

        return repository
                .findByAnioBetween(
                        inicio,
                        fin
                );
    }

    /*
     MÉTODO: OBTENER UN LIBRO POR ID

     Busca un libro específico.

     orElse(null) significa:

     Si no existe el libro,
     devuelve null.
    */
    public Libro obtenerPorId(
            Long id) {

        return repository
                .findById(id)
                .orElse(null);
    }

}