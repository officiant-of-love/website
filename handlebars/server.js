import express from 'express';
import { engine } from 'express-handlebars';

import controllers from './controllers'

const app = express();
const PORT = process.env.PORT || 3000;

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(express.static(path.join(__dirname, 'public')));

app.use(controllers);

app.get('/', (req, res) => {
    res.render(home);
});

app.listen(PORT, () => console.log(`App listening on port ${PORT}!`));