var validation = {
  name: false,
  email: false,
  password: false
};

var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateName() {
  var nameInput = document.getElementById('name');
  var nameError = document.getElementById('nameError');
  var value = nameInput.value.trim();
  if (value === '') {
    nameError.innerHTML = 'Name is required';
    nameInput.className = 'error';
    validation.name = false;
    return false;
  }
  nameError.innerHTML = '';
  nameInput.className = 'valid';
  validation.name = true;
  return true;
}

function validateEmail() {
  var emailInput = document.getElementById('email');
  var emailError = document.getElementById('emailError');
  var value = emailInput.value.trim();
  if (value === '') {
    emailError.innerHTML = 'Email is required';
    emailInput.className = 'error';
    validation.email = false;
    return false;
  }
  if (!emailRegex.test(value)) {
    emailError.innerHTML = 'Please enter a valid email address';
    emailInput.className = 'error';
    validation.email = false;
    return false;
  }
  emailError.innerHTML = '';
  emailInput.className = 'valid';
  validation.email = true;
  return true;
}

function validatePassword() {
  var passwordInput = document.getElementById('password');
  var passwordError = document.getElementById('passwordError');
  var value = passwordInput.value;
  if (value.length < 6) {
    passwordError.innerHTML = 'Password must be at least 6 characters';
    passwordInput.className = 'error';
    validation.password = false;
    return false;
  }
  passwordError.innerHTML = '';
  passwordInput.className = 'valid';
  validation.password = true;
  return true;
}

function updateSubmitButton() {
  var submitBtn = document.getElementById('submitBtn');
  var allValid = validation.name && validation.email && validation.password;
  submitBtn.disabled = !allValid;
}

function handleSubmit(e) {
  e.preventDefault();
  var nameValid = validateName();
  var emailValid = validateEmail();
  var passwordValid = validatePassword();
  updateSubmitButton();

  if (nameValid && emailValid && passwordValid) {
    var nameInput = document.getElementById('name');
    var form = document.getElementById('registrationForm');
    alert('Registration successful! Welcome, ' + nameInput.value.trim() + '.');
    form.reset();
    document.getElementById('name').className = '';
    document.getElementById('email').className = '';
    document.getElementById('password').className = '';
    document.getElementById('nameError').innerHTML = '';
    document.getElementById('emailError').innerHTML = '';
    document.getElementById('passwordError').innerHTML = '';
    validation.name = false;
    validation.email = false;
    validation.password = false;
    updateSubmitButton();
  }
  return false;
}
