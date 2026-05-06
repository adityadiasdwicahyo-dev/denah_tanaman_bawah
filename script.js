const url = "https://opensheet.elk.sh/1OhKuwUB97PaoCIh58t2gwVQFnn6gRMoqfqhx7eV8HIs/MASTER_TANAMAN";

// LOAD DATA
fetch(url)
  .then(res => res.json())
  .then(data => {
    data.forEach(item => {

      // skip kalau belum ada posisi
      if(!item.TOP || !item.LEFT) return;

      let pin = document.createElement("div");
      pin.className = "pin";

      pin.style.top = item.TOP + "%";
      pin.style.left = item.LEFT + "%";

      // warna berdasarkan kondisi
      if(item.KONDISI === "Rusak"){
        pin.style.background = "red";
      }

      pin.onclick = () => {
        showInfo(item);
      };

      document.querySelector(".map-container").appendChild(pin);
    });
  });


// SHOW INFO
function showInfo(item){
  document.getElementById("info-box").innerHTML = `
    <h3>${item.NAMA_TANAM}</h3>
    <b>Jenis:</b> ${item.JENIS}<br>
    <b>Lokasi:</b> ${item.LOKASI}<br>
    <b>Ruangan:</b> ${item.RUANGAN}<br>
    <b>Kondisi:</b> ${item.KONDISI}<br>
    <b>Penanggung:</b> ${item.PENANGGUNG}<br>
    <b>Status:</b> ${item.STATUS}<br>
    <b>Harga:</b> Rp ${item.HARGA}<br>
    ${item.FOTO_URL ? `<img src="${item.FOTO_URL}" width="100%">` : ""}
    <br><br>
    ${item.QR_LINK ? `<a href="${item.QR_LINK}" target="_blank">Lihat Detail</a>` : ""}
  `;
}


// AMBIL KOORDINAT (UNTUK ISI SHEET)
document.getElementById("map").addEventListener("click", function(e){
  let rect = this.getBoundingClientRect();
  let x = ((e.clientX - rect.left) / rect.width) * 100;
  let y = ((e.clientY - rect.top) / rect.height) * 100;

  alert(`TOP: ${y.toFixed(2)}, LEFT: ${x.toFixed(2)}`);
});