#  API de Productos - Express.js

##  Descripcion
API RESTful básica construida con Node.js y Express.js.
Permite gestionar un conjunto de productos mediante operaciones CRUD.

##  Instalacion
1. Abrir una terminal powershell y ejecutar cd dependiendo de la ubicacion de la carpeta. 

cd xxx\api-express-omar

2. Ejecuta:

npm install
node index.js

3. Abrir en Postman: http://localhost:3000/api/productos

##  CRUD

### GET /api/productos
Lista todos los productos.

![Get Productos](capturas/get_productos.png)

### POST /api/productos
Crea un producto.
Body JSON: { "nombre": "Nombre", "precio": 123, "categoria": "Cat" }

![POST Producto](capturas/post_producto.png)

### PUT /api/productos/:id
Actualiza un producto existente.

![PUT Producto](capturas/put_producto.png)

### DELETE /api/productos/:id
Elimina un producto.

![DELETE Producto](capturas/delete_producto.png)

### GET /api/productos
Listado final luego de las modificaciones. 

![GET Actualizado](capturas/get_productos2.png)

##  Autor
Omar Roa