import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/movies_catalog';

async function createAdmin() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    // Verificar si el admin ya existe
    const existingAdmin = await User.findOne({ email: 'admin@movies.com' });
    
    if (existingAdmin) {
      console.log('ℹ️  El usuario admin ya existe');
      console.log(`   Email: ${existingAdmin.email}`);
      console.log(`   Username: ${existingAdmin.username}`);
      console.log(`   Role: ${existingAdmin.role}`);
      
      // Verificar si la contraseña funciona
      const testPassword = await existingAdmin.comparePassword('admin123');
      if (testPassword) {
        console.log('✅ La contraseña "admin123" es correcta');
      } else {
        console.log('⚠️  La contraseña "admin123" NO es correcta');
        console.log('   Actualizando contraseña...');
        existingAdmin.password = 'admin123';
        await existingAdmin.save();
        console.log('✅ Contraseña actualizada a "admin123"');
      }
    } else {
      // Crear nuevo admin
      console.log('📝 Creando usuario admin...');
      const adminUser = await User.create({
        username: 'admin',
        email: 'admin@movies.com',
        password: 'admin123',
        role: 'admin'
      });
      console.log('✅ Usuario admin creado exitosamente');
      console.log(`   Email: ${adminUser.email}`);
      console.log(`   Username: ${adminUser.username}`);
      console.log(`   Role: ${adminUser.role}`);
    }

    console.log('\n🔑 Credenciales de acceso:');
    console.log('   Email: admin@movies.com');
    console.log('   Password: admin123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
  }
}

createAdmin();

