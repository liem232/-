const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const { sequelize, Category, Supplier, Product } = require('./models');

const app = express();
app.use(bodyParser.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', async (req, res) => {
  const products = await Product.findAll({ include: [Category, Supplier], order: [['id', 'ASC']] });
  res.render('index', { products });
});

app.get('/add-product', async (req, res) => {
  const categories = await Category.findAll();
  const suppliers = await Supplier.findAll();
  res.render('add-product', { categories, suppliers });
});

app.post('/add-product', async (req, res) => {
  const { name, price, categoryId, supplierId } = req.body;
  if (!name || !price || !categoryId || !supplierId) return res.status(400).send('All fields are required');
  await Product.create({
    name,
    price: parseFloat(price),
    CategoryId: categoryId,
    SupplierId: supplierId
  });
  res.redirect('/');
});

app.get('/edit-product/:id', async (req, res) => {
  D
  const product = await Product.findByPk(req.params.id);
  if (!product) return res.status(404).send('Product not found');
  const categories = await Category.findAll();
  const suppliers = await Supplier.findAll();
  res.render('edit-product', { product, categories, suppliers });
});

app.post('/edit-product/:id', async (req, res) => {
  const { name, price, categoryId, supplierId } = req.body;
  await Product.update(
    { name, price: parseFloat(price), CategoryId: categoryId, SupplierId: supplierId },
    { where: { id: req.params.id } }
  );
  res.redirect('/');
});

app.post('/delete-product/:id', async (req, res) => {
  await Product.destroy({ where: { id: req.params.id } });
  res.redirect('/');
});

// simple pages to add category and supplier
app.get('/add-category', (req, res) => res.render('add-category'));
app.post('/add-category', async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).send('Name required');
  await Category.create({ name });
  res.redirect('/add-product');
});

app.get('/add-supplier', (req, res) => res.render('add-supplier'));
app.post('/add-supplier', async (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).send('Name required');
  await Supplier.create({ name });
  res.redirect('/add-product');
});

async function init() {
  await sequelize.sync({ force: true });
  await Category.bulkCreate([{ name: 'Телефоны' }, { name: 'Ноутбуки' }]);
  await Supplier.bulkCreate([{ name: 'Samsung' }, { name: 'HP' }]);
  await Product.create({ name: 'Galaxy S25', price: 799.99, CategoryId: 1, SupplierId: 1 });
  await Product.create({ name: 'HP Desepticon 3000', price: 1099.00, CategoryId: 2, SupplierId: 2 });
  console.log('DB initialized with sample data');
}

init().then(() => {
  app.listen(3000, () => console.log('Server started at http://localhost:3000'));
}).catch(err => console.error(err));
