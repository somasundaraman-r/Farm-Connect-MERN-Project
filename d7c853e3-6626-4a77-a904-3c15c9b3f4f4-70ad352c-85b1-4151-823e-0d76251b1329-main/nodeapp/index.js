const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors')
require('dotenv').config();
const userRouter = require('./routers/userRouter');
const feedRouter = require('./routers/feedRouter');
const requestRouter = require('./routers/requestRouter');
const liveStockRouter = require('./routers/liveStockRouter');

const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const app = express();
const port = 8080;

app.disable('x-powered-by');
app.disable('etag')
app.use(express.json({
    limit: '10mb'
}));
app.use(cors({
    origin: 'https://8081-eceeaeccefccdefbebddafeffadcbedb.premiumproject.examly.io',
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Authorization', 'Content-Type'],
    credentials: true

}));

const swaggerOptions = {
    swaggerDefinition: {
        openapi: '3.0.0',
        info: {
            title: 'FarmConnect API',
            version: '1.0.0',
            description: 'API documentation for the FarmConnect application.',
        },
        servers: [
            {
                url: `https://8080-eceeaeccefccdefbebddafeffadcbedb.premiumproject.examly.io`,
                description: 'Development server',
            },
        ],
    },
    apis: ['./swagger/*.js'],
};

const swaggerDocs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));


app.use('/api/v1/user', userRouter);
app.use('/api/v1/feed', feedRouter);
app.use('/api/v1/request', requestRouter);
app.use('/api/v1/livestock', liveStockRouter);

mongoose.connect('mongodb://127.0.0.1:27017/FarmConnect', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => {
        console.log(`Database is connected`);
        app.listen(port, () => {
            console.log(`Server listened for ${port}`);
        })
    })
    .catch(error => console.log(error));