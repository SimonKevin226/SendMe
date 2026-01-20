// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Check which page we're on and initialize accordingly
    const currentPage = window.location.pathname.split('/').pop();
    
    if (currentPage === 'register.html' || currentPage === '') {
        initRegisterPage();
    }
    
    if (currentPage === 'login.html') {
        initLoginPage();
    }
    
    if (currentPage === 'dashboard.html') {
        initDashboard();
        checkAuth(); // Make sure user is logged in
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Registration Page Functions
function initRegisterPage() {
    const registerForm = document.getElementById('registerForm');
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const fullName = document.getElementById('fullName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const address = document.getElementById('address').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const terms = document.getElementById('terms').checked;
            
            // Validation
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            if (password.length < 8) {
                alert('Password must be at least 8 characters long!');
                return;
            }
            
            if (!terms) {
                alert('Please agree to the Terms and Conditions!');
                return;
            }
            
            // Create user object
            const user = {
                fullName: fullName,
                email: email,
                phone: phone,
                address: address,
                password: password, // In real app, NEVER store plain passwords!
                verified: true, // Simulating verified account
                registeredDate: new Date().toISOString()
            };
            
            // Store user data (simulated - in real app, send to server)
            localStorage.setItem('currentUser', JSON.stringify(user));
            localStorage.setItem('isLoggedIn', 'true');
            
            // Success message
            alert('Registration successful! Welcome to SendME!');
            
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        });
    }
}

// Login Page Functions
function initLoginPage() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            
            // Get stored user (simulated - in real app, verify with server)
            const storedUser = JSON.parse(localStorage.getItem('currentUser'));
            
            // Validate credentials
            if (!storedUser) {
                alert('No account found. Please register first!');
                return;
            }
            
            if (storedUser.email === email && storedUser.password === password) {
                // Login successful
                localStorage.setItem('isLoggedIn', 'true');
                alert('Login successful! Welcome back!');
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid email or password!');
            }
        });
    }
}

// Dashboard Functions
function initDashboard() {
    // Display user name
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (user) {
        const userName = document.getElementById('userName');
        if (userName) {
            userName.textContent = user.fullName;
        }
    }
    
    // New Delivery Button
    const newDeliveryBtn = document.getElementById('newDeliveryBtn');
    const deliveryFormSection = document.getElementById('deliveryFormSection');
    const cancelFormBtn = document.getElementById('cancelFormBtn');
    
    if (newDeliveryBtn) {
        newDeliveryBtn.addEventListener('click', function() {
            deliveryFormSection.style.display = 'block';
            deliveryFormSection.scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    if (cancelFormBtn) {
        cancelFormBtn.addEventListener('click', function() {
            deliveryFormSection.style.display = 'none';
            document.getElementById('deliveryForm').reset();
        });
    }
    
    // Delivery Form Submission
    const deliveryForm = document.getElementById('deliveryForm');
    if (deliveryForm) {
        deliveryForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const pickupAddress = document.getElementById('pickupAddress').value;
            const deliveryAddress = document.getElementById('deliveryAddress').value;
            const parcelSize = document.getElementById('parcelSize').value;
            const deliveryTime = document.getElementById('deliveryTime').value;
            const parcelDescription = document.getElementById('parcelDescription').value;
            const recipientPhone = document.getElementById('recipientPhone').value;
            
            // Create delivery object
            const delivery = {
                id: 'DEL' + Date.now(),
                pickupAddress: pickupAddress,
                deliveryAddress: deliveryAddress,
                parcelSize: parcelSize,
                deliveryTime: deliveryTime,
                parcelDescription: parcelDescription,
                recipientPhone: recipientPhone,
                status: 'Pending Pickup',
                createdDate: new Date().toISOString(),
                estimatedPrice: calculatePrice(parcelSize, deliveryTime)
            };
            
            // Store delivery (simulated)
            let deliveries = JSON.parse(localStorage.getItem('deliveries')) || [];
            deliveries.push(delivery);
            localStorage.setItem('deliveries', JSON.stringify(deliveries));
            
            // Success message
            alert('Delivery request submitted successfully!\n\nDelivery ID: ' + delivery.id + '\nEstimated Price: R ' + delivery.estimatedPrice);
            
            // Reset form and hide
            deliveryForm.reset();
            deliveryFormSection.style.display = 'none';
            
            // Reload page to show new delivery
            location.reload();
        });
        
        // Price estimation on form changes
        const sizeSelect = document.getElementById('parcelSize');
        const timeSelect = document.getElementById('deliveryTime');
        const priceEstimate = document.getElementById('priceEstimate');
        
        function updatePrice() {
            const size = sizeSelect.value;
            const time = timeSelect.value;
            
            if (size && time) {
                const price = calculatePrice(size, time);
                priceEstimate.textContent = 'R ' + price.toFixed(2);
            }
        }
        
        sizeSelect.addEventListener('change', updatePrice);
        timeSelect.addEventListener('change', updatePrice);
    }
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Are you sure you want to logout?')) {
                localStorage.removeItem('isLoggedIn');
                alert('You have been logged out successfully!');
                window.location.href = 'index.html';
            }
        });
    }
}

// Check if user is authenticated
function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    if (!isLoggedIn || isLoggedIn !== 'true') {
        alert('Please login to access the dashboard!');
        window.location.href = 'login.html';
    }
}

// Calculate delivery price
function calculatePrice(size, time) {
    let basePrice = 0;
    
    // Price based on size
    switch(size) {
        case 'small':
            basePrice = 35;
            break;
        case 'medium':
            basePrice = 65;
            break;
        case 'large':
            basePrice = 95;
            break;
        default:
            basePrice = 0;
    }
    
    // Price multiplier based on delivery time
    let multiplier = 1;
    switch(time) {
        case 'standard':
            multiplier = 1;
            break;
        case 'express':
            multiplier = 1.5;
            break;
        case 'urgent':
            multiplier = 2.5;
            break;
    }
    
    return basePrice * multiplier;
}

// Helper function to format date
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-ZA', options);
}