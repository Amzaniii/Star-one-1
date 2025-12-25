function saklarrt(lamp) {
        // console.log(action);
        let toggle1 = document.getElementById("toggle-neon1")
        let toggle2 = document.getElementById("toggle-neon2")
        let toggle3 = document.getElementById("toggle-neon3")
        let toggle4 = document.getElementById("toggle-neon4")
        let toggle5 = document.getElementById("toggle-neon5")
        
        let limalampu1 = document.getElementById("limalampu1");
        let limalampu2 = document.getElementById("limalampu2");
        let limalampu3 = document.getElementById("limalampu3");
        let limalampu4 = document.getElementById("limalampu4");
        let limalampu5 = document.getElementById("limalampu5");

        let ruangTamu = document.getElementById("ruangTamu")
        // console.log('testing', toggle.checked);

        // console.log('Testing Testing')
        // console.log(lampu1.src)
        // lampu1.src = 'gambar/lampuon.gif'

        // toggle.checked ? alert('Nyala') : alert('Mati')

        if (toggle1.checked) {
          limalampu1.src = "limalampu/limalampuon.GIF"
        } else {
          limalampu1.src = "limalampu/limalampuoff.GIF"
        }
        if (toggle2.checked) {
          limalampu2.src = "limalampu/limalampuon.GIF"
        } else {
          limalampu2.src = "limalampu/limalampuoff.GIF"
        }
        if (toggle3.checked) {
          limalampu3.src = "limalampu/limalampuon.GIF"
          ruangTamu.textContent = "🕹️ STOP KONTAK RUANGAN TAMU 🕹️"
        //   ruangTamu.style.display = "none"
        //   ruangTamu.style.display = "block"
        } else {
          limalampu3.src = "limalampu/limalampuoff.GIF"
          ruangTamu.textContent = "🕹️ STOP KONTAK RUANGAN TAMU 🕹️"
        //   ruangTamu.style.display = "block"
        //   ruangTamu.style.display = "none"
        }
        if (toggle4.checked) {
          limalampu4.src = "limalampu/limalampuon.GIF"
        } else {
          limalampu4.src = "limalampu/limalampuoff.GIF"
        }
        if (toggle5.checked) {
          limalampu5.src = "limalampu/limalampuon.GIF"
        } else {
          limalampu5.src = "limalampu/limalampuoff.GIF"
        }

        return limalampu1;
    }

    // function saklar(action, lamp)
      //   if (action == "on") {
      //     if (lamp == 1) {
      //       lampu1.src = "gambar/lampuon.gif";
      //     }
      //     if (lamp == 2) {
      //       lampu2.src = "gambar/lampuon.gif";
      //     }
      //     if (lamp == 3) {
      //       lampu3.src = "gambar/lampuon.gif"
      //     }
      //   }

      //   if (action == "off") {
      //     if (lamp == 1) {
      //       lampu1.src = "gambar/lampuoff.gif";
      //     }
      //     if (lamp == 2) {
      //       lampu2.src = "gambar/lampuoff.gif";
      //     }
      //     if (lamp == 3) {
      //       lampu3.src = "gambar/lampuoff.gif"
      //     }
      //   }

      //   return lampu1;
      // }