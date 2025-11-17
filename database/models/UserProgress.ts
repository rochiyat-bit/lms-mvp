import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from './index';
import User from './User';
import Lesson from './Lesson';
import Course from './Course';

interface UserProgressAttributes {
  id: number;
  userId: number;
  lessonId: number;
  courseId: number;
  completed: boolean;
  progress: number; // percentage 0-100
  lastWatchedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

interface UserProgressCreationAttributes extends Optional<UserProgressAttributes, 'id' | 'completed' | 'progress'> {}

class UserProgress extends Model<UserProgressAttributes, UserProgressCreationAttributes> implements UserProgressAttributes {
  public id!: number;
  public userId!: number;
  public lessonId!: number;
  public courseId!: number;
  public completed!: boolean;
  public progress!: number;
  public lastWatchedAt!: Date;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

UserProgress.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    lessonId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'lessons',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    courseId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'courses',
        key: 'id',
      },
      onUpdate: 'CASCADE',
      onDelete: 'CASCADE',
    },
    completed: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
    },
    progress: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      allowNull: false,
      validate: {
        min: 0,
        max: 100,
      },
      comment: 'Progress percentage (0-100)',
    },
    lastWatchedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: 'user_progress',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['userId', 'lessonId'],
      },
    ],
  }
);

// Define associations
UserProgress.belongsTo(User, { foreignKey: 'userId', as: 'user' });
UserProgress.belongsTo(Lesson, { foreignKey: 'lessonId', as: 'lesson' });
UserProgress.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });

User.hasMany(UserProgress, { foreignKey: 'userId', as: 'progress' });
Lesson.hasMany(UserProgress, { foreignKey: 'lessonId', as: 'userProgress' });
Course.hasMany(UserProgress, { foreignKey: 'courseId', as: 'userProgress' });

export default UserProgress;
