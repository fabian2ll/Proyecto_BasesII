# Especies Invasoras API

## Descripción
Este proyecto es una API RESTful para gestionar información sobre especies invasoras, sus ubicaciones, impactos y métodos de control. Utiliza Spring Boot como framework principal y está diseñado para facilitar la gestión y consulta de datos relacionados con la biodiversidad.

## Estructura del Proyecto
El proyecto está organizado en varias capas, incluyendo controladores, servicios, modelos y repositorios. A continuación se detalla la estructura de carpetas y archivos:

```
especies-invasoras-api
├── src
│   ├── main
│   │   ├── java
│   │   │   └── com
│   │   │       └── example
│   │   │           └── especiesinvasoras
│   │   │               ├── EspeciesInvasorasApplication.java
│   │   │               ├── controllers
│   │   │               │   ├── EspecieController.java
│   │   │               │   ├── UbicacionController.java
│   │   │               │   ├── ImpactoController.java
│   │   │               │   ├── MetodoControlController.java
│   │   │               │   ├── EspecieUbicacionController.java
│   │   │               │   ├── EspecieImpactoController.java
│   │   │               │   └── EspecieMetodoControlController.java
│   │   │               ├── models
│   │   │               │   ├── Especie.java
│   │   │               │   ├── Ubicacion.java
│   │   │               │   ├── Impacto.java
│   │   │               │   ├── MetodoControl.java
│   │   │               │   ├── EspecieUbicacion.java
│   │   │               │   ├── EspecieImpacto.java
│   │   │               │   └── EspecieMetodoControl.java
│   │   │               ├── repositories
│   │   │               │   ├── EspecieRepository.java
│   │   │               │   ├── UbicacionRepository.java
│   │   │               │   ├── ImpactoRepository.java
│   │   │               │   ├── MetodoControlRepository.java
│   │   │               │   ├── EspecieUbicacionRepository.java
│   │   │               │   ├── EspecieImpactoRepository.java
│   │   │               │   └── EspecieMetodoControlRepository.java
│   │   │               └── services
│   │   │                   ├── EspecieService.java
│   │   │                   ├── UbicacionService.java
│   │   │                   ├── ImpactoService.java
│   │   │                   ├── MetodoControlService.java
│   │   │                   ├── EspecieUbicacionService.java
│   │   │                   ├── EspecieImpactoService.java
│   │   │                   └── EspecieMetodoControlService.java
│   │   └── resources
│   │       ├── application.properties
│   │       └── schema.sql
│   └── test
│       └── java
│           └── com
│               └── example
│                   └── especiesinvasoras
│                       └── EspeciesInvasorasApplicationTests.java
├── pom.xml
└── README.md
```

## Requisitos
- Java 11 o superior
- Maven
- Spring Boot

## Instalación
1. Clona el repositorio en tu máquina local.
2. Navega al directorio del proyecto.
3. Ejecuta el comando `mvn clean install` para compilar el proyecto y descargar las dependencias.
4. Configura la base de datos en `src/main/resources/application.properties`.
5. Ejecuta la aplicación con `mvn spring-boot:run`.

## Uso
La API proporciona endpoints para realizar operaciones CRUD sobre las entidades `Especie`, `Ubicacion`, `Impacto`, `MetodoControl` y sus relaciones. Puedes utilizar herramientas como Postman o cURL para interactuar con la API.

## Contribuciones
Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o envía un pull request.

## Licencia
Este proyecto está bajo la Licencia MIT.