
// MONGODB LIBRARY MANAGEMENT SYSTEM


// DATABASE & COLLECTION SETUP

//  for Creating / Switching Database

use LibraryDBS

// Create Collection
db.createCollection("Books")

// Show Collections
show collections

// Show Databases
show dbs


// INSERT OPERATIONS

// Insert One Document
db.Books.insertOne({
    title: "Atomic Habits",
    author: "James Clear",
    price: 550,
    category: "Self Help",
    available: true,
    rating: 4.8
})

// Insert Multiple Documents
db.Books.insertMany([
    {
        title: "Harry Potter",
        author: "J.K Rowling",
        price: 700,
        category: "Fantasy",
        available: true,
        rating: 4.9
    },
    {
        title: "Deep Work",
        author: "Cal Newport",
        price: 650,
        category: "Productivity",
        available: true,
        rating: 4.7
    },
    {
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        price: 400,
        category: "Finance",
        available: false,
        rating: 4.5
    },
    {
        title: "The Psychology of Money",
        author: "Morgan Housel",
        price: 500,
        category: "Finance",
        available: true,
        rating: 4.8
    }
])


// ======================================
// READ OPERATIONS
// ======================================

// Fetch All Documents
db.Books.find()

// Fetch Fantasy Books
db.Books.find({
    category: "Fantasy"
})

// Fetch Available Books
db.Books.find({
    available: true
})

// Fetch Specific Book
db.Books.find({
    title: "Harry Potter"
})

// UPDATE OPERATIONS

// Update One Document
db.Books.updateOne(
    { title: "Harry Potter" },
    { $set: { available: false } }
)

// Update Multiple Documents
db.Books.updateMany(
    { category: "Finance" },
    { $set: { available: false } }
)

// DELETE OPERATIONS

// Delete One Document
db.Books.deleteOne({
    title: "Deep Work"
})

// Delete All Documents
db.Books.deleteMany({})

// QUERY OPERATORS

// $gt (Greater Than)
db.Books.find({
    price: { $gt: 500 }
})

// $lt (Less Than)
db.Books.find({
    price: { $lt: 600 }
})

// $in
db.Books.find({
    category: {
        $in: ["Finance", "Fantasy"]
    }
})

// $and
db.Books.find({
    $and: [
        { price: { $gt: 500 } },
        { available: true }
    ]
})

// $or
db.Books.find({
    $or: [
        { category: "Finance" },
        { price: { $lt: 500 } }
    ]
})

// $exists
db.Books.find({
    rating: {
        $exists: true
    }
})


// ======================================
// EXTRA COMMANDS I USED
// ======================================

// Drop Collection - This will delete the entire collection and all its documents
db.Books.drop()

// Pretty Output - This will format the output in a more readable way
db.Books.find().pretty()