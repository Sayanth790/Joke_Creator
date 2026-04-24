import express from 'express';
import axios from 'axios';
const app = express();
const PORT = 3000;
app.use(express.static('public'));
app.set('view engine', 'ejs');

const JOKE_API_URL = "https://v2.jokeapi.dev/joke/Any";

app.get('/', (req, res) => {
    res.render('index.ejs', { joke: null, setup: null, delivery: null });
});
app.post('/joke', async (req, res) => {
    try {
        const response = await axios.get(JOKE_API_URL);
        const joke = response.data;
       let jokeText ;
       
        if(response.data.type === 'single') {
            jokeText = response.data.joke;
       
        } else if(response.data.type === 'twopart') {
            jokeText = response.data.setup + " ... " + response.data.delivery;
        }
         res.render('index', { joke: jokeText }); 
    } catch (error) {
        console.error('Error fetching joke:', error);
        res.status(500).json({ error: 'Failed to fetch joke' });
      
    }});
    
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});