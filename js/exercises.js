// Fase 5: transcrição das questões 1 e 2 de 033-2014Ativ2Avaliacao.pdf.
// A questão 3 usa uma grade livre de 10 linhas por 8 colunas, como na folha.
const avaliacaoFase5 = {
    imagemParaCodigo: [
        "PPPPPPPP", "PBBBBBBP", "PBPBBPBP", "PBBPPBBP",
        "PBBBBBBP", "PBPPPPBP", "PBBBBBBP", "BPPPPPPB"
    ],
    codigoParaImagem: [
        "P3 B2 P3", "P2 B4 P2", "P3 B2 P3", "P2 B4 P2",
        "P1 B1 P1 B2 P1 B1 P1", "P3 B2 P3",
        "P2 B1 P2 B1 P2", "P1 B2 P2 B2 P1"
    ],
    linhasDesenhoLivre: 10,
    colunasDesenhoLivre: 8,
    opcoesResolucao: [16, 256, 4096, 32],
    // Questão 5: 10 linhas de 5 pixels, incluindo os brancos e os cinzas.
    imagemContagem: [
        "PBPPP", "PPPBB", "BPPBB", "EEEEE", "EBEEE",
        "CCCCC", "CCCCC", "CCCCC", "LLLLL", "BLLLL"
    ]
};

const exerciciosFase1 = [
    {
        id: 1,
        titulo: "Descubra a sequência",

        grade: [
            "PPPBBPPP",
            "BBPPPPBB",
            "BPPPPPPB",
            "PPPPPPPP",
            "PPBPPBPP",
            "BPPPPPPB",
            "BBPBBPBB",
            "BPPBBPPB"
        ],

        respostas: [
            "P3 B2 P3",
            "B2 P4 B2",
            "B1 P6 B1",
            "P8",
            "P2 B1 P2 B1 P2",
            "B1 P6 B1",
            "B2 P1 B2 P1 B2",
            "B1 P2 B2 P2 B1"
        ]
    }
];

// Fonte: 024-2014Ativ2Tar2Exercicios.pdf.
const exerciciosFase2 = [
    {
        id: 1,
        titulo: "Descubra a primeira imagem",
        sequencias: [
            "B3 P1 B4",
            "B3 P1 B4",
            "B4 P3 B1",
            "B2 P2 B1 P1 B1 P1",
            "B5 P1 B2",
            "P2 B2 P1 B1 P1 B1",
            "P2 B1 P1 B2 P1 B1",
            "B2 P1 B4 P1"
        ]
    },
    {
        id: 2,
        titulo: "Descubra a segunda imagem",
        sequencias: [
            "B8",
            "B8",
            "B8",
            "B1 P1 B6",
            "P2 B4 P1 B1",
            "B2 P4 B2",
            "B2 P4 B2",
            "B2 P1 B2 P1 B2"
        ]
    },
    {
        id: 3,
        titulo: "Descubra a terceira imagem",
        sequencias: [
            "B3 P2 B3",
            "B2 P4 B2",
            "B1 P6 B1",
            "P8",
            "B1 P6 B1",
            "B1 P1 B1 P1 B1 P2 B1",
            "B1 P3 B1 P2 B1",
            "P8"
        ]
    }
];

// Fonte: 027-2014Ativ2Tar3Exercicios.pdf. As grades reproduzem os dois
// desenhos coloridos da folha: um de 8 por 8 e outro de 16 por 16.
const exerciciosFase3 = [
    {
        id: 1,
        titulo: "Descubra o código colorido",
        grade: [
            "ZZMMMMZZ", "AZMBMMBZ", "ZZMMMMZZ", "ZZMMMMZZ",
            "ZZRRRRZZ", "ZMRRRRMZ", "ZZRRRRZZ", "VVPVVPVV"
        ]
    },
    {
        id: 2,
        titulo: "Descubra o segundo código colorido",
        grade: [
            "ZZZZZZZPPZZZZZZZ", "ZZZZZZPAAPZZZZZZ",
            "ZZZZZZPAAPZZZZZZ", "ZZZZZPAAAAPZZZZZ",
            "ZZZZZPAAAAPZZZZZ", "PPPPPPAAAAPPPPPP",
            "ZPAAAAPAAPAAAAPZ", "ZZPAAAPAAPAAAPZZ",
            "ZZZPAAAAAAAAPZZZ", "ZZZZPAAAAAAPZZZZ",
            "ZZZPAAAPPAAAPZZZ", "ZZPAAAPZZPAAAPZZ",
            "ZZPAPPZZZZPPAPZZ", "ZPAPZZZZZZZZPAPZ",
            "ZPPZZZZZZZZZZPPZ", "PZZZZZZZZZZZZZZP"
        ]
    }
];

// Adaptação digital da Tarefa 4: as sequências são geradas a partir dos dois
// desenhos oficiais da Tarefa 3, para realizar o caminho inverso.
const exerciciosFase4 = [
    {
        id: 1,
        titulo: "Monte a primeira imagem colorida",
        sequencias: [
            "Z2 M4 Z2", "A1 Z1 M1 B1 M2 B1 Z1", "Z2 M4 Z2", "Z2 M4 Z2",
            "Z2 R4 Z2", "Z1 M1 R4 M1 Z1", "Z2 R4 Z2", "V2 P1 V2 P1 V2"
        ]
    },
    {
        id: 2,
        titulo: "Monte a segunda imagem colorida",
        sequencias: [
            "Z7 P2 Z7", "Z6 P1 A2 P1 Z6", "Z6 P1 A2 P1 Z6", "Z5 P1 A4 P1 Z5",
            "Z5 P1 A4 P1 Z5", "P6 A4 P6", "Z1 P1 A4 P1 A2 P1 A4 P1 Z1", "Z2 P1 A3 P1 A2 P1 A3 P1 Z2",
            "Z3 P1 A8 P1 Z3", "Z4 P1 A6 P1 Z4", "Z3 P1 A3 P2 A3 P1 Z3", "Z2 P1 A3 P1 Z2 P1 A3 P1 Z2",
            "Z2 P1 A1 P2 Z4 P2 A1 P1 Z2", "Z1 P1 A1 P1 Z8 P1 A1 P1 Z1", "Z1 P2 Z10 P2 Z1", "P1 Z14 P1"
        ]
    }
];
