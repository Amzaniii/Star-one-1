// const darkLimit = 8
// let darkCounter = 0
// let darkRemainingLeft;

function saklarrm(long) {
        // console.log(action);
        let toggle = document.getElementById("elidi")

        let ruangan = document.getElementById("ruangan");

        // let body = document.body
        let ruangMakan = document.getElementById("ruangMakan")
        // let klik = document.getElementById("klik")
        // console.log('testing', toggle1);

        // console.log('Testing Testing')
        // console.log(ruangan.src)
        // ruangan.src = 'LED/lampuof.png'

        // toggle.checked ? alert('Nyala') : alert('Mati')

        if (toggle.checked) {
        ruangan.src = "LED/lampuonn.png"
        ruangMakan.textContent = "🧱 STOP KONTAK RUANGAN MAKAN 🧱"
        ruangMakan.style.display = "none"
        ruangMakan.style.display = "block"
        } else {
        ruangan.src = "LED/lampuof.png"
        ruangMakan.textContent = "🧱 STOP KONTAK RUANGAN MAKAN 🧱"
        ruangMakan.style.display = "block"
        ruangMakan.style.display = "none"

        return ruangan;
        }

        // darkCounter += 1
        // darkRemainingLeft = darkLimit - darkCounter

        // ruangMakan.textContent = `UDAH MAKANNYA SELESAI! LAMPU MATI YAA ${darkRemainingLeft}😉`
        
    }

    // function saklarrm(dem, dum) {
    //     let ruangan = document.getElementById("ruangan");
    //     console.log('Nyala kah??')
    //     ruangan.src = 'LED/lampuonn.png'
    //     console.log(ruangan.src)

    //     if (dem == "on") {
    //       if (dum == 1) {
    //         ruangan.src = "LED/lampuonn.png";
    //       }
    //     }

    //     if (dem == "off") {
    //       if (dum == 1) {
    //         ruangan.src = "LED/lampuof.png";
    //     }

    //     return ruangan;
    //   }
    // }