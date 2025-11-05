document.addEventListener('DOMContentLoaded', () => {
  // Dicionário de autores e imagens
  const authorPics = {
    "Ref": "img/pfp/Ref pic.png",
    "Marianna": "img/pfp/Mari pic.png",
    "Bianca": "img/pfp/Bibi pic.png",
    "Nicolas": "img/pfp/Nick pic.png",
    "Guilherme": "img/pfp/Gui pic.png"
  };

  // Busca o JSON de atualizações
  fetch('updates.json')
    .then(res => res.json())
    .then(updates => {
      const container = document.getElementById('update-list');
      container.innerHTML = ''; // limpa o conteúdo inicial

      updates.forEach(update => {
        const block = document.createElement('div');
        block.classList.add('update-block', 'cool-border');

        // Lista de conteúdo
        const listItems = update.content
          .map(line => `<li>${line}</li>`)
          .join('');

        // Imagem do autor (fallback pra default)
        const authorImg = authorPics[update.author] || "img/pfp/default.png";

        // Anexo opcional (imagem ou gif)
        const attachmentHTML = update.attachment
          ? `
            <div class="attachment">
              <img src="${update.attachment}" alt="Anexo de ${update.title}">
            </div>
          `
          : '';

        // Estrutura do post
        block.innerHTML = `
          <div class="author">
            <p class="name">${update.author}</p>
            <img src="${authorImg}" alt="${update.author} Profile Pic">
          </div>
          <div class="content">
            <p class="title">${update.title}</p>
            <ul class="description">
              ${listItems}
            </ul>
            ${attachmentHTML}
            <p class="date">${update.date}</p>
          </div>
        `;

        container.appendChild(block);
      });
    })
    .catch(err => {
      console.error('Erro ao carregar updates:', err);
      const container = document.getElementById('update-list');
      if (container) {
        container.innerHTML = `<p>Não foi possível carregar as atualizações.</p>`;
      }
    });
});
