 const cari = document.getElementById("cari");

 const toast = document.getElementById("toast");

const judul = document.getElementById("judul");
const isi = document.getElementById("isi");
const tombol = document.getElementById("simpan");
const listCerita = document.getElementById("listCerita");

 const darkMode = document.getElementById("darkMode");
 
 const totalCerita =
document.getElementById("totalCerita");

 const sapaan = document.getElementById("sapaan");
const tanggalSekarang = document.getElementById("tanggalSekarang");

// Ambil data dari Local Storage
let cerita = JSON.parse(localStorage.getItem("blueDiary")) || [];

// Tampilkan saat aplikasi dibuka
tampilkanCerita();

tombol.addEventListener("click", () => {

    if (judul.value.trim() === "" || isi.value.trim() === "") {
        alert("Isi judul dan cerita terlebih dahulu!");
        return;
    }

    const sekarang = new Date();

    const data = {
        judul: judul.value,
        kategori: kategoriDipilih,
        isi: isi.value,
        tanggal: sekarang.toLocaleString("id-ID")
    };

    cerita.unshift(data);

    localStorage.setItem("blueDiary", JSON.stringify(cerita));

    judul.value = "";
    isi.value = "";

    tampilkanCerita();
    tampilToast();


});

function tampilkanCerita() {

    if (cerita.length === 0) {
        listCerita.innerHTML =
        `<p class="kosong">Belum ada cerita.</p>`;
        return;
    }

    listCerita.innerHTML = "";
    
    totalCerita.textContent = cerita.length;
    
    const keyword = cari.value.toLowerCase();

    cerita.forEach((item, index) => {
        
        if (
    !item.judul.toLowerCase().includes(keyword) &&
    !item.isi.toLowerCase().includes(keyword)
) {
    return;
}

    listCerita.innerHTML += `
    <div class="card">, 

        <h3>${item.judul}</h3>

        <p style="color:#1976d2;font-weight:bold;">
            ${item.kategori}
        </p>

        <p class="tanggal">
            ${item.tanggal}
        </p>

        <p class="isi">
    ${item.isi}
</p>

<div class="aksi">

<button onclick="hapusCerita(${index})">
🗑️ Hapus
</button>

</div>

    </div>
    `;

});

}
 const kategori = document.querySelectorAll(".kategori");

let kategoriDipilih = "📚 Kehidupan";

kategori.forEach(btn => {

    btn.addEventListener("click", () => {

        kategori.forEach(b => b.classList.remove("aktif"));

        btn.classList.add("aktif");

        kategoriDipilih = btn.textContent;

    });

});
 function hapusCerita(index){

if(confirm("Yakin ingin menghapus cerita ini?")){

cerita.splice(index,1);

localStorage.setItem("blueDiary",JSON.stringify(cerita));

tampilkanCerita();

}

}

 function tampilToast(){

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

}


 darkMode.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

});


 function updateHeader(){

    const sekarang = new Date();

    const jam = sekarang.getHours();

    let ucapan = "";

    if(jam >= 5 && jam < 11){

        ucapan = "☀️ Selamat Pagi, Dafa";

    }else if(jam >= 11 && jam < 15){

        ucapan = "🌤️ Selamat Siang, Dafa";

    }else if(jam >= 15 && jam < 18){

        ucapan = "🌇 Selamat Sore, Dafa";

    }else{

        ucapan = "🌙 Selamat Malam, Dafa";

    }

    sapaan.textContent = ucapan;

    tanggalSekarang.textContent =
    sekarang.toLocaleDateString("id-ID",{
        weekday:"long",
        day:"numeric",
        month:"long",
        year:"numeric"
    });

}

updateHeader();