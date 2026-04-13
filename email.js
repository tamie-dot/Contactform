// Initialize EmailJS with your Public Key
// Replace 'YOUR_PUBLIC_KEY' with your actual EmailJS public key
emailjs.init("E370BVT0sulOeksjR");

const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const messageDiv = document.getElementById('form-message');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    // Show loading state
    submitBtn.disabled = true;
    submitBtn.classList.add('loading');
    messageDiv.className = 'message';
    messageDiv.style.display = 'none';

    // Send the form
    // Replace 'YOUR_SERVICE_ID' and 'YOUR_TEMPLATE_ID' with your actual IDs
    emailjs.sendForm('service_gnylzmt', 'template_1whipzk', this)
        .then(function(response) {
            // Success
            showMessage('Message sent successfully! We\'ll get back to you soon.', 'success');
            form.reset();
        }, function(error) {
            // Error
            showMessage('Oops! Something went wrong. Please try again later.', 'error');
            console.error('EmailJS Error:', error);
        })
        .finally(function() {
            // Reset button state
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        });
});

function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = 'message ' + type;
    
    // Auto-hide success message after 5 seconds
    if (type === 'success') {
        setTimeout(() => {
            messageDiv.style.display = 'none';
        }, 5000);
    }
}