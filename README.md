
# API CRUD de Productos — Express + MongoDB

API minimal, lista para usar en **Cursor**: CRUD sobre `productos` con validación, paginado/filtrado básico, y middlewares de buenas prácticas.

## 🚀 Endpoints
- `GET    /api/products` — Lista (con filtros `q`, `category`, `minPrice`, `maxPrice`, `inStock`, `sort`, `page`, `limit`)
- `GET    /api/products/:id` — Obtener por ID
- `POST   /api/products` — Crear
- `PATCH  /api/products/:id` — Modificar
- `DELETE /api/products/:id` — Borrar

## 🧱 Estructura
```
express-mongo-crud-products/
  ├─ src/
  │  ├─ app.js
  │  ├─ server.js
  │  ├─ config/db.js
  │  ├─ controllers/product.controller.js
  │  ├─ middlewares/errorHandler.js
  │  ├─ middlewares/validateRequest.js
  │  ├─ models/Product.js
  │  ├─ routes/product.routes.js
  │  ├─ schemas/product.schema.js
  │  └─ utils/asyncHandler.js
  ├─ .env.example
  ├─ .gitignore
  └─ package.json
```

## 🛠️ Paso a paso (local, con Cursor)
1. **Abrí la carpeta** en Cursor (`File > Open Folder...`) o cloná el repo y abrilo.
2. En la terminal integrada:  
   ```bash
   npm i
   cp .env.example .env
   ```
3. Editá `.env` y define `MONGO_URI` (local o **MongoDB Atlas**) y `PORT` (opcional).
4. Levantá en modo dev:  
   ```bash
   npm run dev
   ```
5. Probá con `curl` o Postman:
   ```bash
   curl http://localhost:4000/api/products
   ```

### MongoDB Atlas (rápido)
- Creá un **Project** y un **Cluster** gratis.
- En **Database Access**, agregá un usuario.
- En **Network Access**, permití tu IP (o 0.0.0.0/0 para pruebas).
- Copiá la **connection string** de tu cluster a `MONGO_URI`.

## 📦 Despliegue rápido (Render o Railway)
**Render** (gratuito con suspensión):  
1. Subí el repo a GitHub.  
2. En Render → *New > Web Service* → conectá tu repo.  
3. **Build Command**: `npm i`  
   **Start Command**: `npm start`  
4. Añadí variables de entorno: `MONGO_URI` y (opcional) `PORT`.  
5. Deploy.

**Railway** es similar: crea un proyecto, conecta el repo, setea `MONGO_URI` y deploy.

## 🧪 Body de ejemplo (POST / PATCH)
```json
{
  "name": "Taladro percutor 600W",
  "price": 129.99,
  "category": "herramientas",
  "inStock": true,
  "description": "Taladro con velocidad variable y empuñadura suave."
}
```

## 🔐 Notas de seguridad
- Este ejemplo permite CORS abierto *para facilitar pruebas*. En producción, restringí orígenes.
- No hay auth: **"Cualquier usuario puede pedir el listado"**. Si luego agregás auth, montalo con JWT o sesiones.

---

Hecho con ❤️ para tu TP.
