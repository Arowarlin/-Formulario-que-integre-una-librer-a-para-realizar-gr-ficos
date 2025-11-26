
let barChart, pieChart, lineChart, radarChart;


document.addEventListener('DOMContentLoaded', function() {
    initializeCharts();
    updateDashboard();
    
  
    document.getElementById('gradeForm').addEventListener('submit', handleFormSubmit);
});

function handleFormSubmit(e) {
    e.preventDefault();
    
    const subject = document.getElementById('subjectName').value;
    const grade = document.getElementById('grade').value;
    const credits = document.getElementById('credits').value;
    const semester = document.getElementById('semester').value;
    
   
    if (grade < 0 || grade > 100) {
        alert('La calificación debe estar entre 0 y 100');
        return;
    }
    
    
    addGrade(subject, grade, credits, semester);
    
    
    updateDashboard();
    
    
    e.target.reset();
    document.getElementById('semester').value = '8';
    
    
    showSuccessMessage('Calificación agregada exitosamente');
}


function initializeCharts() {
    
    Chart.defaults.font.family = "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif";
    Chart.defaults.font.size = 12;
    
    
    const barCtx = document.getElementById('barChart').getContext('2d');
    barChart = new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'Calificaciones',
                data: [],
                backgroundColor: 'rgba(102, 126, 234, 0.7)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 10
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return 'Calificación: ' + context.parsed.y;
                        }
                    }
                }
            }
        }
    });
    
    
    const pieCtx = document.getElementById('pieChart').getContext('2d');
    pieChart = new Chart(pieCtx, {
        type: 'pie',
        data: {
            labels: [],
            datasets: [{
                data: [],
                backgroundColor: [
                    'rgba(102, 126, 234, 0.7)',
                    'rgba(118, 75, 162, 0.7)',
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(153, 102, 255, 0.7)',
                    'rgba(255, 159, 64, 0.7)'
                ],
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'right'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            return context.label + ': ' + context.parsed + ' créditos';
                        }
                    }
                }
            }
        }
    });
    
    
    const lineCtx = document.getElementById('lineChart').getContext('2d');
    lineChart = new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Promedio por Semestre',
                data: [],
                borderColor: 'rgba(102, 126, 234, 1)',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: 'rgba(102, 126, 234, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 6,
                pointHoverRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 10
                    }
                }
            },
            plugins: {
                legend: {
                    display: true
                }
            }
        }
    });
    
   
    const radarCtx = document.getElementById('radarChart').getContext('2d');
    radarChart = new Chart(radarCtx, {
        type: 'radar',
        data: {
            labels: [],
            datasets: [{
                label: 'Calificaciones',
                data: [],
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: 'rgba(102, 126, 234, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(102, 126, 234, 1)',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        stepSize: 20
                    }
                }
            },
            plugins: {
                legend: {
                    display: true
                }
            }
        }
    });
}


function updateCharts() {
    const grades = getAllGrades();
    
    if (grades.length === 0) {
        
        barChart.data.labels = [];
        barChart.data.datasets[0].data = [];
        pieChart.data.labels = [];
        pieChart.data.datasets[0].data = [];
        lineChart.data.labels = [];
        lineChart.data.datasets[0].data = [];
        radarChart.data.labels = [];
        radarChart.data.datasets[0].data = [];
    } else {
        
        barChart.data.labels = grades.map(g => g.subject);
        barChart.data.datasets[0].data = grades.map(g => g.grade);
        
        
        pieChart.data.labels = grades.map(g => g.subject);
        pieChart.data.datasets[0].data = grades.map(g => g.credits);
        
        
        const semesterData = getDataBySemester();
        lineChart.data.labels = semesterData.map(s => 'Sem ' + s.semester);
        lineChart.data.datasets[0].data = semesterData.map(s => s.average);
        
        
        const lastEight = grades.slice(-8);
        radarChart.data.labels = lastEight.map(g => g.subject);
        radarChart.data.datasets[0].data = lastEight.map(g => g.grade);
    }
    
   
    barChart.update();
    pieChart.update();
    lineChart.update();
    radarChart.update();
}


function updateStats() {
    const stats = calculateStats();
    
    document.getElementById('avgGrade').textContent = stats.average;
    document.getElementById('totalSubjects').textContent = stats.totalSubjects;
    document.getElementById('totalCredits').textContent = stats.totalCredits;
    document.getElementById('highestGrade').textContent = stats.highest;
}


function updateTable() {
    const tbody = document.getElementById('tableBody');
    const grades = getAllGrades();
    
    if (grades.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="no-data">No hay datos registrados</td></tr>';
        return;
    }
    
    let html = '';
    grades.forEach((item, index) => {
        html += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.subject}</td>
                <td><strong>${item.grade}</strong></td>
                <td>${item.credits}</td>
                <td>Semestre ${item.semester}</td>
                <td>
                    <button class="btn btn-danger btn-small" onclick="removeGrade(${item.id})">
                        🗑️ Eliminar
                    </button>
                </td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
}


function updateDashboard() {
    updateStats();
    updateCharts();
    updateTable();
}


function removeGrade(id) {
    if (confirm('¿Estás seguro de eliminar esta calificación?')) {
        deleteGrade(id);
        updateDashboard();
        showSuccessMessage('Calificación eliminada');
    }
}


function loadSampleData() {
    if (confirm('¿Deseas cargar datos de ejemplo? Esto reemplazará los datos actuales.')) {
        loadSampleDataToArray();
        updateDashboard();
        showSuccessMessage('Datos de ejemplo cargados exitosamente');
    }
}


function clearAllData() {
    if (confirm('¿Estás seguro de eliminar TODOS los datos? Esta acción no se puede deshacer.')) {
        gradesData = [];
        updateDashboard();
        showSuccessMessage('Todos los datos han sido eliminados');
    }
}


function exportData() {
    const jsonData = exportToJSON();
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `calificaciones_${studentInfo.matricula}_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showSuccessMessage('Datos exportados exitosamente');
}


function showSuccessMessage(message) {
    alert('✅ ' + message);
}