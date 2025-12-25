const http = require('http')
const rupiah = require("convert-to-rupiah")
const fs = require('fs')
const os = require('os')

const host = "127.0.0.1"
const port = 3002

// request adalah data masuk dari luar
// response adalah data keluar dari sistem

// http.createServer(function (request, response) {
//     response.end('HELLO WOEY')
// }).listen(3001)

const server = http.createServer(function (request, response) {
    const nama = "Amzannn"
    // const uang = 500_000
    // const jajan = 150_000
    // const sisa = uang - jajan
    let uang = 500_000
    let jajan = 150_000
    let sisa = uang - jajan

    uang = rupiah.convertToRupiah(uang)
    jajan = rupiah.convertToRupiah(jajan)
    sisa = rupiah.convertToRupiah(sisa)
    // const sisaRupiah = rupiah.convertToRupiah(sisa)
    // console.log('sisa rupiah: ', sisaRupiah)

    fs.appendFile('sisauang.txt', sisa, () => {
        console.log('data uang berhasil disimpan')
    })

    const sisaRam = os.freemem()
    const jumlahCPU = os.cpus()
    // console.log(jumlahCPU)

    function checkCPU() {
        let myCPU = []
        jumlahCPU.map((cpu, i) => {
            myCPU.push(cpu.model)
        })
        return myCPU
    }

    console.log(checkCPU())

    const hasil = `
    <head>
        <title>${nama}</title>
    </head>
    <body>
        <h1 style="background: yellow; color: black; padding: 20px; text-align: center;">NODE JS BISA PAKE HTML HIHI</h1>
    <p>Halo perkenalkan saya ${nama} . 
    Saya mempunyai uang sebanyak ${uang}/hari, 
    pengeluaran uang jajan saya per hari hanya ${jajan}, 
    maka di setiap harinya saya bisa menyimpan dengan uang ${sisa}
    </p>
    <h5>Sisa RAM Laptop saya: ${sisaRam}</h5>
    <h5>Jumlah CPU Laptop saya: ${jumlahCPU}</h5>
    <h5>Merk CPU Laptop yang saya pakai: ${checkCPU()}</h5>
    </body>`


    response.statusCode = 200
    response.end(hasil)
})

// server.listen(3001, "127.0.0.1", '', function () {
//     console.log('Server Berhasil Singkron')
// })

server.listen(port, host, '', function () {
    console.log(`Server berhasil singkron di ${host}:${port} 😉`)
})

