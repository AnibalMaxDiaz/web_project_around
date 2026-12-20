# Alrededor de los EE.UU.

Aplicación interactiva para explorar lugares de Estados Unidos. Carga desde la API la información del perfil y las tarjetas, y permite editar el perfil y su foto, agregar lugares, marcar favoritos, eliminar tarjetas con confirmación y ampliar sus imágenes.

## Tecnologías y técnicas

- HTML5 semántico y plantillas para las tarjetas.
- CSS3 adaptable, organizado en bloques BEM.
- TypeScript con modo estricto.
- Programación orientada a objetos: clases reutilizables para tarjetas, secciones, validación, información de usuario y ventanas emergentes.
- Solicitudes REST a la API para cargar y actualizar el perfil y las tarjetas.
- Manipulación segura del DOM con `textContent` y gestión de eventos.


## Enlaces del proyecto

- [Ver el proyecto publicado en GitHub Pages](https://anibalmaxdiaz.github.io/web_project_around/public/)
- [Ver el repositorio en GitHub](https://anibalmaxdiaz.github.io/web_project_around/public/)

## Desarrollo

Instala las dependencias y compila TypeScript:

```bash
npm install
npm run build
```

El código fuente está en `src/`. TypeScript genera los archivos JavaScript en `public/`; abre `public/index.html` mediante un servidor estático para ejecutar la aplicación.
