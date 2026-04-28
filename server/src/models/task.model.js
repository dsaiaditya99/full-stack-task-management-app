import { DataTypes, Model } from 'sequelize';

export class Task extends Model {}

export const initTaskModel = (sequelize) => {
  Task.init(
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
      },
      title: {
        type: DataTypes.STRING(140),
        allowNull: false
      },
      description: {
        type: DataTypes.TEXT,
        allowNull: true
      },
      status: {
        type: DataTypes.ENUM('pending', 'completed'),
        allowNull: false,
        defaultValue: 'pending'
      },
      dueDate: {
        type: DataTypes.DATEONLY,
        allowNull: true
      },
      userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onDelete: 'CASCADE'
      }
    },
    {
      sequelize,
      modelName: 'Task',
      tableName: 'tasks',
      indexes: [
        { fields: ['userId'] },
        { fields: ['userId', 'status'] }
      ]
    }
  );

  return Task;
};
