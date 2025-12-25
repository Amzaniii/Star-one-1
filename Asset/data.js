const namaSaya = "Amzani Akbar"
// console.log(namaSaya)
// let usia = 17;
// let usia = 23;
// let usia = 31;
// let usia = 1;
// console.log(usia)
// console.log(`Perkenalkan Nama Saya ${namaSaya} dan Usia saya ${usia} Tahun`)

// function generateBiodata() {
//     if (usia > 10 && usia < 18) {
//         // ini adalah kondisi pertama
//         console.log('anda remaja')
//     } else if (usia > 18 && usia < 30) {
//         console.log('anda dewasa')
//         // ini adalah kondisi kedua
//     } else if (usia > 30) {
//         console.log('Nikah bro udah tua')
//         // ini adalah kondisi ketiga
//     } else if (usia > 2 && usia < 10) {
//         console.log('I AM BOCIL')
//     }
//     else {
//         // ini adalah jika kondisi tidak berfungsi
//         console.log('Yang lagi lucu lucunya ( I Am Bayi )')
//     }
//     console.log(`Perkenalkan Nama Saya ${namaSaya} dan Usia saya ${usia} Tahun`)
// }

// console.log(namaSaya)
// console.log(usia)

// generateBiodata()




// let usia = 30;
// function generateBiodata() {
//     let generasi;

//     if (usia > 2 && usia < 10) {
//         generasi = "generasi Alpha"
//     } else if (usia > 10 && usia < 28) {
//         generasi = "generasi Gen Z"
//     } else if (usia > 28 && usia < 40) {
//         generasi = "generasi Milenial"
//     } else if ( usia > 30 && usia < 40) {
//         generasi = "generasi X"
//     }else if (usia > 40 && usia < 63) {
//         generasi = " generasi BabyBommer"
//     }
//     else {
//         // ini adalah jika kondisi tidak berfungsi
//         console.log('Masuk generasi mana nih kira kira??')
//     }
//     return console.log(`Generasi saya adalah`, generasi)
// }

// console.log(namaSaya)
// console.log(usia)

// generateBiodata()





let biodata = document.getElementById('biodata')
console.log(biodata)

let usia = 25;
function generateBiodata() {
    let generasi;

    if (usia > 2 && usia < 10) {
        generasi = "generasi Alpha"
    } else if (usia > 10 && usia < 28) {
        generasi = "generasi Gen Z"
    } else if (usia > 28 && usia < 40) {
        generasi = "generasi Milenial"
    } else if ( usia > 30 && usia < 40) {
        generasi = "generasi X"
    } else if (usia > 40 && usia < 63) {
        generasi = "generasi BabyBommer"
    }
    else {
        // ini adalah jika kondisi tidak berfungsi
        console.log('Masuk generasi mana nih kira kira??')
    }
    return biodata.innerHTML = generasi;
}

console.log(namaSaya)
console.log(usia)

generateBiodata()


