# 📱 Mobile Layout Guide - Zalora Style

## Grid Layout Comparison

### ❌ BEFORE (1 Column on Mobile)
```
┌─────────────────────┐
│                     │
│   Product 1         │
│                     │
└─────────────────────┘

┌─────────────────────┐
│                     │
│   Product 2         │
│                     │
└─────────────────────┘

┌─────────────────────┐
│                     │
│   Product 3         │
│                     │
└─────────────────────┘
```
*User needs to scroll a lot to see products*

---

### ✅ AFTER (2 Columns on Mobile - Like Zalora)
```
┌──────────┬──────────┐
│          │          │
│ Product1 │ Product2 │
│          │          │
└──────────┴──────────┘

┌──────────┬──────────┐
│          │          │
│ Product3 │ Product4 │
│          │          │
└──────────┴──────────┘

┌──────────┬──────────┐
│          │          │
│ Product5 │ Product6 │
│          │          │
└──────────┴──────────┘
```
*User can see more products at once!*

---

## Responsive Breakpoints

| Screen Size | Columns | Gap | Button Text |
|-------------|---------|-----|-------------|
| Mobile (< 768px) | **2** | 16px (gap-4) | "VIEW & BOOK" |
| Tablet (768px - 1024px) | **2** | 32px (gap-8) | "VIEW & BOOK NOW" |
| Desktop (> 1024px) | **3** | 48px (gap-12) | "VIEW & BOOK NOW" |

---

## Product Card - Mobile Optimization

### Text Sizes
```css
Category:      10px (mobile) → 12px (desktop)
Product Name:  14px (mobile) → 18px (desktop)
Button Text:   10px (mobile) → 14px (desktop)
```

### Button Padding
```css
Mobile:   py-2 px-3  (8px vertical, 12px horizontal)
Desktop:  py-3 px-8  (12px vertical, 32px horizontal)
```

### Spacing
```css
Card Spacing:  space-y-1.5 (mobile) → space-y-2 (desktop)
Grid Gap:      gap-4 (mobile) → gap-8 (tablet) → gap-12 (desktop)
```

---

## Example Product Card Structure

```
┌────────────────────┐
│                    │
│   [Product Image]  │  ← 4:5 aspect ratio
│                    │
│   BOOKED badge     │  ← If booked
│                    │
└────────────────────┘
  Gaun Sanding         ← Category (10px)
  Gaun Lela Sari       ← Name (14px, bold)
  
  ┌──────────────┐
  │ VIEW & BOOK  │     ← Button (10px)
  └──────────────┘
```

---

## Mobile Features Implemented

✅ **2-Column Grid** - Shows 2 products side by side
✅ **Compact Text** - Smaller font sizes for mobile
✅ **Shorter Buttons** - "VIEW & BOOK" instead of "VIEW & BOOK NOW"
✅ **Reduced Spacing** - Tighter gaps between elements
✅ **Line Clamping** - Product names limited to 2 lines
✅ **Touch-Friendly** - Larger tap targets
✅ **Optimized Images** - Proper aspect ratios

---

## How to Test

1. **Open in Browser**: http://localhost:3000
2. **Open DevTools**: Press F12
3. **Toggle Device Mode**: Ctrl+Shift+M (Windows) or Cmd+Shift+M (Mac)
4. **Select Device**: iPhone SE, iPhone 12, or custom 375px width
5. **Navigate**: Go to /brides or /grooms
6. **Verify**: You should see 2 products per row

---

## Comparison with Zalora

| Feature | Zalora | Seri Anggun Couture |
|---------|--------|---------------------|
| Mobile Columns | 2 | ✅ 2 |
| Compact Cards | Yes | ✅ Yes |
| Small Text | Yes | ✅ Yes |
| Quick CTA | Yes | ✅ Yes |
| Image Hover | Yes | ✅ Yes (desktop) |
| Status Badge | Yes | ✅ Yes (BOOKED) |

---

## CSS Classes Used

```jsx
// Grid Container
className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 lg:gap-12"

// Product Card Text
className="text-[10px] md:text-xs"           // Category
className="text-sm md:text-lg"               // Product Name
className="text-[10px] md:text-sm"           // Button

// Button Padding
className="py-2 md:py-3 px-3 md:px-8"

// Spacing
className="space-y-1.5 md:space-y-2"
```

---

**Result**: A mobile-friendly shopping experience that matches Zalora's efficient grid layout! 🎉
