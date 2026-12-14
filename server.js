const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Welcome to MyApp!');
});

app.listen(3000, () => {
    console.log('MyApp server running on port 3000');
});