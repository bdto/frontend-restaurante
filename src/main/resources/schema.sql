CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'ROLE_USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(50) NOT NULL,
    image_url VARCHAR(255),
    available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    product_id BIGINT NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    total DECIMAL(10,2) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'EN_PREPARACION',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT IGNORE INTO products (id, name, description, price, category, image_url, available) VALUES
(1, 'Hamburguesa Clasica', 'Hamburguesa con carne, lechuga, tomate y queso', 8.50, 'HAMBURGUESAS', 'https://example.com/burger.jpg', TRUE),
(2, 'Hamburguesa Doble', 'Doble carne con queso cheddar', 12.00, 'HAMBURGUESAS', 'https://example.com/double.jpg', TRUE),
(3, 'Pizza Margherita', 'Pizza con tomate, mozzarella y albahaca', 10.00, 'PIZZAS', 'https://example.com/pizza.jpg', TRUE),
(4, 'Pizza Pepperoni', 'Pizza con pepperoni y queso', 11.50, 'PIZZAS', 'https://example.com/pepperoni.jpg', TRUE),
(5, 'Coca-Cola 500ml', 'Bebida gaseosa', 2.50, 'BEBIDAS', 'https://example.com/coca.jpg', TRUE),
(6, 'Papas Fritas', 'Papas fritas crujientes', 4.00, 'ACOMPANAMIENTOS', 'https://example.com/fries.jpg', TRUE);

INSERT IGNORE INTO users (id, username, email, password, role) VALUES
(1, 'admin', 'admin@fastfood.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ROLE_ADMIN'),
(2, 'user', 'user@fastfood.com', '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy', 'ROLE_USER');