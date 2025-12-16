'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class usuario_grupo extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      

      
    }
  }
  usuario_grupo.init({
    id_usuario: DataTypes.INTEGER,
    id_grupo: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'usuario_grupo',
    tableName: 'usuario_grupos'
  });
  return usuario_grupo;
};