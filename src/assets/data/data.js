export const data = {
    bride: {
        L: {
            id: 1,
            name: 'Wreda',
            child: 'Putra',
            father: 'Sujain',
            mother: 'Sutineng',
            image: './src/assets/images/cowo.png'
        },
        P: {
            id: 2,
            name: 'Ifana',
            child: 'Putri',
            father: 'Lahir',
            mother: 'Surati',
            image: './src/assets/images/cewe.png'
        },

        couple: './src/assets/images/couplenow.png'
    },

    time: {
        marriage: {
            year: '2025',
            month: 'November',
            date: '19',
            day: 'Rabu',
            hours: {
                start: '08.30',
                finish: 'Selesai'
            }
        },
        reception: {
            year: '2025',
            month: 'November',
            date: '27',
            day: 'Kamis',
            hours: {
                start: '09.00',
                finish: 'Selesai'
            }
        },
        address: 'Dusun Pambuan, Desa Gesikan, Kec.Grabagan, Kab.Tuban'
    },

    link: {
        calendar: 'https://calendar.app.google/oSVLRMYC79GzuA4f9',
        map: 'https://maps.app.goo.gl/q1Ask2Jgd4ekiiKBA',
    },

    // galeri: [...] DIHAPUS

    // bank: [...] DIHAPUS

    audio: './src/assets/audio/wedding.mp3',

    api: 'https://script.google.com/macros/s/AKfycbwFYaYGNW8MTfMjGbvyreOSB7RsyX4w3tk2vEq0EnTIJkjBr2xtV-vl53JbEokL1VJ57g/exec',

    navbar: [
        {
            id: 1,
            teks: 'Home',
            icon: 'bx bxs-home-heart',
            path: '#home',
        },
        {
            id: 2,
            teks: 'Mempelai',
            icon: 'bx bxs-group',
            path: '#bride',
        },
        {
            id: 3,
            teks: 'Tanggal',
            icon: 'bx bxs-calendar-check',
            path: '#time',
        },
        // Item Galeri DIHAPUS
        {
            id: 5, // ID bisa diubah jika perlu
            teks: 'Ucapan',
            icon: 'bx bxs-message-rounded-dots',
            path: '#wishas',
        },
    ],
}