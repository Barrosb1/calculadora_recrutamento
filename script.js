// Ponto de corte para aprovação (mantido em 100)
const NOTA_MINIMA = 100; 

/**
 * Função auxiliar para formatar a data como DD/MM/AAAA.
 * @param {Date} date O objeto Date a ser formatado.
 * @returns {string} A data formatada.
 */
function formatarData(date) {
    const dia = String(date.getDate()).padStart(2, '0');
    const mes = String(date.getMonth() + 1).padStart(2, '0'); // Mês é zero-based
    const ano = date.getFullYear();
    return `${dia}/${mes}/${ano}`;
}

/**
 * Calcula a pontuação total do formulário e atualiza os campos de resultado.
 */
function calcularResultado() {
    const form = document.getElementById('formulario-recrutamento');
    let pontuacaoTotal = 0;

    // 1. Calcular a pontuação dos grupos de Radio Buttons
    const respostasMarcadas = form.querySelectorAll('input[type="radio"]:checked');

    respostasMarcadas.forEach(radio => {
        const pontos = parseInt(radio.value) || 0;
        pontuacaoTotal += pontos;
    });

    // 2. Definir o status e a cor de destaque
    const isAprovado = pontuacaoTotal >= NOTA_MINIMA;
    const statusTexto = isAprovado ? 'Aprovado' : 'Reprovado';
    const statusClasse = isAprovado ? 'aprovado' : 'reprovado';
    
    // 3. Atualizar os campos de resultado na interface
    
    // Nota Principal
    const notaPontosInput = document.getElementById('nota-pontos');
    notaPontosInput.value = pontuacaoTotal;

    // Status Principal
    const statusInput = document.getElementById('status');
    statusInput.value = statusTexto;
    statusInput.classList.remove('aprovado', 'reprovado');
    statusInput.classList.add(statusClasse);

    // Status Final (na seção de RESULTADO)
    const statusFinalInput = document.getElementById('status-final');
    statusFinalInput.value = statusTexto;
    statusFinalInput.classList.remove('aprovado', 'reprovado');
    statusFinalInput.classList.add(statusClasse);
}

/**
 * Limpa todos os campos do formulário e reseta os resultados.
 */
function limparFormulario() {
    document.getElementById('formulario-recrutamento').reset();
    
    // Reseta campos de resultado
    document.getElementById('nota-pontos').value = 0;
    
    const statusInput = document.getElementById('status');
    statusInput.value = 'Aguardando';
    statusInput.classList.remove('aprovado', 'reprovado');

    const statusFinalInput = document.getElementById('status-final');
    statusFinalInput.value = 'Aguardando';
    statusFinalInput.classList.remove('aprovado', 'reprovado');
    
    // Recalcula para garantir que tudo foi limpo
    calcularResultado(); 
}

/**
 * Copia o resultado formatado para a área de transferência.
 */
function copiarResultado() {
    const nome = document.getElementById('nome-candidato').value;
    const passaporte = document.getElementById('passaporte-candidato').value;
    const data = document.getElementById('data-recrutamento').value;
    const status = document.getElementById('status-final').value;
    const recrutador = document.getElementById('recrutador').value;
    const nota = document.getElementById('nota-pontos').value;

    const textoCopiado = `
--- RELATÓRIO DE RECRUTAMENTO ---
Nome e Apelido: ${nome}
Passaporte: ${passaporte}
Data: ${data}
Nota Total: ${nota} Pontos
Status: ${status}
Recrutador(a): ${recrutador}
----------------------------------
    `;

    // Tenta copiar para a área de transferência
    navigator.clipboard.writeText(textoCopiado.trim())
        .then(() => {
            alert('Resultado copiado para a área de transferência!');
        })
        .catch(err => {
            console.error('Erro ao copiar: ', err);
            alert('Erro ao copiar. O resultado será exibido no console.');
        });
}

// Inicializa ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    // 1. Define a data atual
    document.getElementById('data-recrutamento').value = formatarData(new Date());

    // 2. Realiza o cálculo inicial para preencher os campos com os valores default
    calcularResultado();
});