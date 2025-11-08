import { Router } from 'express';
const router = Router();
router.get('/productos', (req, res) => {
  const productos = [
    { id: 1, nombre: 'Ranger - Raptor' },
    { id: 2, nombre: 'Explorer' },
    { id: 3, nombre: 'F-150' }
  ];
  res.json(productos);
});
export default router;
