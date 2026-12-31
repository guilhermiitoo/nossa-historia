// =====================================================================
//  NOSSA HISTÓRIA · arquivo de configuração
//  É SÓ AQUI que você mexe. Troque textos, fotos, perguntas e a música.
//
//  Regrinhas para não quebrar nada:
//   1. Todo texto fica entre aspas: "assim".
//   2. Cada item da lista termina com vírgula.
//   3. As fotos ficam na pasta "fotos", com o nome igual ao que está aqui.
//   4. Para tirar uma foto, apague a linha dela inteira, de { até },
//   5. Para colocar mais uma foto, copie uma linha { foto: ... } e troque.
// =====================================================================

window.HISTORIA = {

  // Música de fundo (arquivo .mp3 dentro da pasta "musica").
  // Se não quiser música, deixe assim: musica: "",
  musica: "musica/nossa-musica.mp3",

  // Quanto tempo cada foto fica na tela, em segundos.
  segundosPorFoto: 7,

  // Legenda da música, que aparece no topo da tela enquanto ela toca.
  // Escute a música, anote o minuto em que cada frase começa e escreva aqui.
  // Formato: { tempo: "minuto:segundo", texto: "a frase" },
  // Exemplo (apague estas duas linhas de exemplo e coloque as suas):
  //   { tempo: "0:15", texto: "primeira frase aqui" },
  //   { tempo: "0:21", texto: "segunda frase aqui" },
  // Se a lista ficar vazia, a legenda não aparece.
  letra: [
  ],

  // Primeira tela, antes de ela tocar em "Começar".
  abertura: {
    titulo: "Robertinha,",
    texto: "essa é a nossa história. Aumenta o som, toca no botão e vai deslizando para cima.",
    botao: "Começar"
  },

  capitulos: [

    // ---------------------------------------------------------------
    {
      titulo: "Desde nenéns",
      subtitulo: "Bem pequenininhos",
      fotos: [
        { foto: "fotos/01-bebe.jpg",  texto: "Olha a gente aí: ainda nenéns e já juntinhos." },
        { foto: "fotos/02-bebe.jpg",  texto: "A vida já estava avisando: esses dois aí ainda vão dar o que falar." }
      ]
    },

    // ---------------------------------------------------------------
    {
      titulo: "A Robertinha",
      subtitulo: "Antes do namoro",
      pergunta: {
        texto: "Antes de a gente namorar, eu te chamava de…",
        opcoes: ["Robertinha", "Senhora Roberta", "Ei, você aí"],
        certa: 1,            // número da opção certa, contando a partir de 1
        acertou: "Robertinha! Do jeitinho que eu falava.",
        errou: "Senhora Roberta?! Nem sua avó te chama assim. Tenta de novo."
      },
      fotos: [
        { foto: "fotos/03-antes-do-namoro.jpg", texto: "A Robertinha antes de mim: tão tristinha, tão sem rumo… a vida dela era basicamente esperar eu aparecer. Ainda bem que eu apareci." }
      ]
    },

    // ---------------------------------------------------------------
    {
      titulo: "O primeiro beijo",
      subtitulo: "Na sua casa",
      destaque: true,         // efeito especial de coraçõezinhos
      pergunta: {
        texto: "Qual foi a data do nosso primeiro beijo?",
        opcoes: ["14/02", "17/04", "12/06"],
        certa: 2,
        acertou: "17/04! Justamente o dia desta próxima foto.",
        errou: "Errou! Essa data não tem nada de especial… só a certa."
      },
      fotos: [
        { foto: "fotos/04-primeiro-beijo.jpg", texto: "Eu fui na sua casa buscar um livro e, sem assunto, a gente falou de Enem. Logo depois dessa foto veio o nosso primeiro beijo." }
      ]
    },

    // ---------------------------------------------------------------
    {
      titulo: "Nós dois",
      subtitulo: "2021",
      pergunta: {
        texto: "Qual foi o livro que eu peguei emprestado de você e nunca li?",
        opcoes: ["Dom Casmurro", "Um homem de giz", "O Pequeno Príncipe"],
        certa: 2,
        acertou: "Um homem de giz! Prometo que em 2027 eu leio. Talvez.",
        errou: "Esse eu nem conheço. O que eu peguei e nunca li foi outro…"
      },
      fotos: [
        { foto: "fotos/05-namoro.jpg", texto: "Um mês de namoro, no dia que você foi na casa do meu pai. Aqui a gente nem ligava direito um pro outro kkkkkk" },
        // "galeria" = várias fotos e vídeos passando sozinhos na mesma tela.
        // Para colocar mais, é só adicionar o nome do arquivo na lista.
        { galeria: ["fotos/namoro-01.jpg", "fotos/namoro-03.jpg", "fotos/namoro-05.jpg", "fotos/namoro-07.jpg", "fotos/namoro-09.jpg"],
          texto: "Bolo e muito beijo na bochecha. A gente foi virando casa um do outro." },
        { galeria: ["fotos/namoro-02.jpg", "fotos/namoro-04.jpg", "fotos/namoro-06.jpg", "fotos/namoro-08.jpg"],
          texto: "Até treino virou programa de casal. Com você, qualquer lugar fica bom." },
        { galeria: ["fotos/namoro-casinha.jpg", "fotos/casinha-08.jpg", "fotos/casinha-07.jpg", "fotos/casinha-03.jpg", "fotos/casinha-04.jpg",
                    "fotos/casinha-06.jpg", "fotos/casinha-02.jpg", "fotos/casinha-01.jpg", "fotos/casinha-05.jpg"],
          texto: "E a gente foi montando a nossa casinha aos poucos. Primeiro móvel? Um ar-condicionado, claro (Manaus, né). Depois veio panela, geladeira, muito parafuso e muito amor." }
      ]
    },

    // ---------------------------------------------------------------
    {
      titulo: "O pedido",
      subtitulo: "Noivos",
      fotos: [
        { foto: "fotos/07-noivado.jpg", texto: "Um dia eu te pedi para ser para sempre." },
        { foto: "fotos/08-noivado.jpg", texto: "E você disse sim. Até hoje eu não sei como eu dei tanta sorte." },
        { foto: "fotos/noivado-curso.jpg", texto: "Depois veio o curso de noivos, e até certificado a gente ganhou. Prontos para o próximo capítulo." },
        { foto: "fotos/noivado-carro.jpg", texto: "Já morando juntos, veio o nosso carro. Teve direito até a laço." }
      ]
    },

    // ---------------------------------------------------------------
    {
      titulo: "Para sempre",
      subtitulo: "Casados",
      pergunta: {
        texto: "E hoje, como é que eu te chamo?",
        opcoes: ["Vida", "Mozinho", "Bae", "Todas as anteriores"],
        certa: 4,
        acertou: "Todas, e ainda vão aparecer outros.",
        errou: "Quase! Mas não é só um, né…"
      },
      fotos: [
        { galeria: ["fotos/casamento-01.jpg", "fotos/casamento-06.jpg", "fotos/casamento-02.jpg", "fotos/casamento-03.jpg", "fotos/casamento-04.jpg", "fotos/casamento-05.jpg"],
          texto: "E a Robertinha virou minha esposa. Minha vida, meu mozinho, minha bae. Meu lugar favorito no mundo." },
        { galeria: ["fotos/luademel-01.jpg", "fotos/luademel-02.jpg", "fotos/luademel-08.jpg", "fotos/luademel-03.jpg", "fotos/luademel-04.jpg",
                    "fotos/luademel-05.jpg", "fotos/luademel-06.jpg", "fotos/luademel-07.jpg"],
          texto: "Lua de mel: café da manhã sem pressa, passeio de vestido florido, selfie no espelho e o terço sempre junto. Só nós dois." }
      ]
    },

    // ---------------------------------------------------------------
    {
      titulo: "Ana Catarina",
      subtitulo: "Está chegando",
      batimento: true,        // coraçãozinho batendo na tela
      pergunta: {
        texto: "Quem está chegando para bagunçar a nossa casa?",
        opcoes: ["Ana Catarina", "Ana Catarina", "Ana Catarina"],
        certa: 1,
        todasCertas: true,    // aqui não tem como errar
        acertou: "Não tinha como errar essa.",
        errou: ""
      },
      fotos: [
        { foto: "fotos/11-gravidez.jpg", texto: "E agora tem um coraçãozinho a mais batendo aqui em casa." },
        { foto: "fotos/11b-gravidez.jpg", texto: "E no dia de descobrir o sexo: é menina! A gente gritou tanto que os vizinhos devem ter descoberto junto." },
        { foto: "fotos/12-gravidez.jpg", texto: "Ana Catarina, a nossa próxima foto vai ter três." }
      ]
    }

  ],

  // Tela final, depois da última foto.
  final: {
    titulo: "Feliz 2027, minha vida",
    recado: [
      "Obrigado por tudo isso. Por viver comigo e me fazer companhia todos esses anos, por me fazer feliz e pela nossa filha.",
      "Esse ano que chega vai ser o mais especial de todos: o primeiro ano da nossa família de três.",
      "Eu te amo, Robertinha. Ontem, hoje e em todos os capítulos que ainda vamos escrever."
    ],
    assinatura: "Seu Guilherme",
    botaoDeNovo: "Ver de novo"
  },

  // Mensagens do placar das perguntas (aparecem no final).
  placar: {
    todas: "Acertou tudo de primeira. Sabe tudo da gente!",
    quase: "Quase tudo! Vou fingir que não vi os erros.",
    poucas: "Hmm… vou ter que te contar a nossa história de novo."
  }
};
