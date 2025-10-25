/**
 * Management Dashboard - Main JavaScript
 * Handles data loading, visualization, and interactivity
 */

// Global variable to store JSON data
let dashboardData = null;

/**
 * Utility function to convert seconds to HH:MM format
 * @param {number} seconds - Time in seconds
 * @returns {string} Formatted time string (HH:MM)
 */
function secondsToTime(seconds) {
    if (!seconds || seconds === 0) {
        return '00:00';
    }
    
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    const hoursStr = String(hours).padStart(2, '0');
    const minutesStr = String(minutes).padStart(2, '0');
    
    return `${hoursStr}:${minutesStr}`;
}

/**
 * Load and parse JSON data
 */
async function loadData() {
    try {
        const response = await fetch('management.json');
        dashboardData = await response.json();
        
        // Initialize dashboard once data is loaded
        initializeDashboard();
    } catch (error) {
        console.error('Error loading data:', error);
        alert('Failed to load dashboard data. Please ensure management.json is available.');
    }
}

/**
 * Initialize all dashboard components
 */
function initializeDashboard() {
    if (!dashboardData) return;
    
    populateKeyMetrics();
    populateZoneStatistics();
    populateWaitingStatus();
    renderCharts();
    initializeDoctorTable();
}

/**
 * Populate Key Metrics in left panel
 */
function populateKeyMetrics() {
    const keyMetrics = dashboardData.key_metrics;
    const completed = dashboardData.completed;
    
    // Registration Time (using registration data or default)
    document.getElementById('registrationTime').textContent = 
        secondsToTime(keyMetrics.registration?.time || 154);
    
    // Time to Triage (waiting time)
    document.getElementById('triageTime').textContent = 
        secondsToTime(keyMetrics.triage_done?.time || 229);
    
    // Time to Consult
    document.getElementById('consultTime').textContent = 
        secondsToTime(keyMetrics.cons_done?.time || 1358);
    
    // In Zone Time
    document.getElementById('zoneTime').textContent = 
        secondsToTime(keyMetrics.in_zone?.time || 5887);
    
    // Treatment Time
    document.getElementById('treatmentTime').textContent = 
        secondsToTime(keyMetrics.treatment?.time || 154);
    
    // Lab Processing Time (using default as not in JSON)
    document.getElementById('labTime').textContent = '02:34';
    
    // Radiology Processing Time (using default as not in JSON)
    document.getElementById('radiologyTime').textContent = '02:34';
    
    // IP Transfers
    document.getElementById('ipTransfers').textContent = 
        keyMetrics.ip_transfers?.completed?.count || 18;
    document.getElementById('ipTransfersTime').textContent = 
        secondsToTime(keyMetrics.ip_transfers?.completed?.time || 34);
    
    // Total Visits
    document.getElementById('totalVisits').textContent = 
        keyMetrics.total?.count || 142;
    
    // Visit Time (average actual time)
    document.getElementById('visitTime').textContent = 
        secondsToTime(completed.avg_act_tm || 6084);
    
    // Insurance Stats
    document.getElementById('insuranceCount').textContent = 
        completed.Payor?.Insurance?.count || 86;
    document.getElementById('insuranceTime').textContent = 
        secondsToTime(completed.Payor?.Insurance?.time || 34);
    
    document.getElementById('selfPayCount').textContent = 
        completed.Payor?.Self_Pay?.count || 58;
    document.getElementById('selfPayTime').textContent = 
        secondsToTime(completed.Payor?.Self_Pay?.time || 154);
    
    // Residency Stats
    document.getElementById('internationalCount').textContent = 
        completed.Residency?.International?.count || 78;
    document.getElementById('internationalTime').textContent = 
        secondsToTime(completed.Residency?.International?.time || 154);
    
    document.getElementById('localCount').textContent = 
        completed.Residency?.Local?.count || 86;
    document.getElementById('localTime').textContent = 
        secondsToTime(completed.Residency?.Local?.time || 34);
}

/**
 * Populate Zone Statistics
 */
function populateZoneStatistics() {
    const zoneStats = dashboardData.zonestats;
    
    // Green Zone
    document.getElementById('greenZoneTotalVisits').textContent = 
        zoneStats.green?.total_visits_count || 0;
    document.getElementById('greenZoneActive').textContent = 
        zoneStats.green?.active_count || 0;
    document.getElementById('greenZoneDischarged').textContent = 
        zoneStats.green?.discharge_count || 0;
    document.getElementById('greenZoneTriageTime').textContent = 
        secondsToTime(zoneStats.green?.avg_triage_tm || 34);
    document.getElementById('greenZoneHoldTime').textContent = 
        secondsToTime(zoneStats.green?.avg_zone_tm || 154);
    document.getElementById('greenZoneVisitTime').textContent = 
        secondsToTime(zoneStats.green?.avg_visit_tm || 34);
    
    // Yellow Zone
    document.getElementById('yellowZoneTotalVisits').textContent = 
        zoneStats.yellow?.total_visits_count || 18;
    document.getElementById('yellowZoneActive').textContent = 
        zoneStats.yellow?.active_count || 24;
    document.getElementById('yellowZoneDischarged').textContent = 
        zoneStats.yellow?.discharge_count || 6;
    document.getElementById('yellowZoneTriageTime').textContent = 
        secondsToTime(zoneStats.yellow?.avg_triage_tm || 154);
    document.getElementById('yellowZoneHoldTime').textContent = 
        secondsToTime(zoneStats.yellow?.avg_zone_tm || 154);
    document.getElementById('yellowZoneVisitTime').textContent = 
        secondsToTime(zoneStats.yellow?.avg_visit_tm || 34);
    
    // Red Zone (Pending)
    document.getElementById('redZoneTotalVisits').textContent = 
        zoneStats.pending?.total_visits_count || 0;
    document.getElementById('redZoneActive').textContent = 
        zoneStats.pending?.active_count || 0;
    document.getElementById('redZoneDischarged').textContent = 
        zoneStats.pending?.discharge_count || 0;
    document.getElementById('redZoneTriageTime').textContent = 
        secondsToTime(zoneStats.pending?.avg_triage_tm || 154);
    document.getElementById('redZoneHoldTime').textContent = 
        secondsToTime(zoneStats.pending?.avg_zone_tm || 34);
    document.getElementById('redZoneVisitTime').textContent = 
        secondsToTime(zoneStats.pending?.avg_visit_tm || 34);
}

/**
 * Populate Waiting Status
 */
function populateWaitingStatus() {
    const keyMetrics = dashboardData.key_metrics;
    
    // Waiting for Triage
    document.getElementById('waitingTriage').textContent = 
        keyMetrics.triage_waiting?.count || 18;
    document.getElementById('waitingTriageTime').textContent = 
        secondsToTime(154);
    
    // Waiting for Consultation
    document.getElementById('waitingConsultation').textContent = 
        keyMetrics.cons_waiting?.count || 28;
    document.getElementById('waitingConsultationTime').textContent = 
        secondsToTime(34);
}

/**
 * Render all charts using ApexCharts
 */
function renderCharts() {
    renderTriageChart();
    renderPatientsIntervalChart();
    renderPatientsDoctorChart();
}

/**
 * Render Triage by Zone Chart
 */
function renderTriageChart() {
    const zoneData = dashboardData.graphs.AccidentEmergency.Zone['barpie-1'];
    
    const options = {
        series: [
            {
                name: 'Total Patients',
                type: 'column',
                data: zoneData.bar.y[0].data
            },
            {
                name: 'Average Time (min)',
                type: 'line',
                data: zoneData.bar.y[1].data.map(seconds => Math.floor(seconds / 60))
            }
        ],
        chart: {
            height: '100%',
            type: 'line',
            toolbar: {
                show: false
            },
            animations: {
                enabled: true,
                speed: 800
            }
        },
        stroke: {
            width: [0, 3],
            curve: 'smooth'
        },
        plotOptions: {
            bar: {
                columnWidth: '50%',
                borderRadius: 3
            }
        },
        colors: ['#7c4dff', '#00c853'],
        xaxis: {
            categories: zoneData.bar.x,
            labels: {
                style: {
                    fontSize: '8px'
                }
            }
        },
        yaxis: [
            {
                title: {
                    text: 'Patients',
                    style: {
                        fontSize: '8px'
                    }
                },
                labels: {
                    style: {
                        fontSize: '8px'
                    }
                }
            },
            {
                opposite: true,
                title: {
                    text: 'Time (min)',
                    style: {
                        fontSize: '8px'
                    }
                },
                labels: {
                    style: {
                        fontSize: '8px'
                    }
                }
            }
        ],
        legend: {
            show: true,
            fontSize: '8px',
            position: 'bottom'
        },
        dataLabels: {
            enabled: false
        },
        grid: {
            borderColor: '#f1f1f1',
        }
    };
    
    const chart = new ApexCharts(document.querySelector("#triageChart"), options);
    chart.render();
}

/**
 * Render Patients by Interval Chart
 */
function renderPatientsIntervalChart() {
    const intervalData = dashboardData.graphs.AccidentEmergency.interval['barline-1'];
    
    const options = {
        series: [
            {
                name: 'Patients',
                type: 'column',
                data: intervalData.y[0].data
            },
            {
                name: 'Avg Time (min)',
                type: 'line',
                data: intervalData.y[1].data.map(seconds => Math.floor(seconds / 60))
            }
        ],
        chart: {
            height: '100%',
            type: 'line',
            toolbar: {
                show: false
            },
            animations: {
                enabled: true,
                speed: 800
            }
        },
        stroke: {
            width: [0, 3],
            curve: 'smooth'
        },
        plotOptions: {
            bar: {
                columnWidth: '55%',
                borderRadius: 3
            }
        },
        colors: ['#7986cb', '#e91e63'],
        xaxis: {
            categories: intervalData.x,
            labels: {
                style: {
                    fontSize: '7px'
                },
                rotate: -45
            }
        },
        yaxis: [
            {
                title: {
                    text: 'Patients',
                    style: {
                        fontSize: '8px'
                    }
                },
                labels: {
                    style: {
                        fontSize: '8px'
                    }
                }
            },
            {
                opposite: true,
                title: {
                    text: 'Time (min)',
                    style: {
                        fontSize: '8px'
                    }
                },
                labels: {
                    style: {
                        fontSize: '8px'
                    }
                }
            }
        ],
        legend: {
            show: true,
            fontSize: '8px',
            position: 'bottom'
        },
        dataLabels: {
            enabled: false
        },
        grid: {
            borderColor: '#f1f1f1',
        }
    };
    
    const chart = new ApexCharts(document.querySelector("#patientsIntervalChart"), options);
    chart.render();
}

/**
 * Render Patients by Doctor Chart
 */
function renderPatientsDoctorChart() {
    const doctorData = dashboardData.graphs.AccidentEmergency.Doctor['barline-1'];
    
    const options = {
        series: [
            {
                name: 'Total Visits',
                type: 'column',
                data: doctorData.y[0].data
            },
            {
                name: 'Avg Time (min)',
                type: 'line',
                data: doctorData.y[1].data.map(seconds => Math.floor(seconds / 60))
            }
        ],
        chart: {
            height: '100%',
            type: 'line',
            toolbar: {
                show: false
            },
            animations: {
                enabled: true,
                speed: 800
            }
        },
        stroke: {
            width: [0, 3],
            curve: 'smooth'
        },
        plotOptions: {
            bar: {
                columnWidth: '55%',
                borderRadius: 3
            }
        },
        colors: ['#ab47bc', '#f44336'],
        xaxis: {
            categories: doctorData.x.map(name => {
                // Shorten doctor names
                const parts = name.split(' ');
                return parts[0].substring(0, 6) + '.';
            }),
            labels: {
                style: {
                    fontSize: '7px'
                },
                rotate: -45
            }
        },
        yaxis: [
            {
                title: {
                    text: 'Visits',
                    style: {
                        fontSize: '8px'
                    }
                },
                labels: {
                    style: {
                        fontSize: '8px'
                    }
                }
            },
            {
                opposite: true,
                title: {
                    text: 'Time (min)',
                    style: {
                        fontSize: '8px'
                    }
                },
                labels: {
                    style: {
                        fontSize: '8px'
                    }
                }
            }
        ],
        legend: {
            show: true,
            fontSize: '8px',
            position: 'bottom'
        },
        dataLabels: {
            enabled: false
        },
        grid: {
            borderColor: '#f1f1f1',
        },
        tooltip: {
            shared: true,
            intersect: false,
            custom: function({ series, seriesIndex, dataPointIndex, w }) {
                const doctorName = doctorData.x[dataPointIndex];
                return '<div style="padding: 8px; background: white; border: 1px solid #ddd; border-radius: 4px;">' +
                    '<strong>' + doctorName + '</strong><br/>' +
                    'Visits: ' + series[0][dataPointIndex] + '<br/>' +
                    'Avg Time: ' + series[1][dataPointIndex] + ' min' +
                    '</div>';
            }
        }
    };
    
    const chart = new ApexCharts(document.querySelector("#patientsDoctorChart"), options);
    chart.render();
}

/**
 * Initialize Doctor Statistics Table with DataTables
 */
function initializeDoctorTable() {
    const docStats = dashboardData.docstats;
    
    // Populate table body
    const tbody = document.getElementById('doctorTableBody');
    tbody.innerHTML = '';
    
    docStats.forEach(doctor => {
        const row = document.createElement('tr');
        const avgTime = secondsToTime(doctor.avg_visit_tm);
        const timeClass = doctor.avg_visit_tm > 3600 ? 'time-red' : 'time-green';
        
        row.innerHTML = `
            <td>${doctor.doc_name}</td>
            <td>${doctor.count}</td>
            <td class="${timeClass}">${avgTime}</td>
        `;
        tbody.appendChild(row);
    });
    
    // Initialize DataTables
    const table = $('#doctorTable').DataTable({
        paging: true,
        pageLength: 5,
        searching: true,
        ordering: true,
        info: true,
        lengthChange: false,
        order: [[1, 'desc']], // Sort by patient count descending
        language: {
            paginate: {
                previous: '<',
                next: '>',
                first: '<<',
                last: '>>'
            },
            info: "Showing _START_ to _END_ of _TOTAL_ doctors",
            infoEmpty: "No doctors to show",
            infoFiltered: "(filtered from _MAX_ total doctors)"
        },
        dom: '<"top">rt<"bottom"ip><"clear">'
    });
    
    // Custom search functionality
    $('#doctorSearch').on('keyup', function() {
        table.search(this.value).draw();
    });
}

/**
 * Initialize dashboard on page load
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Initializing dashboard...');
    loadData();
    
    // Add event listener for triage selector
    document.getElementById('triageBy').addEventListener('change', function(e) {
        console.log('Triage filter changed to:', e.target.value);
        // You can add functionality to update charts based on selection
    });
});

// Optional: Refresh data every 30 seconds
// Uncomment if you want auto-refresh
/*
setInterval(function() {
    console.log('Refreshing dashboard data...');
    loadData();
}, 30000);
*/

console.log('Dashboard script loaded successfully');
