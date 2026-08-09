
const getBtn = document.querySelector('#get-quotes-btn');
const container = document.querySelector('#quote-container');

function getQuotes() {

  container.innerHTML = '';

  
  fetch('https://dummyjson.com/quotes')
    .then(response => response.json())
    .then(data => {
    
      data.quotes.forEach(item => {
    
        const card = document.createElement('div');
        card.classList.add('card');

        const quotePara = document.createElement('p');
        quotePara.classList.add('quote-text');
        quotePara.textContent = `"${item.quote}"`;

        const authorPara = document.createElement('p');
        authorPara.classList.add('author-text');
        authorPara.textContent = `Author: ${item.author}`;

        card.appendChild(quotePara);
        card.appendChild(authorPara);

    
        container.appendChild(card);
      });
    })
    .catch(error => console.error('Error:', error));
}

function clearQuotes() {
  container.innerHTML = '';
}

getBtn.addEventListener('click', getQuotes);
clearBtn.addEventListener('click', clearQuotes);