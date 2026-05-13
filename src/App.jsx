import { useState } from 'react';

export default function RastreioSaudePrototype() {
  const [formData, setFormData] = useState({
    idade: '',
    genero: '',
    sexualidade: '',
    sexualmenteAtivo: '',
    parceiros: '',
    camisinha: '',
    tabagismo: '',
    historicoCancer: [],
  });

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const generateRecommendations = () => {
    const recs = [];

    const idade = Number(formData.idade);

    if (
      (formData.genero === 'Mulher' || formData.genero === 'Homem trans') &&
      idade >= 40
    ) {
      recs.push({
        title: 'Rastreamento de câncer de mama',
        recommendation:
          'Você está na faixa etária para iniciar acompanhamento com mamografia periódica.'
      });
    }

    if (
      formData.sexualmenteAtivo === 'Sim' &&
      (Number(formData.parceiros) >= 1 || formData.camisinha !== 'Sempre')
    ) {
      recs.push({
        title: 'Testagem para ISTs',
        recommendation:
          'Recomenda-se testagem regular para HIV, sífilis, hepatites virais e outras ISTs.'
      });
    }

    if (
      (formData.genero === 'Mulher' || formData.genero === 'Homem trans') &&
      idade >= 25 &&
      formData.sexualmenteAtivo === 'Sim'
    ) {
      recs.push({
        title: 'Preventivo do colo do útero',
        recommendation:
          'É recomendado realizar colpocitologia oncótica (Papanicolau).'
      });
    }

    if (formData.tabagismo === 'Fuma atualmente') {
      recs.push({
        title: 'Cessação do tabagismo',
        recommendation:
          'O tabagismo aumenta o risco cardiovascular, pulmonar e oncológico. Procure apoio para cessação.'
      });
    }

    if (formData.historicoCancer.includes('Colorretal')) {
      recs.push({
        title: 'Atenção ao câncer colorretal',
        recommendation:
          'Histórico familiar pode indicar necessidade de rastreamento precoce.'
      });
    }

    if (recs.length === 0) {
      recs.push({
        title: 'Prevenção geral',
        recommendation:
          'Mantenha acompanhamento médico regular e vacinação em dia.'
      });
    }

    return recs;
  };

  const recommendations = generateRecommendations();
  

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-6">
        {/* FORMULÁRIO */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-6">
          <h1 className="text-3xl font-bold mb-2">Rastreio Preventivo em Saúde</h1>
          <p className="text-gray-600 mb-6">
            Descubra exames preventivos e orientações de saúde com base nas suas respostas.
          </p>

          <div className="space-y-6">
            {/* Dados básicos */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Dados Básicos</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Nome"
                  className="border rounded-2xl p-3"
                />

                <input
                  type="number"
                  placeholder="Idade"
                  className="border rounded-2xl p-3"
                  value={formData.idade}
                  onChange={(e) => handleChange('idade', e.target.value)}
                />

                <select
                  className="border rounded-2xl p-3"
                  value={formData.genero}
                  onChange={(e) => handleChange('genero', e.target.value)}
                >
                  <option>Sexo/Gênero</option>
                  <option>Homem</option>
                  <option>Mulher</option>
                  <option>Homem trans</option>
                  <option>Mulher trans</option>
                </select>

                <select className="border rounded-2xl p-3">
                  <option>Sexualidade</option>
                  <option>Heterossexual</option>
                  <option>Homossexual MSM</option>
                  <option>Homossexual HSH</option>
                  <option>Bissexual</option>
                </select>
              </div>
            </section>

            {/* Hábitos */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Hábitos de Vida</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <select
                  className="border rounded-2xl p-3"
                  value={formData.tabagismo}
                  onChange={(e) => handleChange('tabagismo', e.target.value)}
                >
                  <option>Tabagismo</option>
                  <option>Não fuma</option>
                  <option>Ex-tabagista</option>
                  <option>Fuma atualmente</option>
                </select>

                <input
                  type="number"
                  placeholder="Quantos cigarros por dia?"
                  className="border rounded-2xl p-3"
                />

                <select className="border rounded-2xl p-3">
                  <option>Etilismo</option>
                  <option>Não bebo</option>
                  <option>Bebo ocasionalmente</option>
                  <option>Bebo frequentemente</option>
                </select>

                <input
                  type="text"
                  placeholder="Frequência e quantidade de bebida"
                  className="border rounded-2xl p-3"
                />
              </div>
            </section>

            {/* Histórico familiar */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Histórico Familiar</h2>
              <p className="text-sm text-gray-500 mb-3">
                Existem casos de câncer em parentes de primeiro grau?
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {['Não', 'Mama', 'Colorretal', 'Útero', 'Estômago', 'Pulmão', 'Outro'].map((item) => (
                  <label
                    key={item}
                    className="border rounded-2xl p-3 flex items-center gap-2"
                  >
                    <input
                      type="checkbox"
                      checked={formData.historicoCancer.includes(item)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          handleChange('historicoCancer', [...formData.historicoCancer, item]);
                        } else {
                          handleChange(
                            'historicoCancer',
                            formData.historicoCancer.filter((c) => c !== item)
                          );
                        }
                      }}
                    />
                    {item}
                  </label>
                ))}
              </div>
            </section>

            {/* Sexualidade */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Saúde Sexual</h2>

              <div className="space-y-4">
                <select
                  className="border rounded-2xl p-3 w-full"
                  value={formData.sexualmenteAtivo}
                  onChange={(e) => handleChange('sexualmenteAtivo', e.target.value)}
                >
                  <option>É sexualmente ativo(a)?</option>
                  <option>Sim</option>
                  <option>Não</option>
                </select>

                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="number"
                    placeholder="Número de parceiros nos últimos 2 anos"
                    className="border rounded-2xl p-3"
                    value={formData.parceiros}
                    onChange={(e) => handleChange('parceiros', e.target.value)}
                  />

                  <select
                    className="border rounded-2xl p-3"
                    value={formData.camisinha}
                    onChange={(e) => handleChange('camisinha', e.target.value)}
                  >
                    <option>Uso de camisinha</option>
                    <option>Sempre</option>
                    <option>Às vezes</option>
                    <option>Nunca</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <select className="border rounded-2xl p-3">
                    <option>Uso de PrEP</option>
                    <option>Sim</option>
                    <option>Não</option>
                    <option>Não sei o que é</option>
                  </select>

                  <select className="border rounded-2xl p-3">
                    <option>Uso de PEP</option>
                    <option>Sim</option>
                    <option>Não</option>
                    <option>Não sei o que é</option>
                  </select>
                </div>

                <div>
                  <p className="font-medium mb-2">Práticas sexuais</p>
                  <div className="flex flex-wrap gap-3">
                    {['Anal', 'Vaginal', 'Oral'].map((item) => (
                      <label
                        key={item}
                        className="border rounded-2xl px-4 py-2 flex items-center gap-2"
                      >
                        <input type="checkbox" />
                        {item}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-medium mb-2">Passado de ISTs</p>
                  <textarea
                    placeholder="Descreva se já teve alguma IST"
                    className="border rounded-2xl p-3 w-full h-24"
                  />
                </div>
              </div>
            </section>

            {/* Contracepção */}
            <section>
              <h2 className="text-xl font-semibold mb-4">Contracepção</h2>

              <div className="grid md:grid-cols-2 gap-4">
                <select className="border rounded-2xl p-3">
                  <option>Usa contraceptivos?</option>
                  <option>Sim</option>
                  <option>Não</option>
                </select>

                <input
                  type="text"
                  placeholder="Quais métodos?"
                  className="border rounded-2xl p-3"
                />

                <select className="border rounded-2xl p-3 md:col-span-2">
                  <option>Tem conhecimento de outros métodos contraceptivos?</option>
                  <option>Sim</option>
                  <option>Não</option>
                  <option>Parcialmente</option>
                </select>
              </div>
            </section>

            <button className="w-full bg-black text-white rounded-2xl py-4 text-lg font-semibold hover:opacity-90 transition">
              Ver minhas recomendações
            </button>
          </div>
        </div>

        {/* RESULTADOS */}
        <div className="bg-white rounded-3xl shadow-lg p-6 h-fit sticky top-6">
          <h2 className="text-2xl font-bold mb-4">Resultados Esperados</h2>

          <div className="space-y-4">
            {recommendations.map((item) => (
              <div key={item.title} className="border rounded-2xl p-4">
                <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                <p className="text-sm text-gray-500 mb-2">{item.criteria}</p>
                <p className="text-sm">{item.recommendation}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t pt-4">
            <h3 className="font-semibold text-lg mb-3">Roda da Prevenção</h3>

            <ul className="space-y-2 text-sm text-gray-700 list-disc pl-5">
              <li>Usar preservativo.</li>
              <li>Vacinar-se contra HAV, HBV e HPV.</li>
              <li>Conhecer o status sorológico das parcerias.</li>
              <li>Realizar testagem regular para HIV e ISTs.</li>
              <li>Tratamento adequado de pessoas vivendo com HIV.</li>
              <li>Realizar preventivo do colo do útero.</li>
              <li>Conhecer métodos contraceptivos.</li>
              <li>Conhecer e acessar PrEP e PEP.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
