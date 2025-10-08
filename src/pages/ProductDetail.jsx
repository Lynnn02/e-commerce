import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, ZoomIn, X, MessageCircle, Instagram, Mail } from 'lucide-react';
import { bridesProducts, groomsProducts } from '../data/products';

export default function ProductDetail() {
  const { id } = useParams();
  const allProducts = [...bridesProducts, ...groomsProducts];
  const product = allProducts.find((p) => p.id === id);

  const [selectedImage, setSelectedImage] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedColor, setSelectedColor] = useState(product?.details.colors[0]);
  const [selectedSize, setSelectedSize] = useState(product?.details.sizes[0] || null);
  const [showBookingModal, setShowBookingModal] = useState(false);

  if (!product) {
    return (
      <div className="pt-20 md:pt-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl font-bold mb-4">Produk Tidak Dijumpai</h1>
          <Link to="/" className="btn-primary">
            KEMBALI KE HOME
          </Link>
        </div>
      </div>
    );
  }

  const isBride = product.id.includes('B');
  const collectionPath = isBride ? '/brides' : '/grooms';
  const collectionName = isBride ? 'Brides' : 'Grooms';

  // Generate dynamic messages based on selected product, color, and size
  const generateWhatsAppMessage = () => {
    let specs = `Warna: ${selectedColor.name}`;
    if (selectedSize && selectedSize !== 'One Size') {
      specs += `, Saiz: ${selectedSize}`;
    }
    specs += `, Bahan: ${product.details.material}`;
    return `Assalamualaikum. Saya berminat untuk menempah/bertanya item ${product.name} (Kod: ${product.id}). Spesifikasi yang saya inginkan: ${specs}. Mohon berikan butiran lanjut mengenai harga, ketersediaan tarikh, dan proses tempahan. Terima kasih.`;
  };

  const generateEmailSubject = () => {
    return `Pertanyaan Tempahan: ${product.name} - ${product.id}`;
  };

  const generateEmailBody = () => {
    let specs = `Warna: ${selectedColor.name}`;
    if (selectedSize && selectedSize !== 'One Size') {
      specs += `, Saiz: ${selectedSize}`;
    }
    specs += `, Bahan: ${product.details.material}`;
    return `Assalamualaikum,\n\nSaya berminat untuk maklumat lanjut item ${product.name} (Kod: ${product.id}).\n\nSpesifikasi yang saya inginkan:\n- ${specs}\n- Kategori: ${product.category}\n\nSila maklumkan kepada saya mengenai:\n- Harga sewa/beli\n- Ketersediaan untuk tarikh majlis saya\n- Proses tempahan dan deposit\n- Waktu fitting (jika perlu)\n\nTerima kasih atas perhatian anda.`;
  };

  return (
    <div className="pt-20 md:pt-24">
      {/* Breadcrumbs */}
      <div className="bg-cream py-4">
        <div className="container-custom">
          <div className="flex items-center space-x-2 text-sm text-gray-text flex-wrap">
            <Link to="/" className="hover:text-matte-gold transition-colors">
              Home
            </Link>
            <ChevronRight size={16} />
            <Link to={collectionPath} className="hover:text-matte-gold transition-colors">
              {collectionName}
            </Link>
            <ChevronRight size={16} />
            <span className="text-dark-text font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Image Gallery */}
            <div>
              {/* Main Image */}
              <div
                className="relative aspect-[4/5] mb-4 rounded-sm overflow-hidden bg-gray-100 cursor-zoom-in"
                onClick={() => setIsZoomed(true)}
              >
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur-sm p-2 rounded-full">
                  <ZoomIn className="w-5 h-5 text-dark-text" />
                </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-5 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-sm overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-matte-gold'
                        : 'border-transparent hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              <p className="text-sm uppercase tracking-wider text-gray-text mb-2">
                {product.category}
              </p>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-2 text-dark-text">
                {product.name}
              </h1>
              <p className="text-sm text-gray-text mb-6">Kod Produk: {product.id}</p>

              {/* Status Badge & Social Proof */}
              <div className="mb-8 space-y-3">
                {product.status === 'available' ? (
                  <>
                    <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-sm font-semibold">
                      ✓ TERSEDIA UNTUK DITEMPAH
                    </span>
                    <div className="flex items-center space-x-2 text-sm text-matte-gold">
                      <span>🔥</span>
                      <span className="font-medium">Tempahan Popular - Hubungi Segera!</span>
                    </div>
                  </>
                ) : (
                  <>
                    <span className="inline-block bg-booked-gray text-gray-text px-4 py-2 rounded-sm font-semibold">
                      TELAH DITEMPAH
                    </span>
                    <p className="text-sm text-gray-text">
                      💬 Hubungi kami untuk item serupa atau tarikh lain
                    </p>
                  </>
                )}
              </div>

              {/* Description */}
              <div className="mb-8">
                <h2 className="font-serif text-xl font-semibold mb-3 text-dark-text">
                  Deskripsi
                </h2>
                <p className="text-gray-text leading-relaxed">{product.description}</p>
              </div>

              {/* Material */}
              <div className="mb-8">
                <h2 className="font-serif text-xl font-semibold mb-3 text-dark-text">
                  Bahan
                </h2>
                <p className="text-gray-text">{product.details.material}</p>
              </div>

              {/* Colors */}
              <div className="mb-8">
                <h2 className="font-serif text-xl font-semibold mb-3 text-dark-text">
                  Pilihan Warna
                </h2>
                <div className="space-y-2">
                  {product.details.colors.map((color, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedColor(color)}
                      className={`w-full text-left px-4 py-3 rounded-sm border-2 transition-all ${
                        selectedColor.name === color.name
                          ? 'border-matte-gold bg-matte-gold/5'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-dark-text">{color.name}</span>
                        <span
                          className={`text-sm ${
                            color.status === 'available'
                              ? 'text-green-600 font-semibold'
                              : 'text-gray-text'
                          }`}
                        >
                          {color.status === 'available' ? 'Tersedia' : 'Ditempah'}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-8">
                <h2 className="font-serif text-xl font-semibold mb-3 text-dark-text">
                  Pilihan Saiz
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.details.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border-2 rounded-sm transition-all ${
                        selectedSize === size
                          ? 'border-matte-gold bg-matte-gold text-white font-semibold'
                          : 'border-gray-300 text-gray-text hover:border-matte-gold'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <p className="text-sm text-gray-text mt-3">
                  📏 {product.details.modelSize}
                </p>
                <p className="text-xs text-matte-gold mt-2">
                  💡 Tip: Kami menyediakan perkhidmatan fitting untuk memastikan saiz yang sempurna
                </p>
              </div>

              {/* Booking Button */}
              {product.status === 'available' && selectedColor.status === 'available' ? (
                <>
                  <button
                    onClick={() => setShowBookingModal(true)}
                    className="btn-primary w-full text-lg mb-3 shadow-lg hover:shadow-xl"
                  >
                    📞 BOOK NOW - HUBUNGI KAMI
                  </button>
                  <p className="text-sm text-gray-text text-center mb-4">
                    Dapatkan sebut harga dan tempah sekarang
                  </p>
                </>
              ) : (
                <>
                  <button className="btn-disabled w-full text-lg mb-3" disabled>
                    {product.status === 'booked' ? 'PRODUK TELAH DITEMPAH' : 'WARNA INI TELAH DITEMPAH'}
                  </button>
                  <p className="text-sm text-gray-text text-center mb-4">
                    Hubungi kami untuk item serupa
                  </p>
                </>
              )}

              {/* Trust Badges */}
              <div className="bg-cream p-4 rounded-sm space-y-2">
                <div className="flex items-center space-x-2 text-sm text-dark-text">
                  <span>✓</span>
                  <span>Perkhidmatan fitting percuma</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-dark-text">
                  <span>✓</span>
                  <span>Kualiti premium terjamin</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-dark-text">
                  <span>✓</span>
                  <span>Rundingan peribadi dengan perunding</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-dark-text">
                  <span>✓</span>
                  <span>Pilihan sewa atau beli tersedia</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Zoomed Image Modal */}
      {isZoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setIsZoomed(false)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-matte-gold transition-colors"
            onClick={() => setIsZoomed(false)}
          >
            <X size={32} />
          </button>
          <img
            src={product.images[selectedImage]}
            alt={product.name}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-sm max-w-lg w-full p-8 relative">
            <button
              className="absolute top-4 right-4 text-gray-text hover:text-dark-text transition-colors"
              onClick={() => setShowBookingModal(false)}
            >
              <X size={24} />
            </button>

            <h2 className="font-serif text-2xl font-bold mb-4 text-dark-text">
              Hubungi Perunding Kami
            </h2>
            <p className="text-gray-text mb-2">
              Anda akan dihubungkan terus ke perunding kami untuk proses tempahan dan penetapan harga.
            </p>
            <div className="bg-cream p-4 rounded-sm mb-6 border-l-4 border-matte-gold">
              <p className="text-sm text-dark-text leading-relaxed">
                <strong>Item Dipilih:</strong> {product.name} ({product.id})<br />
                <strong>Warna:</strong> {selectedColor.name}<br />
                {selectedSize && selectedSize !== 'One Size' && (
                  <><strong>Saiz:</strong> {selectedSize}<br /></>
                )}
                <strong>Kategori:</strong> {product.category}
              </p>
            </div>
            <p className="text-gray-text text-sm mb-6">
              Sila pilih saluran komunikasi pilihan anda di bawah:
            </p>

            <div className="space-y-4">
              {/* WhatsApp */}
              <a
                href={`https://wa.me/601161219048?text=${encodeURIComponent(generateWhatsAppMessage())}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-4 border-2 border-gray-200 rounded-sm hover:border-matte-gold hover:bg-matte-gold/5 transition-all group"
              >
                <MessageCircle className="w-8 h-8 text-green-600 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-semibold text-dark-text group-hover:text-matte-gold transition-colors">
                    WhatsApp Chat
                  </h3>
                  <p className="text-sm text-gray-text">011-61219048 - Mesej auto-fill dengan butiran produk</p>
                </div>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/nrfalynnnn/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-4 p-4 border-2 border-gray-200 rounded-sm hover:border-matte-gold hover:bg-matte-gold/5 transition-all group"
              >
                <Instagram className="w-8 h-8 text-pink-600 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-semibold text-dark-text group-hover:text-matte-gold transition-colors">
                    Instagram DM
                  </h3>
                  <p className="text-sm text-gray-text">@nrfalynnnn</p>
                  <p className="text-xs text-matte-gold mt-1">💡 Sila nyatakan Nama Produk & Kod dalam DM anda untuk maklum balas segera</p>
                </div>
              </a>

              {/* Email */}
              <a
                href={`mailto:fazlinMatTamidi@gmail.com?subject=${encodeURIComponent(
                  generateEmailSubject()
                )}&body=${encodeURIComponent(generateEmailBody())}`}
                className="flex items-center space-x-4 p-4 border-2 border-gray-200 rounded-sm hover:border-matte-gold hover:bg-matte-gold/5 transition-all group"
              >
                <Mail className="w-8 h-8 text-matte-gold flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-semibold text-dark-text group-hover:text-matte-gold transition-colors">
                    Email
                  </h3>
                  <p className="text-sm text-gray-text">fazlinMatTamidi@gmail.com - Email auto-fill dengan butiran produk</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
