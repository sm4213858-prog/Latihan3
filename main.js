// komputer memilih angka acak dari 1 sampai 100
let angKaRahasia = Math.floor(Math.random() * 100) + 1
let percobaan = 0

function cekTebakan() {
  // ambil angka tebakan dari kotak teks input 
  let tebakan = Number(document.getElementById('input-tebakan').value)
  
  // teks pesan hasil tebakan 
  let pesan = document.getElementById('pesan-hasil')
  
  // tambah jumlah percobaan tebakan 
  percobaan = percobaan + 1
  
  // menampilkan jumlah percobaan 
  document.getElementById('teks-percobaan').innerText = percobaan
  
  // logika perbandingan angka rahasia dan angka tebakan 
  if (tebakan == angKaRahasia) {
    // tebakan cocok, tampilkan pesan bahwa tebakan benar 
    pesan.innerText = "🥳 TRBAKAN BENAR!"
  } else if (tebakan > angKaRahasia) {
    // tebakan lebih besar, tampilkan pesan bahwa tebakan terlalu besar 
    pesan.innerText = "Terlalu BESAR! Coba turunkan."
  } else {
    // tebakan lebih kecil, tampilkan pesan bahwa tebakan terlalu kecil
    pesan.innerText = "Terlalu KECIL! Coba naikan."
  }
}