// Data default
const defaultData = {
    name: "Moch Aldo Yufan Mahendra",
    hobby: "Desain & Coding",
    sd: "SDN Tegalrejo 98 Surakarta",
    smp: "SMPN 2 Surakarta",
    smk: "SMKN 2 Surakarta",
    kuliah: "Belum Kuliah",
    currentLevel: "smk" // Defaultnya SMK
};

// Fungsi Load Data
function getProfileData() {
    const saved = localStorage.getItem('profile_db');
    return saved ? JSON.parse(saved) : defaultData;
}

// Fungsi Simpan Data
function saveProfileData(newData) {
    localStorage.setItem('profile_db', JSON.stringify(newData));
}

// Update Tampilan (untuk index.html)
function updateDisplay() {
    const data = getProfileData();
    if (document.getElementById('view-name')) {
        document.getElementById('view-name').innerText = data.name;
        document.getElementById('view-hobby').innerText = data.hobby;
        document.getElementById('view-sd').innerText = data.sd;
        document.getElementById('view-smp').innerText = data.smp;
        document.getElementById('view-smk').innerText = data.smk;
        document.getElementById('view-kuliah').innerText = data.kuliah;
        document.getElementById('view-initial').innerText = data.name.charAt(0);

        // Hapus class active dari semua item dulu
        document.querySelectorAll('.edu-item').forEach(el => el.classList.remove('active'));
        
        // Tambahkan ke yang dipilih
        const activeItem = document.getElementById(`item-${data.currentLevel}`);
        if(activeItem) activeItem.classList.add('active');
    }
}

// Isi Form (untuk admin.html)
function fillAdminForm() {
    const data = getProfileData();
    if (document.getElementById('in-name')) {
        document.getElementById('in-name').value = data.name;
        document.getElementById('in-hobby').value = data.hobby;
        document.getElementById('in-sd').value = data.sd;
        document.getElementById('in-smp').value = data.smp;
        document.getElementById('in-smk').value = data.smk;
        document.getElementById('in-kuliah').value = data.kuliah;
        
        // Centang radio button yang sesuai
        const rad = document.getElementById(`rad-${data.currentLevel}`);
        if(rad) rad.checked = true;
    }
}

// Typewriter Effect
const hobbies = ["Coding", "Desain", "Gaming", "Musik", "Traveling"];
let hobbyIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeEffect() {
    const hobbyElement = document.getElementById('view-hobby');
    if (!hobbyElement) return;

    const currentHobby = hobbies[hobbyIndex];
    
    if (isDeleting) {
        hobbyElement.innerText = `Hobby: ${currentHobby.substring(0, charIndex--)}`;
        typeSpeed = 50;
    } else {
        hobbyElement.innerText = `Hobby: ${currentHobby.substring(0, charIndex++)}`;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentHobby.length + 1) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        hobbyIndex = (hobbyIndex + 1) % hobbies.length;
        typeSpeed = 500; // Pause before new word
    }

    setTimeout(typeEffect, typeSpeed);
}

// Jalankan fungsi berdasarkan halaman
window.onload = () => {
    updateDisplay();
    fillAdminForm();
    if(document.getElementById('view-hobby')) typeEffect(); // Start animation
};
