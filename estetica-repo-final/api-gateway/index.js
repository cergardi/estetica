const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, '../frontend')));

// Proxy /api/cms -> cms-service:5001, /api/booking -> booking-service:4001
app.use('/api/cms', createProxyMiddleware({ target: 'http://cms-service:5001', changeOrigin: true, pathRewrite: {'^/api/cms':''} }));
app.use('/api/booking', createProxyMiddleware({ target: 'http://booking-service:4001', changeOrigin: true, pathRewrite: {'^/api/booking':''} }));

app.get('/health', (req,res)=>res.json({ok:true, service:'api-gateway'}));
app.listen(3000, ()=>console.log('API Gateway on :3000'));
