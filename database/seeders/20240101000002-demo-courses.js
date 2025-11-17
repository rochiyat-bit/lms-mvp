'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('courses', [
      {
        title: 'Introduction to Web Development',
        description: 'Learn the basics of web development including HTML, CSS, and JavaScript. This comprehensive course will take you from beginner to intermediate level, covering all essential concepts needed to build modern websites.',
        thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
        duration: 180,
        level: 'beginner',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Advanced React and Next.js',
        description: 'Master React and Next.js by building real-world applications. Learn advanced concepts like Server Components, App Router, API Routes, and deployment strategies.',
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800',
        duration: 240,
        level: 'advanced',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Database Design with PostgreSQL',
        description: 'Comprehensive guide to database design and PostgreSQL. Learn SQL, normalization, indexing, and advanced query optimization techniques.',
        thumbnail: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800',
        duration: 150,
        level: 'intermediate',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        title: 'Full Stack Development Bootcamp',
        description: 'Complete full-stack development course covering frontend, backend, databases, and deployment. Build multiple projects from scratch.',
        thumbnail: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
        duration: 480,
        level: 'beginner',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('courses', null, {});
  },
};
