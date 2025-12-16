'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class grupo extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      models.grupo.belongsToMany(models.usuario, {
        through: models.usuario_grupo,
        foreignKey: 'id_grupo',
        otherKey: 'id_usuario'
      });
    }
  }
  grupo.init({
    tema: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'grupo',
    tableName: 'grupos'
  });
  return grupo;
};