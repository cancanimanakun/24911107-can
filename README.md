# Can Canımana – Kişisel Portfolyo

BPU293 React.js ile Uygulama Geliştirme dersi vize ödevi. React ve Vite ile hazırlanmış kişisel portfolyo sitesi ve Sayı Tahmin oyunu.

## Öğrenci Bilgileri

| | |
|---|---|
| **Ad Soyad** | Can Canımana |
| **Öğrenci Numarası** | 24911107 |
| **Bölüm** | Bilgisayar Programcılığı (Uzaktan) – Kapadokya Üniversitesi MYO |
| **Numaranın Son Hanesi** | 7 (tek) |
| **İpucu Türü** | **Asansör İpucu** – Oyun her tahminde "Yukarı ⬆" veya "Aşağı ⬇" der. |

## Çalıştırma Adımları

Proje klasöründe terminali açıp sırasıyla şu komutları çalıştırın:

```bash
npm install
npm run odev
```

Ardından terminalde görünen adresi (genellikle http://localhost:5173) tarayıcıda açın.

## Kullanılan Teknolojiler

- React + Vite
- react-icons (Font Awesome, Material Design, Ionicons 5, Feather ikon setleri)
- CSS (ayrı dosyalar, flex ve grid düzeni)

## Proje Yapısı

```
src/
├── App.jsx                     # Ana sayfa, tema ve merhaba sayacı state'leri
├── App.css                     # Sayfa düzeni stilleri
├── index.css                   # Genel stiller, .acik ve .koyu tema renkleri
├── assets/avatar.svg           # Hakkımda bölümündeki avatar
└── components/
    ├── YetenekRozeti.jsx/.css  # Yetenek ve seviye rozeti
    ├── ProjeKarti.jsx/.css     # Proje kartı
    └── SayiTahmin.jsx/.css     # Sayı Tahmin oyunu (Asansör İpucu)
```

## Ekran Görüntüleri

Ekran görüntüleri `ekran-goruntuleri` klasöründedir (açık tema, koyu tema ve kazanılmış Sayı Tahmin oyunu).
