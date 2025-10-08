import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, MapPin, Clock, Phone } from 'lucide-react';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80',
      title: 'Seri Anggun Couture',
      subtitle: 'Menghias Mahkota Raja Sehari Anda'
    },
    {
      image: 'https://images.unsplash.com/photo-1594552072238-6d4f32a0e4d8?w=1920&q=80',
      title: 'Koleksi Eksklusif',
      subtitle: 'Rekaan Mewah untuk Hari Istimewa Anda'
    },
    {
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1920&q=80',
      title: 'Keanggunan Sempurna',
      subtitle: 'Diperbuat dengan Penuh Kasih Sayang'
    },
    {
      image: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=1920&q=80',
      title: 'Majlis Impian Anda',
      subtitle: 'Bermula dengan Pakaian yang Sempurna'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  return (
    <div className="pt-20 md:pt-24">
      {/* Hero Section - Image Slider */}
      <section className="relative h-[70vh] md:h-[85vh] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}

        {/* Text Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-matte-gold">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-xl md:text-2xl lg:text-3xl font-light">
              {heroSlides[currentSlide].subtitle}
            </p>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-all"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-all"
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-matte-gold w-8' : 'bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Featured Collections */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 text-dark-text">
            Koleksi Istimewa Kami
          </h2>
          <p className="text-center text-gray-text mb-12 max-w-2xl mx-auto">
            Terokai koleksi eksklusif kami yang direka khas untuk menjadikan hari perkahwinan anda tidak terlupakan.
          </p>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
            {/* Brides Collection */}
            <div className="group relative overflow-hidden rounded-sm shadow-lg hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1595777216528-071e0127ccf4?w=800&q=80"
                  alt="Brides Collection"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="font-serif text-3xl md:text-4xl font-bold mb-2 text-matte-gold">
                  The Bride's Radiance
                </h3>
                <p className="mb-6 text-white/90">
                  Gaun & Aksesori Pengantin Wanita
                </p>
                <Link to="/brides" className="btn-primary inline-block">
                  VIEW BRIDES COLLECTION
                </Link>
              </div>
            </div>

            {/* Grooms Collection */}
            <div className="group relative overflow-hidden rounded-sm shadow-lg hover:shadow-2xl transition-all duration-500">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80"
                  alt="Grooms Collection"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="font-serif text-3xl md:text-4xl font-bold mb-2 text-matte-gold">
                  The Groom's Elegance
                </h3>
                <p className="mb-6 text-white/90">
                  Suit, Baju Melayu & Kelengkapan
                </p>
                <Link to="/grooms" className="btn-primary inline-block">
                  VIEW GROOMS COLLECTION
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80"
          alt="Book Appointment"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container-custom text-center text-white">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Berminat dengan Koleksi Kami?
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Tempah sesi perundingan peribadi anda hari ini dan biarkan kami membantu menjadikan hari istimewa anda sempurna.
          </p>
          <Link to="/contact" className="btn-primary inline-block text-lg">
            BOOK YOUR APPOINTMENT
          </Link>
        </div>
      </section>

      {/* Location Section */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-4 text-dark-text">
            Lawati Butik Kami
          </h2>
          <p className="text-center text-gray-text mb-12 max-w-2xl mx-auto">
            Kami terletak di lokasi yang strategik di tengah Kuala Lumpur. Sila hubungi untuk temujanji.
          </p>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Map */}
            <div className="rounded-sm overflow-hidden shadow-lg h-[400px] lg:h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3983.8158!2d101.7!3d3.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwMDknMDAuMCJOIDEwMcKwNDInMDAuMCJF!5e0!3m2!1sen!2smy!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Seri Anggun Couture Location"
              ></iframe>
            </div>

            {/* Location Details */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-6 h-6 text-matte-gold flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-dark-text">Alamat</h3>
                  <p className="text-gray-text">
                    G-01, The Grand Luxe<br />
                    Jln Permaisuri 9<br />
                    56000 Kuala Lumpur
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Clock className="w-6 h-6 text-matte-gold flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-dark-text">Waktu Operasi</h3>
                  <p className="text-gray-text">
                    Selasa - Ahad: 11:00 AM - 7:00 PM<br />
                    Isnin: Tutup
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="w-6 h-6 text-matte-gold flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-dark-text">Hubungi Kami</h3>
                  <p className="text-gray-text mb-2">
                    <a
                      href="https://wa.me/601161219048"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-matte-gold transition-colors"
                    >
                      011-61219048 (WhatsApp)
                    </a>
                  </p>
                  <p className="text-gray-text">
                    <a
                      href="mailto:fazlinMatTamidi@gmail.com"
                      className="hover:text-matte-gold transition-colors"
                    >
                      fazlinMatTamidi@gmail.com
                    </a>
                  </p>
                </div>
              </div>

              <Link to="/contact" className="btn-secondary inline-block mt-4">
                GET DIRECTIONS
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
