const express = require('express');
const app = express();
app.use(express.json());

let bookings = [];
let nextId = 1;

app.post('/book', (req,res)=>{
  const { serviceId, date, client } = req.body;
  if(!serviceId || !date || !client) return res.status(400).json({ ok:false, message:'Faltan campos' });
  const booking = { id: nextId++, serviceId, date, client, status:'pending' };
  bookings.push(booking);
  res.json({ ok:true, message:'Cita creada', booking });
});

app.get('/availability', (req,res)=>{
  res.json({ok:true, slots:['2025-10-10T10:00','2025-10-10T11:00']});
});

app.get('/bookings', (req,res)=>res.json(bookings));

app.listen(4001, ()=>console.log('Booking service running on :4001'));
