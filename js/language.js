// Multi-language support
const translations = {
  id: {
    // Navbar
    home: "Beranda",
    menu: "Menu",
    services: "Layanan",
    blog: "Blog",
    about: "Tentang",
    shop: "Toko",
    contact: "Kontak",
    cart: "Keranjang",
    checkout: "Pembayaran",
    singleProduct: "Detail Produk",
    
    // Slider
    welcome: "Selamat Datang",
    slider1Title: "Pengalaman Kopi Terbaik",
    slider1Desc: "Biji kopi pilihan dari lereng Gunung Slamet, menghadirkan cita rasa dengan aroma autentik.",
    slider2Title: "Rasa Luar Biasa & Tempat Indah",
    slider2Desc: "Biji kopi pilihan dari lereng Gunung Slamet, menghadirkan cita rasa dengan aroma autentik.",
    slider3Title: "Kopi Hangat Siap Disajikan",
    slider3Desc: "Biji kopi pilihan dari lereng Gunung Slamet, menghadirkan cita rasa dengan aroma autentik.",
    orderNow: "Pesan Sekarang",
    viewMenu: "Lihat Menu",
    
    // Info Section
    phoneTitle: "Telepon",
    phoneDesc: "Hubungi kami untuk reservasi dan informasi lebih lanjut.",
    addressTitle: "Alamat",
    addressDesc: "Jl. Contoh No. 123, Jakarta, Indonesia",
    openHours: "Buka Senin-Jumat",
    openHoursDesc: "08:00 - 21:00",
    
    // Book Table
    bookTable: "Reservasi Meja",
    firstName: "Nama Depan",
    lastName: "Nama Belakang",
    date: "Tanggal",
    time: "Waktu",
    phone: "Telepon",
    message: "Pesan",
    appointment: "Buat Reservasi",
    
    // About
    discover: "Temukan",
    ourStory: "Cerita Kami",
    about_story_1: "Djav Coffee dibangun dengan visi untuk menyajikan kopi berkualitas tinggi dan menghadirkan ruang yang nyaman bagi para penikmat kopi. Berakar di lereng Gunung Slamet, tepatnya di Desa Jurangmangu, kami tumbuh bersama alam dan para petani lokal yang menjaga kualitas sejak awal.",
    about_story_2: "Dari ketinggian 1.200 mdpl, biji kopi terbaik dipanen dengan penuh perhatian, diproses secara alami, dan disangrai oleh tangan-tangan lokal yang memahami karakter setiap biji. Hasilnya adalah secangkir kopi dengan pahit yang elegan, aroma floral yang lembut, dan sentuhan manis alami yang meninggalkan kesan hangat di setiap tegukan.",
    ourMenu: "Menu Kami",
    menu_desc: "Kami menyajikan berbagai pilihan kopi premium, makanan lezat, dan minuman segar. Setiap menu dibuat dengan bahan berkualitas tinggi dan cita rasa yang istimewa untuk kepuasan Anda.",
    viewFullMenu: "Lihat Semua Menu",
    
    // Common
    readMore: "Baca Selengkapnya",
    learnMore: "Pelajari Lebih Lanjut",
    addToCart: "Tambah ke Keranjang",
    buyNow: "Beli Sekarang",
    search: "Cari",
    submit: "Kirim",
    send: "Kirim",
    name: "Nama",
    email: "Email",
    subject: "Subjek",
    
    // Counter
    counter_products: "Total Produk",
    counter_posts: "Total Artikel",
    counter_orders: "Total Pesanan",
    counter_revenue: "Total Pendapatan",
    
    // Footer
    aboutUs: "Tentang Kami",
    ourServices: "Layanan Kami",
    recentPosts: "Postingan Terbaru",
    contactInfo: "Info Kontak",
    followUs: "Ikuti Kami",
    
    // Menu Page
    ourMenu: "Menu Kami",
    breakfast: "Sarapan",
    lunch: "Makan Siang",
    dinner: "Makan Malam",
    drinks: "Minuman",
    desserts: "Makanan Penutup",
    
    // Shop
    products: "Produk",
    price: "Harga",
    quantity: "Jumlah",
    total: "Total",
    subtotal: "Subtotal",
    discount: "Diskon",
    
    // About
    ourStory: "Cerita Kami",
    ourTeam: "Tim Kami",
    
    // Contact
    getInTouch: "Hubungi Kami",
    location: "Lokasi",
    
    // Blog
    latestNews: "Berita Terbaru",
    categories: "Kategori",
    tags: "Tag",
    comments: "Komentar",
    leaveComment: "Tinggalkan Komentar",

    // Services
    servicesHeading1: "Mudah Dipesan",
    servicesText1: "Nikmati kemudahan dalam setiap proses pemesanan, dirancang agar pengalaman menikmati kopi terasa lebih praktis dan nyaman.",
    servicesHeading2: "Pengiriman Cepat",
    servicesText2: "Kopi kami dikirim dengan cepat dan aman, memastikan kesegaran tetap terjaga hingga sampai ke tangan Anda.",
    servicesHeading3: "Kopi Berkualitas",
    servicesText3: "Diracik dari biji kopi pilihan dan diproses dengan penuh perhatian, menghadirkan cita rasa yang halus di setiap cangkir.",

    // Book
    bookHeading: "Belanja Sekarang",
    bookText: "Nikmati kopi panas dan es kopi dengan cita rasa khas dari Djav Coffee. Pesan online dan rasakan pengalaman yang berkesan!",
    bookShop: "Lihat Produk",
    bookBlog: "Baca Artikel",

    // Intro
    introTelp: "Hubungi kami untuk informasi lebih lanjut",
    introAddress: "Kec. Pulosari Kabupaten Pemalang Jawa Tengah Indonesia",
    introTime: "Buka Setiap Hari",

    //StoryCoffee
    storyHeading: "Biji Kopi",
    storyText: "Biji kopi dari lereng Gunung Slamet yang subur. Arabika: lembut dengan keasaman seimbang. Robusta: kuat, pahit khas, body tebal. Arabica Liberty: aroma floral lembut dengan sentuhan manis alami.",

    // Product
    ourProduct: "Produk Pilihan",
    ourProdText: "Nikmati kopi asli dari Gunung slamet dengan rasa murni dan aroma alami.",

    // Testi
    testiHeading: "Kata Pelanggan",
    testi: "Jauh di balik lereng Gunung Slamet, di tengah alam yang tenang dan subur, biji kopi pilihan kami tumbuh, membawa aroma yang menenangkan dan cita rasa autentik di setiap tegukan.",

    // Artikel
    artikelHeading: "Artikel Terbaru",
    artikelText: "Baca artikel menarik seputar kopi, tips brewing, dan cerita di balik setiap cangkir kopi yang kami sajikan.",
    artikelView: "Lihat Semua Artikel",

    // Footer Brand
    brandName: "Djav Coffee",
    brandDesc: "Kedai kopi premium dengan kualitas terbaik. Kami menyajikan kopi pilihan dari berbagai daerah di Indonesia dengan cita rasa yang istimewa.",

    // Jam Buka
    weekdaysHours: "Senin - Jumat: 08:00 - 22:00",
    weekendHours: "Sabtu - Minggu: 09:00 - 23:00",
    holidayHours: "Libur Nasional: 10:00 - 20:00", 

    // Hubungi Kami
    contactUs: "Hubungi Kami",
    address: "Jurangmangu Kec. Pulosari Kabupaten Pemalang Jawa Tengah Indonesia",
    phone: "+62 819-5701-2519",
    email: "info@djavcoffee.com",

     // Contact Section
     contactHeading: "Informasi Kontak",
     addressLabel: "Alamat:",
     addressText: "Jurangmangu Kec. Pulosari Kabupaten Pemalang Jawa Tengah Indonesia",
     phoneLabel: "Telepon:",
     phoneText: "+62 819-5701-2519",
     emailLabel: "Email:",
     emailText: "info@djavcoffee.com",
     websiteLabel: "Website:",
     websiteText: "yoursite.com",
     namePlaceholder: "Nama Anda",
     emailPlaceholder: "Email Anda",
     subjectPlaceholder: "Subjek",
     messagePlaceholder: "Pesan",
     sendButton: "Kirim Pesan"
  },
  en: {
    // Navbar
    home: "Home",
    menu: "Menu",
    services: "Services",
    blog: "Blog",
    about: "About",
    shop: "Shop",
    contact: "Contact",
    cart: "Cart",
    checkout: "Checkout",
    singleProduct: "Single Product",
    
    // Slider
    welcome: "Welcome",
    slider1Title: "The Best Coffee Testing Experience",
    slider1Desc: "Selected coffee beans from the slopes of Mount Slamet, delivering rich flavor with an authentic aroma.",
    slider2Title: "Amazing Taste & Beautiful Place",
    slider2Desc: "Selected coffee beans from the slopes of Mount Slamet, delivering rich flavor with an authentic aroma.",
    slider3Title: "Creamy Hot and Ready to Serve",
    slider3Desc: "Selected coffee beans from the slopes of Mount Slamet, delivering rich flavor with an authentic aroma.",
    orderNow: "Order Now",
    viewMenu: "View Menu",
    
    // Info Section
    phoneTitle: "Phone",
    phoneDesc: "Contact us for reservations and more information.",
    addressTitle: "Address",
    addressDesc: "123 Example St, Jakarta, Indonesia",
    openHours: "Open Monday-Friday",
    openHoursDesc: "08:00 AM - 09:00 PM",
    
    // Book Table
    bookTable: "Book a Table",
    firstName: "First Name",
    lastName: "Last Name",
    date: "Date",
    time: "Time",
    phone: "Phone",
    message: "Message",
    appointment: "Make an Appointment",
    
    // About
    discover: "Discover",
    ourStory: "Our Story",
    about_story_1: "Djav Coffee was built with a vision to serve high-quality coffee while creating a comfortable space for coffee lovers. Rooted on the slopes of Mount Slamet, in Jurangmangu Village, we grow alongside nature and local farmers who preserve quality from the very beginning.",
    about_story_2: "From an altitude of 1,200 meters above sea level, our finest coffee beans are carefully harvested, naturally processed, and roasted by local hands that understand the character of each bean. The result is a cup of coffee with an elegant bitterness, soft floral notes, and a natural sweetness that lingers warmly in every sip.",
    ourMenu: "Our Menu",
    menu_desc: "We serve a variety of premium coffee, delicious food, and fresh beverages. Each menu is made with high-quality ingredients and exceptional taste for your satisfaction.",
    viewFullMenu: "View Full Menu",
    
    // Common
    readMore: "Read More",
    learnMore: "Learn More",
    addToCart: "Add to Cart",
    buyNow: "Buy Now",
    search: "Search",
    submit: "Submit",
    send: "Send",
    name: "Name",
    email: "Email",
    subject: "Subject",
    
    // Counter
    counter_products: "Total Products",
    counter_posts: "Total Posts",
    counter_orders: "Total Orders",
    counter_revenue: "Total Revenue",
    
    // Footer
    aboutUs: "About Us",
    ourServices: "Our Services",
    recentPosts: "Recent Posts",
    contactInfo: "Contact Info",
    followUs: "Follow Us",
    
    // Menu Page
    ourMenu: "Our Menu",
    breakfast: "Breakfast",
    lunch: "Lunch",
    dinner: "Dinner",
    drinks: "Drinks",
    desserts: "Desserts",
    
    // Shop
    products: "Products",
    price: "Price",
    quantity: "Quantity",
    total: "Total",
    subtotal: "Subtotal",
    discount: "Discount",
    
    // About
    ourStory: "Our Story",
    ourTeam: "Our Team",
    
    // Contact
    getInTouch: "Get in Touch",
    location: "Location",
    
    // Blog
    latestNews: "Latest News",
    categories: "Categories",
    tags: "Tags",
    comments: "Comments",
    leaveComment: "Leave a Comment",

    // Services
    servicesHeading1: "Easy to Order",
    servicesText1: "Ordering your favorite coffee is simple and seamless, designed to make every step feel effortless.",
    servicesHeading2: "Fastest Delivery",
    servicesText2: "We ensure your coffee arrives quickly and safely, so you can enjoy its freshness without the wait.",
    servicesHeading3: "Quality Coffee",
    servicesText3: "Crafted from carefully selected beans and handled with care, our coffee delivers a refined taste in every cup.",

    // Book
    bookHeading: "Shop Now",
    bookText: "Enjoy hot coffee and iced coffee with the distinctive flavor of Djav Coffee. Order online and enjoy a memorable experience!",
    bookShop: "View Products",
    bookBlog: "Read Articles",

    // Introduction
    introTelp: "Call us for more information",
    introAddress: "Pulosari District, Pemalang Regency, Central Java, Indonesia",
    introTime: "Open Every Day",

    //StoryCoffee
    storyHeading: "Coffee Beans",
    storyText: "Coffee beans from the fertile slopes of Mount Slamet. Arabica: smooth with balanced acidity. Robusta: strong, distinctive bitterness, full body. Arabica Liberty: soft floral aroma with a hint of natural sweetness.",

    // Product
    ourProduct: "Featured Product",
    ourProdText: "Enjoy authentic coffee from Mount Slamet with its pure taste and natural aroma.",


    // Testimonial
    testiHeading: "Customers Says",
    testi: "Far behind the slopes of Mount Slamet, in the midst of peaceful and fertile nature, our selected coffee beans grow, bringing a soothing aroma and authentic taste in every sip.",

    // Article
    artikelHeading: "Latest Articles",
    artikelText: "Read interesting articles about coffee, brewing tips, and the stories behind every cup of coffee we serve.",
    artikelView: "See All Articles",

    // Brand Footer
    brandName: "Djav Coffee",
    brandDesc: "A premium coffee shop offering the highest quality. We serve a selection of coffees from various regions in Indonesia with exceptional flavors.",

    // Opening Hours
    weekdaysHours: "Monday - Friday: 8:00 AM - 10:00 PM",
    weekendHours: "Saturday - Sunday: 9:00 AM - 11:00 PM",
    holidayHours: "National Holidays: 10:00 AM - 8:00 PM", 

    // Contact Us
    contactUs: "Contact Us",
    address: "Jurangmangu, Pulosari District, Pemalang Regency, Central Java, Indonesia",
    phone: "+62 819-5701-2519",
    email: "info@djavcoffee.com",

    // Contact Section
    contactHeading: "Contact Information",
    addressLabel: "Address:",
    addressText: "Jurangmangu, Pulosari, Pemalang Regency, Central Java, Indonesia",
    phoneLabel: "Phone:",
    phoneText: "+62 819-5701-2519",
    emailLabel: "Email:",
    emailText: "info@djavcoffee.com",
    websiteLabel: "Website:",
    websiteText: "yoursite.com",
    namePlaceholder: "Your Name",
    emailPlaceholder: "Your Email",
    subjectPlaceholder: "Subject",
    messagePlaceholder: "Message",
    sendButton: "Send Message"
  }
};

// Get current language from localStorage or default to 'id'
let currentLang = localStorage.getItem('language') || 'id';

// Function to change language
function changeLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('language', lang);
  updateContent();
  updateActiveButton();
}

// Function to update content
function updateContent() {
  const t = translations[currentLang];
  
  // Update all elements with data-lang attribute
  document.querySelectorAll('[data-lang]').forEach(el => {
    const key = el.getAttribute('data-lang');
    if (t[key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
        el.placeholder = t[key];
      } else {
        el.textContent = t[key];
      }
    }
  });
  
  // Update HTML lang attribute
  document.documentElement.lang = currentLang;
}

// Function to update active button
function updateActiveButton() {
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelector(`[data-lang-btn="${currentLang}"]`)?.classList.add('active');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  updateContent();
  updateActiveButton();
});
