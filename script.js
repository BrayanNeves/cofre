
let senhaSecreta;
let tentativas = 0;
let limite = 7;
let jogoAtivo = true;
let alertaMostrado = false;

const numero = document.getElementById("numero");
const mensagem = document.getElementById("mensagem");
const usadas = document.getElementById("usadas");
const restantes = document.getElementById("restantes");
const progresso = document.getElementById("progresso");
const cofre = document.getElementById("cofre");
const overview = document.getElementById("overview");

const tentar = document.getElementById("tentar");
const reiniciar = document.getElementById("reiniciar");
const jogarNovamente = document.getElementById("jogarNovamente");

// Gera uma senha aleatória entre 1 e 50
function gerarSenha() {
    return Math.floor(Math.random() * 50) + 1;
}

// Inicia o jogo
function iniciarJogo() {
    senhaSecreta = gerarSenha();
    tentativas = 0;
    jogoAtivo = true;
    alertaMostrado = false;

    usadas.textContent = 0;
    restantes.textContent = limite;
    progresso.style.width = "0%";

    mensagem.textContent = "Aguardando combinação...";
    mensagem.style.color = "#e5c27e";

    numero.value = "";
    numero.disabled = false;
    tentar.disabled = false;

    cofre.classList.remove("aberto", "alerta");
    overview.classList.remove("ativo");

    numero.focus();
}

// Verifica a senha
function verificarSenha() {

    if (!jogoAtivo) return;

    const palpite = numero.value.trim();

    if (palpite === "") {
        mensagem.textContent = "Digite um número primeiro!";
        return;
    }

    const valor = Number(palpite);

    if (!Number.isInteger(valor) || valor < 1 || valor > 50) {
        mensagem.textContent = "Digite um número entre 1 e 50!";
        return;
    }

    tentativas++;

    const saldo = limite - tentativas;

    usadas.textContent = tentativas;
    restantes.textContent = saldo;

    progresso.style.width = (tentativas / limite * 100) + "%";

    if (valor === senhaSecreta) {

        mensagem.textContent = "Combinação correta!";
        mensagem.style.color = "#7bd88f";

        cofre.classList.add("aberto");

        document.getElementById("statusCofre").textContent =
            "🔓 COFRE DESBLOQUEADO";

        jogoAtivo = false;
        numero.disabled = true;
        tentar.disabled = true;

        document.getElementById("resultadoTentativas").textContent =
            tentativas;

        setTimeout(() => {
            overview.classList.add("ativo");
        }, 900);

    } else {

        if (valor < senhaSecreta) {
            mensagem.textContent = "A senha é maior!";
        } else {
            mensagem.textContent = "A senha é menor!";
        }

        mensagem.style.color = "#e7bd74";

        numero.value = "";
        numero.focus();

        // Alerta visual quando restarem 2 tentativas
        if (saldo === 2 && !alertaMostrado) {
            alertaMostrado = true;
            cofre.classList.add("alerta");
            mensagem.textContent += " ⚠️ Cuidado! Restam apenas 2 tentativas!";
        }

        // Fim do jogo
        if (saldo === 0) {
            jogoAtivo = false;
            numero.disabled = true;
            tentar.disabled = true;

            mensagem.textContent =
                "🔒 Tentativas esgotadas! A senha era " + senhaSecreta + ".";

            restantes.textContent = 0;
        }
    }
}

// Eventos dos botões
tentar.addEventListener("click", verificarSenha);

numero.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        verificarSenha();
    }
});

reiniciar.addEventListener("click", iniciarJogo);

jogarNovamente.addEventListener("click", iniciarJogo);

// Começa automaticamente
iniciarJogo();
