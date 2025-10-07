document.addEventListener('DOMContentLoaded', function() {
    const participantList = document.getElementById('participants');
    const permissionForm = document.getElementById('permission-form');
    const logEntries = document.getElementById('log-entries');

    // Example data - replace with real data from your backend
    const participants = [
        { id: 1, name: 'Alice', permission: 'read' },
        { id: 2, name: 'Bob', permission: 'write' },
        { id: 3, name: 'Charlie', permission: 'admin' }
    ];

    const activityLog = [
        { timestamp: '2023-10-01 12:00', action: 'Alice logged in' },
        { timestamp: '2023-10-01 12:05', action: 'Bob updated settings' }
    ];

    // Load participants into the dropdown and list
    function loadParticipants() {
        participants.forEach(participant => {
            const option = document.createElement('option');
            option.value = participant.id;
            option.textContent = participant.name;
            document.getElementById('participant').appendChild(option);

            const li = document.createElement('li');
            li.textContent = `${participant.name} (${participant.permission})`;
            participantList.appendChild(li);
        });
    }

    // Load activity log
    function loadActivityLog() {
        activityLog.forEach(entry => {
            const li = document.createElement('li');
            li.textContent = `[${entry.timestamp}] ${entry.action}`;
            logEntries.appendChild(li);
        });
    }

    // Handle permission form submission
    permissionForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const participantId = document.getElementById('participant').value;
        const permission = document.getElementById('permission').value;

        // Here you would send a request to your backend to update the permission
        console.log(`Updating participant ${participantId} to ${permission} permission`);

        // For now, just update the UI
        const participant = participants.find(p => p.id == participantId);
        if (participant) {
            participant.permission = permission;
            loadParticipants(); // Refresh the list
        }
    });

    // Initial load
    loadParticipants();
    loadActivityLog();
});