// Image preview handlers
document.getElementById('product-image').addEventListener('change', function(e) {
    handleImageUpload(e, 'product-image-preview');
});

document.getElementById('blog-image').addEventListener('change', function(e) {
    handleImageUpload(e, 'blog-image-preview');
});

function handleImageUpload(event, previewId) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (file.size > 2 * 1024 * 1024) {
        alert('File size must be less than 2MB');
        event.target.value = '';
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        // Compress image before storing
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            // Resize to max 800px width
            let width = img.width;
            let height = img.height;
            const maxWidth = 800;
            
            if (width > maxWidth) {
                height = (height * maxWidth) / width;
                width = maxWidth;
            }
            
            canvas.width = width;
            canvas.height = height;
            ctx.drawImage(img, 0, 0, width, height);
            
            // Convert to base64 with compression (0.7 quality)
            const compressedBase64 = canvas.toDataURL('image/jpeg', 0.7);
            
            const preview = document.getElementById(previewId);
            preview.src = compressedBase64;
            preview.style.display = 'block';
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// Admin Dashboard Functions
adminSystem.checkAuth();

// Navigation
document.querySelectorAll('.menu-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const section = this.dataset.section;
        
        document.querySelectorAll('.menu-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
        
        document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
        document.getElementById(section).classList.add('active');
        
        if (section === 'dashboard') loadDashboard();
        if (section === 'products') loadProducts();
        if (section === 'blog') loadBlogPosts();
        if (section === 'orders') loadOrders();
    });
});

function logout() {
    adminSystem.logout();
    window.location.href = 'admin-login.html';
}

// Dashboard
function loadDashboard() {
    const products = productManager.getAllProducts();
    const posts = blogManager.getAllPosts();
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const revenue = orders.reduce((sum, order) => sum + order.total, 0);
    
    document.getElementById('total-products').textContent = products.length;
    document.getElementById('total-posts').textContent = posts.length;
    document.getElementById('total-orders').textContent = orders.length;
    document.getElementById('total-revenue').textContent = formatCurrency(revenue);
}

// Products Management
function loadProducts() {
    const products = productManager.getAllProducts();
    const tbody = document.getElementById('products-table');
    
    tbody.innerHTML = products.map(p => `
        <tr>
            <td>${p.id}</td>
            <td><img src="${p.image}" style="width:50px;height:50px;object-fit:cover;border-radius:5px;"></td>
            <td>${p.name}</td>
            <td>${formatCurrency(p.price)}</td>
            <td>${p.category}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editProduct(${p.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteProduct(${p.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function showProductModal(id = null) {
    document.getElementById('product-modal').style.display = 'block';
    document.getElementById('product-form').reset();
    document.getElementById('product-image-preview').style.display = 'none';
    
    if (id) {
        const product = productManager.getProduct(id);
        document.getElementById('product-modal-title').textContent = 'Edit Product';
        document.getElementById('product-id').value = product.id;
        document.getElementById('product-name').value = product.name;
        document.getElementById('product-price').value = product.price;
        document.getElementById('product-category').value = product.category;
        document.getElementById('product-description').value = product.description || '';
        
        // Show existing image
        if (product.image) {
            document.getElementById('product-image-preview').src = product.image;
            document.getElementById('product-image-preview').style.display = 'block';
        }
    } else {
        document.getElementById('product-modal-title').textContent = 'Add Product';
    }
}

function closeProductModal() {
    document.getElementById('product-modal').style.display = 'none';
}

function editProduct(id) {
    showProductModal(id);
}

function deleteProduct(id) {
    if (confirm('Delete this product?')) {
        productManager.deleteProduct(id);
        loadProducts();
        loadDashboard();
    }
}

document.getElementById('product-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const id = document.getElementById('product-id').value;
    const imageInput = document.getElementById('product-image');
    const imagePreview = document.getElementById('product-image-preview');
    
    // Get image (either new upload or existing)
    let imageData = imagePreview.src;
    
    // If editing and no new file selected, keep existing image
    if (id && !imageInput.files[0]) {
        const existingProduct = productManager.getProduct(parseInt(id));
        imageData = existingProduct.image;
    }
    
    const product = {
        name: document.getElementById('product-name').value,
        price: parseFloat(document.getElementById('product-price').value),
        category: document.getElementById('product-category').value,
        image: imageData,
        description: document.getElementById('product-description').value
    };
    
    if (id) {
        productManager.updateProduct(parseInt(id), product);
    } else {
        productManager.addProduct(product);
    }
    
    closeProductModal();
    loadProducts();
    loadDashboard();
    alert('Product saved!');
});

// Blog Management
function loadBlogPosts() {
    const posts = blogManager.getAllPosts();
    const tbody = document.getElementById('blog-table');
    
    tbody.innerHTML = posts.map(p => `
        <tr>
            <td>${p.id}</td>
            <td>${p.title}</td>
            <td>${p.author}</td>
            <td>${new Date(p.date).toLocaleDateString('id-ID')}</td>
            <td>${p.category}</td>
            <td>
                <button class="btn btn-sm btn-warning" onclick="editBlogPost(${p.id})">Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteBlogPost(${p.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

function showBlogModal(id = null) {
    document.getElementById('blog-modal').style.display = 'block';
    document.getElementById('blog-form').reset();
    document.getElementById('blog-image-preview').style.display = 'none';
    
    if (id) {
        const post = blogManager.getPost(id);
        document.getElementById('blog-modal-title').textContent = 'Edit Blog Post';
        document.getElementById('blog-id').value = post.id;
        document.getElementById('blog-title').value = post.title;
        document.getElementById('blog-excerpt').value = post.excerpt;
        document.getElementById('blog-content').value = post.content;
        document.getElementById('blog-category').value = post.category;
        document.getElementById('blog-tags').value = post.tags.join(', ');
        document.getElementById('blog-author').value = post.author;
        
        // Show existing image
        if (post.image) {
            document.getElementById('blog-image-preview').src = post.image;
            document.getElementById('blog-image-preview').style.display = 'block';
        }
    } else {
        document.getElementById('blog-modal-title').textContent = 'Add Blog Post';
    }
}

function closeBlogModal() {
    document.getElementById('blog-modal').style.display = 'none';
}

function editBlogPost(id) {
    showBlogModal(id);
}

function deleteBlogPost(id) {
    if (confirm('Delete this blog post?')) {
        blogManager.deletePost(id);
        loadBlogPosts();
        loadDashboard();
    }
}

document.getElementById('blog-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const id = document.getElementById('blog-id').value;
    const imageInput = document.getElementById('blog-image');
    const imagePreview = document.getElementById('blog-image-preview');
    
    // Get image (either new upload or existing)
    let imageData = imagePreview.src;
    
    // If editing and no new file selected, keep existing image
    if (id && !imageInput.files[0]) {
        const existingPost = blogManager.getPost(parseInt(id));
        imageData = existingPost.image;
    }
    
    const post = {
        title: document.getElementById('blog-title').value,
        excerpt: document.getElementById('blog-excerpt').value,
        content: document.getElementById('blog-content').value,
        category: document.getElementById('blog-category').value,
        tags: document.getElementById('blog-tags').value.split(',').map(t => t.trim()),
        image: imageData,
        author: document.getElementById('blog-author').value
    };
    
    if (id) {
        blogManager.updatePost(parseInt(id), post);
    } else {
        blogManager.addPost(post);
    }
    
    closeBlogModal();
    loadBlogPosts();
    loadDashboard();
    alert('Blog post saved!');
});

// Orders Management
function loadOrders() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const tbody = document.getElementById('orders-table');
    
    tbody.innerHTML = orders.map(o => `
        <tr>
            <td>${o.orderNumber}</td>
            <td>${o.customer.name}</td>
            <td>${o.date}</td>
            <td>${formatCurrency(o.total)}</td>
            <td><span class="badge badge-success">${o.status}</span></td>
            <td>
                <button class="btn btn-sm btn-info" onclick="viewOrder('${o.orderNumber}')">View</button>
            </td>
        </tr>
    `).join('');
}

function viewOrder(orderNumber) {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const order = orders.find(o => o.orderNumber === orderNumber);
    
    if (order) {
        let details = `Order: ${order.orderNumber}\n`;
        details += `Customer: ${order.customer.name}\n`;
        details += `Email: ${order.customer.email}\n`;
        details += `Phone: ${order.customer.phone}\n\n`;
        details += `Items:\n`;
        order.items.forEach(item => {
            details += `- ${item.name} x${item.quantity} = ${formatCurrency(item.price * item.quantity)}\n`;
        });
        details += `\nTotal: ${formatCurrency(order.total)}`;
        alert(details);
    }
}

function formatCurrency(amount) {
    return 'Rp ' + amount.toLocaleString('id-ID');
}

// Initialize
loadDashboard();
