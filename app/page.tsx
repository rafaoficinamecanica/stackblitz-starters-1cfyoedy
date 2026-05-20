export default function RAFMecanica() {
  return (
    <main className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* CABEÇALHO */}
        <div className="bg-black text-white p-6">
          <h1 className="text-4xl font-bold text-center">
            RAF MECÂNICA
          </h1>

          <p className="text-center text-blue-400 mt-2 font-semibold">
            MECÂNICA GERAL | SUSPENSÃO | ELÉTRICA
          </p>
        </div>

        {/* TÍTULO */}
        <div className="p-6 border-b">
          <h2 className="text-3xl font-bold text-center">
            ORÇAMENTO DE SERVIÇOS
          </h2>
        </div>

        {/* DADOS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">

          <input
            className="border p-3 rounded-xl"
            placeholder="Cliente"
          />

          <input
            className="border p-3 rounded-xl"
            placeholder="Contato"
          />

          <input
            className="border p-3 rounded-xl"
            placeholder="Veículo"
          />

          <input
            className="border p-3 rounded-xl"
            placeholder="Placa"
          />

        </div>

        {/* TABELA */}
        <div className="p-6 overflow-auto">

          <table className="w-full border">

            <thead className="bg-black text-white">
              <tr>
                <th className="p-3">QTD</th>
                <th className="p-3">DESCRIÇÃO</th>
                <th className="p-3">VLR. UNIT.</th>
                <th className="p-3">TOTAL</th>
              </tr>
            </thead>

            <tbody>

              <tr className="border">
                <td className="p-2">
                  <input className="w-full border p-2 rounded" />
                </td>

                <td className="p-2">
                  <input
                    className="w-full border p-2 rounded"
                    placeholder="Descrição"
                  />
                </td>

                <td className="p-2">
                  <input
                    className="w-full border p-2 rounded"
                    placeholder="R$"
                  />
                </td>

                <td className="p-2">
                  <input
                    className="w-full border p-2 rounded"
                    placeholder="R$"
                  />
                </td>
              </tr>

            </tbody>

          </table>

        </div>

        {/* TOTAL */}
        <div className="p-6 flex justify-end">
          <div className="bg-black text-white p-6 rounded-2xl w-72">

            <p className="text-gray-400">
              TOTAL GERAL
            </p>

            <h3 className="text-4xl font-bold mt-2">
              R$ 0,00
            </h3>

          </div>
        </div>

        {/* RODAPÉ */}
        <div className="bg-gray-900 text-white p-6 text-center text-sm">

          <p>
            Este orçamento tem validade de 30 dias corridos.
          </p>

          <p className="mt-2">
            📍 Travessa Itapecerica, 166, Ipanema - Pontal do Paraná/PR
          </p>

          <p className="mt-2">
            Atendimento sob agendamento
          </p>

          <p className="mt-2">
            Segunda a sábado — 08h às 18h
          </p>

          <p className="mt-2 font-bold text-blue-400">
            📞 (41) 99758-0589
          </p>

        </div>

      </div>
    </main>
  )
}