function saklarrk(bohlam) {
        // console.log(action);
        let toggle1 = document.getElementById("lamp1")
        let toggle2 = document.getElementById("lamp2")
        let toggle3 = document.getElementById("lamp3")
        
        let bohlam1 = document.getElementById("bohlam1");
        let bohlam2 = document.getElementById("bohlam2");
        let bohlam3 = document.getElementById("bohlam3");
        // console.log('testing', toggle1);

        // console.log('Testing Testing')
        // console.log(bohlam1.src)
        // bohlam1.src = 'bohlam/lampuoff.PNG'

        // toggle.checked ? alert('Nyala') : alert('Mati')

        if (toggle1.checked) {
          bohlam1.src = "bohlam/lampuon.PNG"
        } else {
          bohlam1.src = "bohlam/lampuoff.PNG"
        }
        if (toggle2.checked) {
          bohlam2.src = "bohlam/lampuon.PNG"
        } else {
          bohlam2.src = "bohlam/lampuoff.PNG"
        }
        if (toggle3.checked) {
          bohlam3.src = "bohlam/lampuon.PNG"
        } else {
          bohlam3.src = "bohlam/lampuoff.PNG"
        }

        return bohlam1;
    }

    // function saklarrk(action, lamp)
      //   if (action == "on") {
      //     if (lamp == 1) {
      //       bohlam1.src = "bohlam/lampuon.PNG";
      //     }
      //     if (lamp == 2) {
      //       bohlam2.src = "bohlam/lampuon.PNG";
      //     }
      //     if (lamp == 3) {
      //       bohlam3.src = "bohlam/lampuon.PNG"
      //     }
      //   }

      //   if (action == "off") {
      //     if (lamp == 1) {
      //       bohlam1.src = "bohlam/lampuoff.PNG";
      //     }
      //     if (lamp == 2) {
      //       bohlam2.src = "bohlam/lampuoff.PNG";
      //     }
      //     if (lamp == 3) {
      //       bohlam3.src = "bohlam/lampuoff.PNG"
      //     }
      //   }

      //   return bohlam1;
      // }