import { sequelize } from '../config/database.js';
import { initUserModel, User } from './user.model.js';
import { initTaskModel, Task } from './task.model.js';

initUserModel(sequelize);
initTaskModel(sequelize);

User.hasMany(Task, {
  foreignKey: 'userId',
  as: 'tasks',
  onDelete: 'CASCADE'
});

Task.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

export { sequelize, User, Task };
