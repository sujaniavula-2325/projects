// Simple alert when appointment is booked
document.getElementById('appointmentForm').onsubmit = function() {
    alert('Appointment Booked!');
    return false; // prevent page reload
};
