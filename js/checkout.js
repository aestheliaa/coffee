// Checkout & Payment System
class CheckoutSystem {
    constructor() {
        this.cart = new ShoppingCart();
        this.orderNumber = this.generateOrderNumber();
    }

    generateOrderNumber() {
        const date = new Date();
        const timestamp = date.getTime();
        return 'ORD-' + timestamp;
    }

    processCheckout(customerData) {
        if (this.cart.items.length === 0) {
            alert('Keranjang kosong!');
            return false;
        }

        const order = {
            orderNumber: this.orderNumber,
            date: new Date().toLocaleString('id-ID'),
            customer: customerData,
            items: this.cart.items,
            subtotal: this.cart.getTotal(),
            tax: this.cart.getTotal() * 0.1,
            total: this.cart.getTotal() * 1.1,
            status: 'completed'
        };

        // Save order to localStorage
        this.saveOrder(order);
        
        // Generate receipt
        this.generateReceipt(order);
        
        // Clear cart
        this.cart.clear();
        
        return order;
    }

    saveOrder(order) {
        let orders = localStorage.getItem('orders');
        orders = orders ? JSON.parse(orders) : [];
        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
    }

    generateReceipt(order) {
        let receipt = `
╔════════════════════════════════════════════════════════════╗
║                      DJAV COFFEE                           ║
║                  Kedai Kopi Terbaik                        ║
╚════════════════════════════════════════════════════════════╝

Order Number: ${order.orderNumber}
Date: ${order.date}

CUSTOMER INFORMATION:
Name    : ${order.customer.name}
Email   : ${order.customer.email}
Phone   : ${order.customer.phone}
Address : ${order.customer.address}

────────────────────────────────────────────────────────────
ITEMS:
────────────────────────────────────────────────────────────
`;

        order.items.forEach(item => {
            const itemTotal = item.price * item.quantity;
            receipt += `${item.name}\n`;
            receipt += `  ${item.quantity} x ${formatCurrency(item.price)} = ${formatCurrency(itemTotal)}\n\n`;
        });

        receipt += `────────────────────────────────────────────────────────────
Subtotal    : ${formatCurrency(order.subtotal)}
Tax (10%)   : ${formatCurrency(order.tax)}
────────────────────────────────────────────────────────────
TOTAL       : ${formatCurrency(order.total)}
────────────────────────────────────────────────────────────

Payment Method: ${order.customer.paymentMethod || 'Cash'}
Status: ${order.status.toUpperCase()}

Thank you for your order!
Visit us again at Djav Coffee

════════════════════════════════════════════════════════════
`;

        // Save receipt as text
        this.downloadReceipt(receipt, order.orderNumber);
        
        // Show receipt in modal
        this.showReceiptModal(receipt);
    }

    downloadReceipt(receipt, orderNumber) {
        const blob = new Blob([receipt], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `receipt-${orderNumber}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
    }

    showReceiptModal(receipt) {
        const modal = document.createElement('div');
        modal.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);z-index:10000;display:flex;align-items:center;justify-content:center;';
        
        const content = document.createElement('div');
        content.style.cssText = 'background:#fff;padding:30px;border-radius:10px;max-width:600px;max-height:80vh;overflow:auto;';
        
        const pre = document.createElement('pre');
        pre.style.cssText = 'font-family:monospace;font-size:12px;white-space:pre-wrap;color:#333;';
        pre.textContent = receipt;
        
        const closeBtn = document.createElement('button');
        closeBtn.textContent = 'Tutup';
        closeBtn.style.cssText = 'background:#c49b63;color:#fff;border:none;padding:10px 30px;border-radius:5px;cursor:pointer;margin-top:20px;width:100%;';
        closeBtn.onclick = () => modal.remove();
        
        content.appendChild(pre);
        content.appendChild(closeBtn);
        modal.appendChild(content);
        document.body.appendChild(modal);
    }

    getAllOrders() {
        const orders = localStorage.getItem('orders');
        return orders ? JSON.parse(orders) : [];
    }
}

const checkoutSystem = new CheckoutSystem();
