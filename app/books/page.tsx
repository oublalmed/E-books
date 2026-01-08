'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BookCard from '@/components/BookCard';
import { sampleBooks, Book } from '@/lib/books';
import { Filter } from 'lucide-react';

export default function BooksPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showFreeOnly, setShowFreeOnly] = useState(false);

  const categories = ['All', 'Business', 'Finance', 'Technology', 'Self-Help', 'Health', 'Education'];

  const filteredBooks = sampleBooks.filter(book => {
    const categoryMatch = selectedCategory === 'All' || book.category === selectedCategory;
    const freeMatch = !showFreeOnly || book.isFree;
    return categoryMatch && freeMatch;
  });

  const handleBuyClick = async (book: Book) => {
    if (book.isFree) {
      alert(`Opening "${book.title}"... (Free book reader would open here)`);
      return;
    }

    // Redirect to Stripe checkout
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId: book.id }),
      });

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Payment system not configured yet. Please add your Stripe keys to .env.local');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-grow bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">Browse E-Books</h1>

          {/* Filters */}
          <div className="bg-white p-6 rounded-lg shadow-md mb-8">
            <div className="flex items-center mb-4">
              <Filter className="h-5 w-5 text-gray-600 mr-2" />
              <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
            </div>

            <div className="flex flex-wrap gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <div className="flex flex-wrap gap-2">
                  {categories.map(category => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-4 py-2 rounded-lg transition ${
                        selectedCategory === category
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="freeOnly"
                  checked={showFreeOnly}
                  onChange={(e) => setShowFreeOnly(e.target.checked)}
                  className="h-4 w-4 text-blue-600 rounded"
                />
                <label htmlFor="freeOnly" className="ml-2 text-sm text-gray-700">
                  Show Free Books Only
                </label>
              </div>
            </div>
          </div>

          {/* Books Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBooks.map(book => (
              <BookCard key={book.id} book={book} onBuyClick={handleBuyClick} />
            ))}
          </div>

          {filteredBooks.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No books found matching your filters.</p>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
