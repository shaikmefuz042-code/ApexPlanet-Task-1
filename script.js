// ================= CONTACT FORM VALIDATION =================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    // Name validation
    const name = document.getElementById('name');
    const nameError = document.getElementById('nameError');
    if (name.value.trim() === '') {
      nameError.textContent = 'Name is required.';
      name.classList.add('invalid');
      isValid = false;
    } else {
      nameError.textContent = '';
      name.classList.remove('invalid');
    }

    // Email validation
    const email = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === '') {
      emailError.textContent = 'Email is required.';
      email.classList.add('invalid');
      isValid = false;
    } else if (!emailPattern.test(email.value.trim())) {
      emailError.textContent = 'Enter a valid email address.';
      email.classList.add('invalid');
      isValid = false;
    } else {
      emailError.textContent = '';
      email.classList.remove('invalid');
    }

    // Phone validation (optional field, validate only if filled)
    const phone = document.getElementById('phone');
    const phoneError = document.getElementById('phoneError');
    const phonePattern = /^[0-9]{10}$/;
    if (phone.value.trim() !== '' && !phonePattern.test(phone.value.trim())) {
      phoneError.textContent = 'Enter a valid 10-digit phone number.';
      phone.classList.add('invalid');
      isValid = false;
    } else {
      phoneError.textContent = '';
      phone.classList.remove('invalid');
    }

    // Message validation
    const message = document.getElementById('message');
    const messageError = document.getElementById('messageError');
    if (message.value.trim() === '') {
      messageError.textContent = 'Message cannot be empty.';
      message.classList.add('invalid');
      isValid = false;
    } else {
      messageError.textContent = '';
      message.classList.remove('invalid');
    }

    const successMsg = document.getElementById('successMsg');
    if (isValid) {
      successMsg.textContent = '✅ Form submitted successfully!';
      contactForm.reset();
    } else {
      successMsg.textContent = '';
    }
  });
}

// ================= DYNAMIC TO-DO LIST =================
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

if (addBtn) {
  addBtn.addEventListener('click', addTodo);
  todoInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') addTodo();
  });
}

function addTodo() {
  const taskText = todoInput.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = taskText;
  span.addEventListener('click', () => {
    li.classList.toggle('completed');
  });

  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Delete';
  removeBtn.classList.add('remove-btn');
  removeBtn.addEventListener('click', () => {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(removeBtn);
  todoList.appendChild(li);

  todoInput.value = '';
  todoInput.focus();
}