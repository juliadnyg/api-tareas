# API de Tareas con Express.js

## Descripción
Este proyecto consiste en una API RESTful desarrollada con Node.js y Express.js para gestionar una lista de tareas. La API permite realizar operaciones CRUD: crear, leer, actualizar y eliminar tareas, usando un archivo externo como fuente de datos.

## Tecnologías utilizadas
- Node.js
- Express.js
- JavaScript
- Postman

## Estructura del proyecto
- `index.js`: archivo principal del servidor.
- `routes.js`: definición de rutas y lógica de la API.
- `data.js`: archivo con el arreglo de tareas.
- `package.json`: configuración del proyecto y dependencias.

## Instalación
1. Clonar o descargar el proyecto.
2. Abrir la carpeta en Visual Studio Code.
3. Instalar las dependencias con:

```bash
npm install
```

## Ejecución
Para iniciar el servidor, ejecutar:

```bash
npm start
```

Luego abrir en el navegador:

```bash
http://localhost:3000
```

## Endpoints

### GET /tareas
Obtiene todas las tareas registradas.

### GET /tareas/:id
Obtiene una tarea específica por su identificador.

### POST /tareas
Crea una nueva tarea.

Ejemplo de body:
```json
{
  "titulo": "Hacer README",
  "descripcion": "Documentar la API en el proyecto",
  "completada": false
}
```

### PUT /tareas/:id
Actualiza una tarea existente.

Ejemplo de body:
```json
{
  "completada": true
}
```

### DELETE /tareas/:id
Elimina una tarea existente.

## Ejemplos de respuestas

### Respuesta GET /tareas
```json
[
  {
    "id": 1,
    "titulo": "Aprender Express.js",
    "descripcion": "Estudiar los fundamentos de Express.",
    "completada": true
  }
]
```

### Respuesta POST /tareas
```json
{
  "mensaje": "Tarea creada exitosamente.",
  "tarea": {
    "id": 4,
    "titulo": "Hacer README",
    "descripcion": "Documentar la API en el proyecto",
    "completada": false
  }
}
```

### Respuesta PUT /tareas/1
```json
{
  "mensaje": "Tarea actualizada exitosamente.",
  "tarea": {
    "id": 1,
    "titulo": "Aprender Express.js",
    "descripcion": "Estudiar los fundamentos de Express.",
    "completada": true
  }
}
```

### Respuesta DELETE /tareas/2
```json
{
  "mensaje": "Tarea eliminada exitosamente.",
  "tarea": {
    "id": 2,
    "titulo": "Crear una API RESTful",
    "descripcion": "Implementar operaciones CRUD.",
    "completada": false
  }
}
```

## Manejo de errores
La API incluye validaciones y respuestas de error básicas:
- `400 Bad Request`: cuando faltan datos o los datos no son válidos.
- `404 Not Found`: cuando la tarea solicitada no existe.
- `200 OK` y `201 Created`: cuando la operación se ejecuta correctamente.

Ejemplo de error:
```json
{
  "error": "Tarea no encontrada."
}
```

## Pruebas realizadas
Se realizaron pruebas en Postman para verificar el correcto funcionamiento de la API.

### GET /tareas
### GET /tareas
![GET /tareas](img/Get.png)

### POST /tareas
![POST /tareas](img/Post.png)

### PUT /tareas/1
![PUT /tareas/1](img/Put.png)

### DELETE /tareas/2
![DELETE /tareas/2](img/Delete.png)

### GET /tareas/999
![Error 404](img/Error.png)

## Conclusión
La API cumple con las operaciones CRUD solicitadas en la evaluación y responde correctamente en formato JSON. También incluye validación básica y manejo de errores para mejorar la experiencia de uso.

