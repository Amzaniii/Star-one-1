// const darkLimit = 8
// let darkCounter = 0
// let darkRemainingLeft;

function saklarrd(long) {
        // console.log(action);
        let toggle1 = document.getElementById("neon1")
        let toggle2 = document.getElementById("neon2")

        let kamar1 = document.getElementById("kamar1");
        let kamar2 = document.getElementById("kamar2");

        // let body = document.body
        // let ruangTidur = document.getElementById("ruangTidur")
        // let klik = document.getElementById("klik")
        // console.log('testing', toggle1);

        // console.log('Testing Testing')
        // console.log(ruangan.src)
        // ruangan.src = 'LED/lampuof.png'

        // toggle.checked ? alert('Nyala') : alert('Mati')

        if (toggle1.checked) {
        kamar1.src = "neon/lampuon.JPG"
        } else {
        kamar1.src = "neon/lampuoff.JPG"
        }
        if (toggle2.checked) {
        kamar2.src = "neon/lampuon.JPG"
        } else {
        kamar2.src = "neon/lampuoff.JPG"

        return kamar1;
        }

        // darkCounter += 1
        // darkRemainingLeft = darkLimit - darkCounter

        // ruangTidur.textContent = `UDAH MAKANNYA SELESAI! LAMPU MATI YAA ${darkRemainingLeft}😉`
        
    }


    // function saklarrd(dem, dum) {
    //     let kamar = document.getElementById("kamar");
    //     console.log('Nyala kah??')
    //     kamar.src = 'neon/lampuon.JPG'
    //     console.log(kamar.src)

    //     if (dem == "on") {
    //       if (dum == 1) {
    //         kamar.src = "neon/lampuon.JPG";
    //       }
    //     }

    //     if (dem == "off") {
    //       if (dum == 1) {
    //         kamar.src = "neon/lampuoff.JPG";
    //     }

    //     return kamar;
    //   }
    // }