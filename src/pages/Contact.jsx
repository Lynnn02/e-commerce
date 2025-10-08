import { MessageCircle, Instagram, Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-20 md:pt-24">
      {/* Header */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-4xl text-center">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-matte-gold">
            Hubungi Perunding Anggun Anda
          </h1>
          <p className="text-lg text-gray-text leading-relaxed mb-6">
            Sila hubungi kami melalui saluran pilihan anda di bawah untuk maklumat lanjut, temujanji, dan perbincangan harga. Kami sedia membantu menjadikan hari istimewa anda sempurna.
          </p>
          <div className="inline-flex items-center space-x-2 bg-matte-gold/10 px-6 py-3 rounded-sm">
            <span className="text-2xl">⚡</span>
            <span className="text-dark-text font-semibold">Respons Pantas dalam 24 Jam!</span>
          </div>
        </div>
      </section>

      {/* Communication Channels */}
      <section className="pb-16">
        <div className="container-custom max-w-4xl">
          <div className="grid md:grid-cols-3 gap-6">
            {/* WhatsApp */}
            <a
              href="https://wa.me/601161219048?text=Hello%20Seri%20Anggun%20Couture%2C%20saya%20berminat%20dengan%20koleksi%20anda%20dan%20ingin%20menempah."
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border-2 border-gray-200 rounded-sm p-8 text-center hover:border-matte-gold hover:shadow-xl transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <MessageCircle className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="font-serif text-2xl font-bold mb-3 text-dark-text group-hover:text-matte-gold transition-colors">
                WhatsApp
              </h2>
              <p className="text-gray-text mb-4">
                Chat terus dengan kami untuk respons pantas
              </p>
              <p className="font-semibold text-dark-text">011-61219048</p>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/nrfalynnnn/"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white border-2 border-gray-200 rounded-sm p-8 text-center hover:border-matte-gold hover:shadow-xl transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-pink-100 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <Instagram className="w-10 h-10 text-pink-600" />
              </div>
              <h2 className="font-serif text-2xl font-bold mb-3 text-dark-text group-hover:text-matte-gold transition-colors">
                Instagram DM
              </h2>
              <p className="text-gray-text mb-4">
                Lihat koleksi terkini dan hantar DM
              </p>
              <p className="font-semibold text-dark-text">@nrfalynnnn</p>
            </a>

            {/* Email */}
            <a
              href="mailto:fazlinMatTamidi@gmail.com?subject=Pertanyaan%20Tempahan%20dari%20Website%20Seri%20Anggun%20Couture"
              className="group bg-white border-2 border-gray-200 rounded-sm p-8 text-center hover:border-matte-gold hover:shadow-xl transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-matte-gold/20 rounded-full mb-6 group-hover:scale-110 transition-transform">
                <Mail className="w-10 h-10 text-matte-gold" />
              </div>
              <h2 className="font-serif text-2xl font-bold mb-3 text-dark-text group-hover:text-matte-gold transition-colors">
                Email
              </h2>
              <p className="text-gray-text mb-4">
                Hantar pertanyaan terperinci melalui email
              </p>
              <p className="font-semibold text-dark-text text-sm break-all">
                fazlinMatTamidi@gmail.com
              </p>
            </a>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 text-dark-text">
            Lawati Butik Kami
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Map */}
            <div className="rounded-sm overflow-hidden shadow-lg h-[400px]">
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

            {/* Contact Details */}
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-sm shadow-md">
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-matte-gold flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-xl font-semibold mb-2 text-dark-text">
                      Alamat
                    </h3>
                    <p className="text-gray-text leading-relaxed">
                      G-01, The Grand Luxe<br />
                      Jln Permaisuri 9<br />
                      56000 Kuala Lumpur<br />
                      Malaysia
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-sm shadow-md">
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-matte-gold flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-xl font-semibold mb-2 text-dark-text">
                      Waktu Operasi
                    </h3>
                    <p className="text-gray-text leading-relaxed">
                      <strong>Selasa - Ahad:</strong> 11:00 AM - 7:00 PM<br />
                      <strong>Isnin:</strong> Tutup
                    </p>
                    <p className="text-sm text-matte-gold mt-2">
                      *Temujanji amat digalakkan
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-sm shadow-md">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-matte-gold flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-serif text-xl font-semibold mb-2 text-dark-text">
                      Telefon
                    </h3>
                    <p className="text-gray-text">
                      <a
                        href="tel:+601161219048"
                        className="hover:text-matte-gold transition-colors"
                      >
                        011-61219048
                      </a>
                    </p>
                    <p className="text-sm text-gray-text mt-1">
                      (WhatsApp tersedia)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ or Additional Info */}
      <section className="section-padding bg-white">
        <div className="container-custom max-w-3xl">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-center mb-12 text-dark-text">
            Maklumat Tambahan
          </h2>

          <div className="space-y-6">
            <div className="bg-cream p-6 rounded-sm">
              <h3 className="font-semibold text-lg mb-2 text-dark-text">
                📅 Tempahan Temujanji
              </h3>
              <p className="text-gray-text">
                Kami sangat menggalakkan pelanggan untuk membuat temujanji terlebih dahulu bagi memastikan perkhidmatan yang terbaik dan perhatian penuh daripada perunding kami.
              </p>
            </div>

            <div className="bg-cream p-6 rounded-sm">
              <h3 className="font-semibold text-lg mb-2 text-dark-text">
                💰 Perbincangan Harga
              </h3>
              <p className="text-gray-text">
                Harga sewa dan pembelian akan dibincangkan secara peribadi berdasarkan keperluan dan tarikh majlis anda. Hubungi kami untuk sebut harga.
              </p>
            </div>

            <div className="bg-cream p-6 rounded-sm">
              <h3 className="font-semibold text-lg mb-2 text-dark-text">
                ✨ Perkhidmatan Custom
              </h3>
              <p className="text-gray-text">
                Kami juga menerima tempahan custom mengikut rekaan dan citarasa anda. Bincangkan idea anda dengan perunding kami.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
