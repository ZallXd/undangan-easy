import {
    formattedDate,
    formattedName,
    generateRandomColor,
    generateRandomId,
    getCurrentDateTime,
    renderElement
} from "../utils/helper.js";
// Hapus import {data} dari data.js karena data 'bank' sudah dihapus di bawah
import {comentarService} from "../services/comentarService.js";

export const wishas = () => {
    const wishasContainer = document.querySelector('.wishas');
    
    // Perbaikan Selector:
    // Form sekarang menjadi children[1] (sebelumnya children[2] karena ada Love Gift di children[1])
    // List Komentar sekarang menjadi children[2] (sebelumnya children[3])
    const [_, form] = wishasContainer.children[1].children; 
    const [peopleComentar, ___, containerComentar] = wishasContainer.children[2].children; 
    
    const buttonForm = form.children[6];
    const pageNumber = wishasContainer.querySelector('.page-number');
    const [prevButton, nextButton] = wishasContainer.querySelectorAll('.button-grup button');

    // Fungsi 'listItemBank' dan 'initialBank' Dihapus

    const listItemComentar = (data) => {
        const name = formattedName(data.name);
        const newDate = formattedDate(data.date);
        let date = "";

        if (newDate.days < 1) {
            if (newDate.hours < 1) {
                date = `${newDate.minutes} menit yang lalu`;
            } else {
                date = `${newDate.hours} jam, ${newDate.minutes} menit yang lalu`;
            }
        } else {
            date = `${newDate.days} hari, ${newDate.hours} jam yang lalu`;
        }

        return ` <li data-aos="zoom-in" data-aos-duration="1000">
                     <div style="background-color: ${data.color}">${data.name.charAt(0).toUpperCase()}</div>
                     <div>
                         <h4>${name}</h4>
                         <p>${date} <br>${data.status}</p>
                         <p>${data.message}</p>
                     </div>
                 </li>`;
    };

    let lengthComentar = 0;
    let currentPage = 1;
    const itemsPerPage = 4;
    let startIndex = 0;
    let endIndex = itemsPerPage;
    let isLoading = false; 

    const updatePageContent = async (comentarData = null, forceRefresh = false) => {
        if (isLoading && !forceRefresh) return; 
        isLoading = true;
        containerComentar.innerHTML = '<h1 style="font-size: 1rem; margin: auto">Loading...</h1>';
        pageNumber.textContent = '..';
        prevButton.disabled = true;
        nextButton.disabled = true;

        try {
            let comentar = comentarData;
            if (!comentar || forceRefresh) {
                const response = await comentarService.getComentar();
                
                // PERBAIKAN LOGIKA API PARSING
                if (Array.isArray(response)) {
                    comentar = response.reverse();
                } else if (response && Array.isArray(response.data)) {
                    comentar = response.data.reverse();
                } else if (response && Array.isArray(response.comentar)) {
                    // Ini adalah format yang dihasilkan oleh GAS Anda (seperti yang Anda konfirmasikan)
                    comentar = response.comentar.reverse();
                } else {
                    console.error("Struktur respons API tidak dikenal:", response);
                    // Jika gagal fetch karena CORS, error akan ditangkap oleh catch di bawah.
                    // Jika sukses fetch tapi data kosong/format salah, ini akan memastikan komentar = []
                    comentar = []; 
                }
            }
            
            lengthComentar = comentar.length;
            peopleComentar.textContent = lengthComentar > 0 ? `${lengthComentar} Orang telah mengucapkan` : `Belum ada yang mengucapkan`;
            
            if (lengthComentar > 0) {
                 renderElement(comentar.slice(startIndex, endIndex), containerComentar, listItemComentar);
            } else {
                 containerComentar.innerHTML = '<h1 style="font-size: 1rem; margin: auto">Jadilah yang pertama mengucapkan!</h1>';
            }
           
            pageNumber.textContent = currentPage.toString();
        } catch (error) {
            console.error(`Error updating page: ${error.message}`);
            // Pesan ini akan muncul jika CORS atau koneksi gagal
            containerComentar.innerHTML = '<h1 style="font-size: 1rem; margin: auto; color: red;">Gagal memuat komentar. (Pastikan Deployment Apps Script sudah benar)</h1>';
            peopleComentar.textContent = 'Error';
        } finally {
            isLoading = false;
            // Hanya aktifkan tombol jika ada halaman selanjutnya/sebelumnya
            prevButton.disabled = (currentPage <= 1);
            nextButton.disabled = (endIndex >= lengthComentar);
        }
    };

    const initialComentar = async () => {
        await updatePageContent();
    };

    const validateForm = (name, message) => {
        if (!name.trim()) return 'Nama tidak boleh kosong.';
        if (!message.trim()) return 'Pesan tidak boleh kosong.';
        if (name.length > 50) return 'Nama terlalu panjang (maks 50 karakter).';
        if (message.length > 200) return 'Pesan terlalu panjang (maks 200 karakter).';
        return null; // Valid
    };

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const message = e.target.message.value;
        const validationError = validateForm(name, message);
        if (validationError) {
            alert(validationError);
            return;
        }

        buttonForm.disabled = true;
        buttonForm.textContent = 'Loading...';

        const comentar = {
            id: generateRandomId(),
            name: name.trim(),
            status: e.target.status.value === 'y' ? 'Hadir' : 'Tidak Hadir',
            message: message.trim(),
            date: getCurrentDateTime(),
            color: generateRandomColor(),
        };

        try {
            await comentarService.addComentar(comentar);
            // Reset ke halaman 1 dan refresh paksa
            currentPage = 1;
            startIndex = 0;
            endIndex = itemsPerPage;
            await updatePageContent(null, true); // Force refresh
            alert('Komentar berhasil dikirim!');
            form.reset();
        } catch (error) {
            console.error(`Error adding comment: ${error.message}`);
            alert('Gagal mengirim komentar. (Pastikan Deployment Apps Script sudah benar)');
        } finally {
            buttonForm.disabled = false;
            buttonForm.textContent = 'Kirim';
        }
    });

    const handlePagination = async (direction) => {
        if (direction === 'next' && endIndex < lengthComentar) {
            currentPage++;
        } else if (direction === 'prev' && currentPage > 1) {
            currentPage--;
        } else {
            return; 
        }
        startIndex = (currentPage - 1) * itemsPerPage;
        endIndex = startIndex + itemsPerPage;
        await updatePageContent();
    };

    nextButton.addEventListener('click', () => handlePagination('next'));
    prevButton.addEventListener('click', () => handlePagination('prev'));

    initialComentar().then();
    // initialBank() Dihapus
};