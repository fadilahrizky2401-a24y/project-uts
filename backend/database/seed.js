const sequelize = require('./config');
const Profile = require('../models/Profile');
const Skill = require('../models/skill');
const Experience = require('../models/experience');
const Project = require('../models/project');

async function seed() {
  await sequelize.sync({ force: true });
  console.log('Tables created.');

  await Profile.create({
    name: 'Muhamad Rizky Fadilah',
    headline: 'UI/UX Designer',
    bio: 'Saya adalah mahasiswa Teknik Informatika yang passionate di bidang design UI/UX. Saya senang membangun aplikasi yang memberikan kenyamanan bagi pengguna, mulai dari halaman utama yang menarik dan estetik. Selalu antusias untuk belajar teknologi baru dan berkolaborasi dalam tim.',
    photo_url: 'https://ui-avatars.com/api/?name=Nama+Lengkap&size=300&background=6366f1&color=fff&bold=true',
    email: 'fadilahrizky2401@gmail.com',
    phone: '+62 877-7077-3304',
    location: 'Bogor, Indonesia',
    cv_url: '#',
    github_url: 'https://github.com/fadilahrizky2401-a24y',
    instagram_url: 'https://instagram.com/__sampekapan',
  });

  const skills = [
    { name: 'JavaScript', category: 'Language', icon: 'JS', level: 85 },
    { name: 'HTML & CSS', category: 'Language', icon: 'HTML', level: 90 },
    { name: 'Vue.js', category: 'Framework', icon: 'Vue', level: 80 },
    { name: 'Git & GitHub', category: 'Tools', icon: 'Git', level: 80 },
    { name: 'Problem Solving', category: 'Soft Skill', icon: 'PS', level: 85 },
    { name: 'Figma', category: 'Tools', icon: 'Git', level: 80 },
    
  ];
  await Skill.bulkCreate(skills);

  const experiences = [
    {
      company: 'PT Dewantara Abadi',
      position: 'UI/UX Designer',
      start_date: 'Jan 2025',
      end_date: 'Sekarang',
      is_current: true,
      description: 'Mengembangkan antarmuka menggunakan Vue.js dan Tailwind CSS serta integrasi API.'
    },
    {
      company: 'Himpunan Mahasiswa Teknik Informatika',
      position: 'Divisi IT & Multimedia',
      start_date: 'Mar 2024',
      end_date: 'Des 2024',
      is_current: false,
      description: 'Mengelola website organisasi dan membuat media publikasi kegiatan.'
    }
  ];
  await Experience.bulkCreate(experiences);

  const projects = [
    {
      name: 'Mini Project 1',
      description: 'Berisi listing sudah mengerjakan apa saja atau to-do list menggunakan html.',
      image_url: 'https://placehold.co/600x400/6366f1/ffffff?text=MiniProject',
      tech_stack: 'index.html',
      demo_url: '#',
      github_url: 'https://github.com/fadilahrizky2401-a24y/mini-project-1-kelompok-3',
      category: 'Web'
    },
    {
      name: 'Async function make payment',
      description: 'Aplikasi manajemen tugas sederhana untuk pembayaran.',
      image_url: 'https://placehold.co/600x400/f59e0b/ffffff?text=AsyncFunction',
      tech_stack: 'Vue.js,Express.js,SQLite',
      demo_url: '#',
      github_url: 'https://github.com/fadilahrizky2401-a24y/tugas-latihan-pertemuan-2',
      category: 'Web'
    }
  ];
  await Project.bulkCreate(projects);

  console.log('Seed data inserted successfully!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});