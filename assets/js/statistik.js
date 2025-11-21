const ctx = document.getElementById('umkmChart');
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['Dawar Blandong', 'Dlanggu', 'Gedeg', 'Kemlagi', 'Mojosari', 'Puri', 'Sooko', 'Trawas', 'Trowulan' ],
    datasets: [{
      label: 'Jumlah UMKM',
      data: [1, 1, 1, 1, 1, 2, 1, 1, 1],
      borderWidth: 1
    }]
  },
  options: {
    responsive: true,
    scales: { y: { beginAtZero: true } }
  }
});
