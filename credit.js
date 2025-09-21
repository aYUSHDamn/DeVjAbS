document.getElementById('credit-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const amount = document.getElementById('credit-amount').value;
  const source = document.getElementById('credit-source').value;
  const date = document.getElementById('credit-date').value;
  const due = document.getElementById('credit-due').value;

  const row = `<tr>
    <td>₹${amount}</td>
    <td>${source}</td>
    <td>${date}</td>
    <td>${due}</td>
  </tr>`;

  document.getElementById('credit-table-body').innerHTML += row;
  this.reset();
});