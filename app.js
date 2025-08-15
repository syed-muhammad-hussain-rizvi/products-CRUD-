// console.log("hello world");

const express = require('express')

const app = express()

app.use(express.json())

let products = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'Phone', price: 800 },
    {id: 3, name:'keboard' , price: 120}
]

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/products', (req, res) => {
    res.send(products)
})

app.post('/addProduct', (req, res) => {
    const product = req.body
    products.push(product)
    res.send({
        message: 'Product added successfully',
        addedProduct: product
    })
})

app.put('/updateProduct/:id', (req, res) => {
    const id = parseInt(req.params.id)
    const updatedProduct = req.body
    let found = false
    products = products.map(p => {
        if (p.id === id) {
            found = true
            return updatedProduct
        }
        return p
    })
    if (found) {
        res.send({
            message: 'Product updated successfully',
            updatedProduct: updatedProduct
        })
    } else {
        res.status(404).send('Product not found')
    }
})

app.delete('/deleteProduct/:id', (req, res) => {
    const id = parseInt(req.params.id)
    products = products.filter(p => p.id !== id)
    res.send('Product deleted')
})

app.listen(3000)

