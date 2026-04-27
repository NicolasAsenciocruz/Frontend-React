package com.example.ProjectSpringBoot.models;

// Importaciones necesarias para JPA y validaciones

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;

/*
 Esta clase representa la entidad Libro en la base de datos.

 Se utiliza JPA (Java Persistence API) para mapear esta clase
 a una tabla llamada "libro".

 Cada objeto de esta clase corresponde a un registro en la base de datos.
*/

@Entity
public class Libro {

    /*
     Identificador único del libro.

     @Id indica que es la clave primaria.
     @GeneratedValue indica que el ID se genera automáticamente
     en la base de datos.
    */
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /*
     Título del libro.

     @NotBlank valida que el campo no esté vacío.
     Si el usuario no introduce un título, se mostrará
     el mensaje definido.
    */
    @NotBlank(
            message = "El título es obligatorio"
    )
    private String titulo;

    /*
     Autor del libro.

     También se valida que no esté vacío.
    */
    @NotBlank(
            message = "El autor es obligatorio"
    )
    private String autor;

    /*
     Precio del libro.

     @Positive valida que el número sea mayor que 0.
     Evita que se introduzcan precios negativos.
    */
    @Positive(
            message =
                    "El precio debe ser mayor que 0"
    )
    private double precio;

    /*
     Año de publicación del libro.

     También se valida que sea un número positivo.
    */
    @Positive(
            message =
                    "El año debe ser mayor que 0"
    )
    private int anio;

    /*
     URL de la imagen del libro.

     @NotBlank valida que no esté vacía.

     @Column(length = 1000)
     aumenta el tamaño máximo del campo en la base de datos,
     permitiendo URLs largas.
    */
    @NotBlank(
            message =
                    "La imagen es obligatoria"
    )
    @Column(length = 1000)
    private String imagen;

    /*
     Constructor vacío.

     Es obligatorio para que JPA pueda crear objetos
     automáticamente.
    */
    public Libro() {
    }

    /*
     Constructor con parámetros.

     Permite crear un objeto Libro con todos sus datos.
    */
    public Libro(
            Long id,
            String titulo,
            String autor,
            double precio,
            int anio,
            String imagen
    ) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.precio = precio;
        this.anio = anio;
        this.imagen = imagen;
    }

    // =========================
    // GETTERS Y SETTERS
    // =========================

    /*
     Los getters y setters permiten acceder y modificar
     los atributos de la clase.

     Son necesarios para:
     - JPA
     - Serialización JSON
     - Comunicación con el frontend
    */

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getAutor() {
        return autor;
    }

    public void setAutor(String autor) {
        this.autor = autor;
    }

    public double getPrecio() {
        return precio;
    }

    public void setPrecio(double precio) {
        this.precio = precio;
    }

    public int getAnio() {
        return anio;
    }

    public void setAnio(int anio) {
        this.anio = anio;
    }

    public String getImagen() {
        return imagen;
    }

    public void setImagen(String imagen) {
        this.imagen = imagen;
    }

}