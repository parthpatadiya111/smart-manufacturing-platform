import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ─────────────────────────────────────────────
// MONGOOSE SCHEMAS
// ─────────────────────────────────────────────

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  company: { type: String },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const productSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true },
  desc: { type: String, required: true },
  specs: { type: [String], default: [] },
  price: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  minStock: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String },
  role: { type: String, enum: ['admin', 'vendor', 'customer'], default: 'customer' },
  gstNumber: { type: String },
  company: { type: String },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const orderSchema = new mongoose.Schema({
  orderId: { type: String, required: true, unique: true },
  customerId: { type: String, required: true },
  vendorId: { type: String },
  items: [{
    productId: { type: String },
    name: { type: String },
    quantity: { type: Number },
    price: { type: Number }
  }],
  totalAmount: { type: Number, required: true },
  status: { type: String, enum: ['Pending', 'Confirmed', 'In Production', 'In Transit', 'Delivered', 'Cancelled'], default: 'Pending' },
  paymentStatus: { type: String, enum: ['Unpaid', 'Partial', 'Paid'], default: 'Unpaid' },
  deliveryDate: { type: Date },
  notes: { type: String },
  createdAt: { type: Date, default: Date.now }
});

const supportTicketSchema = new mongoose.Schema({
  ticketId: { type: String, required: true, unique: true },
  userId: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  priority: { type: String, enum: ['Low', 'Medium', 'High', 'Urgent'], default: 'Medium' },
  status: { type: String, enum: ['Open', 'In Progress', 'Resolved', 'Closed'], default: 'Open' },
  createdAt: { type: Date, default: Date.now }
});

const Inquiry = mongoose.model('Inquiry', inquirySchema);
const Product = mongoose.model('Product', productSchema);
const User = mongoose.model('User', userSchema);
const Order = mongoose.model('Order', orderSchema);
const SupportTicket = mongoose.model('SupportTicket', supportTicketSchema);

// ─────────────────────────────────────────────
// IN-MEMORY FALLBACK DATA
// ─────────────────────────────────────────────
let isDbConnected = false;

let memoryProducts = [
  { id: '1', name: 'Precision Steel Pipes', category: 'Steel', image: '/images/product_pipes.png', desc: 'High-grade seamless pipes.', specs: ['Grade: SS304/316', 'Thickness: 2mm-20mm'], price: 240, stock: 840, minStock: 200 },
  { id: '2', name: 'CNC Machined Gears', category: 'Machinery', image: '/images/product_gears.png', desc: 'Custom helical and spur gears.', specs: ['Material: Alloy Steel', 'Tolerance: ±0.01mm'], price: 85, stock: 120, minStock: 150 },
  { id: '3', name: 'Industrial Plastic Housing', category: 'Plastics', image: '/images/product_nylon.png', desc: 'Injection molded nylon components.', specs: ['Material: Nylon 66', 'Heat Deflection: 200°C'], price: 45, stock: 2400, minStock: 500 },
  { id: '4', name: 'Automotive Shafts', category: 'Machinery', image: '/images/product_shafts.png', desc: 'Forged transmission shafts.', specs: ['Process: Forging', 'Testing: Ultrasonic'], price: 120, stock: 0, minStock: 100 }
];

let memoryOrders = [
  { orderId: 'ORD-9901', customerId: 'cust-1', items: [{ name: 'Precision Steel Pipes', quantity: 100, price: 240 }], totalAmount: 24000, status: 'In Transit', paymentStatus: 'Paid', createdAt: new Date() },
  { orderId: 'ORD-9902', customerId: 'cust-2', items: [{ name: 'CNC Machined Gears', quantity: 50, price: 85 }], totalAmount: 4250, status: 'Pending', paymentStatus: 'Unpaid', createdAt: new Date() }
];

let memoryUsers = [
  { id: 'u-1', name: 'Admin User', email: 'admin@indusmanufacturing.in', role: 'admin', isActive: true },
  { id: 'u-2', name: 'ABC Materials', email: 'vendor@abcmaterials.com', role: 'vendor', isActive: true, company: 'ABC Materials Pvt Ltd', gstNumber: '24AAABC1234D1Z5' },
  { id: 'u-3', name: 'Rahul Mehta', email: 'rahul.mehta@client.com', role: 'customer', isActive: true }
];

let memoryTickets = [
  { ticketId: 'TKT-001', userId: 'u-3', subject: 'Delay in Order ORD-9901', message: 'My order is delayed.', priority: 'High', status: 'Open', createdAt: new Date() }
];

// ─────────────────────────────────────────────
// DATABASE CONNECTION
// ─────────────────────────────────────────────
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(async () => {
      console.log('✅ MongoDB Connected');
      isDbConnected = true;
      const count = await Product.countDocuments();
      if (count === 0) {
        await Product.insertMany(memoryProducts);
        console.log('🌱 Seeded default products');
      }
    })
    .catch(err => console.log('❌ MongoDB Error:', err.message));
} else {
  console.log('⚠️  Memory Mode (MONGODB_URI not set)');
}

// ─────────────────────────────────────────────
// HEALTH CHECK
// ─────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', db: isDbConnected ? 'connected' : 'memory-mode', timestamp: new Date() });
});

// ─────────────────────────────────────────────
// INQUIRY ROUTES
// ─────────────────────────────────────────────
app.post('/api/inquiries', async (req, res) => {
  try {
    const inquiry = new Inquiry(req.body);
    if (isDbConnected) await inquiry.save();
    console.log(`📩 New inquiry from ${req.body.name}`);
    res.status(201).json({ message: 'Inquiry submitted successfully', data: inquiry });
  } catch (err) {
    res.status(500).json({ message: 'Error submitting inquiry', error: err.message });
  }
});

app.get('/api/inquiries', async (req, res) => {
  try {
    const inquiries = isDbConnected ? await Inquiry.find().sort({ createdAt: -1 }) : [];
    res.json(inquiries);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ─────────────────────────────────────────────
// PRODUCT ROUTES
// ─────────────────────────────────────────────
app.get('/api/products', async (req, res) => {
  try {
    const products = isDbConnected ? await Product.find().sort({ createdAt: -1 }) : memoryProducts;
    res.json(products);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.get('/api/products/:id', async (req, res) => {
  try {
    const product = isDbConnected
      ? await Product.findOne({ id: req.params.id })
      : memoryProducts.find(p => p.id === req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/api/products', async (req, res) => {
  try {
    const data = { ...req.body, id: Date.now().toString() };
    if (isDbConnected) { const p = new Product(data); await p.save(); return res.status(201).json(p); }
    memoryProducts.unshift(data);
    res.status(201).json(data);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.put('/api/products/:id', async (req, res) => {
  try {
    if (isDbConnected) {
      const p = await Product.findOneAndUpdate({ id: req.params.id }, req.body, { new: true });
      return res.json(p);
    }
    const i = memoryProducts.findIndex(p => p.id === req.params.id);
    if (i === -1) return res.status(404).json({ message: 'Not found' });
    memoryProducts[i] = { ...memoryProducts[i], ...req.body };
    res.json(memoryProducts[i]);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.delete('/api/products/:id', async (req, res) => {
  try {
    if (isDbConnected) { await Product.findOneAndDelete({ id: req.params.id }); return res.json({ message: 'Deleted' }); }
    memoryProducts = memoryProducts.filter(p => p.id !== req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ─────────────────────────────────────────────
// ORDER ROUTES
// ─────────────────────────────────────────────
app.get('/api/orders', async (req, res) => {
  try {
    const orders = isDbConnected ? await Order.find().sort({ createdAt: -1 }) : memoryOrders;
    res.json(orders);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/api/orders', async (req, res) => {
  try {
    const orderId = 'ORD-' + Date.now().toString().slice(-6);
    const data = { ...req.body, orderId };
    if (isDbConnected) { const o = new Order(data); await o.save(); return res.status(201).json(o); }
    memoryOrders.unshift(data);
    res.status(201).json(data);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.patch('/api/orders/:orderId/status', async (req, res) => {
  try {
    const { status, paymentStatus } = req.body;
    if (isDbConnected) {
      const o = await Order.findOneAndUpdate({ orderId: req.params.orderId }, { status, paymentStatus }, { new: true });
      return res.json(o);
    }
    const o = memoryOrders.find(o => o.orderId === req.params.orderId);
    if (o) { if (status) o.status = status; if (paymentStatus) o.paymentStatus = paymentStatus; }
    res.json(o || { message: 'Not found' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ─────────────────────────────────────────────
// USER ROUTES
// ─────────────────────────────────────────────
app.get('/api/users', async (req, res) => {
  try {
    const users = isDbConnected ? await User.find().sort({ createdAt: -1 }) : memoryUsers;
    res.json(users);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/api/users', async (req, res) => {
  try {
    if (isDbConnected) { const u = new User(req.body); await u.save(); return res.status(201).json(u); }
    const u = { ...req.body, id: 'u-' + Date.now() };
    memoryUsers.push(u);
    res.status(201).json(u);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.patch('/api/users/:id/status', async (req, res) => {
  try {
    const { isActive } = req.body;
    if (isDbConnected) {
      const u = await User.findByIdAndUpdate(req.params.id, { isActive }, { new: true });
      return res.json(u);
    }
    const u = memoryUsers.find(u => u.id === req.params.id);
    if (u) u.isActive = isActive;
    res.json(u || { message: 'Not found' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ─────────────────────────────────────────────
// SUPPORT TICKET ROUTES
// ─────────────────────────────────────────────
app.get('/api/tickets', async (req, res) => {
  try {
    const tickets = isDbConnected ? await SupportTicket.find().sort({ createdAt: -1 }) : memoryTickets;
    res.json(tickets);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.post('/api/tickets', async (req, res) => {
  try {
    const ticketId = 'TKT-' + Date.now().toString().slice(-5);
    const data = { ...req.body, ticketId };
    if (isDbConnected) { const t = new SupportTicket(data); await t.save(); return res.status(201).json(t); }
    memoryTickets.unshift(data);
    res.status(201).json(data);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

app.patch('/api/tickets/:ticketId/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (isDbConnected) {
      const t = await SupportTicket.findOneAndUpdate({ ticketId: req.params.ticketId }, { status }, { new: true });
      return res.json(t);
    }
    const t = memoryTickets.find(t => t.ticketId === req.params.ticketId);
    if (t) t.status = status;
    res.json(t || { message: 'Not found' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// ─────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`🏭 Manufacturing Backend running on port ${PORT}`);
});
