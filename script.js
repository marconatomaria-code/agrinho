function mostrarMensagem() {
    const dicas = [
        "Economize água utilizando irrigação por gotejamento.",
        "Faça compostagem com resíduos orgânicos.",
        "Plante árvores para preservar o meio ambiente.",
        "Utilize energia renovável sempre que possível."
    ];

    const sorteio = Math.floor(Math.random() * dicas.length);

    document.getElementById("mensagem").innerText = dicas[sorteio];
}