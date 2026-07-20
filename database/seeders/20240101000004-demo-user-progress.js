'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('user_progress', [
      // John Doe's progress (userId: 2)
      {
        userId: 2,
        lessonId: 1,
        courseId: 1,
        completed: true,
        progress: 100,
        lastWatchedAt: new Date('2024-01-15'),
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
      },
      {
        userId: 2,
        lessonId: 2,
        courseId: 1,
        completed: true,
        progress: 100,
        lastWatchedAt: new Date('2024-01-16'),
        createdAt: new Date('2024-01-16'),
        updatedAt: new Date('2024-01-16'),
      },
      {
        userId: 2,
        lessonId: 3,
        courseId: 1,
        completed: false,
        progress: 60,
        lastWatchedAt: new Date('2024-01-17'),
        createdAt: new Date('2024-01-17'),
        updatedAt: new Date('2024-01-17'),
      },
      {
        userId: 2,
        lessonId: 5,
        courseId: 2,
        completed: true,
        progress: 100,
        lastWatchedAt: new Date('2024-01-18'),
        createdAt: new Date('2024-01-18'),
        updatedAt: new Date('2024-01-18'),
      },

      // Jane Smith's progress (userId: 3)
      {
        userId: 3,
        lessonId: 1,
        courseId: 1,
        completed: true,
        progress: 100,
        lastWatchedAt: new Date('2024-01-14'),
        createdAt: new Date('2024-01-14'),
        updatedAt: new Date('2024-01-14'),
      },
      {
        userId: 3,
        lessonId: 2,
        courseId: 1,
        completed: true,
        progress: 100,
        lastWatchedAt: new Date('2024-01-14'),
        createdAt: new Date('2024-01-14'),
        updatedAt: new Date('2024-01-14'),
      },
      {
        userId: 3,
        lessonId: 3,
        courseId: 1,
        completed: true,
        progress: 100,
        lastWatchedAt: new Date('2024-01-15'),
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
      },
      {
        userId: 3,
        lessonId: 4,
        courseId: 1,
        completed: true,
        progress: 100,
        lastWatchedAt: new Date('2024-01-15'),
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
      },
      {
        userId: 3,
        lessonId: 8,
        courseId: 3,
        completed: false,
        progress: 30,
        lastWatchedAt: new Date('2024-01-16'),
        createdAt: new Date('2024-01-16'),
        updatedAt: new Date('2024-01-16'),
      },

      // Bob Wilson's progress (userId: 4)
      {
        userId: 4,
        lessonId: 10,
        courseId: 4,
        completed: true,
        progress: 100,
        lastWatchedAt: new Date('2024-01-10'),
        createdAt: new Date('2024-01-10'),
        updatedAt: new Date('2024-01-10'),
      },
      {
        userId: 4,
        lessonId: 11,
        courseId: 4,
        completed: false,
        progress: 45,
        lastWatchedAt: new Date('2024-01-12'),
        createdAt: new Date('2024-01-12'),
        updatedAt: new Date('2024-01-12'),
      },
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('user_progress', null, {});
  },
};
