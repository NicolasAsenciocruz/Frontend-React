package com.example.ProjectSpringBoot.config;

// Importaciones necesarias para configurar CORS
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;
import org.springframework.web.filter.CorsFilter;

/*
 Esta clase configura CORS en la aplicación.

 CORS (Cross-Origin Resource Sharing) permite que
 el frontend (React) pueda comunicarse con el backend
 (Spring Boot), aunque estén en diferentes puertos.

 Por ejemplo:

 Frontend:
 http://localhost:3000

 Backend:
 http://localhost:8080

 Sin esta configuración, el navegador bloquearía
 las peticiones por seguridad.
*/

@Configuration
public class CorsConfig {

    /*
     @Bean indica que este método crea un objeto
     que será gestionado por Spring.

     En este caso, estamos creando un filtro CORS
     que se aplicará a todas las peticiones.
    */
    @Bean
    public CorsFilter corsFilter() {

        /*
         Creamos una configuración CORS.
        */
        CorsConfiguration config =
                new CorsConfiguration();

        /*
         Permite peticiones desde cualquier origen.

         "*" significa cualquier dominio.

         En producción normalmente se especifica:
         http://localhost:3000
        */
        config.addAllowedOrigin("*");

        /*
         Permite cualquier cabecera HTTP.

         Ejemplo:
         Content-Type
         Authorization
        */
        config.addAllowedHeader("*");

        /*
         Permite todos los métodos HTTP.

         Ejemplo:
         GET
         POST
         PUT
         DELETE
        */
        config.addAllowedMethod("*");

        /*
         Fuente de configuración CORS.

         Se aplica a todas las rutas del sistema.
        */
        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        /*
         "/**" significa todas las rutas.

         Ejemplo:

         /libros
         /libros/1
         /libros/titulo
        */
        source.registerCorsConfiguration(
                "/**",
                config
        );

        /*
         Se devuelve el filtro CORS configurado.
        */
        return new CorsFilter(source);
    }
}