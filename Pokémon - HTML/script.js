function reservar() {
   
    let nome = prompt("Qual o seu nome para a reserva?");
    
    if (nome) {
        let texto = "Olá! Gostaria de fazer uma reserva para adquirir um Pokemon. Meu nome é " + nome;
        let textoCodificado = encodeURIComponent(texto);
        window.open("https://wa.me/5581985722200?text=" + textoCodificado, "_blank");
    } else {
        alert("Reserva cancelada.");
    }
}