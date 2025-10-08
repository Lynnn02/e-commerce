// Data produk untuk demo
export const bridesProducts = [
  {
    id: 'SAC-B-001',
    name: 'Gaun Lela Sari',
    category: 'Gaun Sanding',
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1595777216528-071e0127ccf4?w=800&q=80',
      'https://images.unsplash.com/photo-1519657337289-077653f724ed?w=800&q=80',
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&q=80',
      'https://images.unsplash.com/photo-1502720705749-871143f0e671?w=800&q=80',
      'https://images.unsplash.com/photo-1594552072238-6d4f32a0e4d8?w=800&q=80'
    ],
    description: 'Gaun sanding mewah dengan rekaan eksklusif. Diperbuat daripada kain sutera premium dengan sulaman tangan yang halus. Setiap jahitan dibuat dengan teliti untuk memastikan keanggunan dan keselesaan maksimum.',
    details: {
      material: 'Sutera Premium dengan Sulaman Tangan',
      colors: [
        { name: 'Emas Pudar', status: 'available' },
        { name: 'Merah Maroon', status: 'booked' },
        { name: 'Biru Royal', status: 'available' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      modelSize: 'Model memakai saiz S (Tinggi: 165cm)'
    }
  },
  {
    id: 'SAC-B-002',
    name: 'Gaun Puteri Zamrud',
    category: 'Gaun Nikah',
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80',
      'https://images.unsplash.com/photo-1525258437537-b72daa27c4b8?w=800&q=80',
      'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?w=800&q=80'
    ],
    description: 'Gaun nikah yang anggun dengan sentuhan moden. Rekaan minimalis namun tetap menonjolkan keanggunan pengantin.',
    details: {
      material: 'Organza & Lace Perancis',
      colors: [
        { name: 'Putih Gading', status: 'available' },
        { name: 'Champagne', status: 'available' }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      modelSize: 'Model memakai saiz M (Tinggi: 168cm)'
    }
  },
  {
    id: 'SAC-B-003',
    name: 'Gaun Seri Melati',
    category: 'Gaun Sanding',
    status: 'booked',
    images: [
      'https://images.unsplash.com/photo-1596783074918-c84cb06531ca?w=800&q=80',
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&q=80'
    ],
    description: 'Gaun sanding dengan corak bunga melati yang indah. Rekaan tradisional dengan sentuhan kontemporari.',
    details: {
      material: 'Brokat Premium',
      colors: [
        { name: 'Hijau Emerald', status: 'booked' },
        { name: 'Ungu Lavender', status: 'booked' }
      ],
      sizes: ['S', 'M', 'L'],
      modelSize: 'Model memakai saiz S (Tinggi: 162cm)'
    }
  },
  {
    id: 'SAC-B-004',
    name: 'Gaun Mahkota Suri',
    category: 'Gaun Sanding',
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=800&q=80',
      'https://images.unsplash.com/photo-1470072768013-bf9532d5a515?w=800&q=80'
    ],
    description: 'Gaun sanding eksklusif dengan detail manik dan kristal Swarovski. Sempurna untuk majlis resepsi yang megah.',
    details: {
      material: 'Satin Sutera dengan Kristal Swarovski',
      colors: [
        { name: 'Emas Keemasan', status: 'available' },
        { name: 'Perak Metalik', status: 'available' }
      ],
      sizes: ['XS', 'S', 'M', 'L', 'XL'],
      modelSize: 'Model memakai saiz M (Tinggi: 170cm)'
    }
  },
  {
    id: 'SAC-B-005',
    name: 'Set Aksesori Permata',
    category: 'Aksesori',
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80'
    ],
    description: 'Set aksesori lengkap termasuk mahkota, anting, kalung, dan gelang. Diperbuat daripada logam berkualiti tinggi dengan permata tiruan premium.',
    details: {
      material: 'Logam Berlapis Emas dengan Permata Tiruan',
      colors: [
        { name: 'Emas', status: 'available' },
        { name: 'Perak', status: 'available' }
      ],
      sizes: ['One Size'],
      modelSize: 'Set lengkap untuk pengantin'
    }
  },
  {
    id: 'SAC-B-006',
    name: 'Gaun Cinta Suci',
    category: 'Gaun Nikah',
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&q=80',
      'https://images.unsplash.com/photo-1594552072238-6d4f32a0e4d8?w=800&q=80'
    ],
    description: 'Gaun nikah dengan rekaan klasik yang timeless. Sesuai untuk majlis akad nikah yang khusyuk.',
    details: {
      material: 'Chiffon & Lace',
      colors: [
        { name: 'Putih Suci', status: 'available' }
      ],
      sizes: ['XS', 'S', 'M', 'L'],
      modelSize: 'Model memakai saiz S (Tinggi: 165cm)'
    }
  }
];

export const groomsProducts = [
  {
    id: 'SAC-G-001',
    name: 'Suit Black Tie Prestige',
    category: 'Suit/Tuxedo',
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80',
      'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=80'
    ],
    description: 'Suit hitam premium dengan potongan slim fit moden. Diperbuat daripada kain wool berkualiti tinggi yang selesa dan tahan lasak.',
    details: {
      material: 'Wool Premium Blend',
      colors: [
        { name: 'Hitam Pekat', status: 'available' },
        { name: 'Navy Blue', status: 'available' },
        { name: 'Charcoal Gray', status: 'booked' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      modelSize: 'Model memakai saiz M (Tinggi: 175cm)'
    }
  },
  {
    id: 'SAC-G-002',
    name: 'Baju Melayu Diraja',
    category: 'Baju Melayu',
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80',
      'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&q=80'
    ],
    description: 'Baju Melayu tradisional dengan rekaan moden. Sulaman tangan yang halus pada bahagian leher dan lengan.',
    details: {
      material: 'Kain Songket Premium',
      colors: [
        { name: 'Hitam Emas', status: 'available' },
        { name: 'Maroon Emas', status: 'available' },
        { name: 'Biru Royal Emas', status: 'booked' }
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      modelSize: 'Model memakai saiz L (Tinggi: 178cm)'
    }
  },
  {
    id: 'SAC-G-003',
    name: 'Tuxedo Platinum Edition',
    category: 'Suit/Tuxedo',
    status: 'booked',
    images: [
      'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80',
      'https://images.unsplash.com/photo-1621976498727-9e5d56476276?w=800&q=80'
    ],
    description: 'Tuxedo eksklusif dengan lapel satin dan butang kristal. Sempurna untuk majlis resepsi yang formal.',
    details: {
      material: 'Italian Wool dengan Satin Lapel',
      colors: [
        { name: 'Midnight Black', status: 'booked' }
      ],
      sizes: ['M', 'L', 'XL'],
      modelSize: 'Model memakai saiz L (Tinggi: 180cm)'
    }
  },
  {
    id: 'SAC-G-004',
    name: 'Baju Melayu Teluk Belanga',
    category: 'Baju Melayu',
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80'
    ],
    description: 'Baju Melayu potongan Teluk Belanga yang klasik. Sesuai untuk majlis akad nikah dan bersanding.',
    details: {
      material: 'Kain Sutera Jepun',
      colors: [
        { name: 'Putih Gading', status: 'available' },
        { name: 'Krem', status: 'available' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      modelSize: 'Model memakai saiz M (Tinggi: 172cm)'
    }
  },
  {
    id: 'SAC-G-005',
    name: 'Set Aksesori Gentleman',
    category: 'Aksesori',
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1600091166971-7f9faad6c1e2?w=800&q=80',
      'https://images.unsplash.com/photo-1513094735237-8f2714d57c13?w=800&q=80'
    ],
    description: 'Set aksesori lengkap untuk pengantin lelaki: tali leher, pocket square, cufflinks, dan pin bunga.',
    details: {
      material: 'Sutera & Logam Berkualiti Tinggi',
      colors: [
        { name: 'Hitam Emas', status: 'available' },
        { name: 'Navy Perak', status: 'available' }
      ],
      sizes: ['One Size'],
      modelSize: 'Set lengkap untuk pengantin'
    }
  },
  {
    id: 'SAC-G-006',
    name: 'Suit Ivory Classic',
    category: 'Suit/Tuxedo',
    status: 'available',
    images: [
      'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?w=800&q=80',
      'https://images.unsplash.com/photo-1593030668969-c3c7ab6e0c6e?w=800&q=80'
    ],
    description: 'Suit warna ivory yang elegan untuk majlis siang. Potongan tailored fit yang sempurna.',
    details: {
      material: 'Linen Blend Premium',
      colors: [
        { name: 'Ivory', status: 'available' },
        { name: 'Light Beige', status: 'available' }
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      modelSize: 'Model memakai saiz M (Tinggi: 176cm)'
    }
  }
];

export const categories = {
  brides: ['Semua', 'Gaun Sanding', 'Gaun Nikah', 'Aksesori'],
  grooms: ['Semua', 'Suit/Tuxedo', 'Baju Melayu', 'Aksesori']
};
