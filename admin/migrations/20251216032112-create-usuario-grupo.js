'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('usuario_grupos', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      id_usuario: {
        type: Sequelize.INTEGER
      },
      id_grupo: {
        type: Sequelize.INTEGER
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    await queryInterface.addConstraint('usuario_grupos', {
      fields: ['id_usuario'],
      type: 'foreign key',
      name: 'fk_usuario_grupos_usuario',
      references: {
        table: 'usuarios',
        field: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    });

    await queryInterface.addConstraint('usuario_grupos', {
      fields: ['id_grupo'],
      type: 'foreign key',
      name: 'fk_usuario_grupos_grupo',
      references: {
        table: 'grupos',
        field: 'id'
      },
      onDelete: 'cascade',
      onUpdate: 'cascade'
    });


  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('usuario_grupos');
    await queryInterface.removeConstraint('usuario_grupos', 'fk_usuario_grupos_usuario');
    await queryInterface.removeConstraint('usuario_grupos', 'fk_usuario_grupos_grupo');
  }
};