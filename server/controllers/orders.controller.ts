import { Request, Response } from 'express';
import fs from 'fs';
import csv from 'csv-parser';
import { calculateOrderTax } from '../types'; 
import { getCountyFromCoords } from '../services/geoService';
import pool from '../db';

export const importOrdersFromCSV = async (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ error: 'Файл не завантажено' });
  }

  const results: any[] = [];
  const filePath = req.file.path;

  fs.createReadStream(filePath)
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', async () => {
      try {
        const processedOrders = [];

        for (const row of results) {
          const lat = parseFloat(row.latitude);
          const lon = parseFloat(row.longitude);
          const subtotal = parseFloat(row.subtotal);
          const county = await getCountyFromCoords(lat, lon);
          const taxData = calculateOrderTax(county, subtotal);
          const timestamp = new Date().toISOString();
          const jurisdictions = `NY, ${county} County`; 

          await pool.query(
            `INSERT INTO orders (
              latitude, longitude, subtotal, timestamp, 
              composite_tax_rate, tax_amount, total_amount, 
              state_rate, county_rate, city_rate, special_rates,
              jurisdictions
            ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
            [
              lat, lon, subtotal, timestamp,
              taxData.composite_tax_rate, 
              taxData.tax_amount, 
              taxData.total_amount,
              taxData.breakdown.state_rate, 
              taxData.breakdown.county_rate, 
              taxData.breakdown.city_rate, 
              taxData.breakdown.special_rates,
              jurisdictions 
            ]
          );

          processedOrders.push({
            id: null,
            latitude: lat,
            longitude: lon,
            subtotal: subtotal,
            ...taxData, 
            jurisdictions,
            timestamp
          });
        }

        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

        res.json({
          message: `Успішно оброблено ${processedOrders.length} замовлень`,
          orders: processedOrders
        });

      } catch (error) {
        console.error('Помилка обробки:', error);
        if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
        res.status(500).json({ error: 'Сталася помилка на сервері' });
      }
    });
};

export const createManualOrder = async (req: Request, res: Response) => {
  try {
    const { lat, lon, subtotal } = req.body;

    if (lat === undefined || lon === undefined || subtotal === undefined) {
      return res.status(400).json({ error: "Відсутні координати або сума" });
    }

    const latitude = parseFloat(lat);
    const longitude = parseFloat(lon);
    const amount = parseFloat(subtotal);

    const countyName = await getCountyFromCoords(latitude, longitude);
    const taxData = calculateOrderTax(countyName, amount);
    const timestamp = new Date().toISOString();
    const jurisdictions = `NY, ${countyName} County`;

    const result = await pool.query(
      `INSERT INTO orders (
        latitude, longitude, subtotal, timestamp, 
        composite_tax_rate, tax_amount, total_amount, 
        state_rate, county_rate, city_rate, special_rates,
        jurisdictions
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12) RETURNING *`,
      [
        latitude, longitude, amount, timestamp,
        taxData.composite_tax_rate, 
        taxData.tax_amount, 
        taxData.total_amount,
        taxData.breakdown.state_rate, 
        taxData.breakdown.county_rate, 
        taxData.breakdown.city_rate, 
        taxData.breakdown.special_rates,
        jurisdictions
      ]
    );

    res.status(201).json({
      message: "Замовлення успішно створено та збережено",
      data: result.rows[0]
    });

  } catch (error) {
    console.error("Помилка при ручному створенні:", error);
    res.status(500).json({ error: "Помилка при створенні замовлення" });
  }
};