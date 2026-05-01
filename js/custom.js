
'use strict';

document.addEventListener('DOMContentLoaded', function () {

  const form         = document.getElementById('contactForm');
  const successAlert = document.getElementById('successAlert');
  const contactModal = document.getElementById('contactModal');

  if (!form) return;

  form.addEventListener('submit', function (event) {
    // Always prevent the default browser submission
    event.preventDefault();
    event.stopPropagation();

    const valid = form.checkValidity();
    form.classList.add('was-validated');

    if (valid) {
      // Show success alert
      successAlert.classList.remove('d-none');

 
      setTimeout(function () {
        form.reset();
        form.classList.remove('was-validated');
        successAlert.classList.add('d-none');
      }, 3000);
    }
  
  });


  if (contactModal) {
    contactModal.addEventListener('hidden.bs.modal', function () {
      form.reset();
      form.classList.remove('was-validated');
      successAlert.classList.add('d-none');
    });
  }

});
