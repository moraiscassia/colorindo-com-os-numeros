let indiceExercicioFase1 = 0;
const estadosFase1 = [
    criarEstadoFase1(exerciciosFase1[0].grade),
    criarEstadoFase1(criarGradeVazia(8, 8))
];

function criarEstadoFase1(grade = criarGradeVazia()) {
    return {
        grade,
        respostas: Array.from({ length: grade.length }, () => []),
        linhaAtual: 0,
        corSelecionada: "P",
        tentativas: 0,
        concluido: false,
        resultado: "",
        linhasComErro: [],
        mensagem: "",
    };
}

function mostrarIntroducaoFase1() {
    app.innerHTML = `
        <section class="tela-inicial" aria-labelledby="titulo-fase">
            <p class="projeto">Fase 1 de 5 · Imagem para código</p>
            <h1 id="titulo-fase">Descobrindo a sequência</h1>
            <p class="apresentacao">Cada bloco reúne pixels seguidos da mesma cor. Observe a imagem e monte uma sequência para cada linha.</p>
            ${criarExemploLinha()}            ${criarCartaoAprendizagem("Por que isso importa?", "Todo desenho pode virar uma instrução", "O computador não enxerga o desenho inteiro de uma vez. Ele guarda pequenos quadradinhos e precisa de uma sequência para saber onde cada cor fica.")}

            <div class="acoes-principais">
                <button id="botao-voltar-inicio" class="botao-secundario" type="button">Voltar</button>
                <button id="botao-ir-exercicio" class="botao-principal" type="button">Ir para a tarefa</button>
            </div>
        </section>
    `;
    document.querySelector("#botao-voltar-inicio").addEventListener("click", mostrarInicio);
    document.querySelector("#botao-ir-exercicio").addEventListener("click", () => mostrarExercicioFase1(0));
    focarTitulo();
}

function obterGradeFase1() {
    return indiceExercicioFase1 === 0 ? exerciciosFase1[0].grade : estadosFase1[1].grade;
}

function obterDimensoesGradeFase1() {
    const grade = obterGradeFase1();
    return { linhas: grade.length, colunas: grade[0].length };
}

function contarPixels(blocos) {
    return blocos.reduce((total, bloco) => total + bloco.quantidade, 0);
}

function formatarBlocos(blocos) {
    return blocos.map((bloco) => `${bloco.cor}${bloco.quantidade}`).join(" ");
}

function criarEditorSequencia(estado) {
    if (estado.concluido) return "";
    const blocos = estado.respostas[estado.linhaAtual];
    return `
        <div class="editor-sequencia">
            <div class="editor-cabecalho">
                <h3 id="titulo-editor" tabindex="-1">Linha ${estado.linhaAtual + 1}</h3>
            </div>
            ${criarPreviaLinha(obterGradeFase1()[estado.linhaAtual])}
            <div class="ferramentas-pintura" aria-label="Cor do próximo bloco">
                ${["P", "B"].map((cor) => `
                    <button class="botao-ferramenta ${estado.corSelecionada === cor ? "ferramenta-ativa" : ""}"
                        type="button" data-cor-bloco="${cor}" aria-pressed="${estado.corSelecionada === cor}">
                        <span class="amostra-cor ${cor === "P" ? "amostra-preta" : "amostra-branca"}" aria-hidden="true"></span>
                        ${cor === "P" ? "P - Preto" : "B - Branco"}
                    </button>
                `).join("")}
            </div>
            <div class="quantidades" aria-label="Quantidade de pixels">
                ${Array.from({ length: 8 }, (_, indice) => {
                    const quantidade = indice + 1;
                    return `<button type="button" data-quantidade="${quantidade}" aria-label="Adicionar ${quantidade} pixels">${quantidade}</button>`;
                }).join("")}
            </div>
            <div class="blocos-sequencia" aria-label="Sequência da linha" aria-live="polite">
                ${blocos.map((bloco) => `<code class="bloco-sequencia">${bloco.cor}${bloco.quantidade}</code>`).join("") || '<span class="contagem-pixels">Nenhum bloco</span>'}
            </div>
            <div class="editor-acoes">
                <button class="botao-secundario" id="botao-desfazer-bloco" type="button" title="Remover a última quantidade adicionada" aria-label="Desfazer: remover a última quantidade adicionada" ${blocos.length ? "" : "disabled"}>&#8630; Desfazer</button>
                <button class="botao-secundario" id="botao-apagar-linha" type="button" title="Apagar toda a linha" ${blocos.length ? "" : "disabled"}>&#128465; Apagar linha</button>
                <button class="botao-secundario" id="botao-proxima-linha" type="button">
                    ${estado.linhaAtual === estado.respostas.length - 1 ? "Revisar sequência" : "Próxima linha"}
                </button>
            </div>
        </div>
    `;
}

function criarRespostasFase1(estado) {
    return estado.respostas.map((blocos, linha) => {
        const erro = estado.linhasComErro[linha];
        const classe = erro === true ? "linha-incorreta" : erro === false ? "linha-correta" : "";
        const status = erro === true ? "!" : erro === false ? "✓" : "";
        return `
            <li class="resposta-linha ${classe} ${!estado.concluido && estado.linhaAtual === linha ? "linha-ativa" : ""}">
                <span class="numero-resposta" aria-label="Linha ${linha + 1}">${linha + 1}</span>
                <div>
                    <code>${formatarBlocos(blocos) || "—"}</code>
                </div>
                <span class="sinal-linha" aria-label="${erro === true ? "Linha incorreta" : erro === false ? "Linha correta" : "Sem correção"}">${status}</span>
                ${estado.concluido ? "" : `<button class="botao-editar" type="button" data-editar-linha="${linha}" aria-label="Editar linha ${linha + 1}" aria-pressed="${estado.linhaAtual === linha}">Editar</button>`}
            </li>
        `;
    }).join("");
}

function mostrarExercicioFase1(indice = indiceExercicioFase1) {
    indiceExercicioFase1 = indice;
    const estado = estadosFase1[indice];
    const livre = indice === 1;
    app.innerHTML = `
        <section class="tela-inicial tela-exercicio" aria-labelledby="titulo-exercicio">
            <div class="indicadores-progresso" aria-label="Progresso">
                <span>Fase 1 de 5</span><span>Tarefa ${indice + 1} de ${estadosFase1.length}</span>
            </div>
            <h1 id="titulo-exercicio">${livre ? "Desenhe sua inicial" : exerciciosFase1[0].titulo}</h1>
            <p class="apresentacao">${livre ? "Desenhe a primeira letra do seu nome e monte o código de cada linha." : "Veja a linha destacada. Escolha a cor e quantos pixels ela ocupa."}</p>
            <div class="conteudo-exercicio conteudo-fase1 conteudo-alinhado" style="--colunas: ${obterDimensoesGradeFase1().colunas}">
                <div class="painel-imagem">
                    <h2 class="titulo-bloco">${livre ? "Sua inicial" : "Imagem"}</h2>
                    <div id="grade-inicial" class="grade-fase1-numerada ${livre ? "grade-editavel" : ""}" role="group" aria-label="Desenho com linhas numeradas">
                        ${criarGradeNumeradaFase1(estado, livre)}
                    </div>
                </div>
                <div class="painel-respostas">
                    <h2 class="titulo-bloco">Sua sequência</h2>
                    <ol class="lista-respostas" id="respostas-fase1">${criarRespostasFase1(estado)}</ol>
                </div>
                <div id="editor-fase1">${criarEditorSequencia(estado)}</div>
            </div>
            ${estado.resultado === "gabarito" ? `<section class="gabarito-fase1"><h2>Compare com as respostas</h2><ol>${converterGradeEmSequencias(obterGradeFase1()).map((codigo, linha) => `<li>Linha ${linha + 1}: <code>${formatarSequencia(codigo)}</code></li>`).join("")}</ol></section>` : ""}
            <div class="acoes-exercicio">
                <div class="acoes-secundarias">
                    <button id="botao-voltar-fase1" class="botao-secundario" type="button">Voltar</button>
                    <button id="botao-limpar-fase1" class="botao-secundario" type="button" ${estado.concluido ? "disabled" : ""}>${livre ? "Apagar respostas e desenho" : "Apagar respostas"}</button>
                    <button id="botao-recomecar-fase1" class="botao-secundario" type="button">Reiniciar tarefa</button>
                </div>
                ${criarIndicadorChances(estado, 1)}
                <div class="acoes-principais">
                    <button id="botao-verificar" class="botao-principal" type="button" ${estado.concluido ? "disabled" : ""}>Verificar</button>
                    <button id="botao-proximo" class="botao-principal ${estado.concluido ? "" : "botao-oculto"}" type="button">${livre ? "Concluir Fase 1" : "Próxima tarefa"}</button>
                </div>
                <p id="mensagem-resultado" class="mensagem-resultado ${estado.resultado === "acerto" ? "mensagem-sucesso" : "mensagem-alerta"}" aria-live="polite">${estado.mensagem}</p>
            </div>
        </section>
    `;
    configurarEventosFase1();
    focarTitulo();
}

function atualizarEditorFase1(seletorFoco) {
    const estado = estadosFase1[indiceExercicioFase1];
    document.querySelector("#editor-fase1").innerHTML = criarEditorSequencia(estado);
    document.querySelector("#respostas-fase1").innerHTML = criarRespostasFase1(estado);
    destacarLinhaFase1(estado);
    if (seletorFoco) document.querySelector(seletorFoco)?.focus();
}

function configurarEventosFase1() {
    document.querySelector(".conteudo-fase1").addEventListener("click", tratarEditorFase1);
    if (indiceExercicioFase1 === 1) {
        const grade = document.querySelector("#grade-inicial");
        configurarTecladoGrade(grade);
        grade.addEventListener("click", alternarPixelInicial);
    }
    document.querySelector("#botao-verificar").addEventListener("click", verificarRespostas);
    document.querySelector("#botao-proximo").addEventListener("click", () => {
        if (!estadosFase1[indiceExercicioFase1].concluido) return;
        if (indiceExercicioFase1 === 0) mostrarExercicioFase1(1);
        else mostrarConclusaoFase1();
    });
    document.querySelector("#botao-voltar-fase1").addEventListener("click", () => {
        if (indiceExercicioFase1 === 0) mostrarIntroducaoFase1();
        else mostrarExercicioFase1(0);
    });
    document.querySelector("#botao-limpar-fase1").addEventListener("click", () => {
        const estado = estadosFase1[indiceExercicioFase1];
        if (estado.concluido || !confirmarApagarRespostas(indiceExercicioFase1 === 1)) return;
        estadosFase1[indiceExercicioFase1] = { ...criarEstadoFase1(criarGradeVazia(estado.grade.length, estado.grade[0].length)), tentativas: estado.tentativas };
        mostrarExercicioFase1();
    });
    document.querySelector("#botao-recomecar-fase1").addEventListener("click", () => {
        if (!window.confirm("Reiniciar esta tarefa? Todas as respostas serão apagadas e o contador de tentativas voltará a zero.")) return;
        const estado = estadosFase1[indiceExercicioFase1];
        estadosFase1[indiceExercicioFase1] = criarEstadoFase1(criarGradeVazia(estado.grade.length, estado.grade[0].length));
        mostrarExercicioFase1();
    });
}

function tratarEditorFase1(evento) {
    const botao = evento.target.closest("button");
    const estado = estadosFase1[indiceExercicioFase1];
    if (!botao || botao.disabled || estado.concluido) return;
    const linha = estado.linhaAtual;
    const blocos = estado.respostas[linha];

    if (botao.dataset.corBloco) {
        estado.corSelecionada = botao.dataset.corBloco;
        atualizarEditorFase1(`[data-cor-bloco="${estado.corSelecionada}"]`);
    } else if (botao.dataset.quantidade) {
        const quantidade = Number(botao.dataset.quantidade);
        if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 8) return;
        adicionarQuantidade(blocos, estado.corSelecionada, quantidade);
        limparAvisoVazio();
        estado.linhasComErro[linha] = undefined;
        atualizarEditorFase1(`[data-quantidade="${quantidade}"]`);
    } else if (botao.id === "botao-desfazer-bloco") {
        if (!blocos.length) return;
        desfazerQuantidade(blocos);
        estado.linhasComErro[linha] = undefined;
        atualizarEditorFase1(`[data-cor-bloco="${estado.corSelecionada}"]`);
    } else if (botao.id === "botao-apagar-linha") {
        if (!blocos.length) return;
        if (!window.confirm(`Apagar todo o código da linha ${linha + 1}?`)) return;
        estado.respostas[linha] = [];
        estado.linhasComErro[linha] = undefined;
        atualizarEditorFase1(`[data-cor-bloco="${estado.corSelecionada}"]`);
    } else if (botao.id === "botao-proxima-linha") {
        if (linha === estado.respostas.length - 1) document.querySelector("#botao-verificar").focus();
        else {
            estado.linhaAtual += 1;
            atualizarEditorFase1("#titulo-editor");
        }
    } else if (botao.dataset.editarLinha !== undefined) {
        estado.linhaAtual = Number(botao.dataset.editarLinha);
        atualizarEditorFase1("#titulo-editor");
    }
}

function verificarRespostas() {
    const estado = estadosFase1[indiceExercicioFase1];
    if (estado.concluido) return;
    if (indiceExercicioFase1 === 1 && !estado.grade.some((linha) => linha.includes("P"))) {
        mostrarAvisoVazio("Pinte a primeira letra do seu nome antes de verificar.");
        return;
    }
    if (avisarRespostaVazia(estado)) return;
    const gabarito = converterGradeEmSequencias(obterGradeFase1());
    estado.tentativas += 1;
    estado.linhasComErro = estado.respostas.map((blocos, linha) => normalizarBlocos(blocos) !== gabarito[linha]);
    const acertouTudo = estado.linhasComErro.every((erro) => !erro);
    if (acertouTudo) {
        estado.concluido = true;
        estado.resultado = "acerto";
        estado.mensagem = "Muito bem! Você transformou o desenho em instruções que o computador consegue seguir.";
    } else if (estado.tentativas >= 5) {
        estado.concluido = true;
        estado.resultado = "gabarito";
        estado.mensagem = "As cinco tentativas terminaram. Compare sua sequência com as respostas.";
    } else {
        estado.mensagem = "Ops, tente novamente! Confira as linhas marcadas.";
    }
    if (estado.concluido) {
        mostrarExercicioFase1();
        document.querySelector("#botao-proximo").focus();
    } else {
        document.querySelector("#respostas-fase1").innerHTML = criarRespostasFase1(estado);
        document.querySelector("#chances-fase1").textContent = textoChances(estado);
        document.querySelector("#mensagem-resultado").textContent = estado.mensagem;
    }
}

function destacarLinhaFase1(estado) {
    document.querySelectorAll("[data-linha-visual]").forEach((elemento) => {
        const ativa = !estado.concluido && Number(elemento.dataset.linhaVisual) === estado.linhaAtual;
        elemento.classList.toggle("linha-selecionada", ativa);
    });
}

function criarGradeNumeradaFase1(estado, livre) {
    return obterGradeFase1().map((linha, indiceLinha) => {
        const ativa = !estado.concluido && estado.linhaAtual === indiceLinha ? " linha-selecionada" : "";
        const numero = `<span class="numero-grade${ativa}" data-linha-visual="${indiceLinha}" aria-label="Linha ${indiceLinha + 1}">${indiceLinha + 1}</span>`;
        const pixels = Array.from(linha, (cor, coluna) => livre
            ? `<button class="pixel ${cor === "P" ? "pixel-preto" : "pixel-branco"}${ativa}" type="button" data-pixel-inicial data-linha="${indiceLinha}" data-coluna="${coluna}" data-linha-visual="${indiceLinha}" aria-label="Linha ${indiceLinha + 1}, coluna ${coluna + 1}: ${cor === "P" ? "preto" : "branco"}" aria-pressed="${cor === "P"}" ${estado.concluido ? "disabled" : ""}></button>`
            : `<span class="pixel ${cor === "P" ? "pixel-preto" : "pixel-branco"}${ativa}" data-linha-visual="${indiceLinha}" aria-label="${cor === "P" ? "Preto" : "Branco"}"></span>`).join("");
        return numero + pixels;
    }).join("");
}

function criarGradeEditavel(estado) {
    return estado.grade.map((linha, indiceLinha) => linha.map((cor, coluna) => `
        <button class="pixel ${cor === "P" ? "pixel-preto" : "pixel-branco"}"
            type="button" data-pixel-inicial data-linha="${indiceLinha}" data-coluna="${coluna}"
            aria-label="Linha ${indiceLinha + 1}, coluna ${coluna + 1}: ${cor === "P" ? "preto" : "branco"}"
            aria-pressed="${cor === "P"}" ${estado.concluido ? "disabled" : ""}></button>
    `).join("")).join("");
}

function alternarPixelInicial(evento) {
    const pixel = evento.target.closest("[data-pixel-inicial]");
    const estado = estadosFase1[1];
    if (!pixel || estado.concluido) return;
    const linha = Number(pixel.dataset.linha);
    const coluna = Number(pixel.dataset.coluna);
    const cor = estado.grade[linha][coluna] === "P" ? "B" : "P";
    estado.grade[linha][coluna] = cor;
    limparAvisoVazio();
    if (linha === estado.linhaAtual) {
        document.querySelector("#editor-fase1 .previa-linha").outerHTML = criarPreviaLinha(estado.grade[linha]);
    }
    estado.linhasComErro[linha] = undefined;
    pixel.classList.toggle("pixel-preto", cor === "P");
    pixel.classList.toggle("pixel-branco", cor === "B");
    pixel.setAttribute("aria-pressed", String(cor === "P"));
    pixel.setAttribute("aria-label", `Linha ${linha + 1}, coluna ${coluna + 1}: ${cor === "P" ? "preto" : "branco"}`);
    document.querySelector("#respostas-fase1").innerHTML = criarRespostasFase1(estado);
}

function mostrarConclusaoFase1() {
    const grade = estadosFase1[1].grade;
    const linha = grade.findIndex(cores => cores.includes("P"));
    app.innerHTML = `
        <section class="tela-inicial fim-primeira" aria-labelledby="titulo-conclusao-fase1">
            <p class="projeto">Fase 1 concluída</p>
            <h1 id="titulo-conclusao-fase1">Da imagem ao código</h1>
            <p class="apresentacao">Você escreveu o código dos desenhos. Agora vai usar um código para pintar uma imagem!</p>
            ${linha < 0 ? "" : `
                <div class="painel-exemplo-linha">
                    <h2 class="titulo-bloco">Linha ${linha + 1} da sua inicial</h2>
                    ${criarPreviaLinha(grade[linha])}
                    <div class="legenda-exemplo-codigo"><code>${converterLinhaEmSequencia(grade[linha])}</code></div>
                </div>`}
            <div class="acoes-principais">
                <button id="botao-iniciar-fase2" class="botao-principal" type="button">Iniciar Fase 2</button>
                <button id="botao-rever-fase1" class="botao-secundario" type="button">Rever minha inicial</button>
            </div>
        </section>
    `;
    document.querySelector("#botao-rever-fase1").addEventListener("click", () => mostrarExercicioFase1(1));
    document.querySelector("#botao-iniciar-fase2").addEventListener("click", mostrarIntroducaoFase2);
    focarTitulo();
}
