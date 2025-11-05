import database from './database.js';
const db = database;

async function testConnection() {
  try {
    const result = await db.query('SELECT version()');
    console.log('✅ PostgreSQL Connection Successful!');
    console.log('PostgreSQL Version:', result.rows[0].version);
    
    // Test basic query
    const users = await db.query('SELECT * FROM users LIMIT 5');
    console.log('Sample users:', users.rows);
    
  } catch (error) {
    console.error('❌ Connection failed:', error.message);
    console.log('Please check:');
    console.log('1. Is PostgreSQL container running?');
    console.log('2. Are connection details correct?');
    console.log('3. Is port 5432 available?');
  } finally {
    process.exit();
  }
}

testConnection();