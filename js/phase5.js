// Adaptação de 032-2014Ativ2Tar5Plano.pdf e 033-2014Ativ2Avaliacao.pdf.
// As respostas são corrigidas juntas, somente ao finalizar a avaliação.
let indiceQuestaoFase5 = 0;
let estadoFase5 = criarEstadoFase5();
let retornoFase5 = mostrarInicio;

// A introdução é recriada ao voltar da primeira questão.
function abrirAvaliacao(retornar) {
    retornoFase5 = retornar;
    mostrarIntroducaoFase5();
}

function criarEstadoFase5() {
    return {
        respostasImagem: Array(8).fill(""),
        gradeCodigo: criarGradeVazia(),
        desenhoLivre: criarGradeVazia(avaliacaoFase5.linhasDesenhoLivre, avaliacaoFase5.colunasDesenhoLivre),
        respostasLivre: Array(avaliacaoFase5.linhasDesenhoLivre).fill(""),
        resolucao: "",
        totalPixels: "",
        corSelecionada: "P",
        concluido: false,
        resultados: []
    };
}

function mostrarIntroducaoFase5() {
    app.innerHTML = `<section class="tela-inicial" aria-labelledby="titulo-fase5">
        <p class="projeto">Fase 5 de 5 · Avaliação</p>
        <h1 id="titulo-fase5">Seu desafio final</h1>
        <p class="apresentacao">Use o que você praticou para responder às cinco questões: transformar imagens em códigos, desenhar e contar pixels.</p>
        ${criarCartaoAprendizagem("Como funciona", "Responda no seu ritmo", "Você pode voltar às questões e revisar suas respostas. A correção aparece apenas ao finalizar. Nas sequências, escreva a letra da cor e a quantidade, separando os blocos com espaços.")}
        <p class="contagem-pixels">Adaptação da avaliação oficial do ExpPC (2014). As respostas ficam disponíveis enquanto esta página estiver aberta.</p>
        <div class="acoes-principais"><button id="voltar-fase5" class="botao-secundario" type="button">Voltar</button>
        <button id="iniciar-fase5" class="botao-principal" type="button">${estadoFase5.concluido ? "Ver resultado" : "Ir para a avaliação"}</button></div>
    </section>`;
    document.querySelector("#voltar-fase5").addEventListener("click", () => retornoFase5());
    document.querySelector("#iniciar-fase5").addEventListener("click", () => {
        if (estadoFase5.concluido) mostrarResultadoFase5();
        else mostrarQuestaoFase5(indiceQuestaoFase5);
    });
    focarTitulo();
}

function criarGradeFase5(grade, editavel = false) {
    const cinzas = { E: "pixel-cinza-escuro", C: "pixel-cinza", L: "pixel-cinza-claro" };
    const pixels = grade.map((linha, numeroLinha) => criarNumeroLinhaGrade(numeroLinha) + Array.from(linha, (cor, coluna) => {
        const classe = cinzas[cor] || obterClasseCor(cor);
        if (!editavel) return `<span class="pixel ${classe}" aria-label="Linha ${numeroLinha + 1}, coluna ${coluna + 1}: ${cinzas[cor] ? "cinza" : obterNomeCor(cor)}"></span>`;
        return `<button class="pixel ${classe}" type="button" data-pixel-fase5 data-linha="${numeroLinha}" data-coluna="${coluna}"
            aria-label="Linha ${numeroLinha + 1}, coluna ${coluna + 1}: ${obterNomeCor(cor)}" ${estadoFase5.concluido ? "disabled" : ""}></button>`;
    }).join("")).join("");
    return `<div class="grade-fase1-numerada grade-avaliacao ${editavel ? "grade-editavel" : ""}" style="--colunas: ${grade[0].length}" aria-label="Grade de ${grade.length} linhas e ${grade[0].length} colunas">${pixels}</div>`;
}

function criarCamposSequenciaFase5(linhas, campo) {
    return `<div class="campos-sequencias-fase5">${Array.from({ length: linhas }, (_, linha) => `<label>Linha ${linha + 1}
            <input type="text" data-resposta-fase5="${campo}" data-linha="${linha}" maxlength="100" autocomplete="off" spellcheck="false" autocapitalize="characters"
                ${estadoFase5.concluido ? "readonly" : 'aria-describedby="dica-sequencias-fase5"'}></label>`).join("")}</div>`;
}

function criarPaletaFase5(cores) {
    if (estadoFase5.concluido) return "";
    return `<div class="ferramentas-pintura paleta-colorida" aria-label="Escolha uma cor">${cores.map(cor => `<button class="botao-ferramenta ${estadoFase5.corSelecionada === cor ? "ferramenta-ativa" : ""}" type="button" data-cor-fase5="${cor}" aria-pressed="${estadoFase5.corSelecionada === cor}" ${estadoFase5.concluido ? "disabled" : ""}>${criarAmostraCor(cor)}${cor} - ${obterNomeCor(cor)}</button>`).join("")}</div>`;
}

function criarConteudoQuestaoFase5(indice) {
    const revisao = estadoFase5.concluido;
    const ajudaPintura = revisao ? "" : '<p class="contagem-pixels">Use as setas para mudar de pixel e Enter ou Espaço para pintar.</p>';
    switch (indice) {
        case 0:
            return `<p>${revisao ? "Compare suas sequências com as linhas do desenho." : "Observe o desenho e escreva a sequência de cada linha."}</p><p class="legenda-cores">${criarAmostraCor("B")} B - branco · ${criarAmostraCor("P")} P - preto</p>
                <div class="paineis-avaliacao"><section><h2 class="titulo-bloco">Imagem</h2>${criarGradeFase5(avaliacaoFase5.imagemParaCodigo)}</section>
                <section><h2 class="titulo-bloco">Suas sequências</h2>${criarCamposSequenciaFase5(8, "respostasImagem")}</section></div>`;
        case 1:
            return `<p>${revisao ? "Compare a imagem que você pintou com as sequências." : "Pinte a grade para representar as sequências. Todos os pixels começam brancos."}</p>
                <div class="paineis-avaliacao avaliacao-pintura"><section><h2 class="titulo-bloco">${revisao ? "Sequências da questão" : "Sequências para desenhar"}</h2><ol class="codigos-avaliacao">${avaliacaoFase5.codigoParaImagem.map((seq, linha) => `<li><span>Linha ${linha + 1}</span><code>${seq}</code></li>`).join("")}</ol></section>
                <section class="painel-imagem"><h2 class="titulo-bloco">Sua imagem</h2>${criarGradeFase5(estadoFase5.gradeCodigo, true)}${criarPaletaFase5(["B", "P"])}</section></div>
                ${ajudaPintura}`;
        case 2:
            return `<p>${revisao ? "Veja seu desenho e as sequências que você escreveu." : "Crie um desenho usando as cores da paleta. Depois, escreva a sequência de cada linha, incluindo os pixels brancos."}</p>
                <div class="paineis-avaliacao"><section><h2 class="titulo-bloco">Seu desenho</h2>${criarGradeFase5(estadoFase5.desenhoLivre, true)}${criarPaletaFase5(Object.keys(coresAtividade))}</section>
                <section><h2 class="titulo-bloco">Suas sequências</h2>${criarCamposSequenciaFase5(avaliacaoFase5.linhasDesenhoLivre, "respostasLivre")}</section></div>
                ${ajudaPintura}`;
        case 3:
            return `<fieldset class="opcoes-avaliacao"><legend>Com quantos pixels a foto de uma pessoa pode representar mais detalhes, mantendo o mesmo tamanho de exibição?</legend>
                ${avaliacaoFase5.opcoesResolucao.map(valor => `<label><input type="radio" name="resolucao-fase5" value="${valor}" ${estadoFase5.concluido ? "disabled" : ""}> ${valor} pixels</label>`).join("")}</fieldset>`;
        case 4:
            return `<p>${revisao ? "Veja a imagem e o total de pixels que você informou." : "Quantos pixels há nesta imagem? Conte todos os quadradinhos, incluindo os brancos e os cinzas."}</p>
                ${criarGradeFase5(avaliacaoFase5.imagemContagem)}<label class="resposta-contagem-fase5">Total de pixels
                <input id="total-pixels-fase5" type="number" min="1" max="10000" step="1" inputmode="numeric" ${estadoFase5.concluido ? "disabled" : ""}></label>`;
    }
}

function mostrarQuestaoFase5(indice = indiceQuestaoFase5) {
    indiceQuestaoFase5 = indice;
    if (indice === 1 && !["B", "P"].includes(estadoFase5.corSelecionada)) estadoFase5.corSelecionada = "P";
    const titulos = estadoFase5.concluido
        ? ["Da imagem para o código", "Do código para a imagem", "Seu desenho e seu código", "Sua escolha", "Sua contagem"]
        : ["Da imagem para o código", "Do código para a imagem", "Crie e represente seu desenho", "Pixels e detalhes", "Conte os pixels"];
    app.innerHTML = `<section class="tela-inicial tela-exercicio avaliacao-fase5" aria-labelledby="titulo-questao-fase5">
        <div class="indicadores-progresso"><span>Fase 5 de 5</span><span>${estadoFase5.concluido ? "Revisão · " : ""}Questão ${indice + 1} de 5</span></div>
        <h1 id="titulo-questao-fase5">${titulos[indice]}</h1>${criarConteudoQuestaoFase5(indice)}
        <div class="acoes-exercicio"><div class="acoes-principais"><button id="anterior-fase5" class="botao-secundario" type="button">${indice === 0 ? "Voltar" : "Questão anterior"}</button>
        <button id="proxima-fase5" class="botao-principal" type="button">${estadoFase5.concluido ? "Ver resultado" : indice === 4 ? "Finalizar avaliação" : "Próxima questão"}</button></div>
        <p id="mensagem-fase5" class="mensagem-resultado mensagem-alerta" role="status"></p></div></section>`;
    // Preenche valores pelo DOM para que texto digitado não seja interpretado como HTML.
    const campos = app.querySelector(".campos-sequencias-fase5");
    if (campos) {
        const paineis = campos.closest(".paineis-avaliacao");
        paineis.classList.add("avaliacao-com-linhas");
        if (!estadoFase5.concluido) paineis.insertAdjacentHTML("beforebegin", '<p class="contagem-pixels" id="dica-sequencias-fase5">Separe os blocos com espaços. Cada linha tem 8 pixels.</p>');
    }
    app.querySelectorAll("[data-resposta-fase5]").forEach(input => {
        const grade = indice === 0 ? avaliacaoFase5.imagemParaCodigo : estadoFase5.desenhoLivre;
        input.parentElement.insertAdjacentHTML("beforeend", criarPreviaLinha(grade[Number(input.dataset.linha)]));
        input.value = estadoFase5[input.dataset.respostaFase5][Number(input.dataset.linha)];
        input.addEventListener("input", () => { estadoFase5[input.dataset.respostaFase5][Number(input.dataset.linha)] = input.value; });
    });
    app.querySelectorAll('[name="resolucao-fase5"]').forEach(input => {
        input.checked = input.value === estadoFase5.resolucao;
        input.addEventListener("change", () => { estadoFase5.resolucao = input.value; });
    });
    const total = app.querySelector("#total-pixels-fase5");
    if (total) {
        total.value = estadoFase5.totalPixels;
        total.addEventListener("input", () => { estadoFase5.totalPixels = total.value; });
    }
    app.querySelectorAll("[data-cor-fase5]").forEach(botao => botao.addEventListener("click", () => {
        estadoFase5.corSelecionada = botao.dataset.corFase5;
        app.querySelectorAll("[data-cor-fase5]").forEach(outro => {
            const ativo = outro === botao;
            outro.classList.toggle("ferramenta-ativa", ativo);
            outro.setAttribute("aria-pressed", String(ativo));
        });
    }));
    const gradeEditavel = app.querySelector(".grade-avaliacao.grade-editavel");
    configurarTecladoGrade(gradeEditavel);
    if (indice === 1) {
        configurarCodigoProximo(gradeEditavel, avaliacaoFase5.codigoParaImagem);
    }
    app.querySelectorAll("[data-pixel-fase5]").forEach(pixel => {
        pixel.addEventListener("click", () => pintarPixelFase5(pixel));
    });
    document.querySelector("#anterior-fase5").addEventListener("click", () => indice === 0 ? mostrarIntroducaoFase5() : mostrarQuestaoFase5(indice - 1));
    document.querySelector("#proxima-fase5").addEventListener("click", () => {
        if (estadoFase5.concluido) mostrarResultadoFase5();
        else if (indice < 4) mostrarQuestaoFase5(indice + 1);
        else finalizarFase5();
    });
    focarTitulo();
}

function pintarPixelFase5(pixel) {
    if (estadoFase5.concluido) return;
    const grade = indiceQuestaoFase5 === 1 ? estadoFase5.gradeCodigo : estadoFase5.desenhoLivre;
    const linha = Number(pixel.dataset.linha);
    const coluna = Number(pixel.dataset.coluna);
    const cor = estadoFase5.corSelecionada;
    grade[linha][coluna] = cor;
    const previa = app.querySelectorAll(".campos-sequencias-fase5 .previa-linha")[linha];
    if (previa) previa.outerHTML = criarPreviaLinha(grade[linha]);
    pixel.className = `pixel ${obterClasseCor(cor)}`;
    pixel.setAttribute("aria-label", `Linha ${linha + 1}, coluna ${coluna + 1}: ${obterNomeCor(cor)}`);
}

function interpretarRespostaFase5(texto, cores, colunas = 8) {
    const blocos = texto.trim().toUpperCase().split(/\s+/);
    const linha = [];
    for (const bloco of blocos) {
        const partes = /^([A-Z])([1-9]\d*)$/.exec(bloco);
        if (!partes || !cores.includes(partes[1])) return null;
        const quantidade = Number(partes[2]);
        if (linha.length + quantidade > colunas) return null;
        linha.push(...Array(quantidade).fill(partes[1]));
    }
    return linha.length === colunas ? linha : null;
}

function corrigirSequenciasFase5(respostas, grade, cores) {
    return grade.map((linha, indice) => {
        const resposta = interpretarRespostaFase5(respostas[indice], cores, linha.length);
        return resposta !== null && resposta.join("") === Array.from(linha).join("");
    });
}

function corrigirFase5(estado) {
    const linhas1 = corrigirSequenciasFase5(estado.respostasImagem, avaliacaoFase5.imagemParaCodigo, ["B", "P"]);
    const gabarito2 = converterSequenciasEmGrade(avaliacaoFase5.codigoParaImagem);
    const linhas2 = estado.gradeCodigo.map((linha, indice) => linha.every((cor, coluna) => cor === gabarito2[indice][coluna]));
    const linhas3 = corrigirSequenciasFase5(estado.respostasLivre, estado.desenhoLivre, Object.keys(coresAtividade));
    const temDesenho = estado.desenhoLivre.some(linha => linha.some(cor => cor !== "B"));
    return [
        { correta: linhas1.every(Boolean), linhas: linhas1, texto: "Representar uma imagem por sequências" },
        { correta: linhas2.every(Boolean), linhas: linhas2, texto: "Desenhar a partir das sequências" },
        { correta: temDesenho && linhas3.every(Boolean), linhas: linhas3, texto: "Fazer o código corresponder ao próprio desenho", temDesenho },
        { correta: Number(estado.resolucao) === 4096, texto: "Relacionar pixels e detalhes" },
        { correta: Number(estado.totalPixels) === avaliacaoFase5.imagemContagem.length * avaliacaoFase5.imagemContagem[0].length, texto: "Contar todos os pixels da imagem" }
    ];
}

function finalizarFase5() {
    if (estadoFase5.concluido) return;
    const total = app.querySelector("#total-pixels-fase5");
    if (!total.validity.valid) {
        document.querySelector("#mensagem-fase5").textContent = "Informe um número inteiro de 1 a 10000 para o total de pixels.";
        total.focus();
        return;
    }
    const incompletas = [
        estadoFase5.respostasImagem.some(texto => !texto.trim()),
        !estadoFase5.gradeCodigo.some(linha => linha.some(cor => cor !== "B")),
        !estadoFase5.desenhoLivre.some(linha => linha.some(cor => cor !== "B")) || estadoFase5.respostasLivre.some(texto => !texto.trim()),
        !estadoFase5.resolucao,
        !estadoFase5.totalPixels
    ];
    if (incompletas.some(Boolean)) {
        const questoes = incompletas.flatMap((incompleta, indice) => incompleta ? [indice + 1] : []);
        const anteriores = questoes.filter(numero => numero !== 5);
        const avisos = [];
        if (incompletas[4]) {
            avisos.push("Falta responder à questão 5. Informe o total de pixels.");
            total.focus();
        }
        if (anteriores.length) {
            const pendencias = anteriores.length === 1
                ? "a questão " + anteriores[0]
                : "as questões " + anteriores.join(", ");
            avisos.push("Use “Questão anterior” para completar " + pendencias + ".");
        }
        document.querySelector("#mensagem-fase5").textContent = avisos.join(" ");
        return;
    }
    estadoFase5.resultados = corrigirFase5(estadoFase5);
    estadoFase5.concluido = true;
    mostrarResultadoFase5();
}

function mostrarResultadoFase5() {
    if (!estadoFase5.concluido) { mostrarIntroducaoFase5(); return; }
    const acertos = estadoFase5.resultados.filter(resultado => resultado.correta).length;
    const dicas = [
        "Leia cada linha da esquerda para a direita e conte também os pixels brancos.",
        "Cada bloco informa uma cor e quantos pixels seguidos devem receber essa cor.",
        "O que conta é se o código combina com o seu desenho.",
        "Entre as opções, 4096 pixels permitem representar mais detalhes da mesma foto.",
        "A imagem tem 10 linhas e 5 colunas: 10 × 5 = 50 pixels, contando todas as cores."
    ];
    app.innerHTML = `<section class="tela-inicial avaliacao-fase5" aria-labelledby="titulo-resultado-fase5"><p class="projeto">Fase 5 de 5 · Avaliação finalizada</p>
        <h1 id="titulo-resultado-fase5">Resultado da Fase 5</h1><p class="apresentacao">${acertos} de 5 questões com resposta correta.</p>
        <ol class="resultados-avaliacao">${estadoFase5.resultados.map((resultado, indice) => `<li class="${resultado.correta ? "correta" : "revisar"}"><h2>Questão ${indice + 1}: ${resultado.correta ? "✓ Correta" : "Revisar"}</h2>
            ${resultado.linhas ? `<p>${resultado.linhas.filter(Boolean).length} de ${resultado.linhas.length} linhas correspondem à imagem.</p>` : ""}
            <details><summary>Ver explicação</summary><p>${dicas[indice]}</p></details>
            <button type="button" class="botao-secundario" data-rever-questao-fase5="${indice}">Rever questão ${indice + 1}</button></li>`).join("")}</ol>
        <div class="acoes-principais"><button id="reiniciar-fase5" class="botao-secundario" type="button">Refazer avaliação</button>
        <button id="inicio-resultado-fase5" class="botao-principal" type="button">Voltar ao início</button></div></section>`;
    app.querySelectorAll("[data-rever-questao-fase5]").forEach(botao => botao.addEventListener("click", () => mostrarQuestaoFase5(Number(botao.dataset.reverQuestaoFase5))));
    document.querySelector("#reiniciar-fase5").addEventListener("click", () => {
        if (!window.confirm("Refazer a avaliação? As respostas e o resultado desta avaliação serão apagados. As outras fases serão mantidas.")) return;
        estadoFase5 = criarEstadoFase5();
        indiceQuestaoFase5 = 0;
        mostrarQuestaoFase5(0);
    });
    document.querySelector("#inicio-resultado-fase5").addEventListener("click", mostrarInicio);
    focarTitulo();
}
