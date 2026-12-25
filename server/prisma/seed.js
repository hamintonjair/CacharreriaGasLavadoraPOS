import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  if (process.env.DEMO_MODE !== 'true') {
    console.log('🌱 Seeder omitido (DEMO_MODE no está activo). No se insertan datos de prueba en producción.')
    return
  }

  console.log('🌱 Poblando base de datos DEMO para CacharreriaGasLavadoraPOS...')

  // 1. Empresa
  await prisma.company.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      name: 'Cacharrería & Gas El Progreso',
      tax_id: '900.456.789-1',
      address: 'Calle 24 # 6-42, Centro',
      phone: '312 456 7890',
      email: 'ventas@elprogresogas.co',
    },
  })

  // 2. Usuarios Demo
  const adminPassword = await bcrypt.hash('admin123', 10)
  const adminUser = await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      nombre: 'Administrador General',
      username: 'admin',
      password: adminPassword,
      role: 'ADMIN',
    },
  })

  const vendedorPassword = await bcrypt.hash('vendedor123', 10)
  await prisma.user.upsert({
    where: { username: 'vendedor' },
    update: {},
    create: {
      nombre: 'Carlos Vendedor',
      username: 'vendedor',
      password: vendedorPassword,
      role: 'VENDEDOR',
    },
  })

  // 3. Clientes
  const genericClient = await prisma.client.upsert({
    where: { identificacion: '2222222222' },
    update: {},
    create: {
      nombre: 'Cliente Genérico',
      identificacion: '2222222222',
      telefono: '3000000000',
      direccion: 'Mostrador',
    },
  })

  const clientMaria = await prisma.client.upsert({
    where: { identificacion: '1077456123' },
    update: {},
    create: {
      nombre: 'María Camila Mosquera',
      identificacion: '1077456123',
      telefono: '3112345678',
      direccion: 'Barrio Niño Jesús, Cra 4 # 18-12',
    },
  })

  const clientJose = await prisma.client.upsert({
    where: { identificacion: '1180987321' },
    update: {},
    create: {
      nombre: 'José Luis Palacios',
      identificacion: '1180987321',
      telefono: '3149876543',
      direccion: 'Barrio Yesquita, Calle 29 # 7-15',
    },
  })

  await prisma.client.upsert({
    where: { identificacion: '900812345-2' },
    update: {},
    create: {
      nombre: 'Restaurante Sabor Pacífico',
      identificacion: '900812345-2',
      telefono: '3205558899',
      direccion: 'Malecón, Local 14',
    },
  })

  // 4. Categorías
  const catCach = await prisma.category.upsert({ where: { nombre: 'CACHARRERIA' }, update: {}, create: { nombre: 'CACHARRERIA' } })
  const catAseo = await prisma.category.upsert({ where: { nombre: 'ASEO Y HOGAR' }, update: {}, create: { nombre: 'ASEO Y HOGAR' } })
  const catFerr = await prisma.category.upsert({ where: { nombre: 'FERRETERIA' }, update: {}, create: { nombre: 'FERRETERIA' } })

  // 5. Tipos de Gas
  const gas10 = await prisma.gasType.upsert({
    where: { nombre: 'Cilindro 10lb' },
    update: {},
    create: { nombre: 'Cilindro 10lb', stock_llenos: 24, stock_vacios: 6, precio_venta: 28000, precio_envase: 120000 },
  })
  const gas40 = await prisma.gasType.upsert({
    where: { nombre: 'Cilindro 40lb' },
    update: {},
    create: { nombre: 'Cilindro 40lb', stock_llenos: 18, stock_vacios: 5, precio_venta: 88000, precio_envase: 160000 },
  })
  await prisma.gasType.upsert({
    where: { nombre: 'Cilindro 100lb' },
    update: {},
    create: { nombre: 'Cilindro 100lb', stock_llenos: 6, stock_vacios: 2, precio_venta: 215000, precio_envase: 290000 },
  })

  // 6. Productos
  const prodList = [
    { codigo_barras: 'CACH-001', nombre: 'Escoba Multiusos Reforzada', precio_venta: 14000, costo: 9200, stock: 38, stock_minimo: 10, categoryId: catAseo.id },
    { codigo_barras: 'CACH-002', nombre: 'Trapeador Microfibra Grande', precio_venta: 18500, costo: 12000, stock: 26, stock_minimo: 8, categoryId: catAseo.id },
    { codigo_barras: 'CACH-003', nombre: 'Balde Plástico 15L con Escurridor', precio_venta: 24000, costo: 16500, stock: 14, stock_minimo: 6, categoryId: catAseo.id },
    { codigo_barras: 'CACH-004', nombre: 'Manguera de Gas Certificada 2m', precio_venta: 22000, costo: 14000, stock: 19, stock_minimo: 5, categoryId: catFerr.id },
    { codigo_barras: 'CACH-005', nombre: 'Regulador de Gas Alta Presión', precio_venta: 35000, costo: 23000, stock: 4, stock_minimo: 6, categoryId: catFerr.id },
    { codigo_barras: 'CACH-006', nombre: 'Extensión Eléctrica 5 Metros', precio_venta: 16000, costo: 10500, stock: 22, stock_minimo: 8, categoryId: catFerr.id },
    { codigo_barras: 'CACH-007', nombre: 'Termo Plástico 1 Litro Colores', precio_venta: 19000, costo: 12500, stock: 3, stock_minimo: 8, categoryId: catCach.id },
    { codigo_barras: 'CACH-008', nombre: 'Juego de Cucharas Acero x12', precio_venta: 15000, costo: 9800, stock: 30, stock_minimo: 10, categoryId: catCach.id },
  ]
  const createdProds = []
  for (const p of prodList) {
    const prod = await prisma.product.upsert({
      where: { codigo_barras: p.codigo_barras },
      update: {},
      create: p,
    })
    createdProds.push(prod)
  }

  // 7. Lavadoras para Alquiler
  const wmCount = await prisma.washingMachine.count()
  let wm1, wm2
  if (wmCount === 0) {
    wm1 = await prisma.washingMachine.create({
      data: { description: 'Lavadora Samsung Digital 14kg', pricePerHour: 6000, initialQuantity: 5, availableQuantity: 4 },
    })
    wm2 = await prisma.washingMachine.create({
      data: { description: 'Lavadora LG TurboDrum 16kg', pricePerHour: 7000, initialQuantity: 4, availableQuantity: 3 },
    })
    await prisma.washingMachine.create({
      data: { description: 'Lavadora Mabe Automática 12kg', pricePerHour: 5000, initialQuantity: 3, availableQuantity: 3 },
    })
  } else {
    const list = await prisma.washingMachine.findMany({ take: 2 })
    wm1 = list[0]
    wm2 = list[1] || list[0]
  }

  // 8. Ventas y Créditos Demo (solo si no existen)
  const salesCount = await prisma.sale.count()
  if (salesCount === 0) {
    const now = new Date()
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000)

    // Venta 1: Contado Efectivo (Gas 40lb + Escoba)
    await prisma.sale.create({
      data: {
        total: 102000,
        paymentStatus: 'PAID',
        totalPaid: 102000,
        clientId: genericClient.id,
        userId: adminUser.id,
        createdAt: now,
        items: {
          create: [
            { gasTypeId: gas40.id, cantidad: 1, precio_unit: 88000, subtotal: 88000, recibio_envase: true },
            { productId: createdProds[0].id, cantidad: 1, precio_unit: 14000, subtotal: 14000 },
          ],
        },
        payments: {
          create: [{ amount: 102000, paymentMethod: 'CASH', date: now }],
        },
      },
    })

    // Venta 2: Transferencia (Gas 10lb x2 + Regulador)
    await prisma.sale.create({
      data: {
        total: 91000,
        paymentStatus: 'PAID',
        totalPaid: 91000,
        clientId: clientMaria.id,
        userId: adminUser.id,
        createdAt: yesterday,
        items: {
          create: [
            { gasTypeId: gas10.id, cantidad: 2, precio_unit: 28000, subtotal: 56000, recibio_envase: true },
            { productId: createdProds[4].id, cantidad: 1, precio_unit: 35000, subtotal: 35000 },
          ],
        },
        payments: {
          create: [{ amount: 91000, paymentMethod: 'TRANSFER', date: yesterday }],
        },
      },
    })

    // Venta 3: Crédito con cuotas (para Cartera / Cuentas por Cobrar)
    const dueNext = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
    const dueLater = new Date(now.getTime() + 21 * 24 * 60 * 60 * 1000)
    await prisma.sale.create({
      data: {
        total: 140000,
        paymentStatus: 'PARTIAL',
        totalPaid: 40000,
        clientId: clientJose.id,
        userId: adminUser.id,
        createdAt: yesterday,
        items: {
          create: [
            { gasTypeId: gas40.id, cantidad: 1, precio_unit: 88000, subtotal: 88000, recibio_envase: true },
            { productId: createdProds[2].id, cantidad: 1, precio_unit: 24000, subtotal: 24000 },
            { productId: createdProds[3].id, cantidad: 1, precio_unit: 22000, subtotal: 22000 },
          ],
        },
        payments: {
          create: [{ amount: 40000, paymentMethod: 'CASH', date: yesterday }],
        },
        creditInstallments: {
          create: [
            { installmentNumber: 1, amountDue: 50000, dueDate: dueNext, status: 'PENDING' },
            { installmentNumber: 2, amountDue: 50000, dueDate: dueLater, status: 'PENDING' },
          ],
        },
      },
    })
  }

  // 9. Alquileres de Lavadoras Demo
  const rentalCount = await prisma.rental.count()
  if (rentalCount === 0 && wm1 && wm2) {
    const now = new Date()
    await prisma.rental.create({
      data: {
        washingMachineId: wm1.id,
        clientId: clientMaria.id,
        userId: adminUser.id,
        rentalPrice: 24000,
        rentalDate: now,
        scheduledReturnDate: new Date(now.getTime() + 4 * 60 * 60 * 1000),
        status: 'RENTED',
        hoursRented: 4,
        rentalType: 'HOUR',
        baseHourlyPrice: 6000,
        notes: 'Entrega en primer piso, barrio Niño Jesús',
      },
    })
    await prisma.rental.create({
      data: {
        washingMachineId: wm2.id,
        clientId: clientJose.id,
        userId: adminUser.id,
        rentalPrice: 35000,
        rentalDate: new Date(now.getTime() - 18 * 60 * 60 * 1000),
        scheduledReturnDate: new Date(now.getTime() - 6 * 60 * 60 * 1000),
        actualReturnDate: new Date(now.getTime() - 5 * 60 * 60 * 1000),
        status: 'DELIVERED',
        hoursRented: 12,
        rentalType: 'OVERNIGHT',
        baseHourlyPrice: 7000,
        overnightAdditionalPrice: 15000,
        notes: 'Alquiler por amanecida completado',
      },
    })
  }

  console.log('✅ Base de datos DEMO poblada correctamente.')
}

main()
  .catch((e) => {
    console.error('❌ Error en el seeder:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
