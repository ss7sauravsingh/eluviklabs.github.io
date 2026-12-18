(() => {
  // Display order follows this list. Leave url empty until the project is live.
  const projects = [
    {
      id: 'pdf-ninja', name: 'PDF Ninjaa', type: 'Web app',
      icon: 'pdf-ninjaa.svg',
      description: 'Merge, split, compress, and convert PDFs in your browser.',
      url: 'https://pdfninjaa.com/', action: 'Open PDF Ninjaa'
    },
    {
      id: 'block-iq-pro', name: 'Block IQ Pro', type: 'Game',
      icon: 'block-iq-pro-icon.png',
      description: 'Clear rows and columns in an 8×8 block puzzle with Beginner, Skilled and Pro modes.',
      url: '', action: 'Get it on Google Play'
    }
  ];

  const cards = document.createDocumentFragment();
  for (const project of projects) {
    const card = document.createElement('article');
    card.className = 'web-app-card';
    card.id = project.id;
    card.setAttribute('aria-labelledby', project.id + '-title');
    const icon = new Image(80, 80);
    icon.src = 'assets/images/projects/' + project.icon;
    icon.alt = '';
    const info = document.createElement('div');
    const type = document.createElement('span');
    type.className = 'kicker';
    type.textContent = project.type;
    const title = document.createElement('h3');
    title.id = project.id + '-title';
    title.textContent = project.name;
    const description = document.createElement('p');
    description.textContent = project.description;
    info.append(type, title, description);
    const live = project.url.startsWith('https://');
    const action = document.createElement(live ? 'a' : 'span');
    action.className = live ? 'button project-action' : 'button launch-status';
    if (live) action.href = project.url;
    action.textContent = live ? project.action : 'Launching soon';
    card.append(icon, info, action);
    cards.append(card);
  }
  document.getElementById('projects').replaceChildren(cards);
})();
