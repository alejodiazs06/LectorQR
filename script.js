generarQR = () =>{
    const link = document.getElementById("link").value;
    const contenedor = document.getElementById("contenedor");

    const links = [link];

    links.map(elemento => {
        const qr = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${elemento}`;
        const img = document.createElement("img");
        img.src = qr;
        contenedor.appendChild(img);
    });
}