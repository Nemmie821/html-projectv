const express = require('express');
const bodyParser = require('body-parser');
const app = express();

app.use(bodyParser.json());

let participants = [
    { id: 1, name: 'Alice', permission: 'read' },
    { id: 2, name: 'Bob', permission: 'write' },
    { id: 3, name: 'Charlie', permission: 'admin' }
];

let activityLog = [];

// Get participants
app.get('/api/participants', (req, res) => {
    res.json(participants);
});

// Update permission
app.post('/api/update-permission', (req, res) => {
    const { participantId, permission } = req.body;
    const participant = participants.find(p => p.id == participantId);
    if (participant) {
        participant.permission = permission;
        activityLog.push({ timestamp: new Date(), action: `Updated ${participant.name} to ${permission} permission` });
        res.json({ success: true });
    } else {
        res.status(404).json({ success: false, message: 'Participant not found' });
    }
});

// Get activity log
app.get('/api/activity-log', (req, res) => {
    res.json(activityLog);
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});