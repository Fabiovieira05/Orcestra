const heroi = {
    nome: "Fábio Alessandro" ,
    classe: "Aspirante a Dev",
    nivel: 1,
    xp: 0
};

async function iniciandoPagina() {
    document.getElementById("hero-nome").innerText = heroi.nome;
    document.getElementById("hero-classe").innerText = heroi.classe;
    document.getElementById("hero-nivel").innerText = heroi.nivel;
    document.getElementById("hero-xp").innerText = heroi.xp;
}

async function aumentarXP() {
    if(heroi.nivel ===99){
        alert("Parabéns! Você já alcançou o nível máximo!");
    }else {
        heroi.xp += 50;

        if (heroi.xp >= 445 && heroi.classe === "Aspirante a Dev") {
            heroi.nivel = 2;
            heroi.classe = "HTML: O Primeiro Poder";
            alert("⚔️ HTML: O Primeiro Poder Completo! Você evoluiu para HTML: O Primeiro Poder!");
        }
        else if (heroi.xp >= 810 && heroi.classe === "HTML: O Primeiro Poder") {
            heroi.nivel = 3;
            heroi.classe = "CSS: A Magia Visual";
            alert("🎨 CSS: A Magia Visual do Reino Web completo! Você evoluiu para CSS: A Magia Visual!");
        }
        else if (heroi.xp >= 1270 && heroi.classe === "CSS: A Magia Visual") {
            heroi.classe = "JavaScript: A Magia Viva";
            heroi.nivel = 99;
            alert("🧙‍♂️ JavaScript: A Magia Viva do Reino Web completo! você evoluiu para JavaScript: A Magia Viva!");
        }
    } 

    iniciandoPagina();
}

function verificacaoFormulario() {
    event.preventDefault();
    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;
    
    if(nome === '' || email === ''){
        alert("Por favor insira os dados necessários!");
        return false;
    }else{
        alert("Obrigado pela mensagem!");
        return true;
    }
}