require('dotenv').config()
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const helmet = require('helmet');
const userRoutes = require('./routes/User');
const errorHandler = require('./middleware/errorHandler');



const app = express();


 // security middlewares   
app.use(express.json());
app.use(cors());
app.use(helmet());


app.use('/api/v1/auth', userRoutes);

app.use('/api/v1/tasks', require('./routes/taskRoutes'));

app.use(errorHandler);


connectDB().then(() => {
    app.listen(process.env.PORT, () => {
        console.log('Server running on port ' + process.env.PORT);
    });
});



module.exports = app;