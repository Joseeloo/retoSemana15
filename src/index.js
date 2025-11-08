import express from 'express';
import homeRoutes from './routes/home.routes.js';
import productsRoutes from './routes/products.routes.js';

const app = express();
const PORT = 3000;
app.use('/', homeRoutes);
app.use('/', productsRoutes);
app.use((req, res) => {
  res.status(404).send('Ruta no encontrada');
});
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
