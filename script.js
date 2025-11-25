document.addEventListener('DOMContentLoaded', () => {
  // Dicionário: autor → foto
  const authorPics = {
    "Ref": "img/pfp/Ref pic.png",
    "Marianna": "img/pfp/Mari pic.png",
    "Bianca": "img/pfp/Bibi pic.png",
    "Nicolas": "img/pfp/Nick pic.png",
    "Guilherme": "img/pfp/Gui pic.png"
  };

  // Tipos de arquivo
  const imageExtensions = [".png", ".jpg", ".jpeg", ".gif", ".webp"];
  const pdfExtensions = [".pdf"];

  const isImageURL = url =>
    imageExtensions.some(ext => url.toLowerCase().endsWith(ext));

  const isPDF = url =>
    pdfExtensions.some(ext => url.toLowerCase().endsWith(ext));

  // Carrega JSON
  fetch('updates.json')
    .then(res => res.json())
    .then(updates => {
      const container = document.getElementById('update-list');
      container.innerHTML = '';

      updates.forEach(update => {
        const block = document.createElement('div');
        block.classList.add('update-block', 'cool-border');

        // Lista de conteúdo
        const listItems = update.content
          .map(line => `<li>${line}</li>`)
          .join('');

        // Foto do autor (com fallback)
        const authorImg = authorPics[update.author] || "img/pfp/default.png";

        // =========================
        // NORMALIZA OS ANEXOS
        // =========================
        let attList = [];

        if (Array.isArray(update.attachments)) {
          attList = update.attachments;
        } else if (update.attachment) {
          attList = [update.attachment];
        }

        // =========================
        // GERA HTML DOS ANEXOS
        // =========================
        let attachmentsHTML = "";

        if (attList.length > 0) {
          attachmentsHTML = `
            <div class="attachments">
              ${attList
                .map(att => {

                  // É imagem?
                  if (isImageURL(att)) {
                    return `
                      <div class="attachment">
                        <img src="${att}" alt="Anexo de ${update.title}">
                      </div>
                    `;
                  }

                  // É PDF?
                  if (isPDF(att)) {
                    return `
                      <div class="attachment">
                        <a class="cool-button-attachment" href="${att}" target="_blank">
                          <i class="nf nf-md-file"></i> Abrir PDF
                        </a>
                      </div>
                    `;
                  }

                  // Fallback: link normal
                  return `
                    <div class="attachment">
                      <a class="cool-button-attachment" href="${att}" target="_blank"><i class="nf nf-md-link"></i>  Abrir link</a>
                    </div>
                  `;
                })
                .join('')}
            </div>
          `;
        }

        // =========================
        // MONTA O BLOCO COMPLETO
        // =========================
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

            ${attachmentsHTML}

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
