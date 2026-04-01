function hitung() {
    const a = document.getElementById('a').value;
    const x = document.getElementById('x').value;
    const b = document.getElementById('b').value;

    fetch('http://localhost:3000/hitung', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ a, x, b })
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById('hasil').innerText = 'Hasil: ' + data.hasil;
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('hasil').innerText = 'Gagal koneksi ke server';
    });
}