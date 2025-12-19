// Signup Page JavaScript

// DOM Elements
const signupForm = document.getElementById('signupForm');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const togglePasswordBtn = document.getElementById('togglePassword');
const toggleConfirmPasswordBtn = document.getElementById('toggleConfirmPassword');
const successMessage = document.getElementById('successMessage');
const closeMessageBtn = document.getElementById('closeMessage');
const socialButtons = document.querySelectorAll('.social-btn');
const currentYearSpan = document.getElementById('currentYear');

// Set current year in footer
function setCurrentYear() {
    const currentYear = new Date().getFullYear();
    if (currentYearSpan) {
        currentYearSpan.textContent = currentYear;
    }
}

// Toggle password visibility
function togglePasswordVisibility(input, button) {
    const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
    input.setAttribute('type', type);
    
    // Toggle icon
    const icon = button.querySelector('i');
    if (type === 'text') {
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Form validation functions
function showError(inputId, errorId, message) {
    const errorElement = document.getElementById(errorId);
    const inputElement = document.getElementById(inputId);
    
    errorElement.textContent = message;
    errorElement.classList.add('show');
    inputElement.classList.add('error');
    inputElement.classList.remove('success');
}

function clearError(inputId, errorId) {
    const errorElement = document.getElementById(errorId);
    const inputElement = document.getElementById(inputId);
    
    errorElement.classList.remove('show');
    inputElement.classList.remove('error');
    inputElement.classList.add('success');
}

function validateFullName() {
    const fullName = document.getElementById('fullName').value.trim();
    if (fullName.length < 2) {
        showError('fullName', 'fullNameError', 'Name must be at least 2 characters');
        return false;
    }
    clearError('fullName', 'fullNameError');
    return true;
}

function validateEmail() {
    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
        showError('email', 'emailError', 'Please enter a valid email address');
        return false;
    }
    clearError('email', 'emailError');
    return true;
}

function validatePhone() {
    const phone = document.getElementById('phone').value.trim();
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]+$/;
    
    if (!phoneRegex.test(phone) || phone.length < 8) {
        showError('phone', 'phoneError', 'Please enter a valid phone number');
        return false;
    }
    clearError('phone', 'phoneError');
    return true;
}

function validatePassword() {
    const password = passwordInput.value;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
    
    if (!passwordRegex.test(password)) {
        showError('password', 'passwordError', 'Password must be at least 8 characters with uppercase, lowercase, and a number');
        return false;
    }
    clearError('password', 'passwordError');
    return true;
}

function validateConfirmPassword() {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;
    
    if (password !== confirmPassword) {
        showError('confirmPassword', 'confirmPasswordError', 'Passwords do not match');
        return false;
    }
    clearError('confirmPassword', 'confirmPasswordError');
    return true;
}

// Real-time validation
function setupRealTimeValidation() {
    document.getElementById('fullName').addEventListener('blur', validateFullName);
    document.getElementById('email').addEventListener('blur', validateEmail);
    document.getElementById('phone').addEventListener('blur', validatePhone);
    document.getElementById('password').addEventListener('blur', validatePassword);
    document.getElementById('confirmPassword').addEventListener('blur', validateConfirmPassword);
    
    // Also validate on input for better UX
    document.getElementById('password').addEventListener('input', function() {
        if (confirmPasswordInput.value) {
            validateConfirmPassword();
        }
    });
}

// Form submission
function setupFormSubmission() {
    signupForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Run all validations
        const isFullNameValid = validateFullName();
        const isEmailValid = validateEmail();
        const isPhoneValid = validatePhone();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword();
        const isTermsChecked = document.getElementById('terms').checked;
        
        if (!isTermsChecked) {
            alert('Please agree to the Terms of Service and Privacy Policy');
            return;
        }
        
        // If all validations pass
        if (isFullNameValid && isEmailValid && isPhoneValid && isPasswordValid && isConfirmPasswordValid) {
            // Get form data
            const formData = {
                fullName: document.getElementById('fullName').value.trim(),
                email: document.getElementById('email').value.trim(),
                phone: document.getElementById('phone').value.trim(),
                timestamp: new Date().toISOString()
            };
            
            // Simulate form submission
            const submitBtn = signupForm.querySelector('.signup-btn');
            const originalText = submitBtn.innerHTML;
            
            // Show loading state
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Creating Account...';
            submitBtn.disabled = true;
            
            // Simulate API call (replace with actual API call)
            setTimeout(() => {
                // Save to localStorage (simulating backend)
                try {
                    localStorage.setItem('mrPrinceUser', JSON.stringify(formData));
                    
                    // Reset button
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                    // Show success message
                    successMessage.style.display = 'block';
                    
                    // Reset form
                    signupForm.reset();
                    
                    // Clear all success classes
                    document.querySelectorAll('.form-control.success').forEach(input => {
                        input.classList.remove('success');
                    });
                    
                    // Auto-hide success message after 5 seconds
                    setTimeout(() => {
                        if (successMessage.style.display === 'block') {
                            successMessage.style.display = 'none';
                        }
                    }, 5000);
                    
                    // Optional: Redirect to dashboard or home page after success
                    // setTimeout(() => {
                    //     window.location.href = 'index.html';
                    // }, 3000);
                    
                } catch (error) {
                    console.error('Error saving user data:', error);
                    alert('There was an error creating your account. Please try again.');
                    
                    // Reset button
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                }
            }, 1500);
        }
    });
}

// Social signup buttons
function setupSocialButtons() {
    socialButtons.forEach(button => {
        button.addEventListener('click', function() {
            let platform = '';
            if (this.classList.contains('google-btn')) platform = 'Google';
            else if (this.classList.contains('facebook-btn')) platform = 'Facebook';
            else if (this.classList.contains('twitter-btn')) platform = 'Twitter';
            
            // Show temporary message
            const originalText = this.innerHTML;
            this.innerHTML = `<i class="fab fa-${platform.toLowerCase()}"></i> Redirecting...`;
            this.disabled = true;
            
            // Simulate OAuth redirect
            setTimeout(() => {
                this.innerHTML = originalText;
                this.disabled = false;
                alert(`In a real application, this would redirect to ${platform} OAuth authentication.\n\nFor now, please use the form above to sign up.`);
            }, 1000);
        });
    });
}

// Close success message
function setupSuccessMessage() {
    closeMessageBtn.addEventListener('click', function() {
        successMessage.style.display = 'none';
    });
    
    // Auto-hide message when clicking outside
    document.addEventListener('click', function(event) {
        if (successMessage.style.display === 'block' && 
            !successMessage.contains(event.target) && 
            !event.target.closest('.signup-btn')) {
            successMessage.style.display = 'none';
        }
    });
}

// Password toggle functionality
function setupPasswordToggles() {
    togglePasswordBtn.addEventListener('click', function() {
        togglePasswordVisibility(passwordInput, this);
    });
    
    toggleConfirmPasswordBtn.addEventListener('click', function() {
        togglePasswordVisibility(confirmPasswordInput, this);
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize signup page functionality
    setCurrentYear();
    setupRealTimeValidation();
    setupFormSubmission();
    setupSocialButtons();
    setupSuccessMessage();
    setupPasswordToggles();
    
    // Check if there's a user already signed up
    try {
        const savedUser = localStorage.getItem('mrPrinceUser');
        if (savedUser) {
            console.log('Existing user found:', JSON.parse(savedUser));
        }
    } catch (error) {
        console.error('Error reading saved user:', error);
    }
});

// Handle window resize
window.addEventListener('resize', function() {
    // Adjust success message position for small screens
    if (window.innerWidth < 768) {
        successMessage.style.left = '20px';
        successMessage.style.right = '20px';
    } else {
        successMessage.style.left = '';
        successMessage.style.right = '20px';
    }
});