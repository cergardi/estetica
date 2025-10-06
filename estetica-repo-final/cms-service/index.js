const express = require('express');
const app = express();
app.use(express.json());

let posts = [
  { id: '1', title: 'Cuida tu piel en verano', content: 'Consejos...' },
  { id: '2', title: 'Ventajas de la depilación láser', content: 'Info...' }
];

app.get('/posts', (req,res)=>res.json(posts));
app.get('/posts/:id', (req,res)=> {
  const p = posts.find(x=>x.id===req.params.id);
  if(!p) return res.status(404).json({message:'Not found'});
  res.json(p);
});
app.post('/posts', (req,res)=> {
  const { title, content } = req.body;
  const id = String(posts.length + 1);
  const newP = { id, title, content };
  posts.push(newP);
  res.json(newP);
});
app.put('/posts/:id', (req,res)=>{
  const p = posts.find(x=>x.id===req.params.id);
  if(!p) return res.status(404).json({message:'Not found'});
  p.title = req.body.title || p.title;
  p.content = req.body.content || p.content;
  res.json(p);
});
app.delete('/posts/:id', (req,res)=>{
  posts = posts.filter(x=>x.id!==req.params.id);
  res.json({ok:true});
});

app.listen(5001, ()=>console.log('CMS service running on :5001'));
