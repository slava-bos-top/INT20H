import express from 'express';
import cors from 'cors';
import orderRoutes from '../routes/orders';

const app = express();
const PORT = 3000;

app.use(cors({
  origin: '*', 
  methods: ['GET', 'POST', 'DELETE', 'UPDATE', 'PUT', 'PATCH']
}));
app.use(express.json()); 

app.use('/orders', orderRoutes);

app.listen(PORT, () => {
  console.log(`Бекенд працює на http://localhost:${PORT}`);
});