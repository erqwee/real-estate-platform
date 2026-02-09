-- Create database
CREATE DATABASE real_estate_db;

-- Connect to database
\c real_estate_db;

-- The tables will be created automatically by Hibernate,
-- but here are sample INSERT statements for testing

-- Insert sample agencies
INSERT INTO real_estate_agencies (name, address, city, state, zip_code, phone, email, website, description, license_number, founded_year, active, created_at, updated_at)
VALUES 
('Prestige Realty Group', '123 Main Street', 'New York', 'NY', '10001', '212-555-0100', 'info@prestigerealty.com', 'www.prestigerealty.com', 'Leading real estate agency in NYC', 'LIC-NY-12345', 2010, true, NOW(), NOW()),
('Sunset Properties', '456 Ocean Drive', 'Los Angeles', 'CA', '90001', '310-555-0200', 'contact@sunsetprops.com', 'www.sunsetprops.com', 'Luxury coastal properties specialist', 'LIC-CA-67890', 2015, true, NOW(), NOW()),
('Urban Living Realty', '789 Tech Boulevard', 'San Francisco', 'CA', '94102', '415-555-0300', 'hello@urbanliving.com', 'www.urbanliving.com', 'Modern urban properties', 'LIC-CA-11111', 2018, true, NOW(), NOW());

-- Insert sample realtors
INSERT INTO realtors (first_name, last_name, email, phone, license_number, bio, years_of_experience, specialization, agency_id, active, created_at, updated_at)
VALUES 
('John', 'Smith', 'john.smith@prestigerealty.com', '212-555-0101', 'REL-NY-001', 'Experienced in luxury apartments', 15, 'Luxury Residential', 1, true, NOW(), NOW()),
('Sarah', 'Johnson', 'sarah.j@prestigerealty.com', '212-555-0102', 'REL-NY-002', 'Commercial properties expert', 10, 'Commercial Real Estate', 1, true, NOW(), NOW()),
('Michael', 'Chen', 'michael.chen@sunsetprops.com', '310-555-0201', 'REL-CA-003', 'Coastal properties specialist', 12, 'Beachfront Properties', 2, true, NOW(), NOW()),
('Emily', 'Davis', 'emily.davis@urbanliving.com', '415-555-0301', 'REL-CA-004', 'Tech district housing expert', 8, 'Urban Condos', 3, true, NOW(), NOW());

-- Insert sample properties
INSERT INTO properties (title, description, address, city, state, zip_code, price, bedrooms, bathrooms, square_feet, property_type, status, year_built, parking_spaces, has_garden, has_pool, realtor_id, agency_id, created_at, updated_at)
VALUES 
('Luxury Penthouse in Manhattan', 'Stunning penthouse with panoramic city views', '100 Park Avenue', 'New York', 'NY', '10001', 5500000.00, 4, 3, 3500.0, 'APARTMENT', 'AVAILABLE', 2020, 2, false, false, 1, 1, NOW(), NOW()),
('Modern Downtown Condo', 'Contemporary condo in the heart of NYC', '200 Broadway', 'New York', 'NY', '10002', 1200000.00, 2, 2, 1200.0, 'CONDO', 'AVAILABLE', 2019, 1, false, false, 1, 1, NOW(), NOW()),
('Beachfront Villa', 'Luxury villa with direct beach access', '500 Pacific Coast Highway', 'Los Angeles', 'CA', '90001', 8900000.00, 5, 4, 4500.0, 'HOUSE', 'AVAILABLE', 2021, 3, true, true, 3, 2, NOW(), NOW()),
('Commercial Office Space', 'Prime office location in downtown', '300 Market Street', 'San Francisco', 'CA', '94102', 3500000.00, 0, 2, 2500.0, 'COMMERCIAL', 'AVAILABLE', 2018, 10, false, false, 4, 3, NOW(), NOW()),
('Family House with Garden', 'Spacious family home in quiet neighborhood', '150 Oak Street', 'New York', 'NY', '10003', 2200000.00, 4, 3, 2800.0, 'HOUSE', 'PENDING', 2015, 2, true, false, 2, 1, NOW(), NOW());

-- Sample queries for testing

-- Find all available properties
SELECT * FROM properties WHERE status = 'AVAILABLE';

-- Find properties by city
SELECT * FROM properties WHERE city = 'New York';

-- Find properties in price range
SELECT * FROM properties WHERE price BETWEEN 1000000 AND 3000000;

-- Find realtors with their agencies
SELECT r.first_name, r.last_name, r.email, a.name as agency_name
FROM realtors r
JOIN real_estate_agencies a ON r.agency_id = a.id;

-- Count properties by agency
SELECT a.name, COUNT(p.id) as property_count
FROM real_estate_agencies a
LEFT JOIN properties p ON a.id = p.agency_id
GROUP BY a.id, a.name;

-- Find luxury properties (price > 5M)
SELECT * FROM properties WHERE price > 5000000 ORDER BY price DESC;

-- Find properties by realtor
SELECT p.title, p.city, p.price, r.first_name, r.last_name
FROM properties p
JOIN realtors r ON p.realtor_id = r.id
WHERE r.id = 1;
