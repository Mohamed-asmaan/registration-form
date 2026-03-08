const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submitBtn');
const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

// Validation state
const validation = {
  name: false,
  email: false,
  password: false
};

// Email regex pattern
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateName() {
  const value = nameInput.value.trim();
  if (value === '') {
    nameError.textContent = 'Name is required';
    nameInput.classList.add('error');
    nameInput.classList.remove('valid');
    validation.name = false;
    return false;
  }
  nameError.textContent = '';
  nameInput.classList.remove('error');
  nameInput.classList.add('valid');
  validation.name = true;
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (value === '') {
    emailError.textContent = 'Email is required';
    emailInput.classList.add('error');
    emailInput.classList.remove('valid');
    validation.email = false;
    return false;
  }
  if (!emailRegex.test(value)) {
    emailError.textContent = 'Please enter a valid email address';
    emailInput.classList.add('error');
    emailInput.classList.remove('valid');
    validation.email = false;
    return false;
  }
  emailError.textContent = '';
  emailInput.classList.remove('error');
  emailInput.classList.add('valid');
  validation.email = true;
  return true;
}

function validatePassword() {
  const value = passwordInput.value;
  if (value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters';
    passwordInput.classList.add('error');
    passwordInput.classList.remove('valid');
    validation.password = false;
    return false;
  }
  passwordError.textContent = '';
  passwordInput.classList.remove('error');
  passwordInput.classList.add('valid');
  validation.password = true;
  return true;
}

function updateSubmitButton() {
  const allValid = validation.name && validation.email && validation.password;
  submitBtn.disabled = !allValid;
}

// Real-time validation on input
nameInput.addEventListener('input', function() {
  validateName();
  updateSubmitButton();
});

nameInput.addEventListener('blur', validateName);

emailInput.addEventListener('input', function() {
  validateEmail();
  updateSubmitButton();
});

emailInput.addEventListener('blur', validateEmail);

passwordInput.addEventListener('input', function() {
  validatePassword();
  updateSubmitButton();
});

passwordInput.addEventListener('blur', validatePassword);

// Form submit handler
form.addEventListener('submit', function(e) {
  e.preventDefault();

  const nameValid = validateName();
  const emailValid = validateEmail();
  const passwordValid = validatePassword();
  updateSubmitButton();

  if (nameValid && emailValid && passwordValid) {
    alert('Registration successful! Welcome, ' + nameInput.value.trim() + '.');
    form.reset();
    nameInput.classList.remove('valid');
    emailInput.classList.remove('valid');
    passwordInput.classList.remove('valid');
    validation.name = false;
    validation.email = false;
    validation.password = false;
    updateSubmitButton();
  }
});
