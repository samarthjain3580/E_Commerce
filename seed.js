const mongoose = require("mongoose");
const Product = require("./models/Product");

const products =  [
    {
        name : "IPhone 17",
        img: "https://images.unsplash.com/photo-1757709608566-4b9fd41a7af5?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8aXBob25lJTIwMTd8ZW58MHx8MHx8fDA%3D",
        price : 125000,
        desc: "Very Costly"
    },
    {
        name : "Macbook",
        img: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFjYm9va3xlbnwwfHwwfHx8MA%3D%3D",
        price : 250000,
        desc: "ye to aukaat ke bahar h"
    },
    {
        name : "Samsung S24 ",
        img: "https://images.unsplash.com/photo-1706989239865-25552e6f2c9a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c2Ftc3VuZyUyMGdhbGF4eSUyMHMyNHxlbnwwfHwwfHx8MA%3D%3D",
        price : 100000,
        desc: "dekhne mein acha h"
    },
    {
        name : "Smart-Watch",
        img: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c21hcnQlMjB3YXRjaHxlbnwwfHwwfHx8MA%3D%3D",
        price : 2400,
        desc: "ye sasta h, loge"
    },
    {
        name : "airpods",
        img: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YWlycG9kc3xlbnwwfHwwfHx8MA%3D%3D",
        price : 20000,
        desc: "badiya h"
    }
]

async function SeedDB() {
    // await Product.deleteMany({});
    await Product.insertMany(products);
    console.log("data seeded successfully");
} 

module.exports = SeedDB;
