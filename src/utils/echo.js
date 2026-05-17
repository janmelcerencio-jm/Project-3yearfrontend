import Echo from 'laravel-echo';
import Pusher from 'pusher-js';

window.Pusher = Pusher;

export const echo = new Echo({
    broadcaster: 'reverb',
    key: import.meta.env.VITE_REVERB_APP_KEY,
    wsHost: import.meta.env.VITE_REVERB_HOST,
    // 🔥 Force the port to 8080 explicitly to test
    wsPort: import.meta.env.VITE_REVERB_PORT, 
    wssPort: import.meta.env.VITE_REVERB_PORT,
    forceTLS: false, // Set to true only if using HTTPS/SSL
    authEndpoint: 'http://localhost:8090/api/broadcasting/auth',
    auth: {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
            Accept: 'application/json',
        },
    },
    enabledTransports: ['ws', 'wss'],
});