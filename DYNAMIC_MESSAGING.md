# 📨 Dynamic Messaging System - Automated Product Inquiry

## ✨ Overview

The booking modal now generates **automated, personalized messages** based on the selected product and color variant. Each communication channel receives a pre-filled message with product details.

---

## 🎯 How It Works

When a customer clicks **"BOOK NOW"** on a product detail page:

1. **Modal displays** the selected product name, code, and chosen color
2. Customer selects their preferred contact method
3. **Message is auto-generated** with product specifications
4. Customer is redirected with **pre-filled message**

---

## 📱 Communication Channels

### 1️⃣ WhatsApp Chat (011-61219048)

**Auto-Generated Message Format:**
```
Assalamualaikum. Saya berminat untuk menempah/bertanya item [NAMA_PRODUK] (Kod: [KOD_PRODUK]). Spesifikasi yang saya inginkan: Warna: [WARNA], Bahan: [BAHAN]. Mohon berikan butiran lanjut dan harga.
```

**Example:**
```
Assalamualaikum. Saya berminat untuk menempah/bertanya item Gaun Lela Sari (Kod: SAC-B-001). Spesifikasi yang saya inginkan: Warna: Emas Pudar, Bahan: Sutera Premium dengan Sulaman Tangan. Mohon berikan butiran lanjut dan harga.
```

**Features:**
- ✅ URL-encoded link
- ✅ Opens WhatsApp with pre-filled message
- ✅ Includes product name, code, color, and material
- ✅ Professional Malay greeting

---

### 2️⃣ Email (fazlinMatTamidi@gmail.com)

**Auto-Generated Subject:**
```
Pertanyaan Tempahan: [NAMA_PRODUK] - [KOD_PRODUK]
```

**Auto-Generated Body:**
```
Assalamualaikum,

Saya berminat untuk maklumat lanjut item [NAMA_PRODUK] (Kod: [KOD_PRODUK]).

Spesifikasi:
- Warna: [WARNA], Bahan: [BAHAN]
- Kategori: [KATEGORI]

Sila maklumkan kepada saya mengenai:
- Harga sewa/beli
- Ketersediaan tarikh
- Proses tempahan

Terima kasih.
```

**Example:**
```
Subject: Pertanyaan Tempahan: Gaun Lela Sari - SAC-B-001

Body:
Assalamualaikum,

Saya berminat untuk maklumat lanjut item Gaun Lela Sari (Kod: SAC-B-001).

Spesifikasi:
- Warna: Emas Pudar, Bahan: Sutera Premium dengan Sulaman Tangan
- Kategori: Gaun Sanding

Sila maklumkan kepada saya mengenai:
- Harga sewa/beli
- Ketersediaan tarikh
- Proses tempahan

Terima kasih.
```

**Features:**
- ✅ mailto: link with encoded subject and body
- ✅ Structured format for easy reading
- ✅ Includes all product specifications
- ✅ Clear call-to-action items

---

### 3️⃣ Instagram DM (@nrfalynnnn)

**Static Link:**
```
https://www.instagram.com/nrfalynnnn/
```

**Additional Instruction:**
```
💡 Sila nyatakan Nama Produk & Kod dalam DM anda untuk maklum balas segera
```

**Features:**
- ✅ Direct link to Instagram profile
- ✅ Helpful reminder to include product details
- ✅ Gold-colored instruction text for visibility

---

## 🔄 Dynamic Data Injection

### Variables Used:

| Variable | Source | Example |
|----------|--------|---------|
| `[NAMA_PRODUK]` | `product.name` | "Gaun Lela Sari" |
| `[KOD_PRODUK]` | `product.id` | "SAC-B-001" |
| `[WARNA]` | `selectedColor.name` | "Emas Pudar" |
| `[BAHAN]` | `product.details.material` | "Sutera Premium dengan Sulaman Tangan" |
| `[KATEGORI]` | `product.category` | "Gaun Sanding" |

### Code Implementation:

```javascript
// Generate WhatsApp Message
const generateWhatsAppMessage = () => {
  const specs = `Warna: ${selectedColor.name}, Bahan: ${product.details.material}`;
  return `Assalamualaikum. Saya berminat untuk menempah/bertanya item ${product.name} (Kod: ${product.id}). Spesifikasi yang saya inginkan: ${specs}. Mohon berikan butiran lanjut dan harga.`;
};

// Generate Email Subject
const generateEmailSubject = () => {
  return `Pertanyaan Tempahan: ${product.name} - ${product.id}`;
};

// Generate Email Body
const generateEmailBody = () => {
  const specs = `Warna: ${selectedColor.name}, Bahan: ${product.details.material}`;
  return `Assalamualaikum,\n\nSaya berminat untuk maklumat lanjut item ${product.name} (Kod: ${product.id}).\n\nSpesifikasi:\n- ${specs}\n- Kategori: ${product.category}\n\nSila maklumkan kepada saya mengenai:\n- Harga sewa/beli\n- Ketersediaan tarikh\n- Proses tempahan\n\nTerima kasih.`;
};
```

---

## 🎨 Modal Display

The booking modal now shows:

```
┌─────────────────────────────────────────┐
│  Hubungi Perunding Kami              [X]│
├─────────────────────────────────────────┤
│                                         │
│  Anda akan dihubungkan terus ke...      │
│                                         │
│  ┌───────────────────────────────────┐  │
│  │ Item Dipilih: Gaun Lela Sari      │  │
│  │              (SAC-B-001)          │  │
│  │ Warna: Emas Pudar                 │  │
│  └───────────────────────────────────┘  │
│                                         │
│  Sila pilih saluran komunikasi:         │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ 💬 WhatsApp Chat                │   │
│  │ 011-61219048 - Mesej auto-fill  │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ 📷 Instagram DM                 │   │
│  │ @nrfalynnnn                     │   │
│  │ 💡 Sila nyatakan Nama Produk... │   │
│  └─────────────────────────────────┘   │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ ✉️ Email                        │   │
│  │ fazlinMatTamidi@gmail.com       │   │
│  │ Email auto-fill dengan butiran  │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

---

## ✅ Benefits

### For Customers:
- ✅ **No typing required** - Message is pre-filled
- ✅ **All details included** - No need to remember product code
- ✅ **Professional format** - Proper inquiry structure
- ✅ **Multiple options** - Choose preferred contact method

### For Business:
- ✅ **Complete information** - Every inquiry has product details
- ✅ **Easy tracking** - Product codes in every message
- ✅ **Faster response** - No need to ask for specifications
- ✅ **Professional image** - Consistent message format

---

## 🧪 Testing

### Test Scenario 1: WhatsApp
1. Go to product detail page (e.g., Gaun Lela Sari)
2. Select a color (e.g., "Emas Pudar")
3. Click "BOOK NOW"
4. Click "WhatsApp Chat"
5. **Expected**: WhatsApp opens with pre-filled message including product name, code, color, and material

### Test Scenario 2: Email
1. Go to product detail page
2. Select a color
3. Click "BOOK NOW"
4. Click "Email"
5. **Expected**: Email client opens with:
   - Subject: "Pertanyaan Tempahan: [Product Name] - [Code]"
   - Body: Full inquiry with specifications

### Test Scenario 3: Color Change
1. Go to product detail page
2. Select "Emas Pudar"
3. Click "BOOK NOW" - Note the color in modal
4. Close modal
5. Select "Biru Royal"
6. Click "BOOK NOW" again
7. **Expected**: Modal shows "Biru Royal" and messages update accordingly

---

## 🔧 Customization

To modify the message templates, edit these functions in `src/pages/ProductDetail.jsx`:

```javascript
// Line 34-36: WhatsApp message
const generateWhatsAppMessage = () => {
  // Modify message format here
};

// Line 39-41: Email subject
const generateEmailSubject = () => {
  // Modify subject format here
};

// Line 43-46: Email body
const generateEmailBody = () => {
  // Modify email body format here
};
```

---

## 📊 Message Examples by Product Type

### Brides Collection
```
WhatsApp: "Assalamualaikum. Saya berminat untuk menempah/bertanya item Gaun Puteri Zamrud (Kod: SAC-B-002). Spesifikasi yang saya inginkan: Warna: Putih Gading, Bahan: Organza & Lace Perancis. Mohon berikan butiran lanjut dan harga."
```

### Grooms Collection
```
WhatsApp: "Assalamualaikum. Saya berminat untuk menempah/bertanya item Suit Black Tie Prestige (Kod: SAC-G-001). Spesifikasi yang saya inginkan: Warna: Hitam Pekat, Bahan: Wool Premium Blend. Mohon berikan butiran lanjut dan harga."
```

### Accessories
```
WhatsApp: "Assalamualaikum. Saya berminat untuk menempah/bertanya item Set Aksesori Permata (Kod: SAC-B-005). Spesifikasi yang saya inginkan: Warna: Emas, Bahan: Logam Berlapis Emas dengan Permata Tiruan. Mohon berikan butiran lanjut dan harga."
```

---

**🎉 Dynamic messaging system is now live and ready to improve customer inquiries!**
