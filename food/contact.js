(() => {
  const form = document.getElementById('contact-form');
  const result = document.getElementById('contact-result');
  if (!form || !result) return;

  const query = new URLSearchParams(window.location.search);
  if (query.get('submitted') === '1') {
    form.hidden = true;
    result.hidden = false;
    result.focus();
    return;
  }

  const buyer = document.getElementById('role-buyer');
  const consumer = document.getElementById('role-consumer');
  const business = document.getElementById('buyer-fields');
  const product = document.getElementById('contact-product');
  if (query.get('type') === 'consumer') consumer.checked = true;
  const slug = query.get('product');
  const selected = Array.from(product.options).find(option => option.dataset.product === slug);
  if (selected) product.value = selected.value;

  const consumerPhone = document.getElementById('consumer-phone-field');
  function updateRole() {
    business.hidden = consumer.checked;
    business.disabled = consumer.checked;
    if (consumerPhone) {
      consumerPhone.hidden = !consumer.checked;
      consumerPhone.querySelectorAll('input').forEach(input => { input.disabled = !consumer.checked; });
    }
    form.elements._subject.value = consumer.checked
      ? 'OKF FOOD consumer inquiry'
      : 'OKF FOOD buyer inquiry';
  }
  buyer.addEventListener('change', updateRole);
  consumer.addEventListener('change', updateRole);
  updateRole();
})();
