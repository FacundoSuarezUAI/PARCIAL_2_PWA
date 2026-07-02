import express from 'express';
import productoRoutes from './routes/producto.routes.js';

const app = express();
const PORT = 3000;

app.use(express.json());

app.use('/productos', productoRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});