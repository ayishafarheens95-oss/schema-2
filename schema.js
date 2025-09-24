const mongoose = require('mongoose');
const { Schema } = mongoose;

// ISBN validation function
function isValidISBN(val) {
  if (!val) return false;
  const cleaned = val.replace(/[-\s]/g, '');
  return /^\d{13}$/.test(cleaned) || /^\d{9}[\dXx]$/.test(cleaned);
}

// Author Schema
const authorSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      unique: true,
      sparse: true,
      validate: {
        validator: (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        message: (p) => `${p.value} is not a valid email`,
      },
    },
    bio: String,
    birthDate: Date,
    nationality: String,
    books: [{ type: Schema.Types.ObjectId, ref: 'Book' }],
  },
  { timestamps: true }
);

// Book Schema
const bookSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 300 },
    isbn: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      validate: { validator: isValidISBN, message: (p) => `${p.value} is not a valid ISBN` },
    },
    author: { type: Schema.Types.ObjectId, ref: 'Author', required: true },
    publishedDate: Date,
    pages: { type: Number, min: 1 },
    genres: [
      {
        type: String,
        enum: [
          'Fiction', 'Non-fiction', 'Science', 'History', 'Biography',
          'Fantasy', 'Romance', 'Mystery', 'Self-Help', 'Other',
        ],
      },
    ],
    copiesAvailable: { type: Number, default: 1, min: 0 },
    location: {
      shelf: String,
      aisle: String,
    },
  },
  { timestamps: true }
);


// Models
const Author = mongoose.model('Author', authorSchema);
const Book = mongoose.model('Book', bookSchema);

module.exports = { Author, Book };

