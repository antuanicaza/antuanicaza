// ============================================
// STUDENT DASHBOARD PRO - LÓGICA PRINCIPAL
// ============================================

// Datos de ejemplo (en producción vendrían de una API/BD)
const dashboardData = {
    schedule: [
        { time: '08:00', subject: 'Matemáticas Avanzadas', professor: 'Dr. García', location: 'Aula 301' },
        { time: '10:00', subject: 'Programación Web', professor: 'Mtra. López', location: 'Lab Cómputo 2' },
        { time: '12:00', subject: 'Física Cuántica', professor: 'Dr. Hernández', location: 'Aula 205' },
        { time: '16:00', subject: 'Inglés Técnico', professor: 'Prof. Smith', location: 'Aula 108' }
    ],
    
    assignments: [
        { id: 1, title: 'Proyecto de Calculadora', subject: 'Programación', dueDate: '2024-01-20', priority: 'high', completed: false },
        { id: 2, title: 'Ensayo sobre IA', subject: 'Inglés', dueDate: '2024-01-22', priority: 'medium', completed: false },
        { id: 3, title: 'Problemas de Física', subject: 'Física', dueDate: '2024-01-25', priority: 'low', completed: false },
        { id: 4, title: 'Presentación de Base de Datos', subject: 'Programación', dueDate: '2024-01-18', priority: 'high', completed: true }
    ],
    
    grades: [
        { subject: 'Matemáticas', grade: 9.2, color: '#667eea' },
        { subject: 'Programación', grade: 9.5, color: '#764ba2' },
        { subject: 'Física', grade: 8.7, color: '#4facfe' },
        { subject: 'Inglés', grade: 9.0, color: '#43e97b' },
        { subject: 'Historia', grade: 8.5, color: '#f093fb' }
    ],
    
    events: [
        { day: '20', month: 'ENE', title: 'Examen de Matemáticas', description: 'Unidades 1-5' },
        { day: '25', month: 'ENE', title: 'Entrega Proyecto Final', description: 'Programación Web' },
        { day: '01', month: 'FEB', title: 'Inicio Parcial 2', description: 'Todas las materias' }
    ],
    
    notes: [
        { id: 1, title: 'Recordatorios Importantes', content: 'No olvidar estudiar para el examen de matemáticas. Repasar integrales y derivadas.', date: '2024-01-15', color: 'color-1' },
        { id: 2, title: 'Ideas de Proyecto', content: 'App de gestión de tareas con React y Node.js. Incluir autenticación y base de datos.', date: '2024-01-14', color: 'color-2' },
        { id: 3, title: 'Compras', content: 'Libro de física cuántica, cuaderno nuevo, USB 64GB', date: '2024-01-13', color: 'color-3' }
    ],
    
    studyTime: {
        weekly: [
            { day: 'Lun', hours: 4.5 },
            { day: 'Mar', hours: 3.2 },
            { day: 'Mié', hours: 5.0 },
            { day: 'Jue', hours: 2.8 },
            { day: 'Vie', hours: 4.0 },
            { day: 'Sáb', hours: 3.5 },
            { day: 'Dom', hours: 1.5 }
        ]
    }
};

// ============================================
// INICIALIZACIÓN DEL DASHBOARD
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeDashboard();
});

function initializeDashboard() {
    renderSchedule();
    renderAssignments();
    renderEvents();
    renderNotes();
    setupEventListeners();
    updateGreeting();
    animateProgressBars();
    initCharts();
}

// ============================================
// RENDERIZADO DE COMPONENTES
// ============================================

function renderSchedule() {
    const scheduleList = document.getElementById('scheduleList');
    if (!scheduleList) return;
    
    scheduleList.innerHTML = dashboardData.schedule.map(item => `
        <div class="schedule-item fade-in">
            <div class="schedule-time">${item.time}</div>
            <div class="schedule-info">
                <h4>${item.subject}</h4>
                <p>${item.professor}</p>
            </div>
            <div class="schedule-location">
                <i class="fas fa-map-marker-alt"></i> ${item.location}
            </div>
        </div>
    `).join('');
}

function renderAssignments() {
    const assignmentsList = document.getElementById('assignmentsList');
    if (!assignmentsList) return;
    
    const pendingAssignments = dashboardData.assignments.filter(a => !a.completed);
    
    assignmentsList.innerHTML = pendingAssignments.map(item => `
        <div class="assignment-item priority-${item.priority} fade-in" data-id="${item.id}">
            <div class="assignment-checkbox ${item.completed ? 'checked' : ''}" onclick="toggleAssignment(${item.id})"></div>
            <div class="assignment-details">
                <h4>${item.title}</h4>
                <p>${item.subject}</p>
            </div>
            <div class="assignment-due">
                <i class="fas fa-calendar"></i> ${formatDate(item.dueDate)}
            </div>
        </div>
    `).join('');
}

function renderEvents() {
    const eventsList = document.getElementById('eventsList');
    if (!eventsList) return;
    
    eventsList.innerHTML = dashboardData.events.map(event => `
        <div class="event-item fade-in">
            <div class="event-date">
                <span class="day">${event.day}</span>
                <span class="month">${event.month}</span>
            </div>
            <div class="event-details">
                <h4>${event.title}</h4>
                <p>${event.description}</p>
            </div>
        </div>
    `).join('');
}

function renderNotes() {
    const notesGrid = document.getElementById('notesGrid');
    if (!notesGrid) return;
    
    notesGrid.innerHTML = dashboardData.notes.map(note => `
        <div class="note-card ${note.color} fade-in" data-id="${note.id}">
            <button class="delete-note" onclick="deleteNote(${note.id})">
                <i class="fas fa-trash"></i>
            </button>
            <h4>${note.title}</h4>
            <p>${note.content}</p>
            <span class="note-date"><i class="fas fa-clock"></i> ${formatDate(note.date)}</span>
        </div>
    `).join('');
}

// ============================================
// GRÁFICOS CON CHART.JS (CDN)
// ============================================

function initCharts() {
    // Grade Chart
    const gradeCtx = document.getElementById('gradeChart');
    if (gradeCtx) {
        new Chart(gradeCtx, {
            type: 'bar',
            data: {
                labels: dashboardData.grades.map(g => g.subject),
                datasets: [{
                    label: 'Calificación',
                    data: dashboardData.grades.map(g => g.grade),
                    backgroundColor: dashboardData.grades.map(g => g.color),
                    borderRadius: 8,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 10,
                        grid: { display: false }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }
    
    // Study Time Chart
    const studyCtx = document.getElementById('studyChart');
    if (studyCtx) {
        new Chart(studyCtx, {
            type: 'line',
            data: {
                labels: dashboardData.studyTime.weekly.map(d => d.day),
                datasets: [{
                    label: 'Horas de Estudio',
                    data: dashboardData.studyTime.weekly.map(d => d.hours),
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 5,
                    pointBackgroundColor: '#667eea',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(0,0,0,0.05)' }
                    },
                    x: {
                        grid: { display: false }
                    }
                }
            }
        });
    }
}

// ============================================
// MANEJO DE TAREAS
// ============================================

function toggleAssignment(id) {
    const assignment = dashboardData.assignments.find(a => a.id === id);
    if (assignment) {
        assignment.completed = !assignment.completed;
        renderAssignments();
        
        // Animación de celebración si se completa
        if (assignment.completed) {
            showCelebration();
        }
    }
}

function showCelebration() {
    const colors = ['#667eea', '#764ba2', '#4facfe', '#43e97b', '#f093fb'];
    
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}vw;
                top: -10px;
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                pointer-events: none;
                z-index: 9999;
                animation: fall ${2 + Math.random() * 2}s linear forwards;
            `;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 50);
    }
}

// Añadir estilos para animación de confeti
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// MANEJO DE NOTAS
// ============================================

function deleteNote(id) {
    const noteElement = document.querySelector(`.note-card[data-id="${id}"]`);
    if (noteElement) {
        noteElement.style.animation = 'fadeOut 0.3s ease forwards';
        setTimeout(() => {
            dashboardData.notes = dashboardData.notes.filter(n => n.id !== id);
            renderNotes();
        }, 300);
    }
}

function addNote(note) {
    const colors = ['color-1', 'color-2', 'color-3', 'color-4', 'color-5'];
    const newNote = {
        id: Date.now(),
        title: note.title,
        content: note.content,
        date: new Date().toISOString().split('T')[0],
        color: colors[Math.floor(Math.random() * colors.length)]
    };
    
    dashboardData.notes.unshift(newNote);
    renderNotes();
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Menu Toggle (Mobile)
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }
    
    // Navigation Items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });
    
    // Modal Functionality
    const modal = document.getElementById('assignmentModal');
    const actionBtn = document.querySelector('.action-btn');
    const closeModal = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const assignmentForm = document.getElementById('assignmentForm');
    
    if (actionBtn && modal) {
        actionBtn.addEventListener('click', () => {
            modal.classList.add('active');
        });
    }
    
    if (closeModal && modal) {
        closeModal.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    
    if (cancelBtn && modal) {
        cancelBtn.addEventListener('click', () => {
            modal.classList.remove('active');
        });
    }
    
    if (assignmentForm) {
        assignmentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const newAssignment = {
                id: Date.now(),
                title: document.getElementById('assignmentTitle').value,
                subject: document.getElementById('assignmentSubject').value,
                dueDate: document.getElementById('assignmentDueDate').value,
                priority: document.getElementById('assignmentPriority').value,
                completed: false
            };
            
            dashboardData.assignments.unshift(newAssignment);
            renderAssignments();
            
            modal.classList.remove('active');
            assignmentForm.reset();
            
            showNotification('¡Tarea agregada exitosamente!', 'success');
        });
    }
    
    // Add Note Button
    const addNoteBtn = document.getElementById('addNoteBtn');
    if (addNoteBtn) {
        addNoteBtn.addEventListener('click', () => {
            const title = prompt('Título de la nota:');
            if (title) {
                const content = prompt('Contenido de la nota:');
                if (content) {
                    addNote({ title, content });
                    showNotification('¡Nota creada exitosamente!', 'success');
                }
            }
        });
    }
    
    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });
    
    // Search functionality
    const searchBox = document.querySelector('.search-box input');
    if (searchBox) {
        searchBox.addEventListener('input', (e) => {
            const searchTerm = e.target.value.toLowerCase();
            // Implementar búsqueda en tiempo real
            console.log('Buscando:', searchTerm);
        });
    }
    
    // Notification bell
    const notificationBell = document.querySelector('.notification-bell');
    if (notificationBell) {
        notificationBell.addEventListener('click', () => {
            showNotification('Tienes 3 notificaciones nuevas', 'info');
        });
    }
}

// ============================================
// UTILIDADES
// ============================================

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'short' };
    return date.toLocaleDateString('es-ES', options);
}

function updateGreeting() {
    const hour = new Date().getHours();
    const welcomeContent = document.querySelector('.welcome-content h1');
    
    if (welcomeContent) {
        let greeting = '¡Buenos días';
        if (hour >= 12 && hour < 18) {
            greeting = '¡Buenas tardes';
        } else if (hour >= 18) {
            greeting = '¡Buenas noches';
        }
        
        welcomeContent.textContent = `${greeting}, Alex! 👋`;
    }
}

function animateProgressBars() {
    const progressFills = document.querySelectorAll('.progress-fill');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0%';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
            }
        });
    }, { threshold: 0.5 });
    
    progressFills.forEach(fill => observer.observe(fill));
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    notification.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        background: ${type === 'success' ? 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: 0 8px 24px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 500;
        z-index: 3000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Añadir animaciones para notificaciones
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes fadeOut {
        to {
            opacity: 0;
            transform: scale(0.9);
        }
    }
`;
document.head.appendChild(notificationStyles);

// ============================================
// CARACTERÍSTICAS ADICIONALES
// ============================================

// Local Storage para persistencia básica
function saveToLocalStorage() {
    localStorage.setItem('studentDashboardData', JSON.stringify(dashboardData));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('studentDashboardData');
    if (saved) {
        return JSON.parse(saved);
    }
    return null;
}

// Actualizar cada 30 segundos
setInterval(() => {
    saveToLocalStorage();
}, 30000);

// Cargar datos guardados al iniciar
const savedData = loadFromLocalStorage();
if (savedData) {
    Object.assign(dashboardData, savedData);
}

// Exportar funciones globales
window.toggleAssignment = toggleAssignment;
window.deleteNote = deleteNote;

console.log('🎓 Student Dashboard Pro - ¡Listo para usar!');
