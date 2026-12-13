let indiceExercicioFase2 = 0;
let ferramentaFase2 = "P";

const estadosFase2 = exerciciosFase2.map((exercicio) => criarEstadoFase2(exercicio.sequencias));

function mostrarIntroducaoFase2() {
    app.innerHTML = `
        <section class="tela-inicial" aria-labelledby="titulo-fase2">
            <div class="indicadores-progresso" aria-label="Progresso">
                <span>Fase 2 de 5</span>
                <span>3 tarefas</span>
            </div>

            <h1 id="titulo-fase2">Da sequência para a imagem</h1>

            <p class="apresentacao">
                Leia o código de cada linha e pinte a grade. Cada letra
                indica a cor e cada número informa quantos pixels seguidos
                devem ser usados.
            </p>            ${criarCartaoAprendizagem("O que você vai descobrir", "Um código também pode criar um desenho", "Agora você fará o caminho contrário: o código é como uma receita de desenho. Siga cada passo para revelar a imagem escondida.")}


            <div class="painel-exemplo-linha">
                <h2 class="titulo-bloco">Exemplo de leitura do código:</h2>
                <div class="legenda-exemplo-codigo">
                    <code>B2 P3 B3</code>
                    <span>2 brancos + 3 pretos + 3 brancos = 8 pixels pintados</span>
                </div>
                <div class="barra-pixels-exemplo" aria-label="Exemplo: 2 brancos, 3 pretos e 3 brancos">
                    <span class="pixel-amostra pixel-branco">B</span>
                    <span class="pixel-amostra pixel-branco">B</span>
                    <span class="pixel-amostra pixel-preto">P</span>
                    <span class="pixel-amostra pixel-preto">P</span>
                    <span class="pixel-amostra pixel-preto">P</span>
                    <span class="pixel-amostra pixel-branco">B</span>
                    <span class="pixel-amostra pixel-branco">B</span>
                    <span class="pixel-amostra pixel-branco">B</span>
                </div>
            </div>

            <div class="acoes-exercicio">
                <button
                    id="botao-voltar-conclusao-fase1"
                    class="botao-secundario"
                    type="button"
                >
                    Voltar
                </button>

                <button
                    id="botao-ir-fase2"
                    class="botao-principal"
                    type="button"
                >
                    Ir para a tarefa
                </button>
            </div>
        </section>
    `;

    document
        .querySelector("#botao-voltar-conclusao-fase1")
        .addEventListener("click", () => {
            if (estadosFase1.every((tarefa) => tarefa.concluido)) mostrarConclusaoFase1();
            else mostrarInicio();
        });

    document
        .querySelector("#botao-ir-fase2")
        .addEventListener("click", () => mostrarExercicioFase2(0));

    focarTitulo();
}

function formatarSequencia(sequencia) {
    return sequencia.trim().split(/\s+/).flatMap((bloco) => {
        const cor = bloco[0];
        let quantidade = Number(bloco.slice(1));
        const partes = [];
        while (quantidade > 0) {
            const tamanho = Math.min(8, quantidade);
            partes.push(`${cor}${tamanho}`);
            quantidade -= tamanho;
        }
        return partes;
    }).join(" ");
}

function criarListaSequencias(sequencias, estado) {
    return sequencias
        .map((sequencia, indice) => {
            let classeLinha = "";
            if (estado && estado.linhasComErro && estado.linhasComErro.length > 0) {
                classeLinha = estado.linhasComErro[indice] === true
                    ? " linha-incorreta"
                    : estado.linhasComErro[indice] === false ? " linha-correta" : "";
            }

            return `
                <li data-linha-sequencia="${indice}" class="${classeLinha}">
                    <span>Linha ${indice + 1}</span>
                    <code>${formatarSequencia(sequencia)}</code>
                </li>
            `;
        })
        .join("");
}

function criarGradeFase2(estado) {
    let pixels = "";

    for (let linha = 0; linha < estado.grade.length; linha += 1) {
        pixels += criarNumeroLinhaGrade(linha);
        for (let coluna = 0; coluna < estado.grade[linha].length; coluna += 1) {
            const cor = estado.grade[linha][coluna];
            const classeCor = cor === "P" ? "pixel-preto" : "pixel-branco";

            pixels += `
                <button
                    class="pixel ${classeCor} ${estado.linhasComErro?.[linha] === true ? "linha-incorreta" : ""}"
                    data-pixel-fase2
                    data-linha="${linha}"
                    data-coluna="${coluna}"
                    type="button"
                    aria-label="Linha ${linha + 1}, coluna ${coluna + 1}: ${cor === "P" ? "preto" : "branco"}"
                    aria-pressed="${cor === "P"}"
                    ${estado.concluido ? "disabled" : ""}
                ></button>
            `;
        }
    }

    return pixels;
}

function criarPainelGabarito(exercicio, estado) {
    if (estado.resultado !== "gabarito") {
        return "";
    }

    const gradeCorreta = converterSequenciasEmGrade(exercicio.sequencias);

    return `
        <aside class="painel-gabarito" aria-labelledby="titulo-gabarito">
            <div>
                <h2 id="titulo-gabarito" class="titulo-bloco">
                    Imagem correta
                </h2>
                <p>Compare com a sua pintura antes de avançar.</p>
            </div>

            <div class="grade-imagem grade-gabarito" aria-label="Imagem correta">
                ${criarGrade(gradeCorreta)}
            </div>
        </aside>
    `;
}

function obterMensagemFase2(estado) {
    if (estado.resultado === "acerto") {
        return {
            texto: "Muito bem! Você seguiu o código e fez a imagem aparecer.",
            classe: "mensagem-sucesso"
        };
    }

    if (estado.resultado === "gabarito") {
        return {
            texto: "Você usou as 5 tentativas. A imagem correta está disponível para comparação.",
            classe: "mensagem-alerta"
        };
    }

    return { texto: "", classe: "" };
}

function mostrarExercicioFase2(indice) {
    indiceExercicioFase2 = indice;

    const exercicio = exerciciosFase2[indice];
    const estado = estadosFase2[indice];
    const mensagem = obterMensagemFase2(estado);
    const textoProximo = indice === exerciciosFase2.length - 1
        ? "Iniciar Fase 3"
        : "Próxima tarefa";

    app.innerHTML = `
        <section
            class="tela-inicial tela-exercicio"
            aria-labelledby="titulo-exercicio-fase2"
        >
            <div class="indicadores-progresso" aria-label="Progresso">
                <span>Fase 2 de 5</span>
                <span>Tarefa ${indice + 1} de ${exerciciosFase2.length}</span>
            </div>

            <h1 id="titulo-exercicio-fase2">${exercicio.titulo}</h1>

            <p class="apresentacao apresentacao-compacta">
                Siga as sequências da esquerda para a direita e pinte uma
                linha de cada vez.
            </p>

            <div class="conteudo-exercicio conteudo-fase2 conteudo-alinhado" style="--colunas: ${estado.grade[0].length}">
                <div class="painel-sequencias">
                    <h2 class="titulo-bloco">Sequências para desenhar</h2>
                    <ol class="lista-sequencias">
                        ${criarListaSequencias(exercicio.sequencias, estado)}
                    </ol>
                </div>

                <div class="painel-imagem">
                    <h2 class="titulo-bloco">Sua imagem</h2>

                    <div
                        id="grade-fase2"
                        class="grade-fase1-numerada grade-editavel grade-fase2"
                        style="--colunas: ${estado.grade[0].length}"
                        aria-label="Grade ${estado.grade.length} por ${estado.grade[0].length} para pintar a imagem"
                    >
                        ${criarGradeFase2(estado)}
                    </div>

                    <div class="ferramentas-pintura" aria-label="Ferramentas de pintura">
                        <button
                            class="botao-ferramenta ${ferramentaFase2 === "P" ? "ferramenta-ativa" : ""}"
                            data-ferramenta="P"
                            type="button"
                            aria-pressed="${ferramentaFase2 === "P"}"
                            ${estado.concluido ? "disabled" : ""}
                        >
                            <span class="amostra-cor amostra-preta" aria-hidden="true"></span>
                            P - Preto
                        </button>

                        <button
                            class="botao-ferramenta ${ferramentaFase2 === "B" ? "ferramenta-ativa" : ""}"
                            data-ferramenta="B"
                            type="button"
                            aria-pressed="${ferramentaFase2 === "B"}"
                            ${estado.concluido ? "disabled" : ""}
                        >
                            <span class="amostra-cor amostra-branca" aria-hidden="true"></span>
                            B - Branco
                        </button>
                    </div>

                    <p class="dica-ferramenta">
                        O branco também é uma cor! Use <strong>P</strong> para pintar de preto e <strong>B</strong> para pintar de branco.
                    </p>
                </div>
            </div>

            ${criarPainelGabarito(exercicio, estado)}

            <div class="acoes-exercicio">
                <div class="acoes-secundarias">
                    <button id="botao-voltar-fase2" class="botao-secundario" type="button">
                        Voltar
                    </button>

                    <button
                        id="botao-limpar-fase2"
                        class="botao-secundario"
                        type="button"
                        ${estado.concluido ? "disabled" : ""}
                    >
                        Apagar respostas
                    </button>

                    <button id="botao-recomecar-fase2" class="botao-secundario" type="button">
                        Reiniciar tarefa
                    </button>
                </div>

                ${criarIndicadorChances(estado, 2)}
                <div class="acoes-principais">
                    <button
                        id="botao-verificar-fase2"
                        class="botao-principal"
                        type="button"
                        ${estado.concluido ? "disabled" : ""}
                    >
                        Verificar
                    </button>

                    <button
                        id="botao-proximo-fase2"
                        class="botao-principal ${estado.concluido ? "" : "botao-oculto"}"
                        type="button"
                    >
                        ${textoProximo}
                    </button>
                </div>

                <p
                    id="mensagem-resultado-fase2"
                    class="mensagem-resultado ${mensagem.classe}"
                    aria-live="polite"
                >${mensagem.texto}</p>
            </div>
        </section>
    `;

    configurarEventosFase2();
    focarTitulo();
}

function configurarEventosFase2() {
    const estado = estadosFase2[indiceExercicioFase2];
    const grade = document.querySelector("#grade-fase2");

    if (!estado.concluido) {
        configurarTecladoGrade(grade);
        configurarCodigoProximo(grade, exerciciosFase2[indiceExercicioFase2].sequencias);
        grade.addEventListener("click", pintarPixelFase2);

        for (const botao of document.querySelectorAll("[data-ferramenta]")) {
            botao.addEventListener("click", selecionarFerramentaFase2);
        }
    }

    document
        .querySelector("#botao-voltar-fase2")
        .addEventListener("click", voltarFase2);

    document
        .querySelector("#botao-limpar-fase2")
        .addEventListener("click", limparGradeFase2);

    document
        .querySelector("#botao-recomecar-fase2")
        .addEventListener("click", recomecarExercicioFase2);

    document
        .querySelector("#botao-verificar-fase2")
        .addEventListener("click", verificarFase2);

    document
        .querySelector("#botao-proximo-fase2")
        .addEventListener("click", avancarFase2);
}

function selecionarFerramentaFase2(evento) {
    ferramentaFase2 = evento.currentTarget.dataset.ferramenta;

    for (const botao of document.querySelectorAll("[data-ferramenta]")) {
        const estaAtiva = botao.dataset.ferramenta === ferramentaFase2;
        botao.classList.toggle("ferramenta-ativa", estaAtiva);
        botao.setAttribute("aria-pressed", String(estaAtiva));
    }
}

function pintarPixelFase2(evento) {
    const pixel = evento.target.closest("[data-pixel-fase2]");

    if (!pixel) {
        return;
    }

    const estado = estadosFase2[indiceExercicioFase2];
    const linha = Number(pixel.dataset.linha);
    const coluna = Number(pixel.dataset.coluna);
    const corAtual = estado.grade[linha][coluna];
    const novaCor = ferramentaFase2 === "P" && corAtual === "P"
        ? "B"
        : ferramentaFase2;

    estado.grade[linha][coluna] = novaCor;
    limparAvisoVazio();

    if (estado.linhasComErro && estado.linhasComErro.length > 0) {
        estado.linhasComErro[linha] = undefined;
        if (!estado.linhasComErro.some(Boolean)) {
            document.querySelector("#mensagem-resultado-fase2").textContent = "";
        }
        const itemLinha = document.querySelector(`[data-linha-sequencia="${linha}"]`);
        if (itemLinha) {
            itemLinha.classList.remove("linha-incorreta", "linha-correta");
            document.querySelectorAll(`[data-pixel-fase2][data-linha="${linha}"]`).forEach((pixelLinha) => pixelLinha.classList.remove("linha-incorreta"));
        }
    }

    pixel.classList.toggle("pixel-preto", novaCor === "P");
    pixel.classList.toggle("pixel-branco", novaCor === "B");
    pixel.setAttribute("aria-pressed", String(novaCor === "P"));
    pixel.setAttribute(
        "aria-label",
        `Linha ${linha + 1}, coluna ${coluna + 1}: ${novaCor === "P" ? "preto" : "branco"}`
    );
}

function limparGradeFase2() {
    const estado = estadosFase2[indiceExercicioFase2];

    if (estado.concluido) {
        return;
    }

    if (!confirmarApagarRespostas()) return;
    const linhas = estado.grade.length;
    const colunas = estado.grade[0].length;
    estado.grade = criarGradeVazia(linhas, colunas);
    estado.erros = criarMatrizErros(linhas, colunas);
    estado.linhasComErro = [];
    mostrarExercicioFase2(indiceExercicioFase2);
}

function recomecarExercicioFase2() {
    const confirmou = window.confirm(
        "Reiniciar esta tarefa? Todas as respostas serão apagadas e o contador de tentativas voltará a zero."
    );

    if (!confirmou) {
        return;
    }

    estadosFase2[indiceExercicioFase2] = criarEstadoFase2(
        exerciciosFase2[indiceExercicioFase2].sequencias
    );
    mostrarExercicioFase2(indiceExercicioFase2);
}

function voltarFase2() {
    if (indiceExercicioFase2 === 0) {
        mostrarIntroducaoFase2();
        return;
    }

    mostrarExercicioFase2(indiceExercicioFase2 - 1);
}

function verificarFase2() {
    const exercicio = exerciciosFase2[indiceExercicioFase2];
    const estado = estadosFase2[indiceExercicioFase2];

    if (estado.concluido) {
        return;
    }

    if (avisarRespostaVazia(estado)) return;
    const gabarito = converterSequenciasEmGrade(exercicio.sequencias);
    const comparacao = compararLinhasGrade(estado.grade, gabarito);

    estado.tentativas += 1;
    estado.linhasComErro = comparacao.linhasComErro;

    if (comparacao.totalLinhasIncorretas === 0) {
        estado.concluido = true;
        estado.resultado = "acerto";
        mostrarExercicioFase2(indiceExercicioFase2);
        return;
    }

    if (estado.tentativas >= 5) {
        estado.concluido = true;
        estado.resultado = "gabarito";
        mostrarExercicioFase2(indiceExercicioFase2);
        return;
    }

    const itensLinha = document.querySelectorAll("[data-linha-sequencia]");

    for (const item of itensLinha) {
        const linha = Number(item.dataset.linhaSequencia);
        const temErro = estado.linhasComErro[linha];
        item.classList.toggle("linha-incorreta", temErro === true);
        item.classList.toggle("linha-correta", temErro === false);
    }

    document.querySelectorAll("[data-pixel-fase2]").forEach((pixel) => {
        pixel.classList.toggle("linha-incorreta", estado.linhasComErro[Number(pixel.dataset.linha)] === true);
    });

    document.querySelector("#chances-fase2").textContent = textoChances(estado);
    const mensagem = document.querySelector("#mensagem-resultado-fase2");
    mensagem.textContent =
        "Ops, tente novamente! Confira as linhas marcadas.";
    mensagem.className = "mensagem-resultado mensagem-alerta";
}

function avancarFase2() {
    if (indiceExercicioFase2 < exerciciosFase2.length - 1) {
        mostrarExercicioFase2(indiceExercicioFase2 + 1);
        return;
    }

    mostrarIntroducaoFase3();
}

function mostrarConclusaoAtividade() {
    app.innerHTML = `
        <section class="tela-inicial" aria-labelledby="titulo-conclusao">
            <p class="projeto">Fases 1 e 2 concluídas</p>

            <h1 id="titulo-conclusao">Atividade concluída!</h1>

            <p class="apresentacao">
                Você aprendeu a transformar imagens em sequências e também
                a usar sequências para formar imagens.
            </p>

            <button
                id="botao-rever-fase2"
                class="botao-principal"
                type="button"
            >
                Rever tarefas
            </button>
        </section>
    `;

    document
        .querySelector("#botao-rever-fase2")
        .addEventListener("click", () => mostrarExercicioFase2(0));
}
