'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.bulkInsert('lessons', [
      // Course 1: Introduction to Web Development
      {
        courseId: 1,
        title: 'Welcome to Web Development',
        description: 'Introduction to the course and what you will learn',
        type: 'video',
        content: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
        duration: 10,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        courseId: 1,
        title: 'HTML Basics',
        description: 'Learn the fundamentals of HTML',
        type: 'text',
        content: `
          <h2>HTML Basics</h2>
          <p>HTML (HyperText Markup Language) is the standard markup language for creating web pages.</p>
          <h3>Key Concepts:</h3>
          <ul>
            <li><strong>Elements:</strong> Building blocks of HTML (e.g., &lt;div&gt;, &lt;p&gt;, &lt;h1&gt;)</li>
            <li><strong>Attributes:</strong> Provide additional information about elements</li>
            <li><strong>Semantic HTML:</strong> Using meaningful tags for better structure</li>
          </ul>
          <h3>Example:</h3>
          <pre><code>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;My First Page&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Hello World!&lt;/h1&gt;
    &lt;p&gt;This is my first HTML page.&lt;/p&gt;
  &lt;/body&gt;
&lt;/html&gt;</code></pre>
        `,
        duration: 30,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        courseId: 1,
        title: 'CSS Fundamentals',
        description: 'Understanding CSS and styling',
        type: 'video',
        content: 'https://www.youtube.com/watch?v=yfoY53QXEnI',
        duration: 45,
        order: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        courseId: 1,
        title: 'JavaScript Introduction',
        description: 'Getting started with JavaScript programming',
        type: 'text',
        content: `
          <h2>JavaScript Introduction</h2>
          <p>JavaScript is a programming language that enables interactive web pages.</p>
          <h3>Core Concepts:</h3>
          <ul>
            <li><strong>Variables:</strong> Store and manipulate data (let, const, var)</li>
            <li><strong>Functions:</strong> Reusable blocks of code</li>
            <li><strong>Events:</strong> Respond to user interactions</li>
            <li><strong>DOM Manipulation:</strong> Dynamically change page content</li>
          </ul>
          <h3>Example:</h3>
          <pre><code>// Variables
const name = "John";
let age = 25;

// Function
function greet(person) {
  return \`Hello, \${person}!\`;
}

// DOM Manipulation
document.getElementById('btn').addEventListener('click', () => {
  alert(greet(name));
});</code></pre>
        `,
        duration: 35,
        order: 4,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      // Course 2: Advanced React and Next.js
      {
        courseId: 2,
        title: 'Next.js App Router Overview',
        description: 'Understanding the new App Router in Next.js',
        type: 'video',
        content: 'https://www.youtube.com/watch?v=gSSsZReIFRk',
        duration: 25,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        courseId: 2,
        title: 'Server Components Deep Dive',
        description: 'Learn about React Server Components',
        type: 'text',
        content: `
          <h2>React Server Components</h2>
          <p>Server Components allow you to render components on the server, reducing client-side JavaScript.</p>
          <h3>Benefits:</h3>
          <ul>
            <li>Reduced bundle size</li>
            <li>Direct database access</li>
            <li>Improved performance</li>
            <li>Better SEO</li>
          </ul>
          <h3>Example:</h3>
          <pre><code>// app/posts/page.tsx (Server Component)
async function getPosts() {
  const res = await fetch('https://api.example.com/posts');
  return res.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  return (
    &lt;div&gt;
      {posts.map(post => (
        &lt;article key={post.id}&gt;
          &lt;h2&gt;{post.title}&lt;/h2&gt;
          &lt;p&gt;{post.content}&lt;/p&gt;
        &lt;/article&gt;
      ))}
    &lt;/div&gt;
  );
}</code></pre>
        `,
        duration: 40,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        courseId: 2,
        title: 'API Routes and Server Actions',
        description: 'Building APIs in Next.js',
        type: 'video',
        content: 'https://www.youtube.com/watch?v=FKZAXFjxlJI',
        duration: 35,
        order: 3,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      // Course 3: Database Design with PostgreSQL
      {
        courseId: 3,
        title: 'PostgreSQL Fundamentals',
        description: 'Introduction to PostgreSQL database',
        type: 'video',
        content: 'https://www.youtube.com/watch?v=qw--VYLpxG4',
        duration: 30,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        courseId: 3,
        title: 'Database Normalization',
        description: 'Understanding database normalization principles',
        type: 'text',
        content: `
          <h2>Database Normalization</h2>
          <p>Normalization is the process of organizing data to reduce redundancy and improve data integrity.</p>
          <h3>Normal Forms:</h3>
          <ul>
            <li><strong>1NF:</strong> Eliminate repeating groups</li>
            <li><strong>2NF:</strong> Remove partial dependencies</li>
            <li><strong>3NF:</strong> Remove transitive dependencies</li>
          </ul>
          <h3>Example:</h3>
          <pre><code>-- Unnormalized
CREATE TABLE orders (
  order_id INT,
  customer_name VARCHAR(100),
  customer_email VARCHAR(100),
  product1 VARCHAR(100),
  product2 VARCHAR(100)
);

-- Normalized (3NF)
CREATE TABLE customers (
  customer_id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100) UNIQUE
);

CREATE TABLE orders (
  order_id SERIAL PRIMARY KEY,
  customer_id INT REFERENCES customers(customer_id),
  order_date TIMESTAMP DEFAULT NOW()
);

CREATE TABLE order_items (
  order_item_id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(order_id),
  product_id INT REFERENCES products(product_id),
  quantity INT
);</code></pre>
        `,
        duration: 45,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },

      // Course 4: Full Stack Development Bootcamp
      {
        courseId: 4,
        title: 'Full Stack Architecture Overview',
        description: 'Understanding full-stack application architecture',
        type: 'video',
        content: 'https://www.youtube.com/watch?v=Sxxw3qtb3_g',
        duration: 20,
        order: 1,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        courseId: 4,
        title: 'RESTful API Design',
        description: 'Best practices for designing REST APIs',
        type: 'text',
        content: `
          <h2>RESTful API Design</h2>
          <p>REST (Representational State Transfer) is an architectural style for building web services.</p>
          <h3>Key Principles:</h3>
          <ul>
            <li><strong>Resources:</strong> Everything is a resource (users, posts, etc.)</li>
            <li><strong>HTTP Methods:</strong> GET, POST, PUT, DELETE</li>
            <li><strong>Status Codes:</strong> 200 (OK), 201 (Created), 404 (Not Found), etc.</li>
            <li><strong>Stateless:</strong> Each request is independent</li>
          </ul>
          <h3>Example Endpoints:</h3>
          <pre><code>GET    /api/users           # Get all users
GET    /api/users/:id       # Get specific user
POST   /api/users           # Create new user
PUT    /api/users/:id       # Update user
DELETE /api/users/:id       # Delete user

# Response format (JSON)
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com"
  }
}</code></pre>
        `,
        duration: 40,
        order: 2,
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('lessons', null, {});
  },
};
