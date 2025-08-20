const { connectDB } = require('../config/database');
const User = require('../models/User');
require('dotenv').config();

const createAdminUser = async () => {
  try {
    // Connect to database
    await connectDB();

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: 'admin@travcoding.com' });
    
    if (existingAdmin) {
      console.log('✅ Admin user already exists');
      process.exit(0);
    }

    // Create admin user
    const adminUser = new User({
      firstName: 'Admin',
      lastName: 'User',
      email: 'admin@travcoding.com',
      password: 'AdminPass123!',
      role: 'admin',
      isActive: true,
      isEmailVerified: true,
      phone: '+1234567890'
    });

    await adminUser.save();

    console.log('✅ Admin user created successfully');
    console.log('📧 Email: admin@travcoding.com');
    console.log('🔑 Password: AdminPass123!');
    console.log('⚠️  Remember to change the password after first login!');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating admin user:', error);
    process.exit(1);
  }
};

// Run if this file is executed directly
if (require.main === module) {
  createAdminUser();
}

module.exports = createAdminUser;
