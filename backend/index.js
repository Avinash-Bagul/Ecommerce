import express from 'express';
import dotenv from 'dotenv';
import AuthRoutes from './routes/AuthRoutes.js';
import UserRoutes from './routes/UserRoutes.js';
import ProductRoutes from './routes/ProductRoutes.js';
import CartRoutes from './routes/CartRoutes.js';
import OrderRoutes from './routes/OrderRoutes.js';
import connectDb from './config/Db.js';
import cors from 'cors';
import cookieParser from 'cookie-parser';

dotenv.config();
connectDb();

const port = process.env.PORT || 7000;
const app = express();
app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);

app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res) => {
    res.send("Backend running successfully");
})


app.use('/api/auth', AuthRoutes);
app.use('/api/users', UserRoutes);
app.use('/api', ProductRoutes);
app.use('/api/cart', CartRoutes);
app.use('/api/orders', OrderRoutes);

app.listen(port, () => {
    console.log(`Server is running at ${port}`);
})