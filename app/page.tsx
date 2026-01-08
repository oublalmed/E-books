import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { BookOpen, CreditCard, Zap, Shield, TrendingUp, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Discover Your Next Great Read
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Access thousands of e-books. Buy individually or subscribe for unlimited reading.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/books"
                className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-gray-100 transition transform hover:scale-105"
              >
                Browse Books
              </Link>
              <Link
                href="/pricing"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-600 transition transform hover:scale-105"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Why Choose BookVault?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <BookOpen className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Vast Library</h3>
              <p className="text-gray-600">
                Access over 100,000 e-books across all genres. From bestsellers to indie gems.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Zap className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Instant Access</h3>
              <p className="text-gray-600">
                Download and start reading immediately. No waiting, no shipping fees.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-gray-900">Secure Payments</h3>
              <p className="text-gray-600">
                Powered by Stripe. Your payment information is always protected and encrypted.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Monetization Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Multiple Ways to Read
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-600 text-white p-3 rounded-lg">
                <CreditCard className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900">Buy Individual Books</h3>
                <p className="text-gray-600">
                  Purchase books one at a time starting at just $2.99. Own them forever with no subscription required.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-purple-600 text-white p-3 rounded-lg">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900">Premium Subscription</h3>
                <p className="text-gray-600">
                  Unlimited access to our entire library for $9.99/month. Cancel anytime, no commitments.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-green-600 text-white p-3 rounded-lg">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900">Free Tier Available</h3>
                <p className="text-gray-600">
                  Access select free books with ads. Perfect for casual readers who want to try before they subscribe.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-orange-600 text-white p-3 rounded-lg">
                <BookOpen className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-2 text-gray-900">Publish Your Books</h3>
                <p className="text-gray-600">
                  Are you an author? Publish your e-books on our platform and reach millions of readers worldwide.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Reading?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of readers who have already discovered their next favorite book.
          </p>
          <Link
            href="/pricing"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold text-lg hover:bg-gray-100 transition transform hover:scale-105"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
