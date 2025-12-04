const express = require('express');
const app = express();

require('dotenv').config()

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/users', require('./routes/users.js'));
app.use('/news', require('./routes/news.js'))


module.exports = app;

if(require.main === module){
    const PORT = process.env.PORT || 3000
    app.listen(PORT, () => {
        console.log(`Server is running at ${PORT}`)
    })
}

module.exports = app;