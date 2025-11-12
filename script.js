// Fixed hourly rate
const hourlyRate = 25;

// Material and hardware library
const materialLibrary = {
  beltNonTooled:  { leather: 7, hardware: 8, misc: 1.5 },
  beltTooled:     { leather: 7, hardware: 8, misc: 2.5 },
  walletNonTooled:{ leather: 5, hardware: 1, misc: 1 },
  walletTooled:   { leather: 5, hardware: 1, misc: 2 },
  keychain:       { leather: 7, hardware: 4, misc: 0.5 },
  journal:        { leather: 5, hardware: 1, misc: 1.5 }
};

// Update cost fields when product changes
document.getElementById('product').addEventListener('change', function() {
  const item = materialLibrary[this.value];
  document.getElementById('leather').value = item.leather.toFixed(2);
  document.getElementById('hardware').value = item.hardware.toFixed(2);
  document.getElementById('misc').value = item.misc.toFixed(2);
});

// Show slider value live
const markupSlider = document.getElementById('markup');
const markupValueDisplay = document.getElementById('markupValue');
markupSlider.addEventListener('input', function() {
  markupValueDisplay.textContent = this.value;
});

function calculatePrice() {
  const product = document.getElementById('product').value;
  const leather = parseFloat(document.getElementById('leather').value) || 0;
  const hardware = parseFloat(document.getElementById('hardware').value) || 0;
  const misc = parseFloat(document.getElementById('misc').value) || 0;
  const hours = parseFloat(document.getElementById('hours').value) || 0;
  const markup = parseFloat(markupSlider.value);

  const laborCost = hours * hourlyRate;
  const totalCost = leather + hardware + misc + laborCost;
  const retail = totalCost * markup;

  document.getElementById('output').innerHTML = `
    <strong>Total Cost:</strong> $${totalCost.toFixed(2)}<br>
    <strong>Suggested Retail:</strong> $${retail.toFixed(2)} (Markup ×${markup})
  `;

  addToInventory(product, leather, hardware, misc, hours, hourlyRate, totalCost, retail);
}

function addToInventory(product, leather, hardware, misc, hours, rate, total, retail) {
  const tableBody = document.querySelector('#inventoryTable tbody');
  const row = document.createElement('tr');
  row.innerHTML = `
    <td>${product}</td>
    <td>${leather.toFixed(2)}</td>
    <td>${hardware.toFixed(2)}</td>
    <td>${misc.toFixed(2)}</td>
    <td>${hours}</td>
    <td>${rate.toFixed(2)}</td>
    <td>${total.toFixed(2)}</td>
    <td>${retail.toFixed(2)}</td>
  `;
  tableBody.appendChild(row);
}