require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const app = require('./app');
const connectDB = require('./src/config/database');

const PORT = process.env.PORT || 3000;

console.log('MongoDB URI loaded:', Boolean(process.env.MONGO_URI));

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();