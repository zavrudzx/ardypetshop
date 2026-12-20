/* =========================================================
   Data Utama Website Ardy Petshop (Bahasa Indonesia)
   ---------------------------------------------------------
   PETUNJUK KUSTOMISASI:
   1. Ganti tautan media sosial karyawan pada bagian `employees`:
      - Ubah `handle` (contoh: "@ai.sinta")
      - Ubah `url` ke alamat profil asli (contoh: "https://www.tiktok.com/@ai.sinta")
      - Selama `url` masih kosong (""), tombol akan menampilkan
        pemberitahuan ramah agar tidak mengarah ke akun orang lain.
   2. Foto karyawan sudah terhubung otomatis ke folder `assets/`:
      - Kepala Toko: assets/faris.jpeg, assets/taufik.jpeg, assets/ikmal.jpeg
      - Crew: assets/yusup.jpeg, assets/ai.jpeg, assets/aan.jpeg,
        assets/wina.jpeg, assets/nurhakiki.jpeg, assets/aris.jpeg,
        assets/saputri.jpeg, assets/budi.jpeg
      - Jika file foto belum diunggah ke folder `assets/`, tampilan
        otomatis menampilkan inisial nama tanpa gambar rusak.
   3. Ganti alamat, nomor WhatsApp, dan tautan Maps cabang
      pada bagian `branches`.
   4. Daftar id kategori produk (`productCategories`):
      - "kucing"       : Kucing (sub-kategori: "dry-food", "wet-food-pouch", "wet-food-kaleng")
      - "anjing"       : Anjing (sub-kategori: "dry-food", "wet-food-pouch", "wet-food-kaleng")
      - "kelinci"      : Kelinci
      - "hamster"      : Hamster
      - "aksesori"     : Aksesori
      - "obat-nutrisi" : Obat-obatan & Nutrisi
   5. Untuk produk multi-varian (seperti Cat Choize):
      - Isi `size` sesuai ukuran kemasan asli tiap varian (contoh: "800gr", "1kg").
      - Isi `price` (contoh: "Rp 25.000") jika ingin menampilkan harga.
      - Unggah foto produk ke folder `assets/products/` sesuai nama file
        pada properti `image`. Selama foto belum diunggah, tampilan
        otomatis menampilkan ikon SVG tanpa gambar rusak.
   ========================================================= */
window.ARDY_DATA = {
  store: {
    name: "Ardy Petshop",
    openHour: 8,   // 08.00 WIB
    closeHour: 21, // 21.00 WIB
    hoursText: "Setiap hari, 08.00–21.00 WIB",
    officialSocials: [
      { platform: "instagram", label: "@ardypetshop", handle: "@ardypetshop", url: "https://www.instagram.com/ardypetshop/" }
    ]
  },

  branches: [
    {
      id: "sekeloa",
      name: "Ardy Petshop Sekeloa",
      manager: "Faris Fadillah",
      tone: "peach",
      hours: "Setiap hari, 08.00–21.00 WIB",
      address: "Jl. Sekeloa No.19, Sekeloa, Kecamatan Coblong, Kota Bandung, Jawa Barat 40132",
      whatsappDisplay: "085282421177",
      whatsappUrl: "https://wa.me/6285282421177",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ardy+Petshop+Sekeloa,+Jl.+Sekeloa+No.19,+Sekeloa,+Kecamatan+Coblong,+Kota+Bandung,+Jawa+Barat+40132"
    },
    {
      id: "teka",
      name: "Teka Petshop",
      manager: "Taufik Al Bukkari",
      tone: "mint",
      hours: "Setiap hari, 08.00–21.00 WIB",
      address: "Jl. Sadang Serang No.11B, Sekeloa, Kecamatan Coblong, Kota Bandung, Jawa Barat 40133",
      whatsappDisplay: "082115026276",
      whatsappUrl: "https://wa.me/6282115026276",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Teka+Petshop,+Jl.+Sadang+Serang+No.11B,+Sekeloa,+Kecamatan+Coblong,+Kota+Bandung,+Jawa+Barat+40133"
    },
    {
      id: "cigadung",
      name: "Ardy Petshop Cigadung",
      manager: "Ikmal",
      tone: "sky",
      hours: "Setiap hari, 08.00–21.00 WIB",
      address: "Jl. Cigadung Raya Timur No.44, Cigadung, Kec. Cibeunying Kaler, Kota Bandung, Jawa Barat 40191",
      whatsappDisplay: "085223093820",
      whatsappUrl: "https://wa.me/6285223093820",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ardy+Petshop+Cigadung,+Jl.+Cigadung+Raya+Timur+No.44,+Cigadung,+Kec.+Cibeunying+Kaler,+Kota+Bandung,+Jawa+Barat+40191"
    }
  ],

  productCategories: [
    { id: "all", label: "Semua" },
    { id: "kucing", label: "Kucing" },
    { id: "anjing", label: "Anjing" },
    { id: "kelinci", label: "Kelinci" },
    { id: "hamster", label: "Hamster" },
    { id: "aksesori", label: "Aksesori" },
    { id: "obat-nutrisi", label: "Obat-obatan & Nutrisi" }
  ],

  productSubCategories: {
    kucing: [
      { id: "dry-food", label: "Dry Food" },
      { id: "wet-food-pouch", label: "Wet Food Pouch" },
      { id: "wet-food-kaleng", label: "Wet Food Kaleng" }
    ],
    anjing: [
      { id: "dry-food", label: "Dry Food" },
      { id: "wet-food-pouch", label: "Wet Food Pouch" },
      { id: "wet-food-kaleng", label: "Wet Food Kaleng" }
    ]
  },

  products: [
    {
      id: "cat-choize",
      name: "Cat Choize",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "peach",
      icon: "petCat",
      badge: "5 Varian",
      image: "assets/products/cat-choize.jpg",
      summary: "Dry food kucing tanpa kandungan babi dan tanpa pewarna buatan, tersedia dalam 5 varian (800gr untuk Adult & Mother & Baby, 1kg untuk Kitten).",
      details: "Pilih varian sesuai usia dan kebutuhan nutrisi kucing kesayangan Anda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Adult: Protein 27%", "Kitten & M&B: Protein 30%", "Taurin & DL-Methionine", "No Pork & Tanpa Pewarna"],
      variants: [
        {
          id: "cat-choize-adult-tuna",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "800gr",
          tone: "sky",
          price: "",
          image: "assets/products/cat-choize-adult-tuna.jpg",
          benefit: "Protein min. 27%, lemak min. 9%, Omega 6, zinc, taurin, dan DL-Methionine; jaga bulu, gigi, mata, dan saluran kemih. No Pork."
        },
        {
          id: "cat-choize-adult-salmon",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "800gr",
          tone: "peach",
          price: "",
          image: "assets/products/cat-choize-adult-salmon.jpg",
          benefit: "Protein min. 27%, lemak min. 9%, Omega 6, zinc, taurin, dan DL-Methionine; jaga kulit, kilau bulu, mata, dan saluran kemih."
        },
        {
          id: "cat-choize-mother-baby",
          name: "Mother & Baby",
          stage: "Induk & Anak",
          size: "800gr",
          tone: "butter",
          price: "",
          image: "assets/products/cat-choize-mother-baby.jpg",
          benefit: "Protein min. 30%, lemak min. 9%, susu, DHA/Omega-3, kalsium, taurin, dan DL-Methionine; dukung otak, tulang, dan saluran kemih."
        },
        {
          id: "cat-choize-kitten-tuna",
          name: "Kitten Tuna",
          stage: "Kitten",
          size: "1kg",
          tone: "mint",
          price: "",
          image: "assets/products/cat-choize-kitten-tuna.jpg",
          benefit: "Protein min. 30%, lemak min. 9%, susu, kalsium, fosfor, vitamin D, selenium, dan taurin; dukung tumbuh kembang, tulang, dan imun."
        },
        {
          id: "cat-choize-kitten-salmon",
          name: "Kitten Salmon",
          stage: "Kitten",
          size: "1kg",
          tone: "peach",
          price: "",
          image: "assets/products/cat-choize-kitten-salmon.jpg",
          benefit: "Protein min. 30%, lemak min. 9%, tepung salmon, susu, kalsium, fosfor, dan taurin; dukung pertumbuhan, tulang, bulu, dan imun."
        }
      ]
    },
    {
      id: "bolt-cat",
      name: "Bolt Cat",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "sky",
      icon: "petCat",
      badge: "6 Varian",
      image: "assets/products/bolt-cat.jpg",
      summary: "Dry food kucing ekonomis bernutrisi lengkap dalam 6 varian pilihan untuk Dewasa serta Induk & Kitten (kemasan 800gr & 500gr).",
      details: "Pilih varian bentuk kibble (ikan/donat), rasa, dan ukuran kemasan sesuai kebutuhan kucing kesayangan Anda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Adult: Protein 28%", "M&K: Protein 30%", "Antioksidan & Taurin", "Kurangi Risiko FLUTD"],
      variants: [
        {
          id: "bolt-cat-adult-tuna-ikan-800",
          name: "Adult Tuna Ikan",
          stage: "Dewasa",
          size: "800gr",
          tone: "sky",
          price: "",
          image: "assets/products/bolt-cat-adult-tuna-ikan-800gr.jpg",
          benefit: "Protein min. 28%, lemak min. 9%, taurin, dan antioksidan; kibble ikan untuk kesehatan kulit, bulu, mata, gigi, dan cegah FLUTD."
        },
        {
          id: "bolt-cat-adult-tuna-donat-800",
          name: "Adult Tuna Donat",
          stage: "Dewasa",
          size: "800gr",
          tone: "butter",
          price: "",
          image: "assets/products/bolt-cat-adult-tuna-donat-800gr.jpg",
          benefit: "Protein min. 28%, lemak min. 9%, taurin, dan antioksidan; kibble donat renyah untuk imun, bulu, mata, gigi, dan cegah FLUTD."
        },
        {
          id: "bolt-cat-adult-salmon-800",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "800gr",
          tone: "peach",
          price: "",
          image: "assets/products/bolt-cat-adult-salmon-800gr.jpg",
          benefit: "Protein min. 28%, lemak min. 9%, taurin, dan antioksidan; jaga kilau bulu, penglihatan tajam, kesehatan gigi, dan cegah FLUTD."
        },
        {
          id: "bolt-cat-mother-kitten-tuna-500",
          name: "Mother & Kitten Tuna",
          stage: "Induk & Kitten",
          size: "500gr",
          tone: "mint",
          price: "",
          image: "assets/products/bolt-cat-mother-kitten-tuna-500gr.jpg",
          benefit: "Protein 30%, lemak 9%, susu kambing (goat milk), taurin, vitamin C, dan beta glucan; dukung imun, mata, tulang, dan cegah FLUTD."
        },
        {
          id: "bolt-cat-mother-kitten-salmon-500",
          name: "Mother & Kitten Salmon",
          stage: "Induk & Kitten",
          size: "500gr",
          tone: "peach",
          price: "",
          image: "assets/products/bolt-cat-mother-kitten-salmon-500gr.jpg",
          benefit: "Protein 30%, lemak 9%, susu kambing, kalsium, fosfor, taurin, dan beta glucan; dukung tumbuh kembang, bulu, dan cegah FLUTD."
        },
        {
          id: "bolt-cat-adult-tuna-ikan-500-repack",
          name: "Adult Tuna Ikan (Repack)",
          stage: "Dewasa",
          size: "500gr",
          tone: "sky",
          price: "",
          image: "assets/products/bolt-cat-adult-tuna-ikan-500gr-repack.jpg",
          benefit: "Kemasan repack 500gr Bolt Adult Tuna (protein min. 28%); dukung kulit, bulu, mata, imun, dan kurangi risiko FLUTD."
        }
      ]
    },
    {
      id: "chester",
      name: "Chester",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "mint",
      icon: "petCat",
      badge: "1 Varian",
      image: "assets/products/chester.jpg",
      summary: "Dry food kucing rasa tuna dalam kemasan 800gr untuk memenuhi kebutuhan nutrisi harian anabul.",
      details: "Harga dan ketersediaan stok Chester Tuna Flavor dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["All Stages (Semua Usia)", "Taurin & Omega 3/6", "Vitamin A, E & Mineral"],
      variants: [
        {
          id: "chester-tuna-flavor-800",
          name: "Tuna Flavor",
          stage: "Dewasa",
          size: "800gr",
          tone: "mint",
          price: "",
          image: "assets/products/chester-tuna-flavor-800gr.jpg",
          benefit: "Protein ikan tuna dengan Omega 3 & 6, taurin, vitamin A & E, kalsium, dan fosfor; jaga jantung, mata, bulu, dan pencernaan."
        }
      ]
    },
    {
      id: "amigo",
      name: "Amigo",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "butter",
      icon: "petCat",
      badge: "2 Varian",
      image: "assets/products/amigo.jpg",
      summary: "Dry food kucing dewasa kemasan 800gr, tersedia dalam pilihan rasa Tuna dan Salmon.",
      details: "Pilih rasa favorit kucing dewasa Anda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Protein min. 26%", "Omega 3 & 6 + Probiotik", "No Pork & Tanpa Pewarna"],
      variants: [
        {
          id: "amigo-adult-tuna-800",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "800gr",
          tone: "sky",
          price: "",
          image: "assets/products/amigo-adult-tuna-800gr.jpg",
          benefit: "Protein min. 26%, lemak min. 11%, Omega 3 & 6, taurin, dan probiotik; jaga imun, pencernaan, gigi, bulu, dan No Pork."
        },
        {
          id: "amigo-adult-salmon-800",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "800gr",
          tone: "peach",
          price: "",
          image: "assets/products/amigo-adult-salmon-800gr.jpg",
          benefit: "Protein min. 26%, lemak min. 11%, Omega 3 & 6, taurin, dan probiotik; bantu jaga kulit sehat, kilau bulu, dan anti hairball."
        }
      ]
    },
    {
      id: "lezato",
      name: "Lezato",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "peach",
      icon: "petCat",
      badge: "3 Varian",
      image: "assets/products/lezato.jpg",
      summary: "Dry food kucing untuk Adult (1kg) dan Kitten (800gr) dengan pilihan rasa Tuna dan Salmon.",
      details: "Tersedia untuk kucing dewasa dan anak kucing sesuai ukuran kemasan aslinya. Harga dan ketersediaan stok dapat ditanyakan langsung via WhatsApp cabang.",
      highlights: ["Adult: Protein 24%", "Kibble Segitiga Renyah", "Tuna & Salmon"],
      variants: [
        {
          id: "lezato-adult-tuna-1kg",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "1kg",
          tone: "sky",
          price: "",
          image: "assets/products/lezato-adult-tuna-1kg.jpg",
          benefit: "Protein 24%, lemak 8,5%, kibble segitiga renyah; bantu kurangi plak gigi, perkuat tulang, pertajam penglihatan, dan sehatkan bulu."
        },
        {
          id: "lezato-adult-salmon-1kg",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "1kg",
          tone: "peach",
          price: "",
          image: "assets/products/lezato-adult-salmon-1kg.jpg",
          benefit: "Protein 24%, lemak 8,5% rasa salmon; bantu kebersihan gigi, kesehatan kulit, kilau bulu, dan daya tahan tubuh."
        },
        {
          id: "lezato-kitten-tuna-800",
          name: "Kitten Tuna",
          stage: "Kitten",
          size: "800gr",
          tone: "mint",
          price: "",
          image: "assets/products/lezato-kitten-tuna-800gr.jpg",
          benefit: "Protein hewani dari tuna, ayam, dan susu untuk mendukung pertumbuhan otot, tulang, dan pencernaan anak kucing (< 1 tahun)."
        }
      ]
    },
    {
      id: "furlove",
      name: "Furlove",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "mint",
      icon: "petCat",
      badge: "6 Varian",
      image: "assets/products/furlove.jpg",
      summary: "Dry food kucing kemasan 1kg lengkap untuk Adult dan Kitten dengan pilihan rasa Tuna, Chicken, dan Salmon.",
      details: "Pilih varian sesuai usia dan rasa kesukaan kucing Anda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Protein min. 28%", "Kuning Telur & Omega 3/6", "No Pork & Tanpa Pewarna"],
      variants: [
        {
          id: "furlove-adult-tuna-1kg",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "1kg",
          tone: "sky",
          price: "",
          image: "assets/products/furlove-adult-tuna-1kg.jpg",
          benefit: "Protein min. 28%, lemak min. 10%, kuning telur, taurin, kalsium, dan Omega 3 & 6; jaga otot, tulang, imun, dan kilau bulu. No Pork."
        },
        {
          id: "furlove-adult-chicken-1kg",
          name: "Adult Chicken",
          stage: "Dewasa",
          size: "1kg",
          tone: "butter",
          price: "",
          image: "assets/products/furlove-adult-chicken-1kg.jpg",
          benefit: "Protein min. 28%, lemak min. 10%, kuning telur, taurin, dan chelated methionine; dukung otot, pencernaan, berat ideal, dan bulu."
        },
        {
          id: "furlove-adult-salmon-1kg",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "1kg",
          tone: "peach",
          price: "",
          image: "assets/products/furlove-adult-salmon-1kg.jpg",
          benefit: "Protein min. 28%, lemak min. 10%, kuning telur, Omega 3 & 6, dan taurin; dukung kulit sehat, kilau bulu, dan daya tahan tubuh."
        },
        {
          id: "furlove-kitten-tuna-1kg",
          name: "Kitten Tuna",
          stage: "Kitten",
          size: "1kg",
          tone: "mint",
          price: "",
          image: "assets/products/furlove-kitten-tuna-1kg.jpg",
          benefit: "Protein min. 28%, lemak min. 10%, kuning telur, kalsium, fosfor, dan asam folat; dukung pertumbuhan tulang, otot, dan imun kitten."
        },
        {
          id: "furlove-kitten-chicken-1kg",
          name: "Kitten Chicken",
          stage: "Kitten",
          size: "1kg",
          tone: "butter",
          price: "",
          image: "assets/products/furlove-kitten-chicken-1kg.jpg",
          benefit: "Protein min. 28%, lemak min. 10%, kuning telur, kalsium, dan taurin; dukung tumbuh kembang, tulang kuat, dan pencernaan kitten."
        },
        {
          id: "furlove-kitten-salmon-1kg",
          name: "Kitten Salmon",
          stage: "Kitten",
          size: "1kg",
          tone: "peach",
          price: "",
          image: "assets/products/furlove-kitten-salmon-1kg.jpg",
          benefit: "Protein min. 28%, lemak min. 10%, kuning telur, Omega 3 & 6, dan taurin; jaga pertumbuhan aktif, imun, dan bulu lembut kitten."
        }
      ]
    },
    {
      id: "top-pet",
      name: "TOP Pet",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "sky",
      icon: "petCat",
      badge: "3 Varian",
      image: "assets/products/top-pet.jpg",
      summary: "Dry food kucing kemasan 800gr dalam 3 varian pilihan untuk Adult serta Mother & Baby.",
      details: "Pilih varian rasa dan tahap usia sesuai kebutuhan kucing kesayangan Anda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Omega 3 & 6", "Ekstrak Yucca", "pH Urine Seimbang", "No Pork"],
      variants: [
        {
          id: "top-pet-adult-tuna-800",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "800gr",
          tone: "sky",
          price: "",
          image: "assets/products/top-pet-adult-tuna-800gr.jpg",
          benefit: "Rasa tuna dengan Omega 3 & 6, kalsium, dan ekstrak yucca; jaga bulu, tulang, gigi, pH urine, dan kurangi bau kotoran."
        },
        {
          id: "top-pet-adult-salmon-800",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "800gr",
          tone: "peach",
          price: "",
          image: "assets/products/top-pet-adult-salmon-800gr.jpg",
          benefit: "Rasa salmon dengan Omega 3 & 6, vitamin lengkap, dan ekstrak yucca; jaga kulit, kilau bulu, daya tahan tubuh, dan bau kotoran."
        },
        {
          id: "top-pet-mother-baby-tuna-chicken-800",
          name: "Mother & Baby Tuna with Chicken",
          stage: "Induk & Anak",
          size: "800gr",
          tone: "mint",
          price: "",
          image: "assets/products/top-pet-mother-baby-tuna-with-chicken-800gr.jpg",
          benefit: "Nutrisi lengkap rasa tuna & ayam untuk induk dan anak kucing; dukung pencernaan, pH urine seimbang, dan No Pork."
        }
      ]
    },
    {
      id: "santap",
      name: "Santap",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "butter",
      icon: "petCat",
      badge: "2 Varian",
      image: "assets/products/santap.jpg",
      summary: "Dry food kucing dewasa kemasan 1kg, tersedia dalam pilihan rasa Tuna dan Salmon.",
      details: "Pilihan pakan harian praktis untuk kucing dewasa dalam kemasan 1kg. Harga dan ketersediaan stok dapat ditanyakan langsung via WhatsApp cabang.",
      highlights: ["Adult 1kg", "DL-Methionine", "Taurin & Antioksidan"],
      variants: [
        {
          id: "santap-adult-tuna-1kg",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "1kg",
          tone: "sky",
          price: "",
          image: "assets/products/santap-adult-tuna-1kg.jpg",
          benefit: "Protein min. 20%, lemak min. 7% dengan DL-Methionine (pH urine), taurin (mata), kontrol sodium, kurangi plak gigi, dan sehatkan bulu."
        },
        {
          id: "santap-adult-salmon-1kg",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "1kg",
          tone: "peach",
          price: "",
          image: "assets/products/santap-adult-salmon-1kg.jpg",
          benefit: "Protein min. 20% dengan DL-Methionine (pH urine), taurin (mata), mineral (tulang & gigi), serta antioksidan (imun)."
        }
      ]
    },
    {
      id: "kucingku",
      name: "Kucingku",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "peach",
      icon: "petCat",
      badge: "3 Varian",
      image: "assets/products/kucingku.jpg",
      summary: "Dry food kucing kemasan 800gr untuk Adult dan Kitten dengan varian rasa Tuna serta Grilled Salmon.",
      details: "Pilih varian sesuai usia dan selera anabul Anda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Adult & Kitten", "Protein min. 30% (Adult)", "Taurin & Omega 3"],
      variants: [
        {
          id: "kucingku-adult-tuna-800",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "800gr",
          tone: "sky",
          price: "",
          image: "assets/products/kucingku-adult-tuna-800gr.jpg",
          benefit: "Protein min. 30% rasa tuna; bantu jaga imun, pencernaan, saluran kemih, kulit, dan bulu."
        },
        {
          id: "kucingku-adult-grilled-salmon-800",
          name: "Adult Grilled Salmon",
          stage: "Dewasa",
          size: "800gr",
          tone: "peach",
          price: "",
          image: "assets/products/kucingku-adult-grilled-salmon-800gr.jpg",
          benefit: "Protein tinggi rasa salmon panggang dengan Omega 3 & taurin; dukung bulu, imunitas, dan anti hairball."
        },
        {
          id: "kucingku-kitten-tuna-800",
          name: "Kitten Tuna",
          stage: "Kitten",
          size: "800gr",
          tone: "mint",
          price: "",
          image: "assets/products/kucingku-kitten-tuna-800gr.jpg",
          benefit: "Nutrisi seimbang rasa tuna untuk mendukung pertumbuhan, imunitas, dan pencernaan anak kucing."
        }
      ]
    },
    {
      id: "mister-puss",
      name: "Mister Puss",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "mint",
      icon: "petCat",
      badge: "3 Varian",
      image: "assets/products/mister-puss.jpg",
      summary: "Dry food kucing kemasan praktis 500gr untuk Adult serta Mother & Kitten.",
      details: "Tersedia dalam 3 pilihan varian rasa Tuna dan Salmon. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Adult: Protein 28%", "Kitten & Mama: Protein 30%", "No Pork"],
      variants: [
        {
          id: "mister-puss-adult-tuna-500",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "500gr",
          tone: "sky",
          price: "",
          image: "assets/products/mister-puss-adult-tuna-500gr.jpg",
          benefit: "Protein min. 28% dengan taurin, vitamin lengkap, ekstrak yucca (kurangi bau kotoran), dan No Pork."
        },
        {
          id: "mister-puss-adult-salmon-500",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "500gr",
          tone: "peach",
          price: "",
          image: "assets/products/mister-puss-adult-salmon-500gr.jpg",
          benefit: "Protein min. 28% dengan taurin, vitamin E, ekstrak yucca (kurangi bau kotoran), dan No Pork."
        },
        {
          id: "mister-puss-mother-kitten-tuna-salmon-500",
          name: "Mother & Kitten Tuna with Salmon",
          stage: "Induk & Kitten",
          size: "500gr",
          tone: "mint",
          price: "",
          image: "assets/products/mister-puss-mother-kitten-tuna-with-salmon-500gr.jpg",
          benefit: "Protein 30% dengan susu, kalsium, fosfor, Omega-3/DHA, dan taurin; dukung pertumbuhan kitten, tulang, mata, dan No Pork."
        }
      ]
    },
    {
      id: "beauty",
      name: "Beauty",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "butter",
      icon: "petCat",
      badge: "3 Varian",
      image: "assets/products/beauty.jpg",
      summary: "Dry food kucing dalam 3 varian: Beauty (1kg), Gold Persian (750gr), dan Diamond (700gr).",
      details: "Setiap varian hadir dengan ukuran kemasan dan fokus perawatan bulu yang berbeda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Gold Persian: Protein 32%", "Diamond Urinary: Protein 35%", "Anti Hairball & No Pork"],
      variants: [
        {
          id: "beauty-original-1kg",
          name: "Original",
          stage: "Semua Usia",
          size: "1kg",
          tone: "butter",
          price: "",
          image: "assets/products/beauty-1kg.jpg",
          benefit: "L-Lysine (nafsu makan), minyak salmon, anti hairball, taurin, dan ekstrak yucca (kurangi bau kotoran). No Pork."
        },
        {
          id: "beauty-gold-persian-750",
          name: "Gold Persian",
          stage: "Semua Usia",
          size: "750gr",
          tone: "peach",
          price: "",
          image: "assets/products/beauty-gold-persian-750gr.jpg",
          benefit: "Protein min. 32% & Omega 3/6; kurangi hairball, kilaukan bulu, jaga pencernaan, dan minimalkan bau kotoran. No Pork."
        },
        {
          id: "beauty-diamond-700",
          name: "Diamond",
          stage: "Semua Usia",
          size: "700gr",
          tone: "sky",
          price: "",
          image: "assets/products/beauty-diamond-700gr.jpg",
          benefit: "Urinary Plus protein min. 35% & Omega 3/6; jaga saluran kemih, kurangi hairball, dukung imun, dan bulu berkilau."
        }
      ]
    },
    {
      id: "lucky-cat",
      name: "Lucky Cat",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "sky",
      icon: "petCat",
      badge: "2 Varian",
      image: "assets/products/lucky-cat.jpg",
      summary: "Dry food kucing kemasan 500gr, tersedia dalam varian reguler dan varian Urinary.",
      details: "Pilih varian harian atau Urinary sesuai kebutuhan kucing Anda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Protein min. 28%", "Omega 3 & 6", "Varian Urinary Care"],
      variants: [
        {
          id: "lucky-cat-original-500",
          name: "Original",
          stage: "Semua Usia",
          size: "500gr",
          tone: "sky",
          price: "",
          image: "assets/products/lucky-cat-500gr.jpg",
          benefit: "Protein 28%, Omega 3 & 6, taurin, dan antioksidan; dukung imun, mata, bulu, bantu redakan stres, dan No Pork."
        },
        {
          id: "lucky-cat-urinary-500",
          name: "Urinary",
          stage: "Dewasa",
          size: "500gr",
          tone: "mint",
          price: "",
          image: "assets/products/lucky-cat-urinary-500gr.jpg",
          benefit: "Urinary Care protein min. 28% & lemak min. 9%; jaga saluran kemih (cegah kristal urin), otot, mata, dan bulu."
        }
      ]
    },
    {
      id: "excel",
      name: "Excel",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "peach",
      icon: "petCat",
      badge: "5 Varian",
      image: "assets/products/excel.jpg",
      summary: "Dry food kucing kemasan 500gr dengan 5 pilihan varian untuk Adult (termasuk kibble donat) serta Mother & Kitten.",
      details: "Pilih rasa dan bentuk kibble favorit kucing kesayangan Anda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Adult: Protein 28%", "M&K: Protein 30%", "Ekstrak Yucca & Taurin", "SNI & NKV"],
      variants: [
        {
          id: "excel-adult-tuna-500",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "500gr",
          tone: "sky",
          price: "",
          image: "assets/products/excel-adult-tuna-500gr.jpg",
          benefit: "Protein min. 28%, Omega 3 & 6, taurin, dan ekstrak yucca; jaga kulit, bulu, mata, tulang, gigi, dan kontrol bau kotoran."
        },
        {
          id: "excel-adult-tuna-chicken-500",
          name: "Adult Tuna with Chicken",
          stage: "Dewasa",
          size: "500gr",
          tone: "butter",
          price: "",
          image: "assets/products/excel-adult-tuna-with-chicken-500gr.jpg",
          benefit: "Protein min. 28% rasa tuna & ayam dengan Omega 3 & 6, taurin, dan ekstrak yucca untuk imun, bulu, dan kontrol bau."
        },
        {
          id: "excel-adult-salmon-500",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "500gr",
          tone: "peach",
          price: "",
          image: "assets/products/excel-adult-salmon-500gr.jpg",
          benefit: "Protein min. 28% rasa salmon dengan Omega 3 & 6, taurin, dan ekstrak yucca; dukung kilau bulu, mata, dan tulang."
        },
        {
          id: "excel-adult-tuna-kibble-donat-500",
          name: "Adult Tuna Kibble Donat",
          stage: "Dewasa",
          size: "500gr",
          tone: "sky",
          price: "",
          image: "assets/products/excel-adult-tuna-kibble-donat-500gr.jpg",
          benefit: "Protein min. 28% bentuk donat renyah; Omega 3 & 6, taurin, dan ekstrak yucca untuk bulu, mata, gigi, dan kontrol bau."
        },
        {
          id: "excel-mother-kitten-chicken-tuna-500",
          name: "Mother & Kitten Chicken with Tuna",
          stage: "Induk & Kitten",
          size: "500gr",
          tone: "mint",
          price: "",
          image: "assets/products/excel-mother-kitten-chicken-with-tuna-500gr.jpg",
          benefit: "Protein min. 30%, lemak min. 11%, EPA/DHA, dan taurin; dukung pertumbuhan kitten, imunitas, dan stamina induk."
        }
      ]
    },
    {
      id: "crunzh",
      name: "Crunzh",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "butter",
      icon: "petCat",
      badge: "2 Varian",
      image: "assets/products/crunzh.jpg",
      summary: "Dry food kucing dewasa kemasan 500gr dengan tekstur renyah dalam pilihan rasa Tuna dan Salmon.",
      details: "Harga dan ketersediaan stok Crunzh dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Kucing Dewasa", "Tuna & Salmon", "Kemasan 500gr"],
      variants: [
        {
          id: "crunzh-adult-tuna-500",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "500gr",
          tone: "sky",
          price: "",
          image: "assets/products/crunzh-adult-tuna-500gr.jpg",
          benefit: "Dry food harian kucing dewasa rasa tuna kemasan praktis 500gr."
        },
        {
          id: "crunzh-adult-salmon-500",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "500gr",
          tone: "peach",
          price: "",
          image: "assets/products/crunzh-adult-salmon-500gr.jpg",
          benefit: "Dry food harian kucing dewasa rasa salmon kemasan praktis 500gr."
        }
      ]
    },
    {
      id: "lifecat",
      name: "Lifecat",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "mint",
      icon: "petCat",
      badge: "1 Varian",
      image: "assets/products/lifecat.jpg",
      summary: "Dry food kucing dalam kemasan 1kg untuk memenuhi kebutuhan nutrisi harian anabul.",
      details: "Harga dan ketersediaan stok Lifecat 1kg dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Protein > 28%", "Kibble Segitiga", "Kalsium, Lisin & Vitamin"],
      variants: [
        {
          id: "lifecat-1kg",
          name: "Original",
          stage: "Semua Usia",
          size: "1kg",
          tone: "mint",
          price: "",
          image: "assets/products/lifecat-1kg.jpg",
          benefit: "Protein > 28% bentuk kibble segitiga; kalsium, lisina, dan vitamin untuk otot, imun, pencernaan, kulit, dan bulu."
        }
      ]
    },
    {
      id: "cattie-care",
      name: "Cattie Care",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "sky",
      icon: "petCat",
      badge: "2 Varian",
      image: "assets/products/cattie-care.jpg",
      summary: "Dry food kucing kemasan 800gr, tersedia dalam varian reguler dan varian Beauty.",
      details: "Pilih varian perawatan harian atau Beauty sesuai kebutuhan bulu kucing Anda. Harga dan ketersediaan stok dapat ditanyakan langsung via WhatsApp cabang.",
      highlights: ["Original: Protein > 27%", "Beauty: Protein min. 28%", "Anti Hairball & Yucca (Beauty)"],
      variants: [
        {
          id: "cattie-care-original-800",
          name: "Original",
          stage: "Semua Usia",
          size: "800gr",
          tone: "sky",
          price: "",
          image: "assets/products/cattie-care-800gr.jpg",
          benefit: "Protein > 27% dengan taurin & minyak ikan; dukung tulang, gigi, pencernaan, bulu, imun, dan kurangi risiko FLUTD."
        },
        {
          id: "cattie-care-beauty-800",
          name: "Beauty",
          stage: "Semua Usia",
          size: "800gr",
          tone: "peach",
          price: "",
          image: "assets/products/cattie-care-beauty-800gr.jpg",
          benefit: "Protein min. 28% dengan kolagen, prebiotik ganda, anti hairball, taurin, dan ekstrak yucca (kurangi bau). No Pork."
        }
      ]
    },
    {
      id: "delicia",
      name: "Delicia",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "peach",
      icon: "petCat",
      badge: "1 Varian",
      image: "assets/products/delicia.jpg",
      summary: "Dry food kucing dewasa rasa tuna dalam kemasan praktis 500gr.",
      details: "Harga dan ketersediaan stok Delicia Adult Tuna dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Protein min. 26%", "Methionine & Taurin", "Standar AAFCO"],
      variants: [
        {
          id: "delicia-adult-tuna-500",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "500gr",
          tone: "sky",
          price: "",
          image: "assets/products/delicia-adult-tuna-500gr.jpg",
          benefit: "Protein min. 26% dengan methionine (bulu), taurin (mata), kibble bantu kebersihan gigi, dan dukung saluran kemih."
        }
      ]
    },
    {
      id: "pussbite",
      name: "Pussbite",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "mint",
      icon: "petCat",
      badge: "3 Varian",
      image: "assets/products/pussbite.jpg",
      summary: "Dry food kucing kemasan praktis 400gr untuk Adult serta Mother & Kitten.",
      details: "Tersedia dalam 3 varian pilihan kemasan ekonomis 400gr. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Taurin & Lysine", "DL-Methionine", "Omega 3 & 6", "No Pork"],
      variants: [
        {
          id: "pussbite-adult-tuna-400",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "400gr",
          tone: "sky",
          price: "",
          image: "assets/products/pussbite-adult-tuna-400gr.jpg",
          benefit: "Tuna dengan lysine (nafsu makan), taurin (mata), Omega 3 & 6, DL-Methionine (pH urine), dan No Pork."
        },
        {
          id: "pussbite-adult-salmon-400",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "400gr",
          tone: "peach",
          price: "",
          image: "assets/products/pussbite-adult-salmon-400gr.jpg",
          benefit: "Salmon dengan Omega 3 & 6, lysine (nafsu makan), taurin (mata), DL-Methionine (pH urine), dan No Pork."
        },
        {
          id: "pussbite-mother-kitten-400",
          name: "Mother & Kitten",
          stage: "Induk & Kitten",
          size: "400gr",
          tone: "mint",
          price: "",
          image: "assets/products/pussbite-mother-kitten-400gr.jpg",
          benefit: "Formula khusus rasa tuna dari PT Matahari Sakti untuk gizi induk menyusui dan pertumbuhan anak kucing."
        }
      ]
    }

    /* CONTOH TEMPLATE PRODUK BARU (hapus tanda komentar saat ingin menambahkan):
    ,{
      id: "id-produk-unik",
      name: "Nama Produk",
      category: "obat-nutrisi", // kucing | anjing | kelinci | hamster | aksesori | obat-nutrisi
      categoryLabel: "Obat-obatan & Nutrisi",
      tone: "mint", // peach | mint | butter | sky
      icon: "shield", // petCat | petDog | petRabbit | petHamster | petAccessory | shield | heart | paw
      badge: "Label Singkat",
      image: "assets/products/nama-file.jpg",
      summary: "Ringkasan singkat produk.",
      details: "Penjelasan detail produk.",
      highlights: ["Poin 1", "Poin 2"],
      variants: [
        {
          id: "id-produk-unik-varian-1",
          name: "Nama Varian",
          stage: "Semua Usia",
          size: "100ml",
          tone: "mint",
          price: "",
          image: "assets/products/nama-varian.jpg",
          benefit: "Manfaat singkat varian."
        }
      ]
    }
    */
  ],

  blogCategories: [
    { id: "all", label: "Semua" },
    { id: "kucing", label: "Kucing" },
    { id: "anjing", label: "Anjing" },
    { id: "kelinci", label: "Kelinci" },
    { id: "hamster", label: "Hamster" },
    { id: "perawatan", label: "Perawatan" }
  ],

  blogPosts: [
    {
      id: "b1",
      title: "Panduan Memilih Dry Food & Wet Food Sesuai Usia Kucing",
      category: "kucing",
      categoryLabel: "Kucing",
      tone: "peach",
      icon: "petCat",
      readTime: "4 mnt baca",
      date: "12 Des 2026",
      author: "Tim Ardy Petshop",
      excerpt: "Kebutuhan nutrisi kitten, kucing dewasa, dan senior berbeda jauh. Simak cara memadukan dry food dan wet food agar bulu tetap lebat dan saluran kemih terjaga.",
      paragraphs: [
        "Memilih pakan kucing tidak cukup hanya melihat rasa yang disukai anabul. Pada fase kitten (usia di bawah 12 bulan), kucing membutuhkan kadar protein dan lemak lebih tinggi untuk mendukung pertumbuhan tulang, otot, serta perkembangan otak.",
        "Memasuki usia dewasa, fokus nutrisi bergeser ke menjaga berat badan ideal, kesehatan pencernaan, dan mencegah masalah saluran kemih. Mengombinasikan dry food sebagai pakan utama dengan wet food beberapa kali seminggu membantu menambah asupan cairan harian kucing yang cenderung jarang minum."
      ],
      tips: [
        "Periksa urutan bahan pertama pada kemasan—pastikan sumber protein hewani berada di urutan teratas.",
        "Lakukan transisi merek pakan secara bertahap selama 5–7 hari agar pencernaan kucing tidak kaget.",
        "Selalu sediakan mangkuk air bersih terpisah dari mangkuk makanan untuk mendorong kebiasaan minum."
      ]
    },
    {
      id: "b2",
      title: "Cara Aman Transisi Pakan Baru pada Anjing Tanpa Gangguan Perut",
      category: "anjing",
      categoryLabel: "Anjing",
      tone: "mint",
      icon: "petDog",
      readTime: "3 mnt baca",
      date: "8 Des 2026",
      author: "Tim Ardy Petshop",
      excerpt: "Mengganti merek dog food secara mendadak sering memicu feses lembek atau hilang nafsu makan. Terapkan pola campuran 7 hari berikut agar anjing nyaman beradaptasi.",
      paragraphs: [
        "Sistem pencernaan anjing memiliki keseimbangan mikroflora yang terbiasa dengan komposisi pakan tertentu. Ketika pakan diganti langsung 100% dalam satu waktu, saluran cerna membutuhkan waktu penyesuaian sehingga rentan mengalami kembung atau feses lembek.",
        "Metode paling aman adalah mencampur pakan lama dan pakan baru secara bertahap selama satu minggu penuh sambil memantau nafsu makan, energi, dan kondisi kotoran anjing setiap hari."
      ],
      tips: [
        "Hari 1–2: Campurkan 75% pakan lama dengan 25% pakan baru.",
        "Hari 3–4: Seimbangkan porsi menjadi 50% pakan lama dan 50% pakan baru.",
        "Hari 5–6: Tingkatkan menjadi 25% pakan lama dan 75% pakan baru sebelum beralih penuh di hari ke-7."
      ]
    },
    {
      id: "b3",
      title: "Mengapa Rumput Hay Wajib Tersedia Setiap Hari untuk Kelinci?",
      category: "kelinci",
      categoryLabel: "Kelinci",
      tone: "sky",
      icon: "petRabbit",
      readTime: "4 mnt baca",
      date: "3 Des 2026",
      author: "Tim Ardy Petshop",
      excerpt: "Lebih dari 70% menu harian kelinci idealnya berasal dari serat alami. Ketahui peran vital rumput hay dalam menjaga pencernaan dan mengikis gigi yang terus tumbuh.",
      paragraphs: [
        "Banyak pemilik pemula mengira pakan utama kelinci cukup berupa pelet atau sayuran segar. Padahal, saluran pencernaan kelinci dirancang untuk mencerna serat kasar dalam jumlah besar secara terus-menerus guna mencegah gangguan stasis pencernaan.",
        "Selain itu, gigi kelinci terus tumbuh sepanjang hidupnya. Gerakan mengunyah serat panjang pada rumput hay seperti Timothy Hay membantu mengikis permukaan gigi secara alami sehingga terhindar dari masalah gigi terlalu panjang."
      ],
      tips: [
        "Sediakan rumput hay tanpa batas (unlimited) di rak makan kelinci setiap hari.",
        "Gunakan pelet kelinci sebagai pelengkap nutrisi sesuai takaran berat badan, bukan pengganti hay.",
        "Pilih hay berwarna hijau segar, kering, dan minim serbuk debu agar aman bagi pernapasan."
      ]
    },
    {
      id: "b4",
      title: "Memilih Pasir Mandi & Serbuk Alas yang Aman untuk Hamster",
      category: "hamster",
      categoryLabel: "Hamster",
      tone: "butter",
      icon: "petHamster",
      readTime: "3 mnt baca",
      date: "27 Nov 2026",
      author: "Tim Ardy Petshop",
      excerpt: "Hamster tidak boleh dimandikan dengan air. Pelajari cara memilih pasir mandi bebas debu dan bedding yang nyaman agar bulu bersih dan pernapasan tetap sehat.",
      paragraphs: [
        "Berbeda dengan kucing atau anjing, hamster membersihkan minyak berlebih dan kotoran di bulunya dengan cara berguling di atas pasir mandi khusus (bathing sand). Memandikan hamster dengan air justru berisiko membuat tubuhnya kedinginan dan stres.",
        "Untuk alas kandang (bedding), pilih bahan yang mampu menyerap kelembapan dengan baik sekaligus empuk untuk digali karena hamster memiliki naluri alami membuat sarang."
      ],
      tips: [
        "Gunakan pasir mandi khusus hamster berbutir halus dan bebas pewangi menyengat.",
        "Hindari pasir kucing menggumpal karena berisiko tertelan dan menyumbat pencernaan hamster.",
        "Ganti area bedding yang basah setiap 2–3 hari sekali agar kandang tetap kering dan tidak berbau."
      ]
    },
    {
      id: "b5",
      title: "Tanda Anabul Kurang Minum dan Cara Meningkatkan Hidrasi Harian",
      category: "perawatan",
      categoryLabel: "Perawatan",
      tone: "peach",
      icon: "paw",
      readTime: "4 mnt baca",
      date: "20 Nov 2026",
      author: "Tim Ardy Petshop",
      excerpt: "Kurang asupan cairan sering tidak disadari hingga anabul tampak lesu. Kenali sinyal awal dehidrasi ringan serta trik sederhana agar hewan peliharaan lebih rajin minum.",
      paragraphs: [
        "Air berperan penting dalam mengatur suhu tubuh, melancarkan sirkulasi nutrisi, dan menjaga fungsi ginjal hewan peliharaan. Pada kucing dan anjing yang dominan mengonsumsi dry food, kebutuhan air minum harian menjadi jauh lebih krusial.",
        "Posisi wadah minum yang terlalu dekat dengan kotak pasir atau mangkuk pakan sering kali membuat kucing enggan menyentuh airnya."
      ],
      tips: [
        "Tempatkan beberapa mangkuk air bersih di sudut berbeda yang tenang dan jauh dari litter box.",
        "Ganti air minum minimal dua kali sehari agar tetap segar dan bebas remah makanan.",
        "Tambahkan wet food atau sedikit air hangat ke dry food saat cuaca panas atau nafsu minum menurun."
      ]
    },
    {
      id: "b6",
      title: "Checklist Perlengkapan Wajib Sebelum Membawa Pulang Anabul Baru",
      category: "perawatan",
      categoryLabel: "Perawatan",
      tone: "mint",
      icon: "paw",
      readTime: "5 mnt baca",
      date: "14 Nov 2026",
      author: "Tim Ardy Petshop",
      excerpt: "Menyambut anggota keluarga berbulu membutuhkan persiapan ruang dan perlengkapan dasar agar masa adaptasi hari pertama berjalan tenang dan menyenangkan.",
      paragraphs: [
        "Hari pertama di lingkungan baru sering kali membuat kucing, anjing, kelinci, maupun hamster merasa waspada. Menyiapkan seluruh perlengkapan sebelum anabul tiba membantu mereka segera mengenali area aman miliknya sendiri.",
        "Pastikan pakan yang disiapkan pada minggu pertama sama dengan pakan yang biasa dikonsumsi sebelumnya sebelum perlahan disesuaikan dengan kebutuhan nutrisinya."
      ],
      tips: [
        "Siapkan wadah makan dan minum terpisah yang stabil dan mudah dibersihkan setiap hari.",
        "Sediakan area istirahat yang hangat, tenang, serta terhindar dari paparan angin langsung.",
        "Lengkapi mainan interaktif sederhana untuk membantu menyalurkan energi dan mengurangi stres adaptasi."
      ]
    }
  ],

  /* Daftar lengkap 11 karyawan Ardy Petshop
     - Kepala Toko (3): Fokus pada foto & bio indah (tanpa media sosial)
     - Crew (8): Dilengkapi sapaan hangat, quotes singkat elegan, serta akun media sosial masing-masing
  */
  employees: [
    // --- KEPALA TOKO (3) ---
    {
      id: "faris",
      name: "Faris Fadillah",
      nickname: "Faris",
      initials: "FF",
      photo: "assets/faris.jpeg",
      roleType: "manager",
      roleLabel: "Kepala Toko",
      branch: "Ardy Petshop Sekeloa",
      tone: "peach",
      quote: "Melayani sepenuh hati.",
      bio: "Memimpin operasional harian di Ardy Petshop Sekeloa dengan dedikasi penuh untuk memastikan setiap pemilik hewan mendapatkan rekomendasi pakan dan nutrisi terbaik bagi sahabat berbulunya.",
      socials: []
    },
    {
      id: "taufik",
      name: "Taufik Al Bukkari",
      nickname: "Taufik",
      initials: "TA",
      photo: "assets/taufik.jpeg",
      roleType: "manager",
      roleLabel: "Kepala Toko",
      branch: "Teka Petshop",
      tone: "mint",
      quote: "Tulus dalam karya.",
      bio: "Menjaga ketersediaan produk pilihan serta menghadirkan suasana belanja yang hangat, rapi, dan informatif di Teka Petshop demi kenyamanan setiap pengunjung dan anabul kesayangannya.",
      socials: []
    },
    {
      id: "ikmal",
      name: "Ikmal",
      nickname: "Ikmal",
      initials: "IK",
      photo: "assets/ikmal.jpeg",
      roleType: "manager",
      roleLabel: "Kepala Toko",
      branch: "Ardy Petshop Cigadung",
      tone: "sky",
      quote: "Hangat, sigap, terpercaya.",
      bio: "Mengelola cabang Ardy Petshop Cigadung dengan keramahan dan ketelitian, siap mendampingi kebutuhan nutrisi harian maupun perlengkapan terbaik bagi hewan peliharaan Anda.",
      socials: []
    },

    // --- CREW (8) ---
    {
      id: "yusup",
      name: "Yusup Abdul Rahman",
      nickname: "Yusup",
      initials: "YA",
      photo: "assets/yusup.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "butter",
      quote: "Langkah tenang, pasti.",
      bio: "Siap melayani pertanyaan seputar pilihan pakan dan kebutuhan anabul kesayangan Anda dengan ramah. Yuk saling sapa lewat Instagram!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@yusuprahmn", url: "https://www.instagram.com/yusuprahmn/" }
      ]
    },
    {
      id: "ai",
      name: "Ai Sinta Nurlaelasari",
      nickname: "Ai",
      initials: "AS",
      photo: "assets/ai.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "peach",
      quote: "Sederhana namun bermakna.",
      bio: "Bagian dari tim crew Ardy Petshop yang siap membantu kebutuhan hewan kesayangan Anda. Yuk saling sapa dan berkenalan lewat Instagram!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@wheressisi", url: "https://www.instagram.com/wheressisi/" }
      ]
    },
    {
      id: "aan",
      name: "Aan Marwati",
      nickname: "Aan",
      initials: "AM",
      photo: "assets/aan.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "mint",
      quote: "Senyum membawa hangat.",
      bio: "Siap membantu memilihkan pakan dan perlengkapan harian anabul dengan sepenuh hati. Sapa via Instagram ya!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@wawak_169", url: "https://www.instagram.com/wawak_169/" }
      ]
    },
    {
      id: "wina",
      name: "Wina Andila",
      nickname: "Wina",
      initials: "WA",
      photo: "assets/wina.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "mint",
      quote: "Anggun dalam kesederhanaan.",
      bio: "Tim crew Ardy Petshop yang siap menemani dan membantu kebutuhan anabul Anda. Yuk mampir dan kenalan lewat Instagram!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@winaandila", url: "https://www.instagram.com/winaandila/" }
      ]
    },
    {
      id: "nurhakiki",
      name: "Nurhakiki",
      nickname: "Nurhakiki",
      initials: "NH",
      photo: "assets/nurhakiki.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "peach",
      quote: "Tenang, tulus, bersahaja.",
      bio: "Selalu senang menyambut para pemilik hewan yang datang berkunjung ke Ardy Petshop. Jangan ragu menyapa melalui Instagram!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@___someone18___", url: "https://www.instagram.com/___someone18___/" }
      ]
    },
    {
      id: "aris",
      name: "Aris Sopiyan",
      nickname: "Aris",
      initials: "AR",
      photo: "assets/aris.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "sky",
      quote: "Tetap rendah hati.",
      bio: "Siap membantu memastikan pengalaman belanja kebutuhan hewan peliharaan Anda tetap nyaman dan menyenangkan. Kenalan via Instagram yuk!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@not.baddddd1", url: "https://www.instagram.com/not.baddddd1/" }
      ]
    },
    {
      id: "saputri",
      name: "Saputri Oktaviani Hermansyah",
      nickname: "Saputri",
      initials: "SO",
      photo: "assets/saputri.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "butter",
      quote: "Ceria setiap langkah.",
      bio: "Hadir dengan layanan ramah dan sigap untuk membantu kebutuhan anabul kesayangan Anda. Mari berteman dan saling sapa melalui TikTok!",
      socials: [
        { platform: "tiktok", label: "TikTok", handle: "@Putee", url: "https://www.tiktok.com/@Putee" }
      ]
    },
    {
      id: "budi",
      name: "Budi Darmawan",
      nickname: "Budi",
      initials: "BD",
      photo: "assets/budi.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "sky",
      quote: "Karya berbicara nyata.",
      bio: "Siap membantu memilihkan pakan, camilan, dan aksesori terbaik untuk anabul Anda. Yuk saling kenal dan lihat proyek lainnya lewat GitHub!",
      socials: [
        { platform: "github", label: "GitHub", handle: "@zavrudzx", url: "https://github.com/zavrudzx" }
      ]
    }
  ]
};
