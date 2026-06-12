// ============================================================
//  EDITE AQUI — esta é a "nossa história".
//  As fotos ficam em src/assets/ (nome = data da foto).
//  A música vai em public/audio/nossa-musica.mp3
// ============================================================
import foto01mar2025 from '../assets/01-03-2025.jpeg'
import foto15mar2025 from '../assets/15-3-2025.jpeg'
import foto20jul2025 from '../assets/20-07-2025.jpeg'
import foto19out2025 from '../assets/19-10-2025.jpeg'
import foto15nov2025 from '../assets/15-11-2025.jpeg'
import foto01jan2026 from '../assets/01-01-2026.jpeg'
import foto17jan2026 from '../assets/17-01-2026.jpeg'
import nossaMusica from '../assets/ultimo-romance.mp3'
import fotoEgito from '../assets/egito.jpeg'
import fotoResumo from '../assets/resumo.jpeg'

export const story = {
  // Nomes do casal
  you: 'Keven',
  partner: 'Emanuelle',
  year: 2026,

  // Data em que o relacionamento começou (AAAA-MM-DD)
  startDate: '2025-03-01',

  // Nossa música (o arquivo fica em src/assets/, importado lá em cima)
  song: {
    title: 'Último Romance',
    artist: 'Los Hermanos',
    file: nossaMusica,
    cover: '', // opcional: importe uma imagem como as fotos acima
  },

  // A primeira foto de vocês
  firstPhoto: {
    src: foto01mar2025,
    caption: 'O dia em que tudo começou',
    date: '1º de março de 2025',
  },

  // Linha do tempo de fotos (passa como um filminho) — edite as legendas!
  photos: [
    { src: foto15mar2025, label: '15 mar 2025', caption: 'Nossos primeiros dias' },
    { src: foto20jul2025, label: '20 jul 2025', caption: 'Um dia pra guardar' },
    { src: foto19out2025, label: '19 out 2025', caption: 'Cada vez mais nós' },
    { src: foto15nov2025, label: '15 nov 2025', caption: 'Do nosso jeito' },
    { src: foto01jan2026, label: '1 jan 2026', caption: 'Começando o ano juntos' },
    { src: foto17jan2026, label: '17 jan 2026', caption: 'E só melhora' },
  ],

  // Quiz do casal — o tempo para até ela responder cada pergunta.
  // `answer` é o índice da opção correta (0 = primeira).
  quiz: [
    {
      question: 'Onde a gente se encontrou pela primeira vez?',
      options: ['Ovibe 🎶', 'Na rua 🚶', 'Nos meus sonhos ✨'],
      answer: 2,
    },
    {
      question: 'Qual foi o nosso primeiro filme juntos?',
      options: ['Questão de Tempo ⏳', 'Como Eu Era Antes de Você', 'A Culpa é das Estrelas'],
      answer: 0,
    },
    {
      question: 'Quem disse “eu te amo” primeiro?',
      options: ['O Keven 😎', 'Eu, óbvio 🥰', 'Foi ao mesmo tempo 💞'],
      answer: 0,
    },
  ],

  // Uma foto que ainda vamos tirar (o futuro de vocês).
  futurePhoto: {
    src: fotoEgito,
    caption: 'nós dois no Egito',
    dream: 'as pirâmides, o deserto, e a gente lá — me espera que esse dia chega',
  },

  // Motivos pra te amar
  reasons: [
    'Porque você me faz querer ser melhor',
    'Seu abraço que arruma tudo',
    'Do jeito que você ri das minhas piadas ruins',
    'Por você ser meu lugar favorito',
  ],

  // Foto do card final (sessão de resumo)
  summaryPhoto: fotoResumo,

  // Declaração final
  finalMessage:
    'Obrigado por cada dia ao seu lado. Você é o melhor capítulo da minha vida — e mal posso esperar pelos próximos. Feliz Dia dos Namorados.',
}
