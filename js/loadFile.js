const file = './pages/250823.html';

async function loadContent() {
    try {
        const response = await fetch(file);
        const content = await response.text();

        // Pesquisar conteúdo no arquivo
        const str = findText(content, 'ping');
        console.log(str);

    } catch (error) {
        console.error('Erro ao carregar arquivo:', error);
    }
}

function findText(texto, textToSearch) {
    const escapedText = textToSearch.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const regex = new RegExp(`(?:\\S+\\s+){0,5}\\b${escapedText}\\b(?:\\s+\\S+){0,5}`, 'gi');
    const resultado = texto.match(regex);
    return resultado ? resultado[0] : null;
}


loadContent();