import { useState, useEffect } from "react";
import { Button } from '@/components/ui/button.jsx';
import './App.css';

// ======================
// PERGUNTAS DO TESTE
// ======================
const QUESTIONS = [
  {
    id: 1,
    q: "Qual número completa a sequência: 2, 6, 12, 20, ?",
    options: ["26", "30", "28", "24"],
    a: 2,
    explain: "Sequência: 1*2=2, 2*3=6, 3*4=12, 4*5=20, 5*6=30."
  },
  {
    id: 2,
    q: "Se TODOS os blox são zups, e ALGUNS zups são dax, então é verdade que:",
    options: ["Alguns blox são dax", "Todos dax são blox", "Nenhum dax é blox", "Não é possível saber"],
    a: 4,
    explain: "Se todos blox ⟶ zups e alguns zups ⟶ dax, não necessariamente há interseção com blox."
  },
  {
    id: 3,
    q: "Qual figura não pertence ao grupo? (Triângulo, Quadrado, Círculo, Retângulo)",
    options: ["Triângulo", "Quadrado", "Círculo", "Retângulo"],
    a: 3,
    explain: "Círculo não tem lados; os outros são polígonos com lados retos."
  },
  {
    id: 4,
    q: "Marque o anagrama correto de 'AMOR'",
    options: ["ROMA", "MORA", "ARMO", "Todas as anteriores"],
    a: 4,
    explain: "Todas as opções são anagramas válidas de 'AMOR'."
  },
  {
    id: 5,
    q: "Se hoje é quinta-feira, que dia será daqui a 100 dias?",
    options: ["Sexta-feira", "Domingo", "Terça-feira", "Quinta-feira"],
    a: 3,
    explain: "100 mod 7 = 2 -> quinta + 2 dias = sábado."
  },
  {
    id: 6,
    q: "Complete: 1, 1, 2, 3, 5, 8, ?",
    options: ["11", "12", "13", "14"],
    a: 3,
    explain: "Sequência de Fibonacci; próximo é 8+5=13."
  },
  {
    id: 7,
    q: "Qual palavra é o oposto lógico de 'abundância' entre as opções?",
    options: ["Escassez", "Plenitude", "Riqueza", "Sobra"],
    a: 1,
    explain: "Escassez é antônimo direto de abundância."
  },
  {
    id: 8,
    q: "Se o relógio mostra 3:15, qual é o ângulo aproximado entre ponteiros?",
    options: ["7.5°", "0°", "97.5°", "30°"],
    a: 3,
    explain: "Hora=3 -> 90°, minuto 15 -> ponteiro das horas deslocado 7.5°, ângulo = 90+7.5=97.5°."
  },
  {
    id: 9,
    q: "Resolva: (12 ÷ 3) × (2 + 1) = ?",
    options: ["12", "9", "6", "15"],
    a: 1,
    explain: "12/3=4; 2+1=3; 4*3=12."
  },
  {
    id: 10,
    q: "Qual número é o ímpar na lista: 14, 26, 33, 48?",
    options: ["14", "26", "33", "48"],
    a: 3,
    explain: "33 é o único ímpar."
  },
  {
    id: 11,
    q: "Se A > B e B > C, então:",
    options: ["A < C", "A = C", "A > C", "Indefinido"],
    a: 3,
    explain: "Transitividade: A > B > C implica A > C."
  },
  {
    id: 12,
    q: "Escolha a palavra que completa a série: Maçã, Pera, Ban...",
    options: ["ana", "ano", "anoa", "anan"],
    a: 1,
    explain: "Banana = 'Ban' + 'ana' -> opção 'ana'."
  },
  {
    id: 13,
    q: "Qual número falta: 4, 9, 16, 25, ?",
    options: ["30", "36", "49", "35"],
    a: 2,
    explain: "Quadrados perfeitos: 2^2,3^2,4^2,5^2,6^2=36."
  },
  {
    id: 14,
    q: "Se 5 operários constroem 5 paredes em 5 dias, quantos operários fazem 1 parede em 1 dia?",
    options: ["1", "5", "25", "Não é possível"],
    a: 2,
    explain: "1 operário constrói 0.2 parede/dia; para 1 parede em 1 dia precisa de 5 operários."
  },
  {
    id: 15,
    q: "Qual par de palavras tem relação semelhante a: 'Pássaro : Voa' ?",
    options: ["Peixe : Nada", "Cão : Morde", "Gato : Mia", "Todas corretas"],
    a: 4,
    explain: "Todas mostram espécie -> habilidade/ação típica."
  },
  {
    id: 16,
    q: "Complete a analogia: Livro é para Leitura assim como Garfo é para:",
    options: ["Comer", "Cozinhar", "Cortar", "Servir"],
    a: 1,
    explain: "Livro função principal = leitura; garfo = comer."
  },
  {
    id: 17,
    q: "Qual dos seguintes não é múltiplo de 3? 27, 48, 81, 92",
    options: ["27", "48", "81", "92"],
    a: 4,
    explain: "92 soma dígitos 9+2=11, não divisível por 3."
  },
  {
    id: 18,
    q: "Se JOÃO tem 4 letras em comum com MARIA quando escritas em maiúsculas, isso é possível?",
    options: ["Sim", "Não", "Somente se...", "Indefinido"],
    a: 2,
    explain: "JOÃO e MARIA não compartilham 4 letras; resposta 'Não'."
  },
  {
    id: 19,
    q: "Qual a próxima letra na sequência: D, G, J, M, ?",
    options: ["O", "P", "Q", "R"],
    a: 2,
    explain: "Letras com salto de 3: D(+3)=G(+3)=J(+3)=M(+3)=P."
  },
  {
    id: 20,
    q: "Resolva o enigma lógico: Três caixas — uma contém moedas, outra cartas, outra vazia. Todas estão rotuladas incorretamente. Ao abrir uma caixa e ver que contém moedas, qual rótulo estava na caixa originalmente?",
    options: ["Cartas", "Vazia", "Moedas", "Não possível"],
    a: 2,
    explain: "Se todas incorretas, a caixa que você abriu tinha rótulo 'Vazia'."
  },
  {
    id: 21,
    q: "Qual número continua a série: 7, 14, 11, 22, 19, ?",
    options: ["38", "28", "16", "37"],
    a: 1,
    explain: "Padrão: +7, -3, +11, -3, +19 => 19+19=38."
  },
  {
    id: 22,
    q: "Escolha o sinônimo mais próximo de 'astuto'",
    options: ["Ingênuo", "Esperto", "Lento", "Franco"],
    a: 2,
    explain: "Astuto ≈ esperto."
  },
  {
    id: 23,
    q: "Se uma balança equilibrada tem em um prato 3 maçãs e no outro 1 pera + 1 maçã, então 1 pera = ? maçãs",
    options: ["2", "1", "3", "Não é possível"],
    a: 1,
    explain: "3 maçãs = 1 pera + 1 maçã -> 1 pera = 2 maçãs."
  },
  {
    id: 24,
    q: "Qual destes números tem a soma dos dígitos igual a 10?",
    options: ["19", "46", "55", "73"],
    a: 3,
    explain: "5+5=10."
  },
  {
    id: 25,
    q: "Resolva: Se X + 3 = 10, X × 2 = ?",
    options: ["14", "7", "16", "4"],
    a: 1,
    explain: "X=7 -> X×2=14."
  },
  {
    id: 26,
    q: "Qual o próximo símbolo na sequência: ▲, ■, ▲, ■, ?",
    options: ["▲", "■", "●", "◆"],
    a: 1,
    explain: "Alternância -> ▲."
  },
  {
    id: 27,
    q: "Um trem viaja 60 km em 1 hora e 30 minutos. Qual a velocidade média em km/h?",
    options: ["40 km/h", "45 km/h", "50 km/h", "60 km/h"],
    a: 1,
    explain: "1h30m = 1.5h -> 60/1.5=40 km/h."
  },
  {
    id: 28,
    q: "Qual das alternativas é composta apenas por consoantes?",
    options: ["BRT", "AEI", "RST", "OUA"],
    a: 1,
    explain: "B,R,T são consoantes."
  },
  {
    id: 29,
    q: "Se 'CÃO' é para 'AU AU' assim como 'GATO' é para:",
    options: ["MIA", "RUGE", "PIA", "CANTA"],
    a: 1,
    explain: "Som típico: gato mia."
  },
  {
    id: 30,
    q: "Qual número falta: 3, 6, 12, 24, ?",
    options: ["36", "48", "30", "42"],
    a: 2,
    explain: "Multiplica por 2 -> 24*2=48."
  }
];

// ======================
// COMPONENTE PRINCIPAL
// ======================
export default function App() {
  // Estados do teste
  const [gameStage, setGameStage] = useState('start'); // 'start', 'quiz', 'result'
  const [userName, setUserName] = useState('');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));
  const [testCompleted, setTestCompleted] = useState(false);

  // Estados do pagamento
  const [showQR, setShowQR] = useState(false);
  const [isPaid, setIsPaid] = useState(false);
  const [qrData, setQrData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  // ====== Iniciar Jogo ======
  function startGame() {
    if (!userName.trim()) return;

    if (userName.toLowerCase() === 'adminadmin') {
      // Cheat code: preencher tudo corretamente e ir para o final
      const correctAnswers = QUESTIONS.map(q => q.a - 1); // Ajustar índice (1-based para 0-based)
      setAnswers(correctAnswers);
      setTestCompleted(true);
      setGameStage('result');
      setShowQR(true);
    } else {
      setGameStage('quiz');
    }
  }

  // ====== Função para selecionar opção ======
  function selectOption(i) {
    const copy = [...answers];
    copy[index] = i;
    setAnswers(copy);
  }

  // ====== Navegação entre perguntas ======
  function next() {
    if (index < QUESTIONS.length - 1) {
      setIndex(index + 1);
    } else {
      // Última pergunta - ir para pagamento
      setTestCompleted(true);
      setGameStage('result');
      setShowQR(true);
    }
  }

  function prev() {
    if (index > 0) setIndex(index - 1);
  }

  // ====== Cálculo de pontuação ======
  const score = answers.reduce((s, ans, i) => {
    if (ans === null) return s;
    return s + (ans + 1 === QUESTIONS[i].a ? 1 : 0);
  }, 0);

  // ====== Estimativa de QI ======
  function estimateIQ(sc) {
    const pct = (sc / QUESTIONS.length) * 100;
    if (pct >= 90) return 130 + Math.floor((pct - 90) * 2);
    if (pct >= 75) return 120 + Math.floor((pct - 75) / 1.5);
    if (pct >= 50) return 100 + Math.floor((pct - 50) * 0.8);
    if (pct >= 30) return 85 + Math.floor((pct - 30) * 0.75);
    return 70 + Math.floor(pct * 0.5);
  }

  // ====== Função para criar pagamento Pix ======
  const gerarPix = async () => {
    setLoading(true);
    try {
      // Chave PIX estática fornecida pelo usuário (Asaas)
      const staticKey = 'c656233b-722d-43f8-9ad3-e1a2547ae7ea';
      // Gerar imagem base64 do QR Code usando a biblioteca qrcode já presente no projeto
      const qrBase64 = await QRCode.toDataURL(staticKey, {
        errorCorrectionLevel: 'M',
        type: 'image/png',
        width: 300,
        margin: 1,
      });
      const data = {
        id: 'static-pix',
        status: 'pending',
        transaction_amount: 5.0,
        point_of_interaction: {
          qr_code: staticKey,
          qr_code_base64: qrBase64.replace(/^data:image\/png;base64,/, ''),
        },
      };
      console.log('🔔 QR Code estático gerado', data);
      setQrData(data);
    } catch (err) {
      console.error('❌ Erro ao gerar QR estático:', err);
    }
    setLoading(false);
  };

  // ====== Sempre que abrir modal, gerar Pix ======
  useEffect(() => {
    if (showQR && !qrData) gerarPix();
  }, [showQR]);

  // ====== Polling para status de pagamento ======
  useEffect(() => {
    let interval;
    if (!isPaid && qrData?.id) {
      interval = setInterval(async () => {
        try {
          const statusRes = await fetch(`/api/statusPagamento?id=${qrData.id}`);
          const statusData = await statusRes.json();
          if (statusData.status === "approved") {
            setIsPaid(true);
            setShowQR(false);
            clearInterval(interval);
          }
        } catch (err) {
          console.error("Erro ao checar status:", err);
        }
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [qrData, isPaid]);

  // ====== Função para copiar QR Code ======
  const copiarQRCode = async (texto) => {
    if (!texto) {
      console.error("Texto do QR Code não disponível");
      return;
    }
    try {
      await navigator.clipboard.writeText(texto);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    } catch (err) {
      console.error("Erro ao copiar:", err);
    }
  };

  // ====== MODAL QR CODE ======
  const QrCodeModal = () => {
    if (!showQR || isPaid) return null;

    const qrBase64 = qrData?.point_of_interaction?.qr_code_base64;
    const qrText = qrData?.point_of_interaction?.qr_code;

    return (
      <div className="fixed inset-0 backdrop-blur-md bg-black/40 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl text-center">
          <h2 className="text-2xl font-bold mb-6 text-[#1e3a8a]">Finalize o pagamento</h2>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-8">
              <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[#60a5fa] mb-4"></div>
              <p className="text-gray-600">Gerando QR Code...</p>
            </div>
          ) : (
            <>
              {qrBase64 ? (
                <img
                  src={`data:image/png;base64,${qrBase64}`}
                  alt="QR Code Pix"
                  className="mx-auto mb-4 w-56 h-56 border-4 border-[#bfdbfe] rounded-2xl p-2 bg-white"
                />
              ) : (
                <div className="mx-auto mb-4 w-56 h-56 border-4 border-[#bfdbfe] rounded-2xl flex items-center justify-center bg-gray-50">
                  <p className="text-gray-400 text-sm">QR Code não disponível</p>
                </div>
              )}

              <p className="text-gray-700 text-base mb-4">
                Escaneie o QR Code com seu app do banco para liberar o resultado.
              </p>

              <Button
                onClick={() => copiarQRCode(qrText)}
                disabled={!qrText}
                className="w-full mb-3 bg-[#60a5fa] hover:bg-[#3b82f6] text-white py-3 rounded-xl text-base font-semibold"
              >
                {copySuccess ? "✓ Copiado!" : "Copiar código Pix"}
              </Button>

              {qrText && (
                <p className="text-xs text-gray-500 mb-4 font-mono break-all bg-gray-50 p-3 rounded-xl">
                  {qrText.substring(0, 50)}...
                </p>
              )}

              <p className="mt-4 text-sm text-gray-600">
                O resultado será liberado automaticamente após o pagamento.
              </p>

              <button
                onClick={() => setShowQR(false)}
                className="mt-6 text-sm underline text-gray-500 hover:text-gray-700 transition-colors"
              >
                Fechar
              </button>
            </>
          )}
        </div>
      </div>
    );
  };

  // ====== RENDERIZAÇÃO ======
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1e3a8a] via-[#3b82f6] to-[#bfdbfe] flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-4xl">

        {gameStage === 'start' && (
          // ====== TELA INICIAL ======
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center max-w-lg mx-auto">
            <h1 className="text-4xl font-bold text-[#1e3a8a] mb-6">🧠 Teste de QI</h1>
            <p className="text-gray-600 mb-8 text-lg">
              Descubra seu potencial lógico e cognitivo em poucos minutos.
            </p>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Digite seu nome"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && startGame()}
                className="w-full px-6 py-4 rounded-xl border-2 border-gray-200 focus:border-[#3b82f6] focus:outline-none text-lg text-center"
              />

              <Button
                onClick={startGame}
                disabled={!userName.trim()}
                className="w-full py-4 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white text-lg font-bold shadow-lg shadow-blue-200 transition-all transform hover:scale-[1.02]"
              >
                Iniciar Teste 🚀
              </Button>
            </div>

            <p className="mt-6 text-sm text-gray-400">
              30 perguntas • Aprox. 15 minutos
            </p>
          </div>
        )}

        {gameStage === 'quiz' && (
          // ====== TELA DO TESTE ======
          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8">
            <header className="flex items-center justify-between mb-6 pb-4 border-b-2 border-[#bfdbfe]">
              <h1 className="text-2xl md:text-3xl font-bold text-[#1e3a8a]">🧠 Teste de QI</h1>
              <div className="text-sm md:text-base text-gray-600 bg-[#eff6ff] px-4 py-2 rounded-full">
                {answers.filter(a => a !== null).length}/{QUESTIONS.length}
              </div>
            </header>

            <div className="mb-6">
              <div className="text-sm text-gray-500 mb-2">
                Pergunta {index + 1} de {QUESTIONS.length}
              </div>
              <h2 className="text-lg md:text-xl font-semibold text-gray-800">
                {QUESTIONS[index].q}
              </h2>
            </div>

            <div className="grid gap-3 mb-6">
              {QUESTIONS[index].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => selectOption(i)}
                  className={`text-left p-4 rounded-2xl border-2 transition-all duration-200 ${answers[index] === i
                    ? 'border-[#3b82f6] bg-[#dbeafe] shadow-md'
                    : 'border-[#e5e7eb] hover:border-[#93c5fd] hover:shadow-sm'
                    }`}
                >
                  <div className="font-medium text-gray-800">
                    {String.fromCharCode(65 + i)}. {opt}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t-2 border-[#bfdbfe]">
              <Button
                onClick={prev}
                disabled={index === 0}
                variant="outline"
                className="px-6 py-2 rounded-xl border-2 border-[#3b82f6] text-[#3b82f6] hover:bg-[#eff6ff]"
              >
                ← Anterior
              </Button>

              <Button
                onClick={next}
                disabled={answers[index] === null}
                className="px-6 py-2 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white font-semibold"
              >
                {index === QUESTIONS.length - 1 ? 'Finalizar →' : 'Próxima →'}
              </Button>
            </div>

            <details className="mt-6 text-sm text-gray-600 bg-[#f8fafc] p-4 rounded-xl">
              <summary className="cursor-pointer font-semibold text-[#1e3a8a]">
                Instruções e observações
              </summary>
              <ul className="mt-3 space-y-1 text-gray-700">
                <li>• Teste com 30 questões de raciocínio lógico, verbal e numérico.</li>
                <li>• Este teste é apenas indicativo e não substitui uma avaliação profissional.</li>
                <li>• Você pode navegar pelas perguntas antes de finalizar.</li>
              </ul>
            </details>
          </div>
        )}

        {gameStage === 'result' && !isPaid && (
          // ====== TELA DE PAGAMENTO (já mostra QR Code) ======
          <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
            <h2 className="text-3xl font-bold text-[#1e3a8a] mb-4">
              Teste Concluído, {userName}!
            </h2>
            <p className="text-gray-700 text-lg mb-6">
              Para visualizar seu resultado e detalhes das respostas, faça o pagamento de{' '}
              <strong className="text-[#3b82f6]">R$ 5,00</strong> via Pix.
            </p>
            <Button
              onClick={() => setShowQR(true)}
              className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-8 py-3 rounded-xl font-semibold text-lg"
            >
              Pagar e Ver Resultado
            </Button>
          </div>
        )}

        {gameStage === 'result' && isPaid && (
          // ====== TELA DE RESULTADO (após pagamento) ======
          <div className="bg-white rounded-3xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-3xl font-bold text-[#1e3a8a] mb-2">
                Pagamento Confirmado!
              </h2>
              <p className="text-gray-600">Aqui está seu resultado completo, {userName}</p>
            </div>

            <div className="bg-gradient-to-r from-[#dbeafe] to-[#bfdbfe] rounded-2xl p-8 mb-6 text-center">
              <h3 className="text-4xl font-bold text-[#1e3a8a] mb-3">
                Seu QI: {estimateIQ(score)}
              </h3>
              <p className="text-lg text-gray-700 mb-2">
                Pontuação: <strong>{score}</strong> de {QUESTIONS.length} questões corretas
              </p>
              <p className="text-gray-600">
                {score >= 27 && "Excelente! Você está no topo!"}
                {score >= 23 && score < 27 && "Muito bom! Acima da média."}
                {score >= 15 && score < 23 && "Bom desempenho! Na média."}
                {score < 15 && "Continue praticando!"}
              </p>
            </div>

            <div className="text-center mb-6">
              <Button
                onClick={() => setShowDetails(!showDetails)}
                className="bg-[#3b82f6] hover:bg-[#2563eb] text-white px-8 py-3 rounded-xl font-semibold"
              >
                {showDetails ? 'Ocultar Detalhes' : 'Ver Detalhes das Respostas'}
              </Button>
            </div>

            {showDetails && (
              <div className="mt-6 bg-gray-50 rounded-2xl p-6">
                <h3 className="text-xl font-bold text-[#1e3a8a] mb-4">
                  Gabarito e Explicações
                </h3>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {QUESTIONS.map((q, i) => {
                    const userAnswer = answers[i];
                    const isCorrect = userAnswer !== null && userAnswer + 1 === q.a;

                    return (
                      <div
                        key={q.id}
                        className={`p-4 rounded-xl border-2 ${isCorrect
                          ? 'border-green-300 bg-green-50'
                          : 'border-red-300 bg-red-50'
                          }`}
                      >
                        <div className="font-semibold text-gray-800 mb-2">
                          {i + 1}. {q.q}
                        </div>
                        <div className="text-sm space-y-1">
                          <p>
                            <strong>Sua resposta:</strong>{' '}
                            {userAnswer !== null
                              ? `${String.fromCharCode(65 + userAnswer)}. ${q.options[userAnswer]}`
                              : 'Não respondida'}
                            {isCorrect ? ' ✓' : ' ✗'}
                          </p>
                          <p>
                            <strong>Resposta correta:</strong>{' '}
                            {String.fromCharCode(64 + q.a)}. {q.options[q.a - 1]}
                          </p>
                          <p className="text-gray-600 italic">{q.explain}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-8 text-center">
              <Button
                onClick={() => {
                  setTestCompleted(false);
                  setIsPaid(false);
                  setShowQR(false);
                  setQrData(null);
                  setIndex(0);
                  setAnswers(Array(QUESTIONS.length).fill(null));
                  setShowDetails(false);
                  setGameStage('start');
                  setUserName('');
                }}
                variant="outline"
                className="px-6 py-2 rounded-xl border-2 border-[#3b82f6] text-[#3b82f6] hover:bg-[#eff6ff]"
              >
                Refazer Teste
              </Button>
            </div>
          </div>
        )}

        <footer className="mt-6 text-center text-xs text-white/80">
          Nota: Este teste é para entretenimento e autoavaliação. Para diagnóstico formal de QI,
          consulte um profissional qualificado.
        </footer>
      </div>

      <QrCodeModal />
    </div>
  );
}

