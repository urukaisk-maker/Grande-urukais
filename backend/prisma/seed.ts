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

  // ─── Catalog: libro, proyectos y comunidad de Urukais ──
  // Catálogo ampliado: 6 categorías y 17 productos, todo gratuito/abierto
  // (precio 0, stock digital). Las imágenes son las generadas para
  // Urukais.com, servidas desde el repo público vía raw.githubusercontent.
  const IMG =
    'https://raw.githubusercontent.com/urukaisk-maker/Grande-urukais/main/urukaiscom/public/img';

  const categories = await Promise.all([
    prisma.category.create({
      data: { name: 'Libro', slug: 'libro', imageUrl: `${IMG}/book-art.jpg` },
    }),
    prisma.category.create({
      data: { name: 'Proyectos', slug: 'proyectos', imageUrl: `${IMG}/project-pardo.jpg` },
    }),
    prisma.category.create({
      data: { name: 'Herramientas IA', slug: 'herramientas-ia', imageUrl: `${IMG}/project-colmena.jpg` },
    }),
    prisma.category.create({
      data: { name: 'Recursos del libro', slug: 'recursos-del-libro', imageUrl: `${IMG}/recurso-diagramas.jpg` },
    }),
    prisma.category.create({
      data: { name: 'Gaming', slug: 'gaming', imageUrl: `${IMG}/project-mando.jpg` },
    }),
    prisma.category.create({
      data: { name: 'Comunidad', slug: 'comunidad', imageUrl: `${IMG}/comunidad-newsletter.jpg` },
    }),
  ]);

  console.log(`  ✅ ${categories.length} categorías creadas`);

  // Índices: 0 Libro · 1 Proyectos · 2 Herramientas IA ·
  //          3 Recursos del libro · 4 Gaming · 5 Comunidad
  const P = (
    name: string,
    description: string,
    categoryIndex: number,
    image: string,
    extra?: Partial<Prisma.ProductCreateInput>,
  ): Prisma.ProductCreateInput => ({
    name,
    description,
    price: 0,
    stock: 9999,
    isActive: true,
    category: { connect: { id: categories[categoryIndex].id } },
    images: { create: [{ url: `${IMG}/${image}`, order: 0 }] },
    ...extra,
  });

  const products: Prisma.ProductCreateInput[] = [
    // ── Libro ──────────────────────────────────────────
    P(
      'El libro del desarrollador web',
      'Manual abierto en español: 38 capítulos en 7 niveles, 38 ejercicios con solución comentada, 7 proyectos guiados, 5 retos semanales y 32 diagramas. Gratis, sin registro y con código que puedes ejecutar. Léelo en https://libro.urukais.com',
      0,
      'book-art.jpg',
      {
        variants: {
          create: [
            { sku: 'LIBRO-WEB', size: 'Digital · Leer online', stock: 9999, priceAdjustment: 0, isActive: true },
            { sku: 'LIBRO-GITHUB', size: 'Digital · Código (MIT)', stock: 9999, priceAdjustment: 0, isActive: true },
          ],
        },
      },
    ),

    // ── Proyectos ──────────────────────────────────────
    P(
      'Pardo Agenda',
      'Agenda personal con mascota virtual: diario, hábitos, notas y organización diaria. Tu constancia alimenta a Pardo. Pruébala en https://pardo-agenda.vercel.app/',
      1,
      'project-pardo.jpg',
    ),
    P(
      'Urukais Music',
      'Laboratorio de audio en la web: explorador de APIs musicales con reproductor, menús desplegables y blog técnico sobre audio y MIDI. https://thriving-otter-cc1e25.netlify.app/',
      1,
      'project-music.jpg',
    ),
    P(
      'Portfolio de Urukais',
      'Otros proyectos: GameVerse, Klick Social y sitios de salud y seguridad. https://urukais-portafolio.vercel.app/',
      1,
      'workspace.jpg',
    ),
    P(
      'GameVerse',
      'Universo de videojuegos de Urukais, presentado en el portfolio: proyectos personales construidos a mano, jugando y programando. Míralo en https://urukais-portafolio.vercel.app/',
      1,
      'project-gameverse.jpg',
    ),
    P(
      'Klick Social',
      'La cara social del portfolio de Urukais: proyectos de comunidad y plataformas web. https://urukais-portafolio.vercel.app/',
      1,
      'project-social.jpg',
    ),
    P(
      'Urukais Klick',
      'Esta misma tienda: el panel de administración y la API que estás usando. Construida con NestJS, Next.js, Flutter y PostgreSQL, con el código a la vista en https://github.com/urukaisk-maker/Grande-urukais',
      1,
      'hero-city.jpg',
    ),

    // ── Herramientas IA ────────────────────────────────
    P(
      'La Colmena',
      'Catálogo abierto de herramientas para agentes de IA: 117 fichas con categorías, licencia, estrellas y búsqueda. https://la-colmena-beige.vercel.app/',
      2,
      'project-colmena.jpg',
    ),
    P(
      'Kit de inicio para agentes IA',
      'Selección curada de las fichas mejor valoradas de La Colmena para empezar a trabajar con agentes de IA: qué hace cada herramienta, su licencia y el enlace directo. Catálogo completo en https://la-colmena-beige.vercel.app/',
      2,
      'kit-agentes.jpg',
    ),

    // ── Recursos del libro ─────────────────────────────
    P(
      'Ejercicios con solución comentada',
      'Los 38 ejercicios del libro del desarrollador web, cada uno con su solución comentada paso a paso para aprender de verdad. Gratis en https://libro.urukais.com',
      3,
      'recurso-ejercicios.jpg',
    ),
    P(
      '7 proyectos guiados',
      'Los 7 proyectos completos del libro, construidos paso a paso de principio a fin, con todo el código listo para ejecutar y modificar. https://libro.urukais.com',
      3,
      'recurso-guiados.jpg',
    ),
    P(
      'Retos semanales',
      'Los 5 retos semanales del libro para entrenar lo aprendido: pequeños desafíos con solución comentada. https://libro.urukais.com',
      3,
      'recurso-retos.jpg',
    ),
    P(
      'Diagramas del libro',
      'Los 32 diagramas del libro: mapas visuales de cada nivel, del primer «hola mundo» a los patrones avanzados. https://libro.urukais.com',
      3,
      'recurso-diagramas.jpg',
    ),

    // ── Gaming ─────────────────────────────────────────
    P(
      'Experiencia El Niño',
      'Una experiencia gamer para un cumpleaños: misiones, reproductor y sorpresas. https://plataforma-el-ni-o.vercel.app/',
      4,
      'project-nino.jpg',
    ),
    P(
      'Centro de Mando Gamer',
      'Panel de control gamer con Vite y Module Federation (micro-frontend). Código abierto en https://github.com/urukaisk-maker/centro-mando-gamer-el-nino',
      4,
      'project-mando.jpg',
    ),

    // ── Comunidad ──────────────────────────────────────
    P(
      'Newsletter de Urukais',
      'Cartas del taller abierto: novedades del libro y de los proyectos, sin humo y sin spam. Apúntate en https://urukais.com',
      5,
      'comunidad-newsletter.jpg',
    ),
    P(
      'GitHub de Urukais',
      'Todo el código abierto de Urukais: el libro, las apps y los experimentos, con el código a la vista. https://github.com/urukaisk-maker',
      5,
      'project-github.jpg',
    ),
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
