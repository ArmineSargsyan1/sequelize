import { Model, DataTypes } from 'sequelize';
import sequelize from '../clients/db.sequelize.mysql.js';
import Books from './Books.js';
import Members from './Members.js';

class Borrowings extends Model {}

Borrowings.init(
  {
    id: {
      type: DataTypes.BIGINT,
      primaryKey: true,
      autoIncrement: true,
      allowNull: false
    },
    borrowDate: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    returnDate: {
      type: DataTypes.DATE
    },
    status: {
      type: DataTypes.STRING,
      defaultValue: 'borrowed',
      validate: {
        isIn: [['borrowed', 'returned']]
      }
    }
  },
  {
    sequelize,
    modelName: 'borrowings',
    tableName: 'borrowings',
    timestamps: true
  }
);

Books.belongsToMany(Members, { through: Borrowings });
Members.belongsToMany(Books, { through: Borrowings });

export default Borrowings;
