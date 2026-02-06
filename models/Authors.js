import { Model, DataTypes } from 'sequelize';
import sequelize from '../clients/db.sequelize.mysql.js';

class Authors extends Model {
  getFullName() {
    return `${this.firstName} ${this.lastName}`;
  }
}

Authors.init(
  {
    id: {
      type: DataTypes.BIGINT,
      allowNull: false,
      primaryKey: true,
      autoIncrement: true

    },
    firstName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    lastName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    bio: {
      type: DataTypes.TEXT
    },
    birthYear: {
      type: DataTypes.INTEGER
    }
  },
  {
    sequelize,
    modelName: 'authors',
    tableName: 'authors',
    timestamps: true
  }
);

export default Authors;
