import { PrismaClient, Prisma } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // ─── Clean existing catalog data (idempotent) ────────
  console.log('  🧹 Cleaning existing data...');
  await prisma.orderItem.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.order.deleteMany();
  await prisma.wishlistItem.deleteMany();
  await prisma.review.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.productVariant.deleteMany();
  await prisma.productImage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // ─── Catalog: libro y proyectos de Urukais ──────────
  // Catálogo adaptado al ecosistema real (antes: productos genéricos).
  // Todo es gratuito/abierto (precio 0). Las imágenes son las generadas
  // para Urukais.com, servidas desde el repo público vía raw.githubusercontent.
  const IMG =
    'https://raw.githubusercontent.com/urukaisk-maker/Grande-urukais/main/urukaiscom/public/img';

  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Libro',
        slug: 'libro',
        imageUrl: `${IMG}/book-art.jpg`,
      },
    }),
    prisma.category.create({
      data: {
        name: 'Proyectos',
        slug: 'proyectos',
        imageUrl: `${IMG}/project-pardo.jpg`,
      },
    }),
    prisma.category.create({
      data: {
        name: 'Experimentos',
        slug: 'experimentos',
        imageUrl: `${IMG}/hero-city.jpg`,
      },
    }),
  ]);

  console.log(`  ✅ ${categories.length} categorías creadas`);

  // ─── Products ────────────────────────────────────────
  const products: Prisma.ProductCreateInput[] = [
    {
      name: 'El libro del desarrollador web',
      description:
        'Manual abierto en español: 38 capítulos en 7 niveles, 38 ejercicios con solución comentada, 7 proyectos guiados, 5 retos semanales y 32 diagramas. Gratis, sin registro y con código que puedes ejecutar. Léelo en https://libro.urukais.com',
      price: 0,
      stock: 9999,
      isActive: true,
      category: { connect: { id: categories[0].id } },
      images: {
        create: [{ url: `${IMG}/book-art.jpg`, order: 0 }],
      },
      variants: {
        create: [
          { sku: 'LIBRO-WEB', size: 'Digital · Leer online', stock: 9999, priceAdjustment: 0, isActive: true },
          { sku: 'LIBRO-GITHUB', size: 'Digital · Código (MIT)', stock: 9999, priceAdjustment: 0, isActive: true },
        ],
      },
    },
    {
      name: 'Pardo Agenda',
      description:
        'Agenda personal con mascota virtual: diario, hábitos, notas y organización diaria. Tu constancia alimenta a Pardo. Pruébala en https://pardo-agenda.vercel.app/',
      price: 0,
      stock: 9999,
      isActive: true,
      category: { connect: { id: categories[1].id } },
      images: {
        create: [{ url: `${IMG}/project-pardo.jpg`, order: 0 }],
      },
    },
    {
      name: 'La Colmena',
      description:
        'Catálogo abierto de herramientas para agentes de IA: 117 fichas con categorías, licencia, estrellas y búsqueda. https://la-colmena-beige.vercel.app/',
      price: 0,
      stock: 9999,
      isActive: true,
      category: { connect: { id: categories[1].id } },
      images: {
        create: [{ url: `${IMG}/project-colmena.jpg`, order: 0 }],
      },
    },
    {
      name: 'Urukais Music',
      description:
        'Laboratorio de audio en la web: explorador de APIs musicales con reproductor, menús desplegables y blog técnico sobre audio y MIDI. https://thriving-otter-cc1e25.netlify.app/',
      price: 0,
      stock: 9999,
      isActive: true,
      category: { connect: { id: categories[1].id } },
      images: {
        create: [{ url: `${IMG}/project-music.jpg`, order: 0 }],
      },
    },
    {
      name: 'Experiencia El Niño',
      description:
        'Una experiencia gamer para un cumpleaños: misiones, reproductor y sorpresas. https://plataforma-el-ni-o.vercel.app/',
      price: 0,
      stock: 9999,
      isActive: true,
      category: { connect: { id: categories[2].id } },
      images: {
        create: [{ url: `${IMG}/project-nino.jpg`, order: 0 }],
      },
    },
    {
      name: 'Centro de Mando Gamer',
      description:
        'Panel de control gamer con Vite y Module Federation (micro-frontend). Código abierto en https://github.com/urukaisk-maker/centro-mando-gamer-el-nino',
      price: 0,
      stock: 9999,
      isActive: true,
      category: { connect: { id: categories[2].id } },
      images: {
        create: [{ url: `${IMG}/project-mando.jpg`, order: 0 }],
      },
    },
    {
      name: 'Portfolio de Urukais',
      description:
        'Otros proyectos: GameVerse, Klick Social y sitios de salud y seguridad. https://urukais-portafolio.vercel.app/',
      price: 0,
      stock: 9999,
      isActive: true,
      category: { connect: { id: categories[1].id } },
      images: {
        create: [{ url: `${IMG}/workspace.jpg`, order: 0 }],
      },
    },
    {
      name: 'Urukais Klick',
      description:
        'Esta misma tienda: el panel de administración y la API que estás usando. Construida con NestJS, Next.js, Flutter y PostgreSQL, con el código a la vista en https://github.com/urukaisk-maker/Grande-urukais',
      price: 0,
      stock: 9999,
      isActive: true,
      category: { connect: { id: categories[1].id } },
      images: {
        create: [{ url: `${IMG}/hero-city.jpg`, order: 0 }],
      },
    },
  ];

  for (const product of products) {
    const created = await prisma.product.create({ data: product });
    console.log(`  ✅ Producto creado: ${created.name}`);
  }

  // ─── Users (upsert — idempotent) ─────────────────────
  // Passwords come from the environment. The well-known dev defaults are
  // only used outside production; in production a user is only created when
  // its SEED_*_PASSWORD variable is set, so a fresh deploy never ships with
  // known credentials.
  const isProduction = process.env.NODE_ENV === 'production';
  const demoPassword =
    process.env.SEED_DEMO_PASSWORD || (isProduction ? '' : 'password123');
  const adminPasswordValue =
    process.env.SEED_ADMIN_PASSWORD || (isProduction ? '' : 'admin123');

  if (demoPassword) {
    const hashedPassword = await bcrypt.hash(demoPassword, 10);
    const user = await prisma.user.upsert({
      where: { email: 'demo@urukaisklick.com' },
      // Re-running the seed with SEED_DEMO_PASSWORD set resets the password —
      // handy for recovering access on your own deployment.
      update: process.env.SEED_DEMO_PASSWORD ? { password: hashedPassword } : {},
      create: {
        email: 'demo@urukaisklick.com',
        password: hashedPassword,
        firstName: 'Usuario',
        lastName: 'Demo',
        role: 'CUSTOMER',
        phone: '622311428',
      },
    });
    console.log(`  ✅ Usuario demo creado: ${user.email}`);
  } else {
    console.log('  ⚠️  SEED_DEMO_PASSWORD no definida — usuario demo omitido');
  }

  if (adminPasswordValue) {
    const adminPassword = await bcrypt.hash(adminPasswordValue, 10);
    const admin = await prisma.user.upsert({
      where: { email: 'admin@urukaisklick.com' },
      // Re-running the seed with SEED_ADMIN_PASSWORD set resets the admin
      // password — handy for recovering access on your own deployment.
      update: process.env.SEED_ADMIN_PASSWORD ? { password: adminPassword } : {},
      create: {
        email: 'admin@urukaisklick.com',
        password: adminPassword,
        firstName: 'Admin',
        lastName: 'Urukais',
        role: 'ADMIN',
      },
    });
    console.log(`  ✅ Usuario admin creado: ${admin.email}`);
  } else {
    console.log(
      '  ⚠️  SEED_ADMIN_PASSWORD no definida — usuario admin omitido (créalo con SEED_ADMIN_PASSWORD=... npm run prisma:seed)',
    );
  }

  console.log('\n🎉 Seed completado!');
}

main()
  .catch((e) => {
    console.error('❌ Error en seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
