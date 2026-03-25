// Importa a lista de livros de outro arquivo para ser ordenada
const listaLivros = require('./arrays-aula-2.js');

// Função principal de ordenação (Merge Sort). Ela se chama a si mesma (recursão) para dividir o problema
function mergeSort(array, nivelAninhamento = 0) {

    // Mostra no console em que nível da divisão estamos e como está o array atual
    console.log(`nível de aninhamento: ${nivelAninhamento}`);
    console.log(array);

    // Se o array tiver mais de 1 item, ele ainda pode ser dividido
    if (array.length > 1) {
        // Encontra a posição do meio do array
        const meio = Math.floor(array.length / 2);
        // Chama mergeSort para ordenar a primeira metade (do início ao meio)
        const parte1 = mergeSort(array.slice(0, meio), nivelAninhamento + 1);
        // Chama mergeSort para ordenar a segunda metade (do meio ao fim)
        const parte2 = mergeSort(array.slice(meio, array.length), nivelAninhamento + 1);
        // Depois que as partes voltarem ordenadas, usa a função 'ordena' para mesclá-las
        array = ordena(parte1, parte2);
    }

    // Retorna o array processado (seja uma parte pequena ou o array todo já ordenado)
    return array;
}

// Função auxiliar que recebe duas listas já ordenadas e as junta em uma só
function ordena(parte1, parte2) {
    // Variáveis para controlar qual posição estamos olhando em cada lista
    let posicaoAtualParte1 = 0;
    let posicaoAtualParte2 = 0;
    // Array que vai guardar os itens na ordem correta
    const resultado = [];

    // Enquanto houver itens para comparar nas duas listas...
    while (posicaoAtualParte1 < parte1.length && posicaoAtualParte2 < parte2.length) {
        // Pega o item atual de cada lista
        let produtoAtualParte1 = parte1[posicaoAtualParte1];
        let produtoAtualParte2 = parte2[posicaoAtualParte2];

        // Se o produto da lista 1 for mais barato, ele vai primeiro para o resultado
        if (produtoAtualParte1.preco < produtoAtualParte2.preco) {
            resultado.push(produtoAtualParte1);
            // Avança para o próximo item da lista 1
            posicaoAtualParte1++;
        } else {
            // Caso contrário, o produto da lista 2 vai para o resultado
            resultado.push(produtoAtualParte2);
            // Avança para o próximo item da lista 2
            posicaoAtualParte2++;
        }
    }

    // Quando o while termina, uma das listas acabou.
    // Essa linha concatena (junta) o que sobrou da lista que não acabou no final do resultado.
    return resultado.concat(posicaoAtualParte1 < parte1.length
        ? parte1.slice(posicaoAtualParte1)
        : parte2.slice(posicaoAtualParte2))
}

// Executa a função mergeSort e imprime o resultado final no console
console.log(mergeSort(listaLivros));