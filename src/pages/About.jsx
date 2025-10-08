import { Link } from 'react-router-dom';
import { Crown, Heart, Sparkles, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="pt-20 md:pt-24">
      {/* Hero Section */}
      <section className="relative h-[50vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80"
          alt="About Seri Anggun Couture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-matte-gold">
              About Seri Anggun Couture
            </h1>
            <p className="text-xl md:text-2xl font-light">
              Menghias Mahkota Raja Sehari Anda
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <div className="text-center mb-12">
            <Crown className="w-16 h-16 text-matte-gold mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-dark-text">
              Kisah Kami
            </h2>
            <div className="space-y-4 text-gray-text text-lg leading-relaxed">
              <p>
                Seri Anggun Couture dilahirkan daripada impian untuk menjadikan setiap pasangan pengantin berasa istimewa pada hari perkahwinan mereka. Kami percaya bahawa pakaian pengantin bukan sekadar fabrik dan jahitan, tetapi ia adalah simbol cinta, keanggunan, dan permulaan baru.
              </p>
              <p>
                Dengan pengalaman bertahun-tahun dalam industri fesyen pengantin, kami telah membantu beratus-ratus pasangan mewujudkan kenangan yang tidak terlupakan. Setiap rekaan kami dipilih dan dijahit dengan teliti, memastikan setiap butiran sempurna untuk hari istimewa anda.
              </p>
              <p>
                Di Seri Anggun Couture, kami tidak hanya menyediakan pakaian pengantin - kami mencipta pengalaman yang mewah, peribadi, dan penuh dengan kasih sayang.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 text-dark-text">
            Nilai-Nilai Kami
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Quality */}
            <div className="bg-white p-8 rounded-sm shadow-md text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-matte-gold/20 rounded-full mb-6">
                <Sparkles className="w-8 h-8 text-matte-gold" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-dark-text">
                Kualiti Premium
              </h3>
              <p className="text-gray-text leading-relaxed">
                Kami hanya menggunakan fabrik berkualiti tinggi dan perhatian terhadap setiap butiran untuk memastikan kesempurnaan.
              </p>
            </div>

            {/* Personalized Service */}
            <div className="bg-white p-8 rounded-sm shadow-md text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-matte-gold/20 rounded-full mb-6">
                <Heart className="w-8 h-8 text-matte-gold" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-dark-text">
                Perkhidmatan Peribadi
              </h3>
              <p className="text-gray-text leading-relaxed">
                Setiap pelanggan adalah unik. Kami memberikan perhatian penuh dan rundingan peribadi untuk setiap pasangan.
              </p>
            </div>

            {/* Customer Satisfaction */}
            <div className="bg-white p-8 rounded-sm shadow-md text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-matte-gold/20 rounded-full mb-6">
                <Users className="w-8 h-8 text-matte-gold" />
              </div>
              <h3 className="font-serif text-2xl font-bold mb-4 text-dark-text">
                Kepuasan Pelanggan
              </h3>
              <p className="text-gray-text leading-relaxed">
                Kepuasan dan kebahagiaan anda adalah keutamaan kami. Kami komited untuk menjadikan hari anda sempurna.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 text-dark-text">
            Apa Yang Kami Tawarkan
          </h2>

          <div className="space-y-6">
            <div className="flex items-start space-x-4 p-6 bg-cream rounded-sm">
              <div className="w-2 h-2 bg-matte-gold rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="font-semibold text-lg mb-2 text-dark-text">
                  Koleksi Eksklusif Pengantin Wanita
                </h3>
                <p className="text-gray-text">
                  Gaun sanding, gaun nikah, dan aksesori yang direka dengan teliti untuk menonjolkan keanggunan pengantin wanita.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-cream rounded-sm">
              <div className="w-2 h-2 bg-matte-gold rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="font-semibold text-lg mb-2 text-dark-text">
                  Koleksi Elegan Pengantin Lelaki
                </h3>
                <p className="text-gray-text">
                  Suit, tuxedo, baju Melayu, dan kelengkapan yang menampilkan keeleganan dan keberanian pengantin lelaki.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-cream rounded-sm">
              <div className="w-2 h-2 bg-matte-gold rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="font-semibold text-lg mb-2 text-dark-text">
                  Perkhidmatan Tempahan Custom
                </h3>
                <p className="text-gray-text">
                  Kami menerima tempahan custom mengikut rekaan dan citarasa anda. Bincangkan idea anda dengan perunding kami.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-cream rounded-sm">
              <div className="w-2 h-2 bg-matte-gold rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="font-semibold text-lg mb-2 text-dark-text">
                  Rundingan Peribadi
                </h3>
                <p className="text-gray-text">
                  Sesi rundingan one-on-one dengan perunding berpengalaman kami untuk membantu anda memilih pakaian yang sempurna.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4 p-6 bg-cream rounded-sm">
              <div className="w-2 h-2 bg-matte-gold rounded-full mt-2 flex-shrink-0"></div>
              <div>
                <h3 className="font-semibold text-lg mb-2 text-dark-text">
                  Pilihan Sewa & Beli
                </h3>
                <p className="text-gray-text">
                  Kami menawarkan pilihan untuk menyewa atau membeli pakaian pengantin mengikut keperluan dan bajet anda.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-matte-gold">
        <div className="container-custom text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-white">
            Bersedia untuk Memulakan Perjalanan Anda?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Mari berjumpa dengan kami dan biarkan kami membantu menjadikan hari perkahwinan anda tidak terlupakan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/brides"
              className="bg-white text-matte-gold px-8 py-3 rounded-sm font-semibold uppercase tracking-wider hover:bg-white/90 transition-all"
            >
              LIHAT KOLEKSI BRIDES
            </Link>
            <Link
              to="/grooms"
              className="bg-white text-matte-gold px-8 py-3 rounded-sm font-semibold uppercase tracking-wider hover:bg-white/90 transition-all"
            >
              LIHAT KOLEKSI GROOMS
            </Link>
          </div>
          <Link
            to="/contact"
            className="inline-block mt-6 text-white underline hover:text-white/80 transition-colors"
          >
            Atau hubungi kami sekarang
          </Link>
        </div>
      </section>
    </div>
  );
}
