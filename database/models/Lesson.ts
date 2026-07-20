import { DataTypes, Model, Optional } from 'sequelize';
import sequelize from './index';
import Course from './Course';

interface LessonAttributes {
  id: number;
  courseId: number;
  title: string;
  description: string;
  type: 'video' | 'text';
  content: string; // URL for video or HTML/Markdown for text
  duration: number; // in minutes
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}

interface LessonCreationAttributes extends Optional<LessonAttributes, 'id'> {}

class Lesson extends Model<LessonAttributes, LessonCreationAttributes> implements LessonAttributes {
  public id!: number;
  public courseId!: number;
  public title!: string;
  public description!: string;
  public type!: 'video' | 'text';
  public content!: string;
  public duration!: number;
  public order!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Lesson.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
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
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    type: {
      type: DataTypes.ENUM('video', 'text'),
      allowNull: false,
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false,
      comment: 'Video URL or Text content (HTML/Markdown)',
    },
    duration: {
      type: DataTypes.INTEGER,
      allowNull: false,
      comment: 'Duration in minutes',
    },
    order: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
  },
  {
    sequelize,
    tableName: 'lessons',
    timestamps: true,
  }
);

// Define associations
Lesson.belongsTo(Course, { foreignKey: 'courseId', as: 'course' });
Course.hasMany(Lesson, { foreignKey: 'courseId', as: 'lessons' });

export default Lesson;
