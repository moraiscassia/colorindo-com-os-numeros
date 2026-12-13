const app = document.querySelector("#app");
const telaInicio = app.innerHTML;

function focarTitulo() {
    adicionarTrilhaFases();
    const titulo = app.querySelector("h1");
    if (!titulo) return;
    titulo.tabIndex = -1;
    titulo.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
}

function destacarFinalTitulo() {
    const titulo = app.querySelector(".tela-inicial h1");
    if (!titulo || titulo.children.length) return;
    const palavras = titulo.textContent.trim().split(/\s+/);
    if (palavras.length < 2) return;
    const destaque = document.createElement("span");
    destaque.className = "destaque-titulo";
    destaque.textContent = palavras.splice(palavras.length <= 3 ? 1 : -2).join(" ");
    titulo.replaceChildren(palavras.join(" ") + " ", destaque);
}

function adicionarTrilhaFases() {
    destacarFinalTitulo();
    const indicador = app.querySelector(".indicadores-progresso span:first-child");
    const referencia = indicador || app.querySelector(".projeto");
    const numeroFase = Number(referencia?.textContent.match(/Fase\s+(\d+)/)?.[1]);

    if (!numeroFase || app.querySelector(".trilha-fases")) return;

    const nomes = ["Imagem para código", "Código para imagem", "Imagem colorida para código", "Código colorido para imagem", "Avaliação"];
    const etapas = nomes.map((nome, indice) => {
        const numero = indice + 1;
        const concluida = indice === 4 ? estadoFase5.concluido : [estadosFase1, estadosFase2, estadosFase3, estadosFase4][indice].every((tarefa) => tarefa.concluido);
        const estado = concluida ? "concluida" : numero === numeroFase ? "atual" : "futura";
        const simbolo = concluida ? "✓" : numero;
        const conteudo = concluida
            ? `<button type="button" data-iniciar-fase="${numero}" aria-label="Voltar para a Fase ${numero}: ${nome}"><span aria-hidden="true">${simbolo}</span><small>${nome}</small></button>`
            : `<span aria-hidden="true">${simbolo}</span><small>${nome}</small>`;
        return `<li class="${estado}" ${numero === numeroFase ? 'aria-current="step"' : ""}>${conteudo}</li>`;
    }).join("");

    (indicador?.closest(".indicadores-progresso") || referencia).insertAdjacentHTML(
        "afterend",
        `<ol class="trilha-fases" aria-label="Seu caminho na atividade">${etapas}</ol>`
    );
}

function mostrarInicio() {
    app.innerHTML = telaInicio;
    configurarInicio();
    focarTitulo();
}

function configurarInicio() {
    document.querySelector("#botao-comecar").addEventListener("click", mostrarIntroducaoFase1);
}

// Guarda a tela e os índices, sem copiar ou reiniciar as respostas.
function obterRetornoTelaAtual() {
    const telas = [
        ["#titulo-exercicio", mostrarExercicioFase1, indiceExercicioFase1],
        ["#titulo-exercicio-fase2", mostrarExercicioFase2, indiceExercicioFase2],
        ["#titulo-exercicio-fase3", mostrarExercicioFase3, indiceExercicioFase3],
        ["#titulo-exercicio-fase4", mostrarExercicioFase4, indiceExercicioFase4],
        ["#titulo-conclusao-fase1", mostrarConclusaoFase1],
        ["#titulo-conclusao-quatro", mostrarConclusaoQuatroFases],
        ["#titulo-questao-fase5", mostrarQuestaoFase5, indiceQuestaoFase5],
        ["#titulo-resultado-fase5", mostrarResultadoFase5],
        ["#titulo-fase", mostrarIntroducaoFase1],
        ["#titulo-fase2", mostrarIntroducaoFase2],
        ["#titulo-fase3", mostrarIntroducaoFase3],
        ["#titulo-fase4", mostrarIntroducaoFase4],
        ["#titulo-fase5", mostrarIntroducaoFase5]
    ];
    const tela = telas.find(([seletor]) => app.querySelector(seletor));
    return tela ? () => tela[1](tela[2]) : mostrarInicio;
}

function abrirFasePeloMenu(numero) {
    const retornar = obterRetornoTelaAtual();
    if (numero === 5) {
        if (!app.querySelector(".avaliacao-fase5, #titulo-fase5")) abrirAvaliacao(retornar);
        else mostrarIntroducaoFase5();
        return;
    }
    const introducoes = [mostrarIntroducaoFase1, mostrarIntroducaoFase2, mostrarIntroducaoFase3, mostrarIntroducaoFase4];
    introducoes[numero - 1]();
    const seletores = ["#botao-voltar-inicio", "#botao-voltar-conclusao-fase1", "#voltar-fase3", "#voltar-fase4"];
    const botao = app.querySelector(seletores[numero - 1]);
    // Substitui o botão para trocar apenas o destino desta entrada pelo menu.
    const voltar = botao.cloneNode(true);
    botao.replaceWith(voltar);
    voltar.addEventListener("click", retornar);
}

function configurarModais() {
    document.addEventListener("click", (evento) => {
        const abrir = evento.target.closest("[data-abre-modal]");
        if (abrir) {
            document.querySelector(`#modal-${abrir.dataset.abreModal}`)?.showModal();
            return;
        }
        const iniciar = evento.target.closest("[data-iniciar-fase]");
        if (iniciar) {
            document.querySelector("#modal-fases")?.close();
            abrirFasePeloMenu(Number(iniciar.dataset.iniciarFase));
            return;
        }
        const fechar = evento.target.closest("[data-fecha-modal]");
        if (fechar) fechar.closest("dialog").close();
    });

    for (const modal of document.querySelectorAll("dialog")) {
        modal.addEventListener("click", (evento) => {
            // O dialog também recebe cliques na margem interna; só o exterior fecha.
            const area = modal.getBoundingClientRect();
            const fora = evento.clientX < area.left || evento.clientX > area.right
                || evento.clientY < area.top || evento.clientY > area.bottom;
            if (evento.target === modal && fora) modal.close();
        });
    }
}

function criarExemploLinha() {
    const cores = ["B", "B", "P", "P", "P", "B", "B", "B"];
    return `
        <div class="painel-exemplo-linha">
            <h2 class="titulo-bloco">Uma linha de exemplo</h2>
            <div class="barra-pixels-exemplo" role="img" aria-label="Dois pixels brancos, três pretos e três brancos">
                ${cores.map((cor) => `<span class="pixel-amostra ${cor === "P" ? "pixel-preto" : "pixel-branco"}">${cor}</span>`).join("")}
            </div>
            <div class="legenda-exemplo-codigo">
                <code>B2 P3 B3</code>
                <span>2 brancos + 3 pretos + 3 brancos = 8 pixels</span>
            </div>
        </div>
    `;
}
function criarCartaoAprendizagem(etiqueta, titulo, texto) {
    return '<aside class="cartao-aprendizagem" aria-label="' + etiqueta + '">' +
        '<p class="etiqueta-aprendizagem">' + etiqueta + '</p>' +
        '<h2>' + titulo + '</h2>' +
        '<p>' + texto + '</p>' +
    '</aside>';
}
