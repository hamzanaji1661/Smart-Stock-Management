-- =========================
-- Smart Stock Management Database
-- =========================

-- DROP TABLES IF THEY EXIST
DROP TABLE IF EXISTS alerts;

DROP TABLE IF EXISTS sales;

DROP TABLE IF EXISTS stock;

DROP TABLE IF EXISTS products;

DROP TABLE IF EXISTS users;

-- =========================
-- USERS
-- =========================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL
);

-- =========================
-- Password: password
-- =========================

INSERT INTO
    users (
        username,
        password,
        email,
        role
    )
VALUES (
        'admin',
        '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG',
        'admin@example.com',
        'ADMIN'
    ),
    (
        'user',
        '$2a$10$dXJ3SW6G7P50lGmMkkmwe.20cQQubK3.HZWzG3YB1tlRy.fqvM/BG',
        'user@example.com',
        'USER'
    );

-- =========================
-- PRODUCTS
-- =========================
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(50),
    price DECIMAL(10, 2) NOT NULL,
    description TEXT,
    sku VARCHAR(50)
);

INSERT INTO
    products (
        name,
        category,
        price,
        description,
        sku
    )
VALUES (
        'Laptop',
        'Electronics',
        1200.00,
        'High-performance laptop for office and gaming',
        'LAP-001'
    ),
    (
        'Smartphone',
        'Electronics',
        800.00,
        'Latest model smartphone with OLED display',
        'PHN-002'
    ),
    (
        'Desk Chair',
        'Furniture',
        150.00,
        'Ergonomic office chair with adjustable height',
        'CHR-003'
    ),
    (
        'Wireless Mouse',
        'Electronics',
        25.00,
        'Wireless mouse with high-precision sensor',
        'MSE-004'
    ),
    (
        'Monitor',
        'Electronics',
        300.00,
        '27-inch 4K UHD monitor',
        'MON-005'
    ),
    (
        'Keyboard',
        'Electronics',
        45.00,
        'Mechanical keyboard with backlight',
        'KEY-006'
    ),
    (
        'Office Desk',
        'Furniture',
        250.00,
        'Spacious office desk with drawers',
        'DSK-007'
    ),
    (
        'Headphones',
        'Electronics',
        75.00,
        'Noise-cancelling over-ear headphones',
        'HPH-008'
    ),
    (
        'Printer',
        'Electronics',
        200.00,
        'All-in-one color printer',
        'PRT-009'
    ),
    (
        'Scanner',
        'Electronics',
        180.00,
        'High-resolution document scanner',
        'SCN-010'
    ),
    (
        'Coffee Table',
        'Furniture',
        120.00,
        'Modern wooden coffee table',
        'CTB-011'
    ),
    (
        'Bookshelf',
        'Furniture',
        200.00,
        '5-tier wooden bookshelf',
        'BSH-012'
    ),
    (
        'Smartwatch',
        'Electronics',
        250.00,
        'Fitness smartwatch with heart rate monitor',
        'SWT-013'
    ),
    (
        'Router',
        'Electronics',
        100.00,
        'WiFi 6 router with high speed',
        'RTR-014'
    ),
    (
        'Webcam',
        'Electronics',
        50.00,
        'HD webcam for video conferencing',
        'WCB-015'
    ),
    (
        'Air Conditioner',
        'Electronics',
        500.00,
        'Energy-efficient air conditioner',
        'AC-016'
    ),
    (
        'Electric Kettle',
        'Appliances',
        40.00,
        'Fast boiling electric kettle',
        'KT-017'
    ),
    (
        'Lamp',
        'Furniture',
        35.00,
        'LED desk lamp with adjustable brightness',
        'LMP-018'
    ),
    (
        'Ethernet Cable',
        'Electronics',
        15.00,
        'Cat6 Ethernet cable 2 meters',
        'CBE-019'
    ),
    (
        'Notebook',
        'Stationery',
        5.00,
        'Ruled notebook for daily notes',
        'NBK-020'
    );

-- =========================
-- STOCK
-- =========================
CREATE TABLE stock (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    min_threshold INT NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products (id)
);

INSERT INTO
    stock (
        product_id,
        quantity,
        min_threshold
    )
VALUES (1, 50, 10),
    (2, 30, 10),
    (3, 15, 5),
    (4, 100, 20),
    (5, 8, 10),
    (6, 40, 10),
    (7, 12, 5),
    (8, 25, 5),
    (9, 18, 5),
    (10, 20, 5),
    (11, 15, 5),
    (12, 10, 5),
    (13, 30, 10),
    (14, 25, 10),
    (15, 20, 5),
    (16, 12, 5),
    (17, 50, 10),
    (18, 60, 15),
    (19, 100, 20),
    (20, 200, 50);

-- =========================
-- SALES
-- =========================
CREATE TABLE sales (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    quantity INT NOT NULL,
    date DATETIME NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products (id)
);

INSERT INTO
    sales (
        product_id,
        quantity,
        date,
        total_price
    )
VALUES (1, 2, NOW(), 2400.00),
    (2, 1, NOW(), 800.00),
    (4, 5, NOW(), 125.00),
    (5, 3, NOW(), 900.00),
    (6, 4, NOW(), 180.00),
    (7, 1, NOW(), 250.00),
    (3, 2, NOW(), 300.00),
    (8, 2, NOW(), 150.00),
    (9, 1, NOW(), 200.00),
    (10, 3, NOW(), 540.00),
    (11, 2, NOW(), 240.00),
    (12, 1, NOW(), 200.00),
    (13, 3, NOW(), 750.00),
    (14, 4, NOW(), 400.00),
    (15, 2, NOW(), 100.00),
    (16, 1, NOW(), 500.00),
    (17, 5, NOW(), 200.00),
    (18, 2, NOW(), 70.00),
    (19, 10, NOW(), 150.00),
    (20, 20, NOW(), 100.00),
    (1, 1, NOW(), 1200.00),
    (2, 3, NOW(), 2400.00),
    (3, 1, NOW(), 150.00),
    (4, 2, NOW(), 50.00),
    (5, 1, NOW(), 300.00),
    (6, 2, NOW(), 90.00),
    (7, 1, NOW(), 250.00),
    (8, 3, NOW(), 225.00),
    (9, 2, NOW(), 400.00),
    (10, 1, NOW(), 180.00),
    (11, 1, NOW(), 120.00),
    (12, 2, NOW(), 400.00),
    (13, 1, NOW(), 250.00),
    (14, 2, NOW(), 200.00),
    (15, 3, NOW(), 150.00),
    (16, 2, NOW(), 1000.00),
    (17, 1, NOW(), 40.00),
    (18, 3, NOW(), 105.00),
    (19, 5, NOW(), 75.00),
    (20, 10, NOW(), 50.00),
    (1, 1, NOW(), 1200.00),
    (2, 2, NOW(), 1600.00),
    (3, 1, NOW(), 150.00),
    (4, 1, NOW(), 25.00),
    (5, 2, NOW(), 600.00),
    (6, 1, NOW(), 45.00),
    (7, 2, NOW(), 500.00),
    (8, 1, NOW(), 75.00),
    (9, 1, NOW(), 200.00),
    (10, 2, NOW(), 360.00);

-- =========================
-- ALERTS
-- =========================
CREATE TABLE alerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    product_id INT NOT NULL,
    message VARCHAR(255) NOT NULL,
    date DATETIME NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products (id)
);

INSERT INTO
    alerts (product_id, message, date)
VALUES (
        5,
        'Low stock warning for Monitor',
        NOW()
    ),
    (
        12,
        'Low stock warning for Scanner',
        NOW()
    ),
    (
        13,
        'Critical stock for Air Conditioner',
        NOW()
    ),
    (
        18,
        'Low stock warning for Ethernet Cable',
        NOW()
    );