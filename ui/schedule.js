// Schedule Application JavaScript

global_appointments = [];
currentTime = new Date();

const baseurl = window.location.origin 

// Initialize the application
function main() {
    scheduleBtn = document.getElementById("getScheduleBtn")
    scheduleBtn.onclick = async (e) => {
        e.preventDefault();
        await fetchAppointments();
        updateScheduleSummary();
        showAllAppointments();
    }
}

function toUITime(servertime){
    return new Date(servertime * 1000)
}

// Load sample appointment data
async function fetchAppointments() {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    /* global_appointments = [
        {
            id: 1,
            title: "Team Standup Meeting",
            description: "Daily standup with the development team to discuss progress and blockers.",
            startTime: setTime(today, 9, 0),
            endTime: setTime(today, 9, 30),
            type: "meeting",
            priority: "high"
        },
        {
            id: 2,
            title: "Client Presentation",
            description: "Present quarterly results and future roadmap to key stakeholders.",
            startTime: setTime(today, 10, 30),
            endTime: setTime(today, 12, 0),
        },
        {
            id: 3,
            title: "Lunch Break",
            description: "Team lunch at the new restaurant downtown. Don't forget to make a reservation!",
            startTime: setTime(today, 12, 30),
            endTime: setTime(today, 13, 30),
        },
        {
            id: 4,
            title: "Code Review Session",
            description: "Review pull requests and discuss code improvements with senior developers.",
            startTime: setTime(today, 14, 0),
            endTime: setTime(today, 15, 30),
        },
        {
            id: 5,
            title: "Project Planning",
            description: "Plan next sprint activities and assign tasks to team members.",
            startTime: setTime(today, 16, 0),
            endTime: setTime(today, 17, 0),
        },
        {
            id: 6,
            title: "Doctor Appointment",
            description: "Annual health checkup with Dr. Smith at the medical center.",
            startTime: setTime(today, 18, 0),
            endTime: setTime(today, 19, 0),
        }
    ]; */

    schedule_input = {"grade_level": document.getElementById("userGrade").value,
                      "interests": document.getElementById("userInterests").value
                        }

    console.log(schedule_input)
    appointments_response = await fetch(baseurl + "/create_schedule", 
                                            {
                                                method: "POST",
                                                body: JSON.stringify(schedule_input)    
                                            })
    if (appointments_response.ok){
        global_appointments = await appointments_response.json()
        // Sort global_appointments by start time
        global_appointments.sort((a, b) => a.startTime - b.startTime);
    }                                     
}

// Helper function to set time for today
function setTime(date, hours, minutes) {
    const newDate = new Date(date);
    newDate.setHours(hours, minutes, 0, 0);
    return newDate;
}

// Update schedule summary
function updateScheduleSummary() {
    const countElement = document.getElementById('appointmentCount');
    
    const totalAppointments = global_appointments.length;
    
    countElement.textContent = `${totalAppointments} appointment${totalAppointments !== 1 ? 's' : ''}`;
}

// Format time for display
function dateToString(date) {
    return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}

// get duration
function getDuration(startTime, endTime) {
    const duration = (endTime - startTime) / (1000 * 60); // minutes
    const hours = Math.floor(duration / 60);
    const minutes = duration % 60;
    
    if (hours > 0) {
        return `${hours}h ${minutes > 0 ? minutes + 'm' : ''}`.trim();
    } else {
        return `${minutes}m`;
    }
}

// add global_appointments
function showAllAppointments() {
    const container = document.getElementById('appointmentsContainer');
    container.innerHTML = ""

    // adding all the global_appointments
    global_appointments.forEach((appointment, index) => {
            const appointmentCard = addAppointmentCard(appointment, index);
            container.appendChild(appointmentCard);
        });
}

// add appointment card element
function addAppointmentCard(appointment, index) {
    const card = document.createElement('div');
    card.className = `appointment-card ${status}`;
    card.style.animationDelay = `${index * 0.1}s`;

    const startTime = dateToString(toUITime(appointment.startTime))
    const endTime = dateToString(toUITime(appointment.endTime))
    const duration = getDuration(appointment.startTime, appointment.endTime);

    card.innerHTML = `
        <div class="appointment-header">
            <div>
                <div class="appointment-title">
                    ${appointment.activity}
                </div>
            </div>
        </div>
        <div class="appointment-time">
            <div class="time-start">
                <span>🕐</span>
                <span>${startTime}</span>
            </div>
            <div class="time-separator">→</div>
            <div class="time-end">
                <span>🕐</span>
                <span>${endTime}</span>
            </div>
            <div class="duration">
                <span>(${duration})</span>
            </div>
        </div>
        <div class="appointment-description">
            ${appointment.activity}
        </div>
    `;

    return card;
}

main()