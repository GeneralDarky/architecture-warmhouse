const express = require('express');
const app = express();
const PORT = process.env.PORT || 8081;
const LOCATION_TO_ID = {
    'Living Room': '1',
    'Bedroom': '2',
    'Kitchen': '3',
};
const ID_TO_LOCATION = {
    '1': 'Living Room',
    '2': 'Bedroom',
    '3': 'Kitchen',
};
function getTemperature() {
    return Math.round((10 + Math.random() * 20) * 10) / 10
}

function buildResponse(location, sensorId) {
    if (!location) {
        location = ID_TO_LOCATION[sensorId] || 'Unknown';
    }
    if (!sensorId) {
        sensorId = LOCATION_TO_ID[location] || '0';
    }
    return {
        value: getTemperature(),
        unit: '°C',
        timestamp: new Date().toISOString(),
        location: location,
        status: 'active',
        sensor_id: sensorId,
        sensor_type: 'temperature',
        description: `Temperature sensor in ${location}`,
    };
}

app.get('/temperature', (req, res) => {
    const location = req.query.location || '';
    res.json(buildResponse(location, ''));
});

app.get('/temperature/:id', (req, res) => {
    const sensorId = req.params.id;
    const location = req.query.location || '';
    res.json(buildResponse(location, sensorId));
});

app.listen(PORT, () => {
    console.log(`temperature-api listening on port ${PORT}`);
});


