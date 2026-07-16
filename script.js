// DOM Selection: Menangkap elemen form dan status
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const statusMessage = document.getElementById('status-message');

// Tantangan Tambahan: Validasi kustom menggunakan Regex untuk email
const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Event Handling pada form
contactForm.addEventListener('submit', function(event) {
    // Mencegah page refresh saat tombol ditekan
    event.preventDefault();

    // DOM Selection: Menangkap nilai dari input form
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Bersihkan pesan status sebelum validasi
    statusMessage.className = '';
    statusMessage.textContent = '';

    // Proses validasi Regex
    if (!isValidEmail(email)) {
        statusMessage.textContent = 'Format email tidak valid. Harap periksa kembali.';
        statusMessage.classList.add('error');
        return; 
    }

    // Tantangan Tambahan: Efek Loading (mengubah teks dan mendisable tombol)
    const originalBtnText = submitBtn.textContent;
    submitBtn.textContent = 'Mengirim...';
    submitBtn.disabled = true;

    // Simulasi Pengiriman Email dengan mock API sederhana (JSONPlaceholder)
    const payload = {
        title: subject,
        body: `Nama: ${name}\nEmail: ${email}\nPesan: ${message}`,
        userId: 1,
    };

    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then(response => {
        if (response.ok) {
            return response.json();
        }
        throw new Error('Gagal terhubung ke server.');
    })
    .then(data => {
        // DOM Manipulation: Update tampilan dengan properti textContent
        statusMessage.textContent = 'Sukses! Pesan Anda berhasil dikirim.';
        statusMessage.classList.add('success');
        
        // Reset form setelah berhasil dikirim
        contactForm.reset();
    })
    .catch(error => {
        // DOM Manipulation: Update tampilan untuk status error
        statusMessage.textContent = 'Maaf, terjadi kesalahan saat mengirim pesan.';
        statusMessage.classList.add('error');
    })
    .finally(() => {
        // Kembalikan efek tombol ke kondisi semula setelah proses selesai
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
    });
});