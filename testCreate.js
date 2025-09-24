const mongoose = require('mongoose');
const { Author, Book } = require('./schema');

const MONGO = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/libraryDB';

async function run() {
  await mongoose.connect(MONGO);

  const author = await Author.create({
    name: 'Sample Author',
    email: 'sample.author@example.com'
  });

  const book = await Book.create({
    title: 'VS Code Demo Book',
    isbn: '123456789X',
    author: author._id,
    pages: 150,
    genres: ['Fiction'],
    copiesAvailable: 2,
  });

  const populated = await Book.findById(book._id).populate('author');
  console.log('Created book with author populated:\n', populated);

  await mongoose.disconnect();
}
run().catch(console.error);

