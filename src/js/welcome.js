import {data} from "../assets/data/data.js";
import {addClassElement, getQueryParameter, removeClassElement} from "../utils/helper.js";

export const welcome = () => {
    const welcomeElement = document.querySelector('.welcome');
    const homeElement = document.querySelector('.home');
    const navbarElement = document.querySelector('header nav');
    
    // --- PENANGKAPAN ELEMEN YANG AMAN DAN EKSPLISIT ---
    
    const figureElement = welcomeElement.querySelector('figure');
    // Mencari paragraf PERTAMA di section welcome (yang berisi 'Kepada Yth.' atau nama tamu)
    // Kita akan menggunakan elemen ini untuk menampilkan SEMUA teks.
    const guestDisplayElement = welcomeElement.querySelector('.welcome p:first-of-type'); 
    
    // Menangkap tombol 'Buka Undangan'
    const openWeddingButton = welcomeElement.querySelector('button[aria-label="Buka Undangan"]'); 
    
    // Penangkapan elemen Audio
    const audioSection = document.querySelector('.audio');
    
    // Pengecekan aman untuk Audio
    const audioMusic = audioSection ? audioSection.querySelector('audio') : null;
    const audioButton = audioSection ? audioSection.querySelector('button') : null;
    const iconButton = audioButton ? audioButton.querySelector('i') : null;
    
    // --- AKHIR PENANGKAPAN ELEMEN ---


    const generateFigureContent = (bride) => {
        const {L: {name: brideLName}, P: {name: bridePName}, couple: coupleImage} = bride;
        return `
            <img src="${coupleImage}" alt="couple animation">
            <figcaption>
                ${brideLName.split(' ')[0]} & ${bridePName.split(' ')[0]}
            </figcaption>`;
    };

    const generateParameterContent = () => {
        // Elemen input #name (di section wishas). Ini akan null jika section wishas dikomentari.
        const nameInput = document.querySelector('#name'); 
        const params = getQueryParameter('to');
        
        // Hentikan jika elemen target tidak ditemukan
        if (!guestDisplayElement) return;

        let displayHtml = 'Kepada Yth. Bapak/Ibu/Saudara/i';
        
        if (params) {
            // Decoding untuk menangani spasi (%20 atau +)
            const decodedName = decodeURIComponent(params.replace(/\+/g, ' '));
            
            // Menampilkan teks default dan nama tamu dengan baris baru
            displayHtml += `<br><span>${decodedName}</span>`; 
            
            // Mengisi input form jika ada (mengatasi error lama)
            if (nameInput) {
                nameInput.value = decodedName;
            }

        } else {
            // Jika tidak ada parameter 'to'
            displayHtml += `<br><span>Teman-teman semua</span>`;
        }
        
        // PERBAIKAN: Menetapkan konten ke elemen <p> PERTAMA.
        guestDisplayElement.innerHTML = displayHtml;
        
        // Mencari elemen <p> kedua (jika ada) dan mengosongkannya.
        // Ini mengatasi kasus di mana nama tamu muncul di P pertama, tetapi P kedua 
        // yang seharusnya berisi nama tamu (atau kosong) ikut muncul dan mengganggu.
        const secondP = welcomeElement.querySelector('.welcome p:nth-of-type(2)');
        if (secondP) {
             secondP.remove(); // Hapus atau kosongkan elemen <p> kedua
        }
    }

    const initialAudio = () => {
        if (!audioMusic || !audioButton || !iconButton) return; 
        
        let isPlaying = false;

        audioMusic.innerHTML = `<source src=${data.audio} type="audio/mp3"/>`;

        audioButton.addEventListener('click', () => {

            if (isPlaying) {
                addClassElement(audioButton, 'active');
                removeClassElement(iconButton, 'bx-play-circle');
                addClassElement(iconButton, 'bx-pause-circle');
                audioMusic.play();
            } else {
                removeClassElement(audioButton, 'active');
                removeClassElement(iconButton, 'bx-pause-circle');
                addClassElement(iconButton, 'bx-play-circle');
                audioMusic.pause();
            }
            isPlaying = !isPlaying;
        });
    };

    if (openWeddingButton) {
        openWeddingButton.addEventListener('click', () => {
            addClassElement(document.body, 'active');
            addClassElement(welcomeElement, 'hide');
            
            if (audioMusic && audioButton && iconButton) {
                setTimeout(() => {
                    addClassElement(homeElement, 'active');
                    addClassElement(navbarElement, 'active');
                    addClassElement(audioButton, 'show');
                    removeClassElement(iconButton, 'bx-play-circle');
                    addClassElement(iconButton, 'bx-pause-circle');
                    audioMusic.play();
                }, 1500);

                setTimeout(() => {
                    addClassElement(audioButton, 'active');
                }, 3000);
            }
        });
    }

    const initializeWelcome = () => {
        if (figureElement) {
            figureElement.innerHTML = generateFigureContent(data.bride);
        }
        generateParameterContent();
        addClassElement(welcomeElement, 'active');
    }

    initializeWelcome();
    initialAudio();
}
