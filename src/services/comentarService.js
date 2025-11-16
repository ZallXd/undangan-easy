import {data} from "../assets/data/data.js";

export const comentarService = {
    // GET request (Mengambil Komentar)
    getComentar: async function () {
        try {
            const response = await fetch(data.api);
            // Pastikan respons dari Apps Script adalah JSON
            return await response.json(); 
        } catch (error) {
            return {error: error && error.message}; 
        }
    },

    // POST request (Menambah Komentar)
    addComentar: async function ({id, name, status, message, date, color}) {
        const comentar = {
            id: id,
            name: name,
            status: status,
            message: message,
            date: date,
            color: color,
        };

        // --- SOLUSI POST UNTUK APPS SCRIPT: Menggunakan FormData ---
        const formData = new FormData();
        // Data dikirim sebagai string JSON dengan key 'data'.
        // Apps Script akan membacanya melalui e.parameter.data
        formData.append('data', JSON.stringify(comentar));
        
        try {
            const response = await fetch(data.api, {
                method: 'POST',
                // PENTING: Hapus 'mode: no-cors' dan 'Content-Type' header
                body: formData, // Cukup kirim FormData sebagai body
            });

            // Menerima respons JSON dari fungsi doPost(e) di Apps Script
            return await response.json(); 

        } catch (error) {
            console.error('Post error:', error);
            // Ini akan menangkap error CORS atau masalah koneksi.
            return {error: error.message};
        }
    },
};