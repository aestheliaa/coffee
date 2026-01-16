// Dynamic Counter System
function updateCounters() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const posts = JSON.parse(localStorage.getItem('blogPosts')) || [];
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    
    let totalRevenue = 0;
    orders.forEach(order => {
        totalRevenue += parseFloat(order.total) || 0;
    });

    document.getElementById('counter-products').setAttribute('data-number', products.length);
    document.getElementById('counter-posts').setAttribute('data-number', posts.length);
    document.getElementById('counter-orders').setAttribute('data-number', orders.length);
    document.getElementById('counter-revenue').setAttribute('data-number', Math.floor(totalRevenue));
}

// Load counters on page load
document.addEventListener('DOMContentLoaded', updateCounters);
