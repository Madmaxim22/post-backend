import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

const PORT = 7070;
let posts = [];

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.get('/posts', (req, res) => {
    res.json(posts);
});

app.post('/posts', (req, res) => {
    const { content } = req.body;
    const id = uuidv4();
    const newPost = { id, content, createdAt: new Date().toISOString() };
    posts.push(newPost);
    res.status(201).json({ message: 'Post created' });
});

app.get('/posts/:id', (req, res) => {
    const { id } = req.params;
    const post = posts.find(post => post.id === id);
    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }
    res.status(200).json(post); 
});

app.put('/posts/:id', (req, res) => {
    const { id } = req.params;
    const { content } = req.body;
    const post = posts.find(post => post.id === id);
    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }
    post.content = content;
    res.status(200).json({ message: 'Post updated' });  
});

app.delete('/posts/:id', (req, res) => {
    const { id } = req.params;
    const post = posts.find(post => post.id === id);
    if (!post) {
        return res.status(404).json({ error: 'Post not found' });
    }
    posts = posts.filter(post => post.id !== id);
    res.json({ message: 'Post deleted' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});