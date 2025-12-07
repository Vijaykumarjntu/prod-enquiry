const sqlite3 = require('sqlite3').verbose();
const path = require('path');

class Database {
    constructor() {
        this.db = new sqlite3.Database(
            path.join(__dirname, 'product_showcase.db'),
            sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
            (err) => {
                if (err) {
                    console.error('Error opening database:', err.message);
                } else {
                    console.log('Connected to SQLite database');
                    this.initializeDatabase();
                }
            }
        );
    }

    initializeDatabase() {
        const schema = `
            CREATE TABLE IF NOT EXISTS products (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                category TEXT NOT NULL,
                short_desc TEXT NOT NULL,
                long_desc TEXT NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                image_url TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );

            CREATE TABLE IF NOT EXISTS enquiries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                product_id INTEGER NOT NULL,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT,
                message TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (product_id) REFERENCES products(id)
            );
        `;

        this.db.exec(schema, (err) => {
            if (err) {
                console.error('Error creating tables:', err.message);
            } else {
                console.log('Tables created/verified');
                this.seedSampleData();
            }
        });
    }

    seedSampleData() {
        // Check if products table is empty
        this.db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
            if (err) {
                console.error('Error checking products:', err.message);
                return;
            }

            if (row.count === 0) {
                console.log('Seeding sample data...');
                const products = [
                    ['MacBook Pro 16"', 'Electronics', 'Powerful laptop for professionals', 'Apple MacBook Pro 16-inch with M3 Pro chip, 18GB RAM, 512GB SSD. Perfect for developers, designers, and content creators.', 2499.99, 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
                    ['Wireless Headphones', 'Electronics', 'Noise-cancelling Bluetooth headphones', 'Premium over-ear headphones with active noise cancellation, 30-hour battery life, and superior sound quality.', 299.99, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
                    ['Office Chair', 'Furniture', 'Ergonomic office chair', 'Adjustable ergonomic chair with lumbar support, breathable mesh back, and 5-year warranty.', 459.99, 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
                    ['Coffee Maker', 'Home Appliances', 'Programmable coffee machine', '12-cup programmable coffee maker with thermal carafe, 24-hour digital clock, and auto shut-off feature.', 89.99, 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
                    ['Yoga Mat', 'Fitness', 'Non-slip exercise mat', 'Eco-friendly 6mm thick yoga mat with alignment lines and carrying strap. Perfect for all fitness levels.', 34.99, 'https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
                    ['Desk Lamp', 'Furniture', 'LED desk lamp with adjustable brightness', 'Modern LED desk lamp with touch controls, adjustable color temperature, and USB charging port.', 45.99, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
                    ['Smart Watch', 'Electronics', 'Fitness tracking smartwatch', 'Water-resistant smartwatch with heart rate monitor, GPS, sleep tracking, and 7-day battery life.', 199.99, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
                    ['Backpack', 'Fashion', 'Water-resistant laptop backpack', 'Durable backpack with laptop compartment, multiple pockets, USB charging port, and comfortable straps.', 79.99, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
                    ['Blender', 'Home Appliances', 'High-speed kitchen blender', '1500W professional blender with 8 preset programs, glass jar, and tamper for smoothies and soups.', 129.99, 'https://images.unsplash.com/photo-1553530666-ba11d6dbb92c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'],
                    ['Notebook Set', 'Stationery', 'Premium leather-bound notebooks', 'Set of 3 handmade leather notebooks with dotted, lined, and blank pages. Perfect for journaling.', 42.99, 'https://images.unsplash.com/photo-1531346688376-ab6275c4725e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80']
                ];

                const stmt = this.db.prepare('INSERT INTO products (name, category, short_desc, long_desc, price, image_url) VALUES (?, ?, ?, ?, ?, ?)');
                
                products.forEach(product => {
                    stmt.run(product, (err) => {
                        if (err) console.error('Error inserting product:', err.message);
                    });
                });

                stmt.finalize();
                console.log('Sample data seeded successfully');
            }
        });
    }

    // Database methods will be added here
    getAllProducts(params) {
        return new Promise((resolve, reject) => {
            const { search = '', category = '', page = 1, limit = 6 } = params;
            const offset = (page - 1) * limit;
            
            let query = 'SELECT * FROM products WHERE 1=1';
            const queryParams = [];
            
            if (search) {
                query += ' AND (name LIKE ? OR short_desc LIKE ?)';
                const searchTerm = `%${search}%`;
                queryParams.push(searchTerm, searchTerm);
            }
            
            if (category) {
                query += ' AND category = ?';
                queryParams.push(category);
            }
            
            query += ' LIMIT ? OFFSET ?';
            queryParams.push(limit, offset);
            
            this.db.all(query, queryParams, (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    }

    getProductCount(params) {
        return new Promise((resolve, reject) => {
            const { search = '', category = '' } = params;
            
            let query = 'SELECT COUNT(*) as count FROM products WHERE 1=1';
            const queryParams = [];
            
            if (search) {
                query += ' AND (name LIKE ? OR short_desc LIKE ?)';
                const searchTerm = `%${search}%`;
                queryParams.push(searchTerm, searchTerm);
            }
            
            if (category) {
                query += ' AND category = ?';
                queryParams.push(category);
            }
            
            this.db.get(query, queryParams, (err, row) => {
                if (err) reject(err);
                else resolve(row.count);
            });
        });
    }

    getProductById(id) {
        return new Promise((resolve, reject) => {
            this.db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
                if (err) reject(err);
                else resolve(row);
            });
        });
    }

    createEnquiry(enquiryData) {
        return new Promise((resolve, reject) => {
            const { product_id, name, email, phone, message } = enquiryData;
            const sql = 'INSERT INTO enquiries (product_id, name, email, phone, message) VALUES (?, ?, ?, ?, ?)';
            
            this.db.run(sql, [product_id, name, email, phone, message], function(err) {
                if (err) reject(err);
                else resolve({ id: this.lastID, ...enquiryData });
            });
        });
    }

    getAllEnquiries() {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT e.*, p.name as product_name 
                FROM enquiries e 
                JOIN products p ON e.product_id = p.id 
                ORDER BY e.created_at DESC
            `;
            
            this.db.all(sql, (err, rows) => {
                if (err) reject(err);
                else resolve(rows);
            });
        });
    }

    getCategories() {
        return new Promise((resolve, reject) => {
            this.db.all('SELECT DISTINCT category FROM products ORDER BY category', (err, rows) => {
                if (err) reject(err);
                else resolve(rows.map(row => row.category));
            });
        });
    }

    close() {
        this.db.close();
    }
}

module.exports = new Database();