
document.addEventListener('DOMContentLoaded', () => {
    let bloodPressureChart = null;
    function loadDashboardData() {
        const allPatients = [
            {
                "name": "Emily Williams", "gender": "Female", "age": 18,
                "profile_picture": "assests/Layer 12.png" 
            },
            {
                "name": "Ryan Johnson", "gender": "Male", "age": 45,
                "profile_picture": "assests/Layer 1.png"
            },
            {
                "name": "Jessica Taylor",
                "gender": "Female",
                "age": 28,
                "profile_picture": "assests/Layer 2.png", 
                "date_of_birth": "1996-08-23",
                "phone_number": "(415) 555-1234",
                "emergency_contact": "(415) 555-5678",
                "insurance_type": "Sunrise Health Assurance",
                "diagnosis_history": [
                    {
                        "month": "March", "year": 2024,
                        "blood_pressure": { "systolic": { "value": 160, "levels": "Higher than Average" }, "diastolic": { "value": 78, "levels": "Lower than Average" } },
                        "heart_rate": { "value": 78, "levels": "Lower than Average" },
                        "respiratory_rate": { "value": 20, "levels": "Normal" },
                        "temperature": { "value": 98.6, "levels": "Normal" }
                    },
                    {
                        "month": "February", "year": 2024,
                        "blood_pressure": { "systolic": { "value": 150, "levels": "Higher than Average" }, "diastolic": { "value": 70, "levels": "Normal" } },
                        "heart_rate": { "value": 72, "levels": "Normal" },
                        "respiratory_rate": { "value": 21, "levels": "Normal" },
                        "temperature": { "value": 98.7, "levels": "Normal" }
                    },
                    {
                        "month": "January", "year": 2024,
                        "blood_pressure": { "systolic": { "value": 115, "levels": "Normal" }, "diastolic": { "value": 88, "levels": "Higher than Average" } },
                        "heart_rate": { "value": 70, "levels": "Normal" },
                        "respiratory_rate": { "value": 20, "levels": "Normal" },
                        "temperature": { "value": 98.5, "levels": "Normal" }
                    },
                    {
                        "month": "December", "year": 2023,
                        "blood_pressure": { "systolic": { "value": 160, "levels": "Higher than Average" }, "diastolic": { "value": 75, "levels": "Normal" } },
                        "heart_rate": { "value": 75, "levels": "Normal" },
                        "respiratory_rate": { "value": 22, "levels": "Normal" },
                        "temperature": { "value": 98.2, "levels": "Normal" }
                    },
                    {
                        "month": "November", "year": 2023,
                        "blood_pressure": { "systolic": { "value": 128, "levels": "Normal" }, "diastolic": { "value": 62, "levels": "Lower than Average" } },
                        "heart_rate": { "value": 78, "levels": "Lower than Average" },
                        "respiratory_rate": { "value": 19, "levels": "Normal" },
                        "temperature": { "value": 98.6, "levels": "Normal" }
                    },
                    {
                        "month": "October", "year": 2023,
                        "blood_pressure": { "systolic": { "value": 122, "levels": "Normal" }, "diastolic": { "value": 80, "levels": "Normal" } },
                        "heart_rate": { "value": 80, "levels": "Normal" },
                        "respiratory_rate": { "value": 20, "levels": "Normal" },
                        "temperature": { "value": 98.5, "levels": "Normal" }
                    }
                ]
            }
           
        ];
        
        try {
            const jessicaTaylor = allPatients.find(patient => patient.name === "Jessica Taylor");

            if (!jessicaTaylor) {
                throw new Error("Patient 'Jessica Taylor' not found in dummy data.");
            }
            populatePatientList(allPatients);
            populateProfile(jessicaTaylor);
            const latestDiagnosis = jessicaTaylor.diagnosis_history[0];
            populateVitals(latestDiagnosis);
            initOrUpdateChart(jessicaTaylor.diagnosis_history);
            populateChartLegend(latestDiagnosis.blood_pressure);

        } catch (error) {
            console.error("Error loading dummy data:", error);
        }
    }

    function populatePatientList(patients) {
        const listElement = document.getElementById('patient-list');
        listElement.innerHTML = '';

        patients.forEach(patient => {
            const li = document.createElement('li');
            li.className = 'patient-item';
          
            if (patient.name === "Jessica Taylor") {
                li.classList.add('active');
            }

           
            li.innerHTML = `
                <img src="${patient.profile_picture}" alt="${patient.name}">
                <div class="patient-info">
                    <strong>${patient.name}</strong>
                    <span>${patient.gender}, ${patient.age}</span>
                </div>
                <i class="fa-solid fa-ellipsis-v"></i>
            `;
            listElement.appendChild(li);
        });
    }

    function populateProfile(patient) {
        document.getElementById('profile-img').src = patient.profile_picture;
        document.getElementById('profile-name').textContent = patient.name;
        const dob = new Date(patient.date_of_birth + 'T00:00:00'); 
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('profile-dob').textContent = dob.toLocaleDateString('en-US', options);

        document.getElementById('profile-gender').textContent = patient.gender;
        document.getElementById('profile-contact').textContent = patient.phone_number;
        document.getElementById('profile-emergency').textContent = patient.emergency_contact;
        document.getElementById('profile-insurance').textContent = patient.insurance_type;
    }

    function populateVitals(latestDiagnosis) {
        document.getElementById('respiratory-rate-value').textContent = `${latestDiagnosis.respiratory_rate.value} bpm`;
        const respLevels = document.getElementById('respiratory-rate-levels');
        respLevels.textContent = latestDiagnosis.respiratory_rate.levels;
        respLevels.setAttribute('data-level', latestDiagnosis.respiratory_rate.levels);
        document.getElementById('temperature-value').textContent = `${latestDiagnosis.temperature.value}°F`;
        const tempLevels = document.getElementById('temperature-levels');
        tempLevels.textContent = latestDiagnosis.temperature.levels;
        tempLevels.setAttribute('data-level', latestDiagnosis.temperature.levels);
        document.getElementById('heart-rate-value').textContent = `${latestDiagnosis.heart_rate.value} bpm`;
        const heartLevels = document.getElementById('heart-rate-levels');
        heartLevels.textContent = latestDiagnosis.heart_rate.levels;
        heartLevels.setAttribute('data-level', latestDiagnosis.heart_rate.levels);
    }

    function populateChartLegend(bloodPressure) {
        document.getElementById('systolic-value').textContent = bloodPressure.systolic.value;
        document.getElementById('systolic-levels').textContent = bloodPressure.systolic.levels;
        
        document.getElementById('diastolic-value').textContent = bloodPressure.diastolic.value;
        document.getElementById('diastolic-levels').textContent = bloodPressure.diastolic.levels;
    }
    function initOrUpdateChart(history) {
        const ctx = document.getElementById('bloodPressureChart').getContext('2d');
        const reversedHistory = [...history].reverse();
        const labels = reversedHistory.map(item => `${item.month.substring(0, 3)}, ${item.year}`);
        const systolicData = reversedHistory.map(item => item.blood_pressure.systolic.value);
        const diastolicData = reversedHistory.map(item => item.blood_pressure.diastolic.value);
        const gradientSystolic = ctx.createLinearGradient(0, 0, 0, 300);
        gradientSystolic.addColorStop(0, 'rgba(233, 30, 99, 0.3)');
        gradientSystolic.addColorStop(1, 'rgba(233, 30, 99, 0)');

        const gradientDiastolic = ctx.createLinearGradient(0, 0, 0, 300);
        gradientDiastolic.addColorStop(0, 'rgba(128, 90, 213, 0.3)');
        gradientDiastolic.addColorStop(1, 'rgba(128, 90, 213, 0)');

        const chartData = {
            labels: labels,
            datasets: [
                {
                    label: 'Systolic',
                    data: systolicData,
                    borderColor: '#E91E63',
                    backgroundColor: gradientSystolic,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#E91E63',
                },
                {
                    label: 'Diastolic',
                    data: diastolicData,
                    borderColor: '#805AD5',
                    backgroundColor: gradientDiastolic,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#805AD5',
                }
            ]
        };

        const config = {
            type: 'line',
            data: chartData,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 50, 
                        max: 180,
                        ticks: {
                            stepSize: 20
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        };
        if (bloodPressureChart) {
            bloodPressureChart.data = chartData;
            bloodPressureChart.update();
        } else {
            bloodPressureChart = new Chart(ctx, config);
        }
    }
    
   
    loadDashboardData();
});