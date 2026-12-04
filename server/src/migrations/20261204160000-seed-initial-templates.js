import { randomUUID } from 'node:crypto';

const templates = [
  {
    key: 'modern',
    name: 'Modern',
    description: 'A clean and professional portfolio design.',
    category: 'professional',
    experience_levels: ['fresher', 'experienced'],
    component_key: 'modern',
    is_active: true,
    display_order: 1,
  },
  {
    key: 'minimal',
    name: 'Minimal',
    description: 'A simple and elegant portfolio design.',
    category: 'professional',
    experience_levels: ['fresher', 'experienced'],
    component_key: 'minimal',
    is_active: true,
    display_order: 2,
  },
  {
    key: 'creative',
    name: 'Creative',
    description: 'A colorful and expressive portfolio design.',
    category: 'creative',
    experience_levels: ['fresher', 'experienced'],
    component_key: 'creative',
    is_active: true,
    display_order: 3,
  },
];

export async function up(queryInterface, Sequelize) {
  const now = new Date();

  await queryInterface.bulkInsert(
    'templates',
    templates.map((template) => ({
      id: randomUUID(),
      ...template,
      preview_image_url: null,
      created_at: now,
      updated_at: now,
    }))
  );
}

export async function down(queryInterface) {
  await queryInterface.bulkDelete('templates', {
    key: ['modern', 'minimal', 'creative'],
  });
}