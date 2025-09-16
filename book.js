const connectdb=require('./db');

const {ObjectId}=require('mongodb');
// adding a book
async function addBook(book) {
    const books = await connectdb();
    const result = await books.insertOne(book);
    console.log(result)
}

async function listBooks() {
    const books= await connectdb();
    const allbooks= await books.find().toArray();
    console.log(allbooks)
}
async function updatebook(id,updates) {
    const books= await connectdb();
    const result = await books.updateOne({_id:new ObjectId(id)},{$set: updates});
    console.log('updated ', result.modifiedCount);
}
async function deleteBook(id) {
    const books= await connectdb();
    const result = await books.deleteOne({_id:new ObjectId(id)});
    console.log('deleted', result.deletedCount);   
}

module.exports= {addBook,listBooks,updatebook,deleteBook}