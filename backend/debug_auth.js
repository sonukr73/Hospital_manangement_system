import axios from 'axios';

const API_URL = 'http://localhost:5000/api/users';

const testRegistration = async () => {
    console.log('--- Testing Registration ---');
    const userData = {
        name: 'Debug User',
        email: `debug_${Date.now()}@test.com`,
        password: 'password123',
        role: 'patient',
        phone: '1234567890',
        gender: 'Male'
    };

    try {
        const res = await axios.post(`${API_URL}/register`, userData);
        console.log('✅ Registration SUCCESS:', res.data);
        return res.data;
    } catch (error) {
        if (error.response) {
            console.error('❌ Registration FAILED (Server Response):', error.response.status, error.response.data);
        } else if (error.request) {
            console.error('❌ Registration FAILED (No Response - Server Down?):', error.message);
        } else {
            console.error('❌ Registration FAILED (Setup Error):', error.message);
        }
    }
};

const testLogin = async (email, password) => {
    console.log('\n--- Testing Login ---');
    try {
        const res = await axios.post(`${API_URL}/login`, { email, password });
        console.log('✅ Login SUCCESS:', res.data);
    } catch (error) {
        if (error.response) {
            console.error('❌ Login FAILED (Server Response):', error.response.status, error.response.data);
        } else {
            console.error('❌ Login FAILED:', error.message);
        }
    }
};

const run = async () => {
    const user = await testRegistration();
    if (user) {
        await testLogin(user.email, 'password123');
    }
};

run();
