import { Router } from 'express';
import multer from 'multer';
import { importOrdersFromCSV, createManualOrder } from '../controllers/orders.controller';
import pool from '../db'; // Імпортуємо твоє підключення до БД

const router = Router();
const upload = multer({ dest: 'uploads/' });

router.post('/import', upload.single('file'), importOrdersFromCSV);

router.post('/manual', createManualOrder);

router.get('/', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM orders ORDER BY id DESC');
        
        res.json({ 
            orders: result.rows.map(row => ({
                id: row.id,
                latitude: row.latitude,
                longitude: row.longitude,
                subtotal: parseFloat(row.subtotal), 
                composite_tax_rate: parseFloat(row.composite_tax_rate),
                tax_amount: parseFloat(row.tax_amount),
                total_amount: parseFloat(row.total_amount),
                jurisdictions: row.jurisdictions,
                breakdown: {
                    state_rate: parseFloat(row.state_rate),
                    county_rate: parseFloat(row.county_rate),
                    city_rate: parseFloat(row.city_rate),
                    special_rates: parseFloat(row.special_rates)
                },
                timestamp: row.timestamp
            })) 
        });
    } catch (error) {
        res.status(500).json({ error: 'Помилка бази даних' });
    }
});

export default router;