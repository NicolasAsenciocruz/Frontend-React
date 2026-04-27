package com.example.ProjectSpringBoot.controller;

// Importaremos el modelo Libro
import com.example.ProjectSpringBoot.models.Libro;

// Importaremos el servicio que contiene la lógica de negocio
import com.example.ProjectSpringBoot.services.LibroService;

// Las anotaciones de Spring para crear una API REST
import org.springframework.web.bind.annotation.*;

import java.util.List;

/*
 Esta clase es el controlador REST de la aplicación.

 Su función es recibir las peticiones HTTP del frontend
 (React) y delegar el trabajo al servicio.

 Aquí se definen las rutas (endpoints) de la API.
*/

@RestController

/*
 Define la ruta base de este controlador.

 Todas las rutas empezarán por:
 http://localhost:8080/libros
*/
@RequestMapping("/libros")

/*
 Permite que el frontend (React) pueda comunicarse
 con el backend.

 Sin esto, el navegador bloquearía las peticiones
 por seguridad (CORS).
*/
@CrossOrigin(origins = "http://localhost:3000")

public class LibroController {

    /*
     Inyectamos el servicio LibroService.

     El servicio contiene la lógica del negocio
     y se encarga de interactuar con la base de datos.
    */
    private final LibroService service;

    /*
     Constructor del controlador.

     Spring lo utiliza para inyectar automáticamente
     el servicio.
    */
    public LibroController(LibroService service) {
        this.service = service;
    }

    /*
     ENDPOINT: LISTAR TODOS LOS LIBROS

     Método HTTP: GET

     URL:
     http://localhost:8080/libros

     Devuelve una lista con todos los libros
     almacenados en la base de datos.
    */
    @GetMapping
    public List<Libro> listar() {
        return service.listar();
    }

    /*
     ENDPOINT: GUARDAR UN LIBRO

     Método HTTP: POST

     URL:
     http://localhost:8080/libros

     Recibe un libro desde el frontend en formato JSON
     y lo guarda en la base de datos.
    */
    @PostMapping
    public Libro guardar(@RequestBody Libro libro) {
        return service.guardar(libro);
    }

    /*
     ENDPOINT: ACTUALIZAR UN LIBRO

     Método HTTP: PUT

     URL:
     http://localhost:8080/libros/{id}

     Permite modificar un libro existente.
    */
    @PutMapping("/{id}")
    public Libro actualizar(
            @PathVariable Long id,
            @RequestBody Libro libro) {

        return service.actualizar(id, libro);
    }

    /*
     ENDPOINT: ELIMINAR UN LIBRO

     Método HTTP: DELETE

     URL:
     http://localhost:8080/libros/{id}

     Borra un libro de la base de datos.
    */
    @DeleteMapping("/{id}")
    public void borrar(@PathVariable Long id) {
        service.borrar(id);
    }

    /*
     ENDPOINT: BUSCAR LIBROS POR TÍTULO

     Método HTTP: GET

     URL:
     http://localhost:8080/libros/titulo/{titulo}

     Devuelve los libros cuyo título coincide
     o contiene el texto buscado.
    */
    @GetMapping("/titulo/{titulo}")
    public List<Libro> buscarTitulo(
            @PathVariable String titulo) {

        return service.buscarPorTitulo(titulo);
    }

    /*
     ENDPOINT: BUSCAR LIBROS POR AUTOR

     Método HTTP: GET

     URL:
     http://localhost:8080/libros/autor/{autor}

     Devuelve los libros de un autor específico.
    */
    @GetMapping("/autor/{autor}")
    public List<Libro> buscarAutor(
            @PathVariable String autor) {

        return service.buscarPorAutor(autor);
    }

    /*
     ENDPOINT: BUSCAR LIBROS ENTRE AÑOS

     Método HTTP: GET

     URL:
     http://localhost:8080/libros/anios?inicio=2000&fin=2020

     Usa parámetros de consulta (query params).

     Permite filtrar libros entre dos años.
    */
    @GetMapping("/anios")
    public List<Libro> buscarEntreAnios(
            @RequestParam int inicio,
            @RequestParam int fin) {

        return service.buscarEntreAnios(inicio, fin);
    }

    /*
     ENDPOINT: OBTENER UN LIBRO POR ID

     Método HTTP: GET

     URL:
     http://localhost:8080/libros/{id}

     Devuelve un solo libro según su ID.

     Se usa por ejemplo para mostrar
     la página de detalle del libro.
    */
    @GetMapping("/{id}")
    public Libro obtenerPorId(
            @PathVariable Long id) {

        return service.obtenerPorId(id);
    }

}