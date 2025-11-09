let selectedPayment = null;

function selectPayment(method) {
    selectedPayment = method;
    

    document.querySelectorAll('.option').forEach(option => {
        option.classList.remove('selected');
    });
    
    const selectedOption = document.querySelector(`.${method}`);
    selectedOption.classList.add('selected');
}

function generateReceipt() {
    const item = document.getElementById('item').value;
    const amount = parseFloat(document.getElementById('amount').value);
    
    if (!item || isNaN(amount) || amount <= 0 || !selectedPayment) {
        alert('Please fill in all fields and select a payment method.');
        return;
    }
    
    const paymentMethod = selectedPayment === 'cash' ? 'Cash' : 'Cashless (Card)';
    const date = new Date().toLocaleDateString();
    

    const receiptContent = document.getElementById('receipt-content');
    receiptContent.innerHTML = `
        <p><strong>Item:</strong> ${item}</p>
        <p><strong>Amount:</strong> $${amount.toFixed(2)}</p>
        <p><strong>Payment Method:</strong> ${paymentMethod}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Thank you for your purchase!</strong></p>
    `;
    
    document.getElementById('receipt').style.display = 'block';
}