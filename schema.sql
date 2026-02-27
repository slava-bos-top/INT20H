CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    subtotal DECIMAL(10, 2) NOT NULL,
    timestamp TIMESTAMP NOT NULL,
    
    -- Вихідні дані з ТЗ
    composite_tax_rate DECIMAL(5, 4),
    tax_amount DECIMAL(10, 2),
    total_amount DECIMAL(10, 2),
    
    -- Розбивка (breakdown)
    state_rate DECIMAL(5, 4),
    county_rate DECIMAL(5, 4),
    city_rate DECIMAL(5, 4),
    special_rates DECIMAL(5, 4),
    jurisdictions TEXT -- Бонус: назви застосованих юрисдикцій
);