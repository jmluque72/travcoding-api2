#!/usr/bin/env node

/**
 * CORS Configuration Checker
 * This script helps verify CORS configuration for different environments
 */

const allowedOrigins = [
  'http://localhost:5173', // Development
  'http://localhost:3000', // Development alternative
  'http://localhost:5174', // Development alternative
  'https://main.d3syjc6ky5ob23.amplifyapp.com', // AWS Amplify
  'https://reloading.travcoding.com', // Production Frontend
  'https://qa2.travcoding.com', // QA environment
  'https://travcoding.com', // Production
  'https://www.travcoding.com' // Production with www
];

// Test origins
const testOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'https://main.d3syjc6ky5ob23.amplifyapp.com',
  'https://reloading.travcoding.com',
  'https://malicious-site.com',
  'https://travcoding.com'
];

console.log('🔍 CORS Configuration Checker\n');

console.log('✅ Allowed Origins:');
allowedOrigins.forEach(origin => {
  console.log(`  - ${origin}`);
});

console.log('\n🧪 Testing Origins:');
testOrigins.forEach(origin => {
  const isAllowed = allowedOrigins.includes(origin);
  const status = isAllowed ? '✅ ALLOWED' : '❌ BLOCKED';
  console.log(`  ${status} ${origin}`);
});

console.log('\n📋 Environment Variables:');
console.log(`  CORS_ORIGIN: ${process.env.CORS_ORIGIN || 'Not set'}`);

if (process.env.CORS_ORIGIN) {
  const customOrigins = process.env.CORS_ORIGIN.split(',').map(origin => origin.trim());
  console.log('\n🔧 Custom Origins from CORS_ORIGIN:');
  customOrigins.forEach(origin => {
    console.log(`  - ${origin}`);
  });
}

console.log('\n💡 Tips:');
console.log('  - Add your production domains to CORS_ORIGIN');
console.log('  - Separate multiple origins with commas');
console.log('  - Restart the server after changing CORS configuration');
console.log('  - Check server logs for blocked origins');
