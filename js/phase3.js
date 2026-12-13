const coresFaseColorida = ["B", "P", "Z", "V", "M", "A", "R"];
let indiceExercicioFase3 = 0;
let estadosFase3 = exerciciosFase3.map(criarEstadoFase3);

function criarEstadoFase3(exercicio = exerciciosFase3[0]) {
    const linhas = exercicio.grade.length;
    return {
        respostas: Array.from({ length: linhas }, () => []),
        linhaAtual: 0,
        corSelecionada: "Z",
        tentativas: 0,
        concluido: false,
        resultado: "",
        mensagem: "",
        linhasComErro: []
    };
}

function obterDimensoesFase3() {
    const grade = exerciciosFase3[indiceExercicioFase3].grade;
    return { linhas: grade.length, colunas: grade[0].length };
}

function criarLegendaCoresFase3() {
    return `<div class="legenda-cores" aria-label="Legenda de cores">
        ${coresFaseColorida.map((cor) => `<span>${criarAmostraCor(cor)}${cor} - ${obterNomeCor(cor)}</span>`).join("")}
    </div>`;
}

function contarPixelsFase3(blocos) {
    return blocos.reduce((total, bloco) => total + bloco.quantidade, 0);
}

function formatarBlocosFase3(blocos) {
    return blocos.map((bloco) => `${bloco.cor}${bloco.quantidade}`).join(" ");
}

function criarGradeFase3(grade) {
    return grade.map((linha, indice) => criarNumeroLinhaGrade(indice) + [...linha].map((cor) =>
        `<span class="pixel ${obterClasseCor(cor)}" data-linha-imagem-fase3="${indice}" aria-hidden="true"></span>`
    ).join("")).join("");
}

function criarEditorFase3(estado) {
    if (estado.concluido) return "";
    const blocos = estado.respostas[estado.linhaAtual];
    return `<div class="editor-sequencia">
        <div class="editor-cabecalho"><h3 id="titulo-editor-fase3" tabindex="-1">Linha ${estado.linhaAtual + 1}</h3></div>
        ${criarPreviaLinha(exerciciosFase3[indiceExercicioFase3].grade[estado.linhaAtual])}
        <div class="ferramentas-pintura paleta-colorida" aria-label="Escolha uma cor">
            ${coresFaseColorida.map((cor) => `<button class="botao-ferramenta ${estado.corSelecionada === cor ? "ferramenta-ativa" : ""}" type="button" data-cor-fase3="${cor}" aria-pressed="${estado.corSelecionada === cor}">${criarAmostraCor(cor)}${cor} - ${obterNomeCor(cor)}</button>`).join("")}
        </div>
        <div class="quantidades" aria-label="Quantidade de pixels">${Array.from({ length: 8 }, (_, indice) => {
            const quantidade = indice + 1;
            return `<button type="button" data-quantidade-fase3="${quantidade}">${quantidade}</button>`;
        }).join("")}</div>
        <div class="blocos-sequencia" aria-live="polite">${blocos.map((bloco) => `<code class="bloco-sequencia">${bloco.cor}${bloco.quantidade}</code>`).join("") || "<span class=\"contagem-pixels\">Nenhum bloco</span>"}</div>
        <div class="editor-acoes"><button id="desfazer-fase3" class="botao-secundario" type="button" ${blocos.length ? "" : "disabled"} title="Remover a última quantidade adicionada" aria-label="Desfazer: remover a última quantidade adicionada">&#8630; Desfazer</button><button id="apagar-linha-fase3" class="botao-secundario" type="button" ${blocos.length ? "" : "disabled"} title="Apagar toda a linha">&#128465; Apagar linha</button><button id="proxima-linha-fase3" class="botao-secundario" type="button">${estado.linhaAtual === estado.respostas.length - 1 ? "Revisar sequência" : "Próxima linha"}</button></div>
    </div>`;
}

function criarRespostasFase3(estado) {
    const gabarito = converterGradeEmSequencias(exerciciosFase3[indiceExercicioFase3].grade);
    return estado.respostas.map((blocos, indice) => {
        const classe = estado.linhasComErro[indice] === true ? "linha-incorreta" : estado.linhasComErro[indice] === false ? "linha-correta" : "";
        const texto = formatarBlocosFase3(blocos) || "—";
        const sinal = estado.linhasComErro[indice] === true ? "!" : estado.linhasComErro[indice] === false ? "✓" : "";
        return `<li class="resposta-linha ${classe} ${indice === estado.linhaAtual && !estado.concluido ? "linha-ativa" : ""}"><span class="numero-resposta" aria-label="Linha ${indice + 1}">${indice + 1}</span><div><code>${texto}</code></div><span class="sinal-linha" aria-label="${sinal === "!" ? "Linha incorreta" : sinal === "✓" ? "Linha correta" : "Sem correção"}">${sinal}</span><button class="botao-editar" type="button" aria-label="Editar linha ${indice + 1}" data-editar-fase3="${indice}" ${estado.concluido ? "disabled" : ""}>Editar</button></li>`;
    }).join("");
}

function mostrarIntroducaoFase3() {
    app.innerHTML = `<section class="tela-inicial" aria-labelledby="titulo-fase3"><p class="projeto">Fase 3 de 5 · Imagem colorida para código</p><h1 id="titulo-fase3">Descobrindo sequências coloridas</h1><p class="apresentacao">Agora cada letra representa uma cor. Observe uma linha, escolha a cor e informe quantos pixels iguais aparecem juntos.</p>${criarLegendaCoresFase3()}${criarCartaoAprendizagem("O que muda agora?", "As cores também viram código", "A sequência continua sendo lida da esquerda para a direita. A diferença é que você pode usar várias cores na mesma imagem.")}<div class="acoes-principais"><button id="voltar-fase3" class="botao-secundario" type="button">Voltar</button><button id="iniciar-fase3" class="botao-principal" type="button">Ir para a tarefa</button></div></section>`;
    document.querySelector("#voltar-fase3").addEventListener("click", () => { if (estadosFase2.every((tarefa) => tarefa.concluido)) mostrarExercicioFase2(exerciciosFase2.length - 1); else mostrarInicio(); });
    document.querySelector("#iniciar-fase3").addEventListener("click", () => mostrarExercicioFase3(0));
    focarTitulo();
}

function mostrarExercicioFase3(indice = indiceExercicioFase3, preservarContexto = false) {
    const posicao = { left: window.scrollX, top: window.scrollY };
    indiceExercicioFase3 = indice;
    const exercicio = exerciciosFase3[indice];
    const estado = estadosFase3[indice];
    const textoProximo = indice === exerciciosFase3.length - 1 ? "Iniciar Fase 4" : "Próxima tarefa";
    const { linhas, colunas } = obterDimensoesFase3();
    const gradeGrande = colunas > 8;
    app.innerHTML = `<section class="tela-inicial tela-exercicio" aria-labelledby="titulo-exercicio-fase3"><div class="indicadores-progresso"><span>Fase 3 de 5</span><span>Tarefa ${indice + 1} de ${exerciciosFase3.length}</span></div><h1 id="titulo-exercicio-fase3">${exercicio.titulo}</h1><p class="apresentacao apresentacao-compacta">Monte o código de cada linha usando as letras da legenda.</p>${criarLegendaCoresFase3()}<div class="conteudo-exercicio conteudo-fase3 conteudo-alinhado" style="--colunas: ${colunas}"><div class="painel-imagem"><h2 class="titulo-bloco">Imagem</h2><div class="area-grade-ampliavel"><div class="grade-fase1-numerada" style="--colunas: ${colunas}" role="img" aria-label="Imagem colorida de ${linhas} linhas e ${colunas} colunas">${criarGradeFase3(exercicio.grade)}</div></div>${criarControleAmpliacao(estado, colunas)}</div><div class="painel-respostas"><h2 class="titulo-bloco">Sua sequência</h2><ol id="respostas-fase3" class="lista-respostas">${criarRespostasFase3(estado)}</ol></div><div id="editor-fase3">${criarEditorFase3(estado)}</div></div>${estado.resultado === "gabarito" ? `<section class="gabarito-fase1"><h2>Compare com as respostas</h2><ol>${converterGradeEmSequencias(exercicio.grade).map((codigo, linha) => `<li>Linha ${linha + 1}: <code>${formatarSequencia(codigo)}</code></li>`).join("")}</ol></section>` : ""}<div class="acoes-exercicio"><div class="acoes-secundarias"><button id="voltar-tarefa-fase3" class="botao-secundario" type="button">Voltar</button><button id="limpar-fase3" class="botao-secundario" type="button" ${estado.concluido ? "disabled" : ""}>Apagar respostas</button><button id="recomecar-fase3" class="botao-secundario" type="button">Reiniciar tarefa</button></div>${criarIndicadorChances(estado, 3)}<div class="acoes-principais"><button id="verificar-fase3" class="botao-principal" type="button" ${estado.concluido ? "disabled" : ""}>Verificar</button><button id="proximo-fase3" class="botao-principal ${estado.concluido ? "" : "botao-oculto"}" type="button">${textoProximo}</button></div><p id="mensagem-fase3" class="mensagem-resultado ${estado.resultado === "acerto" ? "mensagem-sucesso" : "mensagem-alerta"}" aria-live="polite">${estado.mensagem}</p></div></section>`;
    configurarEventosFase3();
    destacarLinhaFase3(estado);
    configurarAmpliacaoGrade(estado);
    if (preservarContexto) {
        adicionarTrilhaFases();
        document.querySelector(estado.concluido ? "#proximo-fase3" : "#verificar-fase3").focus({ preventScroll: true });
        window.scrollTo({ ...posicao, behavior: "instant" });
    } else focarTitulo();
}

function atualizarEditorFase3(seletorFoco) {
    const estado = estadosFase3[indiceExercicioFase3];
    document.querySelector("#editor-fase3").innerHTML = criarEditorFase3(estado);
    document.querySelector("#respostas-fase3").innerHTML = criarRespostasFase3(estado);
    destacarLinhaFase3(estado);
    if (seletorFoco) document.querySelector(seletorFoco)?.focus();
}

function destacarLinhaFase3(estado) {
    document.querySelectorAll(".conteudo-fase3 [data-numero-linha], .conteudo-fase3 [data-linha-imagem-fase3]").forEach((elemento) => {
        const linha = Number(elemento.dataset.numeroLinha ?? elemento.dataset.linhaImagemFase3);
        const ativa = !estado.concluido && linha === estado.linhaAtual;
        elemento.classList.toggle("linha-selecionada", ativa);
    });
}

function configurarEventosFase3() {
    const estado = estadosFase3[indiceExercicioFase3];
    document.querySelector(".conteudo-fase3").addEventListener("click", tratarEditorFase3);
    document.querySelector("#voltar-tarefa-fase3").addEventListener("click", () => { if (indiceExercicioFase3 > 0) mostrarExercicioFase3(indiceExercicioFase3 - 1); else mostrarIntroducaoFase3(); });
    document.querySelector("#limpar-fase3").addEventListener("click", () => { if (!estado.concluido && confirmarApagarRespostas()) { estadosFase3[indiceExercicioFase3] = { ...criarEstadoFase3(exerciciosFase3[indiceExercicioFase3]), tentativas: estado.tentativas }; mostrarExercicioFase3(); } });
    document.querySelector("#recomecar-fase3").addEventListener("click", () => { if (window.confirm("Reiniciar esta tarefa? Todas as respostas serão apagadas e o contador de tentativas voltará a zero.")) { estadosFase3[indiceExercicioFase3] = criarEstadoFase3(exerciciosFase3[indiceExercicioFase3]); mostrarExercicioFase3(); } });
    document.querySelector("#verificar-fase3").addEventListener("click", verificarFase3);
    document.querySelector("#proximo-fase3").addEventListener("click", () => { if (indiceExercicioFase3 < exerciciosFase3.length - 1) mostrarExercicioFase3(indiceExercicioFase3 + 1); else mostrarIntroducaoFase4(); });
}

function tratarEditorFase3(evento) {
    const botao = evento.target.closest("button");
    const estado = estadosFase3[indiceExercicioFase3];
    if (!botao || botao.disabled || estado.concluido) return;
    let seletorFoco = botao.id ? `#${botao.id}` : botao.dataset.corFase3
        ? `[data-cor-fase3="${botao.dataset.corFase3}"]`
        : `[data-quantidade-fase3="${botao.dataset.quantidadeFase3}"]`;
    const linha = estado.linhaAtual;
    const blocos = estado.respostas[linha];
    if (botao.dataset.corFase3) estado.corSelecionada = botao.dataset.corFase3;
    else if (botao.dataset.quantidadeFase3) {
        const quantidade = Number(botao.dataset.quantidadeFase3);
        if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 8) return;
        adicionarQuantidade(blocos, estado.corSelecionada, quantidade);
        limparAvisoVazio();
        estado.linhasComErro[linha] = undefined;
    } else if (botao.id === "desfazer-fase3") {
        if (!blocos.length) return;
        seletorFoco = `[data-cor-fase3="${estado.corSelecionada}"]`;
        desfazerQuantidade(blocos);
        estado.linhasComErro[linha] = undefined;
    } else if (botao.id === "apagar-linha-fase3") {
        if (!blocos.length || !window.confirm(`Apagar todo o código da linha ${linha + 1}?`)) return;
        seletorFoco = `[data-cor-fase3="${estado.corSelecionada}"]`;
        estado.respostas[linha] = [];
        estado.linhasComErro[linha] = undefined;
    } else if (botao.id === "proxima-linha-fase3") {
        if (linha < estado.respostas.length - 1) {
            estado.linhaAtual += 1;
            seletorFoco = "#titulo-editor-fase3";
        } else seletorFoco = "#verificar-fase3";
    } else if (botao.dataset.editarFase3 !== undefined) {
        estado.linhaAtual = Number(botao.dataset.editarFase3);
        seletorFoco = "#titulo-editor-fase3";
    }
    atualizarEditorFase3(seletorFoco);
}

function verificarFase3() {
    const estado = estadosFase3[indiceExercicioFase3];
    if (estado.concluido) return;
    if (avisarRespostaVazia(estado)) return;
    const gabarito = converterGradeEmSequencias(exerciciosFase3[indiceExercicioFase3].grade);
    estado.tentativas += 1;
    estado.linhasComErro = estado.respostas.map((blocos, linha) => normalizarBlocos(blocos) !== gabarito[linha]);
    if (estado.linhasComErro.every((erro) => !erro)) { estado.concluido = true; estado.resultado = "acerto"; estado.mensagem = "Muito bem! Você transformou uma imagem colorida em código."; }
    else if (estado.tentativas >= 5) { estado.concluido = true; estado.resultado = "gabarito"; estado.mensagem = "As tentativas terminaram. Compare suas sequências com as respostas."; }
    else estado.mensagem = "Ops, tente novamente! Confira as linhas marcadas.";
    mostrarExercicioFase3(indiceExercicioFase3, true);
}
