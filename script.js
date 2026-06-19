const lineCtx = document.getElementById('lineChart').getContext('2d');
const lineChart = new Chart(lineCtx, {
  type: 'line',
  data: {
    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    datasets: [{
      label: 'Usuarios 2024',
      data: [5000, 5500, 6000, 6200, 6800, 7200, 7500, 8000, 8249, 8500, 8800, 9100],
      borderColor: 'rgb(84, 3, 151)',
      backgroundColor: 'rgba(196, 79, 231, 0.46)',
      tension: 0.3,
      fill: true
    }, {
      label: 'Usuarios 2023',
      data: [4000, 4200, 4500, 4800, 5100, 5400, 5600, 5900, 6200, 6500, 6800, 7000],
      borderColor: 'rgb(140, 4, 202)',
      backgroundColor: 'rgba(138, 21, 247, 0.27)',
      tension: 0.3,
      fill: true
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          boxWidth: 40,
          boxHeight: 12,
          useBorderRadius: true,
          borderRadius: 2
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 10000,
        ticks: {
          stepSize: 1000
        }
      }
    }
  }
});

const barCtx = document.getElementById('barChart').getContext('2d');
const barChart = new Chart(barCtx, {
  type: 'bar',
  data: {
    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    datasets: [{
      label: 'Ingresos 2024 ($)',
      data: [15000, 16500, 18000, 19500, 21000, 22500, 23000, 24000, 24780, 26000, 27500, 29000],
      backgroundColor: 'rgb(115, 0, 168)',
      borderRadius: 2
    }]
  },
  options: {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          boxWidth: 40,
          boxHeight: 12,
          useBorderRadius: true,
          borderRadius: 2
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 30000,
        ticks: {
          stepSize: 5000
        }
      }
    }
  }
});