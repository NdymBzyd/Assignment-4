const mysql = require('mysql2/promise')
const express = require('express')
const app = express()
const port = 3000

async function connectDB() {

    return await mysql.createConnection({
    hostname: '127.0.0.1',
    port: '3306',
    database: 'retailstoredb',
    user: 'root',
    password: ''
    }).then((res) => {
    console.log('Database connected');
    
}).catch ((error)=> {
        console.log('Failed to connect on DB');
        
    })
    
}

connectDB()

app.get('/', async (req, res) => {
    const db = await connectDB()
    const [result,fields] = await db.query(`SELECT 1+1 as a result`)
    return res.status(200).json({message:`done`})
    
})

app.listen(port, () => console.log(`Example app listening on port ${port}!`))