export async function buscarCEP(cep) {
  cep = cep.replace(/\D/g, ""); // remove caracteres não numéricos

  if (cep.length !== 8) {
    return null;
  }

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();

    if (data.erro) return null;

    return {
      logradouro: data.logradouro,
      bairro: data.bairro,
      cidade: data.localidade,
      uf: data.uf,
      // Região: opcional → detectada automaticamente
      regiao: getRegiaoByUF(data.uf),
    };
  } catch (error) {
    console.error("Erro ao buscar CEP:", error);
    return null;
  }
}

// Regiões do Brasil por UF
function getRegiaoByUF(uf) {
  const regioes = {
    "Norte": ["AC", "AP", "AM", "PA", "RO", "RR", "TO"],
    "Nordeste": ["AL", "BA", "CE", "MA", "PB", "PE", "PI", "RN", "SE"],
    "Centro-Oeste": ["GO", "MT", "MS", "DF"],
    "Sudeste": ["ES", "MG", "RJ", "SP"],
    "Sul": ["PR", "RS", "SC"]
  };

  return Object.keys(regioes).find(regiao => 
    regioes[regiao].includes(uf)
  );
}