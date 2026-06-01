require('dotenv').config();

const express = require('express');
const swaggerJsDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const sequelize = require('./Database/config');

// Import models so Sequelize knows them before sync
require('./Model/userModel');
require('./Model/vendorModel');
require('./Model/productModel');
require('./Model/categoryModel');
require('./Model/Cart');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// --- Swagger Configuration ---
const swaggerOptions = {
    swaggerDefinition: {
        openapi: '3.0.0',
        info: {
            title: 'E-commerce API',
            version: '1.0.0',
            description: 'API for User, Vendor and Product Management',
        },
        servers: [
            {
                url: `http://localhost:${port}`,
            },
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                },
            },
        },
        security: [
            {
                bearerAuth: [],
            },
        ],
    },
    apis: ['./Controller/*.js', './routes/*.js'],
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocs));

// --- Routes ---
const userRoutes = require('./routes/userRoutes');
const vendorRoutes = require('./routes/vendorRoutes');
const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const cartRoutes = require('./routes/cartRouter');
const orderRoutes = require('./routes/orderroutes');
const orderItemRoutes = require('./routes/orderItemRoutes');

app.use('/api/users', userRoutes);
app.use('/api/vendors', vendorRoutes);
app.use('/api/products', productRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/order-items', orderItemRoutes);

// --- Database Synchronization ---
sequelize.sync({ alter: true })
    .then(() => {
        console.log('✅ Database synchronized successfully.');

        app.listen(port, () => {
            console.log(`✅ Server is running at http://localhost:${port}`);
            console.log(`📖 Swagger docs available at http://localhost:${port}/api-docs`);
        });
    })
    .catch((err) => {
        console.error('❌ Database sync error:', err);
    });