// Utility function: truncate a string to a maximum length
function truncateText(str, maxLength = 9) {
  if (!str) return "";
  return str.length > maxLength ? str.slice(0, maxLength) : str;
}


function addFaviconIcon(url, label) {
  let div = document.createElement('div');
  div.className = 'icon';
  div.title = label;

  Object.assign(div.style, {
    backgroundColor: "#405090"
  });

  let img = document.createElement('img');

  // Try multiple standard favicon URLs
  const faviconCandidates = [
    url + '/favicon.ico',
    url + '/favicon.png',
    url + '/apple-touch-icon.png',
    'https://www.google.com/s2/favicons?sz=64&domain=' + new URL(url).hostname // Google service fallback
  ];

  let candidateIndex = 0;
  img.src = faviconCandidates[candidateIndex];

  img.onerror = () => {
    candidateIndex++;
    if (candidateIndex < faviconCandidates.length) {
      img.src = faviconCandidates[candidateIndex];
    } else {
      img.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Placeholder_view_vector.svg/32px-Placeholder_view_vector.svg.png';
    }
    img.style.borderRadius = '0.25rem';
  };

  let text = document.createElement('p');
  text.textContent = truncateText(label);
  text.className = 'text-label';

  div.appendChild(img);
  div.appendChild(text);

  div.onclick = () => window.open(url, '_blank');
  document.getElementById('icon-dock').appendChild(div);
}

// Example usage
addFaviconIcon('https://www.google.com', 'Google');
addFaviconIcon('https://github.com/Vincent8314', 'myGithub');
addFaviconIcon('https://stackoverflow.com', 'StackOverflow');
addFaviconIcon('https://www.devsheets.io', 'DevSheets');
addFaviconIcon('https://ttsreader.com/fr/', 'TxtReader');
addFaviconIcon('https://linguakit.com/en/keyword-extractor', 'linguaKit');
addFaviconIcon('https://www.icloud.com/iclouddrive/', 'icloud');
addFaviconIcon('https://www.boot.dev/', 'bootDev');
addFaviconIcon('https://www.youtube.com/watch?v=GVEJJQUDVz4', 'gitRepo');
addFaviconIcon('https://www.youtube.com/watch?v=wsTv9y931o8', 'flexBox');
addFaviconIcon('https://www.metatft.com/player/euw/Viince777-EUW', 'Meta TFT');
addFaviconIcon('https://www.calculator.net/body-fat-calculator.html?ctype=metric&csex=m&cage=41&cweightlbs=152&cheightfeet=5&cheightinch=10.5&cneckfeet=1&cneckinch=7.5&cwaistfeet=3&cwaistinch=1.5&chipfeet=2&chipinch=10.5&cweightkgs=83&cheightmeter=185&cneckmeter=39&cwaistmeter=89&chipmeter=92&x=Calculate', 'calcutor');
addFaviconIcon('https://www.youtube.com/watch?v=ZOK-DU7vT0A', 'flex 110');
addFaviconIcon('https://www.chartgo.com/template.do', 'chartGo');
addFaviconIcon('https://www.youtube.com/watch?v=Bhj4miRkSOc', 'CSS animation');
addFaviconIcon('https://www.typelit.io/', 'typelit');
addFaviconIcon('https://github.com/nodejs/node/blob/main/lib/internal/modules/cjs/loader.js', 'loader.js');
addFaviconIcon('https://www.pexels.com/', 'pexels');
addFaviconIcon('https://www.remove.bg/fr', 'remove');
addFaviconIcon('https://www.canva.com/', 'canva');
addFaviconIcon('https://platform.openai.com/settings/organization/billing/overview', 'OpenaiAPI');
addFaviconIcon('https://www.youtube.com/watch?v=379ZpcCms3A', 'inlBlock');
addFaviconIcon('https://namechk.com/', 'namechk');
addFaviconIcon('https://www.netlify.com/', 'netlify');
addFaviconIcon('https://codewithmosh.com/', 'codeMosh');
addFaviconIcon('https://www.youtube.com/watch?v=vbx5qk10c3o', 'SW exporter');

addFaviconIcon('https://github.com/codespaces', 'codeSpaces');
addFaviconIcon('https://www.notion.so', 'notion');
addFaviconIcon('https://www.youtube.com/watch?v=YEmdHbQBCSQ', 'CSS Position');
addFaviconIcon('https://www.base64-image.de/', 'base64Img');
addFaviconIcon('https://css-tricks.com/almanac/', 'cssTricks');
addFaviconIcon('https://chatgpt.com/', 'chatgpt');
addFaviconIcon('https://dashboard.emailjs.com/sign-in', 'email.js');
addFaviconIcon('https://simpleicons.org/?utm_source=chatgpt.com', 'icons');
addFaviconIcon('https://htmlcheatsheet.com/css/', 'HtmlCheatSheet');
addFaviconIcon('https://ucrel.lancs.ac.uk/bncfreq/flists.html?utm_source=chatgpt.com', 'WordUse');
addFaviconIcon('https://excalidraw.com/', 'excalidraw');
addFaviconIcon('https://huggingface.co/', 'AImodTools');
addFaviconIcon('https://developer.mozilla.org/fr/docs/Web/CSS/Reference/Properties/grid-row-start', 'grid Mozilla');
addFaviconIcon('https://www.youtube.com/watch?v=EerdGm-ehJQ&t=12974s', 'js.pro.22');
addFaviconIcon('https://markdownsimple.netlify.app/', 'MD-Simple');
addFaviconIcon('', '');
addFaviconIcon('', '');



