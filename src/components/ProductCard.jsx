import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-4 bg-gray-100">
          <img
            src={isHovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
          />
          {product.status === 'booked' && (
            <div className="absolute top-4 right-4 bg-booked-gray text-white px-4 py-2 rounded-sm text-sm font-semibold">
              BOOKED
            </div>
          )}
        </div>
      </Link>

      <div className="space-y-1.5 md:space-y-2">
        <p className="text-[10px] md:text-xs uppercase tracking-wider text-gray-text">
          {product.category}
        </p>
        <h3 className="font-sans font-semibold text-sm md:text-lg text-dark-text group-hover:text-matte-gold transition-colors line-clamp-2">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>

        {product.status === 'available' ? (
          <Link to={`/product/${product.id}`} className="btn-primary block text-center text-[10px] md:text-sm py-2 md:py-3 px-3 md:px-8">
            VIEW & BOOK
          </Link>
        ) : (
          <div className="space-y-1.5 md:space-y-2">
            <button className="btn-disabled w-full text-[10px] md:text-sm py-2 md:py-3 px-3 md:px-8" disabled>
              BOOKED
            </button>
            <Link
              to={`/${product.id.includes('B') ? 'brides' : 'grooms'}`}
              className="btn-secondary block text-center text-[10px] md:text-sm py-2 md:py-3 px-3 md:px-8"
            >
              VIEW SIMILAR
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
