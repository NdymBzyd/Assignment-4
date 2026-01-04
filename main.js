const mysql = require('mysql2');
const express = require('express');
const app = express();
app.use(express.json());

// Database connection
const db = mysql.createConnection({
    host: '127.0.0.1',
    port: '3306',
    user: 'root',
    password: '',          
    database: 'retailstoredb'
});

db.connect(error => {
    if (error) throw error;
    console.log('Connected to MySQL');
});

//   Q-6
app.post('/6a', (req, res) => {
    const sql = `
    INSERT INTO Suppliers (SupplierName, ContactNumber)
    VALUES ('FreshFoods', '01001234567')
    `;
    db.query(sql, error => {
    if (error) return res.status(500).send(error);
    res.send('Supplier added successfully');
    });
});

app.post('/6b', (req, res) => {
    const getSupplier = `
    SELECT SupplierID FROM Suppliers
    WHERE SupplierName = 'FreshFoods'
    `;

    db.query(getSupplier, (error, result) => {
    if (error) return res.status(500).send(error);

    const supplierID = result[0].SupplierID;

    const insertProducts = `
        INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID)
        VALUES
        ('Milk', 15.00, 50, ?),
        ('Bread', 10.00, 30, ?),
        ('Eggs', 20.00, 40, ?)
    `;

    db.query(insertProducts, [supplierID, supplierID, supplierID], error => {
        if (error) return res.status(500).send(error);
        res.send('Products added successfully');
    });
    });
});

app.post('/6c', (req, res) => {
    const getProduct = `
    SELECT ProductID FROM Products
    WHERE ProductName = 'Milk'
    `;

    db.query(getProduct, (error, result) => {
    if (error) return res.status(500).send(error);

    const productID = result[0].ProductID;

    const insertSale = `
        INSERT INTO Sales (ProductID, QuantitySold, SaleDate)
        VALUES (?, 2, '2025-05-20')
    `;

    db.query(insertSale, [productID], error => {
        if (error) return res.status(500).send(error);
        res.send('Sale recorded successfully');
    });
    });
});

// Q7
app.put('/7', (req, res) => {
    const sql = `
    UPDATE Products
    SET Price = 25.00
    WHERE ProductName = 'Bread'
    `;

    db.query(sql, error => {
    if (error) return res.status(500).send(error);
    res.send('Bread price updated');
    });
});

// Q-8
app.delete('/8', (req, res) => {
    const sql = `
    DELETE FROM Products
    WHERE ProductName = 'Eggs'
    `;

    db.query(sql, error => {
    if (error) return res.status(500).send(error);
    res.send('Eggs deleted');
    });
});

// Q-9
app.get('/9', (req, res) => {
    const sql = `
    SELECT p.ProductName, SUM(s.QuantitySold) AS TotalSold
    FROM Products p
    JOIN Sales s ON p.ProductID = s.ProductID
    GROUP BY p.ProductName
    `;

    db.query(sql, (error, results) => {
    if (error) return res.status(500).send(error);
    res.json(results);
    });
});

// Q-10
app.get('/10', (req, res) => {
    const sql = `
    SELECT ProductName, StockQuantity
    FROM Products
    ORDER BY StockQuantity DESC
    LIMIT 1
    `;

    db.query(sql, (error, result) => {
    if (error) return res.status(500).send(error);
    res.json(result[0]);
    });
});

// Q-11
app.get('/11', (req, res) => {
    const sql = `
    SELECT * FROM Suppliers
    WHERE SupplierName LIKE 'F%'
    `;

    db.query(sql, (error, results) => {
    if (error) return res.status(500).send(error);
    res.json(results);
    });
});

// Q-12
app.get('/12', (req, res) => {
    const sql = `
    SELECT p.ProductName
    FROM Products p
    LEFT JOIN Sales s ON p.ProductID = s.ProductID
    WHERE s.SaleID IS NULL
    `;

    db.query(sql, (error, results) => {
    if (error) return res.status(500).send(error);
    res.json(results);
    });
});

// Q-13
app.get('/13', (req, res) => {
    const sql = `
    SELECT p.ProductName, s.QuantitySold, s.SaleDate
    FROM Sales s
    JOIN Products p ON s.ProductID = p.ProductID
    `;

    db.query(sql, (error, results) => {
    if (error) return res.status(500).send(error);
    res.json(results);
    });
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});

