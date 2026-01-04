const mysql = require('mysql2')
const express = require('express')
const app = express()
const port = 3000

const db = mysql.createConnection({
    hostname: '127.0.0.1',
    port: '3306',
    database: 'retailstoredb',
    user: 'root',
    password: ''
})

db.connect((error) => {
    if (error) {
        console.log('Failed to connect to Database');
    } else {
        console.log('Database connected');
    }
})


app.get('/', (req, res) => {

    res.send('Hello World!')
    
})

app.listen(port, () => console.log(`Example app listening on port ${port}!`))