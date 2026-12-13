function criarGradeVazia(linhas = 8, colunas = 8) {
    return Array.from(
        { length: linhas },
        () => Array(colunas).fill("B")
    );
}

function criarMatrizErros() {
    return Array.from(
        { length: 8 },
        () => Array(8).fill(false)
    );
}

function criarEstadoFase2() {
    return {
        grade: criarGradeVazia(),
        tentativas: 0,
        concluido: false,
        resultado: "",
        erros: criarMatrizErros()
    };
}

function converterLinhaEmSequencia(linha) {
    const blocos = [];
    let corAtual = linha[0];
    let quantidade = 1;

    for (let indice = 1; indice < linha.length; indice += 1) {
        const cor = linha[indice];

        if (cor === corAtual) {
            quantidade += 1;
        } else {
            blocos.push(`${corAtual}${quantidade}`);
            corAtual = cor;
            quantidade = 1;
        }
    }

    blocos.push(`${corAtual}${quantidade}`);

    return blocos.join(" ");
}

function converterGradeEmSequencias(grade) {
    const sequencias = [];

    for (const linha of grade) {
        sequencias.push(
            converterLinhaEmSequencia(linha)
        );
    }

    return sequencias;
}

function converterSequenciaEmLinha(sequencia) {
    const linha = [];
    const blocos = sequencia.trim().split(/\s+/);

    for (const bloco of blocos) {
        const cor = bloco[0];
        const quantidade = Number(bloco.slice(1));

        for (let indice = 0; indice < quantidade; indice += 1) {
            linha.push(cor);
        }
    }

    return linha;
}

function converterSequenciasEmGrade(sequencias) {
    return sequencias.map(converterSequenciaEmLinha);
}

function compararGrades(grade, gabarito) {
    const erros = criarMatrizErros();
    let totalErros = 0;

    for (let linha = 0; linha < 8; linha += 1) {
        for (let coluna = 0; coluna < 8; coluna += 1) {
            const incorreto = grade[linha][coluna] !== gabarito[linha][coluna];
            erros[linha][coluna] = incorreto;

            if (incorreto) {
                totalErros += 1;
            }
        }
    }

    return { erros, totalErros };
}

function criarGrade(grade) {
    let pixels = "";

    for (const linha of grade) {
        for (const cor of linha) {
            const classeCor =
                cor === "P" ? "pixel-preto" : "pixel-branco";

            pixels += `<div class="pixel ${classeCor}"></div>`;
        }
    }

    return pixels;
}

const coresAtividade = {
    B: { nome: "branco", classe: "pixel-branco" },
    P: { nome: "preto", classe: "pixel-preto" },
    Z: { nome: "azul", classe: "pixel-azul" },
    V: { nome: "verde", classe: "pixel-verde" },
    M: { nome: "marrom", classe: "pixel-marrom" },
    A: { nome: "amarelo", classe: "pixel-amarelo" },
    R: { nome: "vermelho", classe: "pixel-vermelho" }
};

function obterClasseCor(cor) {
    return coresAtividade[cor]?.classe || "pixel-branco";
}

function obterNomeCor(cor) {
    return coresAtividade[cor]?.nome || "branco";
}

function criarPreviaLinha(linha) {
    const cores = Array.from(linha);
    const pixels = cores.map(cor => `<span class="pixel ${obterClasseCor(cor)}"></span>`).join("");
    return `<div class="previa-linha" role="img" aria-label="Da esquerda para a direita: ${cores.map(obterNomeCor).join(", ")}"
        style="--tamanho-linha: ${cores.length}">${pixels}</div>`;
}

function criarGradeColoridaVazia(linhas = 8, colunas = 8, cor = "B") {
    return Array.from({ length: linhas }, () => Array(colunas).fill(cor));
}
function compararLinhasGrade(grade, gabarito) {
    const linhasComErro = grade.map((linha, indiceLinha) =>
        linha.some(
            (cor, indiceColuna) =>
                cor !== gabarito[indiceLinha][indiceColuna]
        )
    );

    return {
        linhasComErro,
        totalLinhasIncorretas: linhasComErro.filter(Boolean).length
    };
}

function normalizarBlocos(blocos) {
    const reunidos = [];
    for (const bloco of blocos) {
        const ultimo = reunidos[reunidos.length - 1];
        if (ultimo?.cor === bloco.cor) ultimo.quantidade += bloco.quantidade;
        else reunidos.push({ ...bloco });
    }
    return reunidos.map((bloco) => `${bloco.cor}${bloco.quantidade}`).join(" ");
}

function criarNumeroLinhaGrade(linha) {
    return `<span class="numero-grade" data-numero-linha="${linha}" aria-label="Linha ${linha + 1}">${linha + 1}</span>`;
}

// Reutiliza as cores da grade nas legendas e nos botões.
function criarAmostraCor(cor) {
    return `<span class="amostra-cor ${obterClasseCor(cor)}" aria-hidden="true"></span>`;
}

function textoChances(estado) {
    return estado.concluido ? `Tentativas utilizadas: ${estado.tentativas} de 5` : `Tentativas restantes: ${Math.max(0, 5 - estado.tentativas)}`;
}

function criarIndicadorChances(estado, fase) {
    return `<p id="chances-fase${fase}" class="contagem-pixels" aria-live="polite">${textoChances(estado)}</p>`;
}

function criarControleAmpliacao(estado, colunas) {
    if (colunas <= 8) return "";
    return `<button class="botao-secundario controle-ampliacao" type="button" data-ampliar-grade aria-expanded="${Boolean(estado.gradeAmpliada)}">${estado.gradeAmpliada ? "Reduzir desenho" : "Ampliar desenho"}</button>`;
}

function configurarAmpliacaoGrade(estado) {
    const botao = document.querySelector("[data-ampliar-grade]");
    if (!botao) return;
    const area = botao.closest(".painel-imagem").querySelector(".area-grade-ampliavel");
    area.classList.toggle("grade-ampliada", Boolean(estado.gradeAmpliada));
    botao.addEventListener("click", () => {
        estado.gradeAmpliada = !estado.gradeAmpliada;
        area.classList.toggle("grade-ampliada", estado.gradeAmpliada);
        botao.setAttribute("aria-expanded", String(estado.gradeAmpliada));
        botao.textContent = estado.gradeAmpliada ? "Reduzir desenho" : "Ampliar desenho";
        // A mudança de tamanho pode empurrar a linha em uso para fora da tela.
        const linha = estado.linhaAtual ?? estado.linhaSelecionada;
        const numero = area.querySelector(`[data-numero-linha="${linha}"]`);
        numero?.scrollIntoView({ block: "center", inline: "nearest" });
    });
}

// Tab entra no último pixel escolhido. As setas movem o foco sem pintar.
function configurarTecladoGrade(grade) {
    if (!grade) return;
    const pixels = grade.querySelectorAll("button[data-linha][data-coluna]:enabled");
    if (!pixels.length) return;
    let atual = pixels[0];
    pixels.forEach(pixel => { pixel.tabIndex = pixel === atual ? 0 : -1; });

    function lembrarPixel(evento) {
        const pixel = evento.target.closest("button[data-linha][data-coluna]:enabled");
        if (!pixel || pixel === atual) return;
        atual.tabIndex = -1;
        atual = pixel;
        atual.tabIndex = 0;
    }

    grade.addEventListener("focusin", lembrarPixel);
    grade.addEventListener("click", lembrarPixel);
    grade.addEventListener("keydown", evento => {
        const movimentos = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] };
        const movimento = movimentos[evento.key];
        if (!movimento || evento.altKey || evento.ctrlKey || evento.metaKey) return;
        evento.preventDefault();
        const linha = Number(evento.target.dataset.linha) + movimento[0];
        const coluna = Number(evento.target.dataset.coluna) + movimento[1];
        grade.querySelector(`button[data-linha="${linha}"][data-coluna="${coluna}"]`)?.focus();
    });
}

// Na tela estreita a lista completa fica abaixo da grade.
function configurarCodigoProximo(grade, sequencias, linhaInicial = 0) {
    const painel = grade.closest(".painel-imagem");
    const guia = document.createElement("div");
    guia.className = "codigo-proximo";
    guia.innerHTML = '<label>Linha <select aria-label="Linha para consultar"></select></label><code></code>';
    painel.querySelector(".titulo-bloco").after(guia);
    const seletor = guia.querySelector("select");
    sequencias.forEach((_, i) => seletor.add(new Option(i + 1, i)));
    function consultar(linha) {
        seletor.value = linha;
        guia.querySelector("code").textContent = sequencias[linha];
        grade.querySelectorAll("[data-numero-linha]").forEach(numero => {
            numero.classList.toggle("linha-consultada", numero.dataset.numeroLinha === String(linha));
        });
    }
    consultar(linhaInicial);
    seletor.addEventListener("change", () => consultar(seletor.value));
    function acompanharPixel(evento) {
        const linha = evento.target.dataset.linha;
        if (linha !== undefined && linha !== seletor.value) consultar(linha);
    }
    grade.addEventListener("focusin", acompanharPixel);
    grade.addEventListener("click", acompanharPixel);
    return consultar;
}

function confirmarApagarRespostas(apagarDesenho = false) {
    const conteudo = apagarDesenho ? "todas as respostas e o desenho" : "todas as respostas";
    return window.confirm(`Apagar ${conteudo} desta tarefa? As tentativas utilizadas serão mantidas.`);
}

// A linha mostra a soma, mas cada escolha pode ser desfeita separadamente.
function adicionarQuantidade(blocos, cor, quantidade) {
    const ultimo = blocos[blocos.length - 1];
    if (ultimo?.cor === cor && ultimo.quantidade + quantidade <= 8) {
        ultimo.adicoes.push(quantidade);
        ultimo.quantidade += quantidade;
    } else {
        blocos.push({ cor, quantidade, adicoes: [quantidade] });
    }
}

function desfazerQuantidade(blocos) {
    const ultimo = blocos[blocos.length - 1];
    if (!ultimo) return;
    ultimo.quantidade -= ultimo.adicoes.pop();
    if (!ultimo.quantidade) blocos.pop();
}

function avisarRespostaVazia(estado) {
    const vazia = estado.respostas
        ? estado.respostas.every(linha => linha.length === 0)
        : estado.grade.every(linha => linha.every(cor => cor === "B"));
    if (!vazia) return false;

    mostrarAvisoVazio(estado.respostas
        ? "Adicione um bloco antes de verificar."
        : "Pinte um quadradinho antes de verificar.");
    return true;
}

function mostrarAvisoVazio(texto) {
    const aviso = document.querySelector(".mensagem-resultado");
    aviso.dataset.vazia = "true";
    aviso.textContent = texto;
}

function limparAvisoVazio() {
    const aviso = document.querySelector(".mensagem-resultado[data-vazia]");
    if (aviso) {
        aviso.textContent = "";
        delete aviso.dataset.vazia;
    }
}
