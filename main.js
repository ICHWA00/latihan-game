// 20 november
// latihan membuat games suit

const pilihan = ["batu" , "gunting", "kertas"];
let skorPemain = 0;
let skorKomputer = 0;
let ronde = 1;
const totalRonde = 3;

alert(`PERMAINAN GUNTING BATU KERTAS \n \n Untuk bermain silakan masukkan : \n 1. batu \n 2. gunting \n 3. kertas. \n \n Total ronde : ${totalRonde}`);

while(ronde <= totalRonde) {
    let input = prompt(`
        ===== Ronde ${ronde}===== \n \n Skor pemain : ${skorPemain} \n Skor komputer : ${skorKomputer} \n \n Pilih salah satunya : \n 1. batu \n 2. gunting \n 3. kertas
        `)

        if(input === null) {
            if(confirm(`apa anda yakin ingin keluar dari game?`)) {
                alert(`terimakasih sudah bermain, see you next time!! 😍`)
                break;
            }else {
                continue;
            }
        }

        input = input.toLocaleLowerCase().trim()

        if(!pilihan.includes(input)) {
            alert(`kamu tidak boleh memasukkkan selain batu, gunting dan kertas`);
            continue;
        }

        const pilihanKomputer = pilihan[Math.floor(Math.random() * 3)];
        
        let hasil = '';
        let detailPertandingan = `pemain memilih : ${input}, komputer memilih : ${pilihanKomputer}`

        if(input === pilihanKomputer) {
            hasil += ` Kamu dan Komputer Seri`
            detailPertandingan += hasil;
        }else if(
            (input === "batu" && pilihanKomputer === "gunting") || 
            (input === "kertas" && pilihanKomputer === "batu") ||
            (input === "gunting" && pilihanKomputer === "kertas")
        ) {
            hasil += ` Kamu menang! \n Komputer kalah`;
            skorPemain++
            detailPertandingan += hasil;
        }else {
            hasil += ` Kamu kalah! \n Komputer menang!`;
            skorKomputer++
            detailPertandingan += hasil;
        }

        alert(detailPertandingan);

        const sisaRonde = totalRonde - ronde;

        if(skorPemain > totalRonde + ronde) {
            alert(`Kamu menang dengan skor ${skorPemain} dan komputer kalah dengan skor ${skorKomputer}`)
        }else if (skorKomputer > totalRonde + sisaRonde) {
            alert(`Komputer menang dengan skor ${skorKomputer} dan kamu kalah dengan skor ${skorPemain}`)
        }

        ronde++
}

const hasilSeri = totalRonde - skorPemain - skorKomputer;

let hasilAkhir = `
====================
    HASIL AKHIR
====================

skor detail :
Pemain : ${skorPemain} Kemenangan
Komputer : ${skorKomputer} Kemenangan
Hasil Seri : ${hasilSeri}
`;

if(skorPemain > skorKomputer) {
    hasilAkhir += `Selamat Kamu Pemenangnya!`
}else if (skorKomputer > skorPemain) {
    hasilAkhir += `Komputer Menang :(`
}else {
    hasilAkhir += `Hasil Seri, SIlakan coba lagi!`
}

if(skorKomputer !== skorPemain) {
    alert(hasilAkhir)
}