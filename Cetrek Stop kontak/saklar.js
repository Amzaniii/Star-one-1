function saklar(lamp) {
        // console.log(action);
        let toggle1 = document.getElementById("default-toggle1")
        let toggle2 = document.getElementById("default-toggle2")
        let toggle3 = document.getElementById("default-toggle3")
        
        let lampu1 = document.getElementById("lampu1");
        let lampu2 = document.getElementById("lampu2");
        let lampu3 = document.getElementById("lampu3");
        // console.log('testing', toggle.checked);

        // console.log('Testing Testing')
        // console.log(lampu1.src)
        // lampu1.src = 'gambar/lampuon.gif'

        // toggle.checked ? alert('Nyala') : alert('Mati')

        if (toggle1.checked) {
          lampu1.src = "gambar/lampuon.gif"
        } else {
          lampu1.src = "gambar/lampuoff.gif"
        }
        if (toggle2.checked) {
          lampu2.src = "gambar/lampuon.gif"
        } else {
          lampu2.src = "gambar/lampuoff.gif"
        }
        if (toggle3.checked) {
          lampu3.src = "gambar/lampuon.gif"
        } else {
          lampu3.src = "gambar/lampuoff.gif"
        }

        return lampu1;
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