let indiceExercicioFase4 = 0;
let ferramentaFase4 = "Z";
let estadosFase4 = exerciciosFase4.map(criarEstadoFase4);

function criarEstadoFase4(exercicio = exerciciosFase4[0]) {
    const linhas = exercicio.sequencias.length;
    const colunas = converterSequenciaEmLinha(exercicio.sequencias[0]).length;
    return { grade: criarGradeColoridaVazia(linhas, colunas), tentativas: 0, concluido: false, resultado: "", linhasComErro: [], linhaSelecionada: 0 };
}

function obterDimensoesFase4() {
    const sequencias = exerciciosFase4[indiceExercicioFase4].sequencias;
    return { linhas: sequencias.length, colunas: converterSequenciaEmLinha(sequencias[0]).length };
}

function criarLegendaCoresFase4() {
    return `<div class="legenda-cores" aria-label="Legenda de cores">${coresFaseColorida.map((cor) => `<span>${criarAmostraCor(cor)}${cor} - ${obterNomeCor(cor)}</span>`).join("")}</div>`;
}

function criarListaSequenciasFase4(sequencias, estado) {
    return sequencias.map((sequencia, indice) => {
        const ativa = estado.linhaSelecionada === indice;
        const erro = estado.linhasComErro[indice];
        const classe = erro === true ? "linha-incorreta" : erro === false ? "linha-correta" : "";
        return `<li data-linha-fase4="${indice}" class="${classe} ${ativa ? "linha-ativa" : ""}">
            <button type="button" aria-pressed="${ativa}" aria-describedby="codigo-fase4-${indice}">Linha ${indice + 1}</button>
            <code id="codigo-fase4-${indice}">${formatarSequencia(sequencia)}</code>
        </li>`;
    }).join("");
}

function criarGradeEditavelFase4(estado) {
    return estado.grade.map((linha, indiceLinha) => criarNumeroLinhaGrade(indiceLinha) + linha.map((cor, indiceColuna) => `<button class="pixel ${obterClasseCor(cor)} ${estado.linhaSelecionada === indiceLinha ? "linha-focada" : ""}" type="button" data-pixel-fase4 data-linha="${indiceLinha}" data-coluna="${indiceColuna}" aria-label="Linha ${indiceLinha + 1}, coluna ${indiceColuna + 1}: ${obterNomeCor(cor)}" ${estado.concluido ? "disabled" : ""}></button>`).join("")).join("");
}

function criarPaletaFase4(estado) {
    return `<div class="ferramentas-pintura paleta-colorida" aria-label="Ferramentas de pintura">${coresFaseColorida.map((cor) => `<button class="botao-ferramenta ${ferramentaFase4 === cor ? "ferramenta-ativa" : ""}" data-ferramenta-fase4="${cor}" type="button" aria-pressed="${ferramentaFase4 === cor}" ${estado.concluido ? "disabled" : ""}>${criarAmostraCor(cor)}${cor} - ${obterNomeCor(cor)}</button>`).join("")}</div>`;
}

function mostrarIntroducaoFase4() {
    app.innerHTML = `<section class="tela-inicial" aria-labelledby="titulo-fase4"><p class="projeto">Fase 4 de 5 · Código colorido para imagem</p><h1 id="titulo-fase4">Descobrindo imagens coloridas</h1><p class="apresentacao">Agora faça o caminho contrário: leia o código de cada linha e use a paleta para revelar a imagem.</p>${criarLegendaCoresFase4()}${criarCartaoAprendizagem("Sua missão", "Faça o código ganhar cor", "Leia uma dupla de cada vez. A letra mostra a cor; o número diz quantos pixels seguidos você deve pintar.")}<div class="acoes-principais"><button id="voltar-fase4" class="botao-secundario" type="button">Voltar</button><button id="iniciar-fase4" class="botao-principal" type="button">Ir para a tarefa</button></div></section>`;
    document.querySelector("#voltar-fase4").addEventListener("click", () => { if (estadosFase3.every((tarefa) => tarefa.concluido)) mostrarExercicioFase3(exerciciosFase3.length - 1); else mostrarInicio(); });
    document.querySelector("#iniciar-fase4").addEventListener("click", () => mostrarExercicioFase4(0));
    focarTitulo();
}

function mostrarExercicioFase4(indice = indiceExercicioFase4) {
    indiceExercicioFase4 = indice;
    const exercicio = exerciciosFase4[indice];
    const estado = estadosFase4[indice];
    const { linhas, colunas } = obterDimensoesFase4();
    const proximo = indice === exerciciosFase4.length - 1 ? "Concluir Fase 4" : "Próxima tarefa";
    const mensagem = estado.resultado === "acerto" ? "Muito bem! Você leu o código e criou uma imagem colorida." : estado.resultado === "gabarito" ? "As tentativas terminaram. Compare sua imagem com o gabarito." : estado.linhasComErro.some(Boolean) ? "Ops, tente novamente! Confira as linhas marcadas." : "";
    const gradeGrande = colunas > 8;
    app.innerHTML = `<section class="tela-inicial tela-exercicio" aria-labelledby="titulo-exercicio-fase4"><div class="indicadores-progresso"><span>Fase 4 de 5</span><span>Tarefa ${indice + 1} de ${exerciciosFase4.length}</span></div><h1 id="titulo-exercicio-fase4">${exercicio.titulo}</h1><p class="apresentacao apresentacao-compacta">Leia a sequência da esquerda para a direita e pinte uma linha de cada vez.</p>${criarLegendaCoresFase4()}<div class="conteudo-exercicio conteudo-fase2 conteudo-alinhado" style="--colunas: ${colunas}"><div class="painel-sequencias"><h2 class="titulo-bloco">Sequências para desenhar</h2><ol id="sequencias-fase4" class="lista-sequencias">${criarListaSequenciasFase4(exercicio.sequencias, estado)}</ol></div><div class="painel-imagem"><h2 class="titulo-bloco">Sua imagem</h2><div class="area-grade-ampliavel"><div id="grade-fase4" class="grade-fase1-numerada grade-editavel" style="--colunas: ${colunas}" aria-label="Grade colorida de ${linhas} linhas e ${colunas} colunas">${criarGradeEditavelFase4(estado)}</div></div>${criarControleAmpliacao(estado, colunas)}${criarPaletaFase4(estado)}</div></div>${criarGabaritoFase4(exercicio, estado)}<div class="acoes-exercicio"><div class="acoes-secundarias"><button id="voltar-tarefa-fase4" class="botao-secundario" type="button">Voltar</button><button id="limpar-fase4" class="botao-secundario" type="button" ${estado.concluido ? "disabled" : ""}>Apagar respostas</button><button id="recomecar-fase4" class="botao-secundario" type="button">Reiniciar tarefa</button></div>${criarIndicadorChances(estado, 4)}<div class="acoes-principais"><button id="verificar-fase4" class="botao-principal" type="button" ${estado.concluido ? "disabled" : ""}>Verificar</button><button id="proximo-fase4" class="botao-principal ${estado.concluido ? "" : "botao-oculto"}" type="button">${proximo}</button></div><p class="mensagem-resultado ${estado.resultado === "acerto" ? "mensagem-sucesso" : "mensagem-alerta"}" aria-live="polite">${mensagem}</p></div></section>`;
    configurarEventosFase4();
    atualizarDestaqueLinhaFase4();
    configurarTecladoGrade(document.querySelector("#grade-fase4"));
    if (!estado.concluido) {
        const consultar = configurarCodigoProximo(document.querySelector("#grade-fase4"), exercicio.sequencias, estado.linhaSelecionada);
        document.querySelector("#sequencias-fase4").addEventListener("click", evento => {
            if (evento.target.closest("[data-linha-fase4]")) consultar(estado.linhaSelecionada);
        });
        function destacarLinha(linha) {
            estado.linhaSelecionada = Number(linha);
            atualizarDestaqueLinhaFase4();
        }
        document.querySelector(".codigo-proximo select").addEventListener("change", evento => destacarLinha(evento.target.value));
        document.querySelector("#grade-fase4").addEventListener("focusin", evento => {
            if (evento.target.matches("[data-pixel-fase4]")) destacarLinha(evento.target.dataset.linha);
        });
    }
    configurarAmpliacaoGrade(estado);
    focarTitulo();
}

function criarGabaritoFase4(exercicio, estado) {
    if (estado.resultado !== "gabarito") return "";
    const grade = converterSequenciasEmGrade(exercicio.sequencias);
    const colunas = grade[0].length;
    return `<aside class="painel-gabarito"><div><h2 class="titulo-bloco">Imagem correta</h2><p>Compare com a sua pintura antes de avançar.</p></div><div class="grade-imagem grade-dinamica grade-gabarito" style="--colunas: ${colunas}" aria-label="Imagem correta">${grade.map((linha) => linha.map((cor) => `<span class="pixel ${obterClasseCor(cor)}"></span>`).join("")).join("")}</div></aside>`;
}

function configurarEventosFase4() {
    const estado = estadosFase4[indiceExercicioFase4];
    if (!estado.concluido) {
        document.querySelector("#grade-fase4").addEventListener("click", pintarPixelFase4);
        document.querySelectorAll("[data-ferramenta-fase4]").forEach((botao) => botao.addEventListener("click", selecionarFerramentaFase4));
    }
    document.querySelector("#sequencias-fase4").addEventListener("click", selecionarLinhaFase4);
    document.querySelector("#voltar-tarefa-fase4").addEventListener("click", () => { if (indiceExercicioFase4 > 0) mostrarExercicioFase4(indiceExercicioFase4 - 1); else mostrarIntroducaoFase4(); });
    document.querySelector("#limpar-fase4").addEventListener("click", () => { if (!estado.concluido && confirmarApagarRespostas()) { const { linhas, colunas } = obterDimensoesFase4(); estado.grade = criarGradeColoridaVazia(linhas, colunas); estado.linhasComErro = []; mostrarExercicioFase4(); } });
    document.querySelector("#recomecar-fase4").addEventListener("click", () => { if (window.confirm("Reiniciar esta tarefa? Todas as respostas serão apagadas e o contador de tentativas voltará a zero.")) { estadosFase4[indiceExercicioFase4] = criarEstadoFase4(exerciciosFase4[indiceExercicioFase4]); mostrarExercicioFase4(); } });
    document.querySelector("#verificar-fase4").addEventListener("click", verificarFase4);
    document.querySelector("#proximo-fase4").addEventListener("click", () => { if (indiceExercicioFase4 < exerciciosFase4.length - 1) mostrarExercicioFase4(indiceExercicioFase4 + 1); else mostrarConclusaoQuatroFases(); });
}

function selecionarFerramentaFase4(evento) {
    ferramentaFase4 = evento.currentTarget.dataset.ferramentaFase4;
    document.querySelectorAll("[data-ferramenta-fase4]").forEach((botao) => {
        const ativa = botao.dataset.ferramentaFase4 === ferramentaFase4;
        botao.classList.toggle("ferramenta-ativa", ativa);
        botao.setAttribute("aria-pressed", String(ativa));
    });
}

function pintarPixelFase4(evento) {
    const pixel = evento.target.closest("[data-pixel-fase4]");
    if (!pixel) return;
    const estado = estadosFase4[indiceExercicioFase4];
    const linha = Number(pixel.dataset.linha);
    const coluna = Number(pixel.dataset.coluna);
    estado.grade[linha][coluna] = ferramentaFase4;
    limparAvisoVazio();
    estado.linhaSelecionada = linha;
    estado.linhasComErro[linha] = undefined;
    if (!estado.linhasComErro.some(Boolean)) {
        document.querySelector(".mensagem-resultado").textContent = "";
    }
    pixel.className = `pixel ${obterClasseCor(ferramentaFase4)} linha-focada`;
    pixel.setAttribute("aria-label", `Linha ${linha + 1}, coluna ${coluna + 1}: ${obterNomeCor(ferramentaFase4)}`);
    atualizarDestaqueLinhaFase4();
}

function selecionarLinhaFase4(evento) {
    const item = evento.target.closest("[data-linha-fase4]");
    if (!item) return;
    estadosFase4[indiceExercicioFase4].linhaSelecionada = Number(item.dataset.linhaFase4);
    atualizarDestaqueLinhaFase4();
}

function atualizarDestaqueLinhaFase4() {
    const { linhaSelecionada, linhasComErro } = estadosFase4[indiceExercicioFase4];
    document.querySelectorAll("[data-linha-fase4]").forEach((item) => {
        const linha = Number(item.dataset.linhaFase4);
        const erro = linhasComErro[linha];
        item.classList.toggle("linha-incorreta", erro === true);
        item.classList.toggle("linha-correta", erro === false);
        item.classList.toggle("linha-ativa", linha === linhaSelecionada);
        item.querySelector("button").setAttribute("aria-pressed", String(linha === linhaSelecionada));
    });
    document.querySelectorAll("[data-pixel-fase4]").forEach((pixel) => {
        const linha = Number(pixel.dataset.linha);
        pixel.classList.toggle("linha-focada", linha === linhaSelecionada);
        pixel.classList.toggle("linha-incorreta", linhasComErro[linha] === true);
    });
}

function verificarFase4() {
    const estado = estadosFase4[indiceExercicioFase4];
    if (estado.concluido) return;
    if (avisarRespostaVazia(estado)) return;
    const gabarito = converterSequenciasEmGrade(exerciciosFase4[indiceExercicioFase4].sequencias);
    estado.tentativas += 1;
    estado.linhasComErro = estado.grade.map((linha, indice) => linha.some((cor, coluna) => cor !== gabarito[indice][coluna]));
    if (estado.linhasComErro.every((erro) => !erro)) { estado.concluido = true; estado.resultado = "acerto"; }
    else if (estado.tentativas >= 5) { estado.concluido = true; estado.resultado = "gabarito"; }
    mostrarExercicioFase4();
}

function mostrarConclusaoQuatroFases() {
    const fases = [estadosFase1, estadosFase2, estadosFase3, estadosFase4];
    const fasePendente = fases.findIndex((tarefas) => tarefas.some((tarefa) => !tarefa.concluido));
    const concluiuTudo = fasePendente === -1;
    const total = fases.flat().length;
    const feitas = fases.flat().filter(tarefa => tarefa.concluido).length;
    const progresso = fases.map((tarefas, indice) => {
        const quantidade = tarefas.filter(tarefa => tarefa.concluido).length;
        const completa = quantidade === tarefas.length;
        const pontos = tarefas.map(tarefa =>
            '<span class="ponto-tarefa' + (tarefa.concluido ? ' feito' : '') + '"></span>'
        ).join("");
        return `<li>
            <strong>Fase ${indice + 1}</strong>
            <span class="pontos-tarefas" aria-hidden="true">${pontos}</span>
            <span>${quantidade} de ${tarefas.length}</span>
            <span class="estado-etapa">${completa ? "✓ Concluída" : quantidade ? "Em andamento" : "Por fazer"}</span>
        </li>`;
    }).join("");

    app.innerHTML = `
        <section class="tela-inicial fim-pratica" aria-labelledby="titulo-conclusao-quatro">
            <p class="projeto">Fases 1 a 4</p>
            <h1 id="titulo-conclusao-quatro">${concluiuTudo ? "Você completou as quatro fases!" : "Veja como você está indo!"}</h1>
            <p class="apresentacao">Você completou ${feitas} de ${total} tarefas.
                ${concluiuTudo ? "Agora é hora da avaliação." : "Vamos continuar?"}</p>
            <ul class="progresso-pratica" aria-label="Tarefas concluídas por fase">${progresso}</ul>
            <div class="acoes-principais">
                ${concluiuTudo
                    ? '<button id="avaliacao-final" class="botao-principal" type="button">Ir para a Fase 5</button>'
                    : '<button id="retomar-tarefas" class="botao-principal" type="button">Continuar na Fase ' + (fasePendente + 1) + '</button>'}
                <button id="rever-fase4" class="botao-secundario" type="button">Rever Fase 4</button>
                <button id="voltar-inicio-final" class="botao-secundario" type="button">Voltar ao início</button>
            </div>
            <p class="lembrete-pixels"><strong>Como o desenho vira código?</strong>
                A letra indica a cor. O número diz quantos quadradinhos dessa cor vêm juntos.</p>
        </section>`;
    if (!concluiuTudo) {
        document.querySelector("#retomar-tarefas").addEventListener("click", () => {
            const tarefaPendente = fases[fasePendente].findIndex((tarefa) => !tarefa.concluido);
            [mostrarExercicioFase1, mostrarExercicioFase2, mostrarExercicioFase3, mostrarExercicioFase4][fasePendente](tarefaPendente);
        });
    }
    document.querySelector("#avaliacao-final")?.addEventListener("click", () => abrirAvaliacao(mostrarConclusaoQuatroFases));
    document.querySelector("#rever-fase4").addEventListener("click", () => mostrarExercicioFase4(0));
    document.querySelector("#voltar-inicio-final").addEventListener("click", mostrarInicio);
    focarTitulo();
}
