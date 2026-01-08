'use client';

import { Book } from '@/lib/books';
import { Star, ShoppingCart } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onBuyClick?: (book: Book) => void;
}

export default function BookCard({ book, onBuyClick }: BookCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow overflow-hidden">
      <div className="relative h-64 bg-gray-200">
        <img
          src={book.coverUrl}
          alt={book.title}
          className="w-full h-full object-cover"
        />
        {book.isFree && (
          <span className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            FREE
          </span>
        )}
        {book.isPremium && !book.isFree && (
          <span className="absolute top-2 right-2 bg-purple-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            PREMIUM
          </span>
        )}
      </div>

      <div className="p-4">
        <div className="text-sm text-gray-500 mb-1">{book.category}</div>
        <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">{book.title}</h3>
        <p className="text-sm text-gray-600 mb-2">by {book.author}</p>

        <div className="flex items-center mb-3">
          <Star className="h-4 w-4 text-yellow-400 fill-current" />
          <span className="ml-1 text-sm font-semibold text-gray-700">{book.rating}</span>
          <span className="ml-1 text-sm text-gray-500">({book.reviews} reviews)</span>
        </div>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2">{book.description}</p>

        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-gray-900">
            {book.isFree ? 'FREE' : `$${book.price.toFixed(2)}`}
          </div>
          <button
            onClick={() => onBuyClick?.(book)}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>{book.isFree ? 'Read Now' : 'Buy Now'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
