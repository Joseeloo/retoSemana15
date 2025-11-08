import { Router } from 'express';
const router = Router();
router.get('/', (req, res) => {
  res.send('Bienvenido a la aplicación ExpressJS - RETO 15');
});
export default router;
