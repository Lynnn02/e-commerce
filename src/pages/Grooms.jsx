import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { groomsProducts, categories } from '../data/products';

export default function Grooms() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState('newest');

  // Filter products
  let filteredProducts = groomsProducts.filter((product) => {
    const categoryMatch = selectedCategory === 'Semua' || product.category === selectedCategory;
    const availabilityMatch = !showAvailableOnly || product.status === 'available';
    return categoryMatch && availabilityMatch;
  });

  // Sort products
  if (sortBy === 'name') {
    filteredProducts = [...filteredProducts].sort((a, b) => a.name.localeCompare(b.name));
  }

  return (
    <div className="pt-20 md:pt-24">
      {/* Breadcrumbs */}
      <div className="bg-cream py-4">
        <div className="container-custom">
          <div className="flex items-center space-x-2 text-sm text-gray-text">
            <Link to="/" className="hover:text-matte-gold transition-colors">
              Home
            </Link>
            <ChevronRight size={16} />
            <span className="text-dark-text font-medium">Grooms</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-4 text-matte-gold">
            The Groom's Elegance
          </h1>
          <p className="text-center text-gray-text text-lg max-w-3xl mx-auto mb-12">
            Teliti rekaan kami yang diperbuat khas dengan penuh kasih sayang, sedia untuk menghiasi hari istimewa anda.
          </p>

          {/* Filters & Sort */}
          <div className="bg-cream p-6 rounded-sm mb-12">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Category Filter */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-dark-text">
                  Kategori
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-matte-gold"
                >
                  {categories.grooms.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Availability Filter */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-dark-text">
                  Status Ketersediaan
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showAvailableOnly}
                    onChange={(e) => setShowAvailableOnly(e.target.checked)}
                    className="w-5 h-5 text-matte-gold focus:ring-matte-gold rounded"
                  />
                  <span className="text-gray-text">Tunjukkan Hanya Yang Tersedia</span>
                </label>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-sm font-semibold mb-2 text-dark-text">
                  Susun Mengikut
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-sm focus:outline-none focus:ring-2 focus:ring-matte-gold"
                >
                  <option value="newest">Terbaru</option>
                  <option value="name">Nama (A-Z)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 lg:gap-12">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-gray-text text-lg">
                Tiada produk dijumpai dengan kriteria yang dipilih.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('Semua');
                  setShowAvailableOnly(false);
                }}
                className="btn-secondary mt-6"
              >
                RESET PENAPIS
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-cream py-16">
        <div className="container-custom text-center">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 text-dark-text">
            Tidak Jumpa Yang Anda Cari?
          </h2>
          <p className="text-gray-text mb-6 max-w-2xl mx-auto">
            Mari bincang keperluan tempahan custom anda dengan perunding kami. Kami sedia membantu menjadikan impian anda kenyataan.
          </p>
          <Link to="/contact" className="btn-primary">
            HUBUNGI KAMI SEKARANG
          </Link>
        </div>
      </section>
    </div>
  );
}
