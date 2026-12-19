const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');

const controllers = require('./controllers');

const app = express();
const PORT = process.env.PORT || 3000;

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(controllers);

app.listen(PORT, () => console.log(`App listening on port ${PORT}!`));