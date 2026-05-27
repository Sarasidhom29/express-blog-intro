import express from 'express';
import postsList from './data/postsList.js';

const port = process.env.SERVER_PORT || 3000;
const app = express();

app.use(express.static('public'));

app.get('/', (request, response) => {
    response.json(`Ecco il mio blog ${SERVER_PORT}`)
});

app.get('/bacheca', (request, response) => {
    response.json(postsList)
});

app.listen(port, (error)=> {
    
    if (error){
        console.error(error);
        return;
    }

    console.log(`Server started at port ${port}`);

});