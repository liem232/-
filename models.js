const { Sequelize, DataTypes } = require('sequelize');
const sequelize = new Sequelize({ dialect: 'sqlite', storage: './database.sqlite', logging: false });

const Category = sequelize.define('Category', {
  name: { type: DataTypes.STRING, allowNull: false }
});
const Supplier = sequelize.define('Supplier', {
  name: { type: DataTypes.STRING, allowNull: false }
});
const Product = sequelize.define('Product', {
  name: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.FLOAT, allowNull: false }
});

Category.hasMany(Product);
Supplier.hasMany(Product);
Product.belongsTo(Category);
Product.belongsTo(Supplier);

module.exports = { sequelize, Category, Supplier, Product };
