# Aplicación ExpressJS con Rutas Modulares y Middleware 404
Este reto consiste en desarrollar una aplicación básica con ExpressJS, que incluya dos rutas funcionales y un middleware para manejar errores 404. El objetivo es aplicar el patrón modular en la organización de rutas y consolidar el uso de middlewares personalizados en el backend.

# Reto Semana 15
Implementar una aplicación que cumpla con los siguientes requisitos:
- Mostrar un mensaje de bienvenida en la ruta raíz (/).
- Mostrar una lista de productos en la ruta /productos.
- Separar las rutas en archivos independientes y exportarlas como módulos.
- Importar las rutas en un archivo principal (index.js) y asociarlas a la aplicación Express.
- Agregar un middleware para manejar errores 404 con un mensaje personalizado.
- Ejecutar la aplicación y verificar que las rutas y el middleware funcionen correctamente.

# Tecnologías utilizadas
- Node.js
- ExpressJS
- JavaScript (ES Modules)
- Middleware personalizado para errores
- Modularización de rutas

# Estructura del Proyecto
```
retoSemana15/
├── node_modules/
├── src/
│   ├── index.js               ← Punto de entrada del servidor
│   └── routes/
│       ├── home.routes.js     ← Ruta de bienvenida
│       └── products.routes.js ← Ruta de productos
├── package.json
├── package-lock.json
├── .gitignore
```
# Cómo ejecutar
Instala dependencias:
- npm install express
- Asegúrate de tener "type": "module" en tu package.json:
```
{
  "type": "module"
}
```
- Ejecuta el servidor:
  - node ./src/index.js

# Rutas disponibles y Resultados
### GET / → Muestra mensaje de bienvenida.
<img width="1553" height="277" alt="image" src="https://github.com/user-attachments/assets/8d09788e-02a9-4f39-bc6f-570da71a2fe3" />

### GET /productos → Muestra lista de productos en formato JSON.
<img width="1546" height="428" alt="image" src="https://github.com/user-attachments/assets/a68d063f-a1eb-4526-a9c4-49f1f3bd8b9e" />

### GET /cualquier-otra → Muestra mensaje de error 404 personalizado.
<img width="1556" height="246" alt="image" src="https://github.com/user-attachments/assets/77ae21d1-3cfa-4320-957e-b31538196fb7" />

