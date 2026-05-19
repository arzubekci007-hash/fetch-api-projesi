var kutu = document.getElementById('activity-card');
var hataMesaji = document.getElementById('error-message');
var yenileButonu = document.getElementById('refresh-btn');

async function veriyiGetir() {
    try {
        let cevap = await fetch('https://catfact.ninja/fact');
        if (!cevap.ok) {
            throw new Error('Veri gelmedi');
        }
        let sonuc = await cevap.json();
        
        kutu.innerHTML = `
            <div style="border: 1px solid blue; padding: 10px;"> <h3>Kedi Bilgi Kartı</h3>
                <ul> <li><strong>Bilgi:</strong> ${sonuc.fact}</li>
                    <li><strong>Kaynak:</strong> CatFact API</li>
                </ul>
                
                <button id="detay-btn" style="color:blue; cursor:pointer; background:none; border:none; text-decoration:underline;">
                    [Detayı Gör]
                </button>
                <div id="ek-bilgi" style="display:none; margin-top:10px; font-size:12px;">
                    Bu veri anlık olarak çekilmiştir.
                </div>
            </div>
        `;

        document.getElementById('detay-btn').onclick = function() {
            var ek = document.getElementById('ek-bilgi');
            ek.style.display = (ek.style.display === "none") ? "block" : "none";
        };

        hataMesaji.innerText = ""; 
    } catch (hata) {
        hataMesaji.innerText = "Hata: " + hata.message;
    }
}

yenileButonu.onclick = function() {
    veriyiGetir();
};

veriyiGetir();