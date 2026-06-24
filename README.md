# API Jairo - Libros

Esta es una API simple construida con Node.js, Express y un archivo JSON (`db.json`) como base de datos local para gestionar una colección de libros.

## Características

- Operaciones CRUD completas para gestionar libros.
- Base de datos local simulada con un archivo JSON (`db.json`).
- Recarga automática en desarrollo con `nodemon`.

## Requisitos Previos

Asegúrate de tener instalado [Node.js](https://nodejs.org/) en tu máquina.

## Instalación

1. Clona este repositorio:
   ```bash
   git clone https://github.com/JadWillDoIt/APIJairo.git
   cd APIJairo
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```

## Ejecución en Local

Para iniciar el servidor en modo de desarrollo (con recarga automática):

```bash
npm run dev
```

El servidor estará escuchando en el puerto `3000`: `http://localhost:3000`

## Endpoints de la API

La API cuenta con los siguientes endpoints para interactuar con los libros:

| Método | Endpoint | Descripción | Cuerpo de la Petición (JSON) |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Mensaje de bienvenida | Ninguno |
| **GET** | `/books` | Obtiene la lista de todos los libros | Ninguno |
| **GET** | `/books/:id` | Obtiene un libro específico por su ID | Ninguno |
| **POST** | `/books` | Agrega un nuevo libro | `{"name": "...", "author": "...", "year": 2026}` |
| **PUT** | `/books/:id` | Actualiza un libro existente | `{"name": "...", "author": "...", "year": 2026}` |
| **DELETE**| `/books/:id` | Elimina un libro por su ID | Ninguno |

## Licencia

Este proyecto está bajo la Licencia ISC.
