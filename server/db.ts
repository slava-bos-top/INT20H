import { Pool } from 'pg';

const pool = new Pool({
  user: 'postgres',   
  host: 'localhost',    
  database: 'instant_wellness', 
  password: '13032007',
  port: 5432,              
});

export default pool;