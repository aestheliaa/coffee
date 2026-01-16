// Admin Authentication & Data Management
class AdminSystem {
    constructor() {
        this.adminUser = { username: 'admin', password: 'admin123' };
        this.isLoggedIn = localStorage.getItem('adminLoggedIn') === 'true';
    }

    login(username, password) {
        if (username === this.adminUser.username && password === this.adminUser.password) {
            localStorage.setItem('adminLoggedIn', 'true');
            this.isLoggedIn = true;
            return true;
        }
        return false;
    }

    logout() {
        localStorage.removeItem('adminLoggedIn');
        this.isLoggedIn = false;
    }

    checkAuth() {
        if (!this.isLoggedIn) {
            window.location.href = 'admin-login.html';
        }
    }
}

// Product Management
class ProductManager {
    constructor() {
        this.products = this.loadProducts();
    }

    loadProducts() {
        const products = localStorage.getItem('products');
        return products ? JSON.parse(products) : this.getDefaultProducts();
    }

    getDefaultProducts() {
        return [
            { id: 1, name: 'Espresso', price: 25000, image: 'images/esspresso.jpg', category: 'coffee', description: 'Kopi espresso klasik' },
            { id: 2, name: 'Cappuccino', price: 30000, image: 'images/caramell.jpg', category: 'coffee', description: 'Cappuccino dengan foam sempurna' },
            { id: 3, name: 'Latte', price: 32000, image: 'images/icelatte.jpg', category: 'coffee', description: 'Latte creamy' },
            { id: 4, name: 'Americano', price: 28000, image: 'images/amrcn.jpg', category: 'coffee', description: 'Americano bold' }
        ];
    }

    saveProducts() {
        localStorage.setItem('products', JSON.stringify(this.products));
    }

    addProduct(product) {
        const newId = this.products.length > 0 ? Math.max(...this.products.map(p => p.id)) + 1 : 1;
        product.id = newId;
        this.products.push(product);
        this.saveProducts();
        return product;
    }

    updateProduct(id, updatedProduct) {
        const index = this.products.findIndex(p => p.id === id);
        if (index !== -1) {
            this.products[index] = { ...this.products[index], ...updatedProduct };
            this.saveProducts();
            return true;
        }
        return false;
    }

    deleteProduct(id) {
        this.products = this.products.filter(p => p.id !== id);
        this.saveProducts();
    }

    getProduct(id) {
        return this.products.find(p => p.id === id);
    }

    getAllProducts() {
        return this.products;
    }
}

// Blog Management
class BlogManager {
    constructor() {
        this.posts = this.loadPosts();
    }

    loadPosts() {
        const posts = localStorage.getItem('blogPosts');
        return posts ? JSON.parse(posts) : this.getDefaultPosts();
    }

    getDefaultPosts() {
        return [
            {
                id: 1,
                title: 'Rahasia Membuat Kopi Espresso yang Sempurna',
                slug: 'rahasia-membuat-kopi-espresso-sempurna',
                content: 'Espresso adalah dasar dari banyak minuman kopi favorit kita. Untuk membuat espresso yang sempurna, Anda memerlukan biji kopi berkualitas tinggi, grinder yang baik, dan mesin espresso yang tepat. Pertama, pastikan biji kopi Anda fresh roasted, idealnya dalam 2-4 minggu setelah roasting. Grind size sangat penting - terlalu halus akan membuat ekstraksi terlalu lambat dan pahit, terlalu kasar akan membuat ekstraksi terlalu cepat dan asam. Gunakan 18-20 gram kopi untuk double shot. Tamp dengan tekanan konsisten sekitar 30 pounds. Waktu ekstraksi ideal adalah 25-30 detik untuk menghasilkan 2 oz espresso. Suhu air harus antara 90-96°C. Dengan latihan dan konsistensi, Anda akan bisa membuat espresso yang sempurna setiap saat!',
                excerpt: 'Pelajari teknik dan tips dari barista profesional untuk membuat espresso yang sempurna di rumah.',
                image: 'images/americano.jpg',
                author: 'Admin',
                date: '01-01-2026',
                category: 'Tutorial',
                tags: ['espresso', 'barista', 'coffee tips']
            },
            {
                id: 2,
                title: 'Perjalanan Biji Kopi dari Kebun hingga Cangkir Anda',
                slug: 'perjalanan-biji-kopi-dari-kebun',
                content: 'Setiap cangkir kopi memiliki cerita panjang yang dimulai dari kebun kopi di pegunungan. Petani kopi Indonesia bekerja keras merawat tanaman kopi, memanen cherry kopi yang sudah matang sempurna. Proses selanjutnya adalah processing - bisa dengan metode natural, washed, atau honey. Setelah diproses, biji kopi dijemur hingga mencapai kadar air yang tepat. Biji kopi green bean ini kemudian dikirim ke roaster. Di Djav Coffee, kami memilih biji kopi terbaik dari berbagai daerah di Indonesia seperti Aceh Gayo, Toraja, Bali Kintamani, dan Java. Proses roasting adalah seni yang memerlukan keahlian khusus untuk menghasilkan profil rasa yang optimal. Setelah roasting, biji kopi siap untuk digiling dan diseduh menjadi secangkir kopi yang nikmat. Setiap langkah dalam perjalanan ini mempengaruhi rasa akhir kopi Anda!',
                excerpt: 'Ikuti perjalanan menarik biji kopi dari petani di pegunungan hingga menjadi secangkir kopi nikmat di tangan Anda.',
                image: 'images/bg_1.jpg',
                author: 'Admin',
                date: '01-05-2026',
                category: 'Edukasi',
                tags: ['coffee journey', 'petani kopi', 'roasting']
            },
            {
                id: 3,
                title: '5 Metode Seduh Kopi yang Wajib Dicoba',
                slug: '5-metode-seduh-kopi-wajib-dicoba',
                content: 'Ada banyak cara untuk menyeduh kopi, masing-masing menghasilkan karakteristik rasa yang berbeda. 1. V60 Pour Over - Metode ini menghasilkan kopi yang clean dan bright, cocok untuk single origin coffee. 2. French Press - Menghasilkan body yang full dan tekstur yang kaya. 3. Aeropress - Versatile dan cepat, bisa menghasilkan berbagai profil rasa. 4. Moka Pot - Menghasilkan kopi yang strong mirip espresso. 5. Cold Brew - Proses ekstraksi dingin yang menghasilkan kopi smooth dengan acidity rendah. Setiap metode memerlukan grind size, rasio kopi-air, dan waktu seduh yang berbeda. Eksperimen dengan berbagai metode untuk menemukan favorit Anda!',
                excerpt: 'Dari V60 hingga French Press, temukan metode seduh kopi yang paling cocok untuk Anda.',
                image: 'images/machiato.jpg',
                author: 'Admin',
                date: '01-10-2026',
                category: 'Tutorial',
                tags: ['brewing methods', 'pour over', 'french press']
            },
            {
                id: 4,
                title: 'Kopi Indonesia: Kekayaan Rasa dari Sabang sampai Merauke',
                slug: 'kopi-indonesia-kekayaan-rasa',
                content: 'Indonesia memiliki kekayaan kopi yang luar biasa. Setiap daerah menghasilkan kopi dengan karakteristik unik. Aceh Gayo terkenal dengan body yang heavy dan earthy notes. Toraja memiliki kompleksitas rasa dengan hints of chocolate dan spices. Bali Kintamani menawarkan acidity yang bright dengan citrus notes. Java memiliki sejarah panjang dalam produksi kopi dengan profil rasa yang balanced. Sumatra Mandheling terkenal dengan body yang full dan low acidity. Papua Wamena menghasilkan kopi dengan sweetness alami yang tinggi. Di Djav Coffee, kami bangga menyajikan kopi-kopi terbaik dari berbagai daerah di Indonesia. Setiap origin memiliki cerita dan karakter rasanya sendiri yang patut untuk dieksplorasi!',
                excerpt: 'Indonesia adalah salah satu produsen kopi terbesar di dunia dengan keragaman rasa yang luar biasa.',
                image: 'images/photo_2026-01-16_08-16-51.jpg',
                author: 'Admin',
                date: '01-12-2026',
                category: 'Edukasi',
                tags: ['indonesian coffee', 'coffee origin', 'specialty coffee']
            },
            {
                id: 5,
                title: 'Latte Art untuk Pemula: Tips dan Trik',
                slug: 'latte-art-untuk-pemula',
                content: 'Latte art adalah seni menuang steamed milk ke dalam espresso untuk menciptakan pola yang indah. Untuk pemula, mulailah dengan menguasai dasar-dasar. Pertama, pastikan espresso Anda berkualitas baik dengan crema yang bagus. Kedua, steam milk hingga mencapai tekstur microfoam yang silky - tidak terlalu banyak bubble besar. Suhu ideal adalah 60-65°C. Untuk membuat heart pattern, tuang milk dari ketinggian sekitar 10cm untuk mencampur dengan espresso, lalu turunkan pitcher mendekati permukaan cup dan tuang dengan steady stream. Saat cup hampir penuh, angkat pitcher sambil menarik garis ke depan untuk membentuk heart. Latihan adalah kunci - jangan menyerah jika hasil pertama tidak sempurna. Dengan konsistensi dan kesabaran, Anda akan bisa membuat latte art yang indah!',
                excerpt: 'Belajar membuat latte art yang indah dengan panduan step-by-step untuk pemula.',
                image: 'images/bg_3.jpg',
                author: 'Admin',
                date: '01-14-2026',
                category: 'Tutorial',
                tags: ['latte art', 'barista skills', 'milk steaming']
            },
            {
                id: 6,
                title: 'Menu Baru: Seasonal Coffee Drinks untuk Musim Ini',
                slug: 'menu-baru-seasonal-coffee-drinks',
                content: 'Djav Coffee dengan bangga mempersembahkan menu seasonal terbaru! Kami menghadirkan Es Kopi Gula Aren - kombinasi sempurna antara espresso dengan gula aren asli yang memberikan sweetness alami dan caramel notes. Kopi Jahe Susu - minuman hangat yang cocok untuk cuaca dingin, kombinasi espresso dengan jahe segar dan susu. Affogato Kelapa Muda - twist Indonesia untuk dessert klasik Italia, vanilla ice cream dengan espresso shot dan topping kelapa muda. Kopi Pandan Latte - perpaduan unik antara aroma pandan dengan creamy latte. Semua menu seasonal ini menggunakan biji kopi pilihan dan bahan-bahan lokal berkualitas tinggi. Datang dan coba sekarang, hanya tersedia untuk waktu terbatas!',
                excerpt: 'Coba menu seasonal terbaru kami yang terinspirasi dari rasa-rasa lokal Indonesia.',
                image: 'images/menu-2.jpg',
                author: 'Admin',
                date: '01-16-2026',
                category: 'Menu',
                tags: ['seasonal menu', 'new drinks', 'indonesian flavors']
            }
        ];
    }


    savePosts() {
        localStorage.setItem('blogPosts', JSON.stringify(this.posts));
    }

    addPost(post) {
        const newId = this.posts.length > 0 ? Math.max(...this.posts.map(p => p.id)) + 1 : 1;
        post.id = newId;
        post.date = new Date().toISOString();
        post.slug = this.generateSlug(post.title);
        this.posts.unshift(post);
        this.savePosts();
        return post;
    }

    updatePost(id, updatedPost) {
        const index = this.posts.findIndex(p => p.id === id);
        if (index !== -1) {
            this.posts[index] = { ...this.posts[index], ...updatedPost };
            this.savePosts();
            return true;
        }
        return false;
    }

    deletePost(id) {
        this.posts = this.posts.filter(p => p.id !== id);
        this.savePosts();
    }

    getPost(id) {
        return this.posts.find(p => p.id === id);
    }

    getAllPosts() {
        return this.posts;
    }

    generateSlug(title) {
        return title.toLowerCase()
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-');
    }
}

const adminSystem = new AdminSystem();
const productManager = new ProductManager();
const blogManager = new BlogManager();
