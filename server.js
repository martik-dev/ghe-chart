// server.js
const express = require('express');
const { ChartJSNodeCanvas } = require('chartjs-node-canvas');

const app = express();
const port = 3000;
app.use(express.json());

const width = 1600;
const height = 1200;
const chartJSNodeCanvas = new ChartJSNodeCanvas({ width, height });

app.post('/chart', async (req, res) => {
    try {
        const { labels, values } = req.body;

        const configuration = {
            type: 'line',
            data: { labels, datasets: [{ label:'Property Views', data: values, borderColor:'rgba(0,150,136,1)', backgroundColor:'rgba(0,150,136,0.3)', fill:true, tension:0.4, borderWidth:4 }] }
        };

        const buffer = await chartJSNodeCanvas.renderToBuffer(configuration);

        // Convert buffer to Base64
        const base64Image = buffer.toString('base64');

        res.json({ success: true, image: base64Image });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

app.listen(port, '0.0.0.0', () => console.log('Chart server running'));