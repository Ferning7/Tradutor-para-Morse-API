document.getElementById('btn').addEventListener('click', traduzir);

async function traduzir() {
  const texto = document.getElementById('txtbox').value.trim();
  const resultadoDiv = document.getElementById('resultado');

  if (!texto) {
    resultadoDiv.textContent = "Por favor, insira um texto!";
    return;
  }

  try {
    const response = await fetch('https://api.funtranslations.com/translate/morse.json', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: `text=${encodeURIComponent(texto)}`
    });

    if (!response.ok) {
      throw new Error(`Erro: ${response.status}`);
    }

    const data = await response.json();
    resultadoDiv.textContent = data.contents.translated;
  } catch (error) {
    resultadoDiv.textContent = "Ocorreu um erro. Tente novamente mais tarde.";
    console.error(error);
  }
}
