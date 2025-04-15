import React from "react";

export default function FlowTaskLanding() {
  return (
    <main className="font-sans text-gray-800">
      <header className="bg-orange-500 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">FlowTask</h1>
        <nav className="space-x-4">
          <a href="#produto" className="hover:underline">Produto</a>
          <a href="#planos" className="hover:underline">Planos</a>
          <a href="#depoimentos" className="hover:underline">Depoimentos</a>
          <a href="#cadastro" className="hover:underline">Entrar</a>
        </nav>
      </header>

      <section className="bg-orange-50 text-center py-16 px-4">
        <h2 className="text-4xl font-bold mb-4">Organize sua rotina de trabalho sem complicações.</h2>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          O FlowTask ajuda você a manter suas tarefas e projetos sob controle de forma simples e prática.
        </p>
        <a href="#cadastro" className="bg-orange-500 text-white py-3 px-6 rounded-lg text-lg font-medium hover:bg-orange-600 transition">
          Comece grátis agora
        </a>
      </section>

      <section id="produto" className="py-16 px-4 bg-white">
        <h3 className="text-3xl font-bold text-center mb-10">Funcionalidades principais</h3>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            "Criação de tarefas com subtarefas",
            "Delegação com responsáveis e prazos",
            "Visualização em lista ou kanban",
            "Notificações automáticas",
            "Integração com Google Agenda",
            "Relatórios de produtividade (Pro)"
          ].map((item, index) => (
            <div key={index} className="bg-orange-50 p-6 rounded-xl shadow">
              <span className="text-2xl">✅</span>
              <p className="mt-2 font-medium">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="planos" className="py-16 px-4 bg-gray-50">
        <h3 className="text-3xl font-bold text-center mb-10">Escolha o plano ideal para você</h3>
        <div className="overflow-x-auto">
          <table className="table-auto border w-full max-w-5xl mx-auto bg-white shadow rounded-lg">
            <thead className="bg-orange-500 text-white">
              <tr>
                <th className="p-4">Plano</th>
                <th className="p-4">Gratuito</th>
                <th className="p-4">Padrão</th>
                <th className="p-4">Profissional</th>
              </tr>
            </thead>
            <tbody className="text-center">
              <tr><td className="p-4">Valor</td><td>R$0</td><td>R$19/mês</td><td>R$39/mês</td></tr>
              <tr><td className="p-4">Projetos</td><td>1</td><td>3</td><td>Ilimitados</td></tr>
              <tr><td className="p-4">Tarefas</td><td>5/mês</td><td>Ilimitadas</td><td>Ilimitadas</td></tr>
              <tr><td className="p-4">Extras</td><td>Kanban</td><td>Google Agenda</td><td>Relatórios + Suporte</td></tr>
            </tbody>
          </table>
        </div>
        <div className="text-center mt-8">
          <a href="#cadastro" className="bg-orange-500 text-white py-3 px-6 rounded-lg font-medium hover:bg-orange-600 transition">
            Começar agora
          </a>
        </div>
      </section>

      <section id="depoimentos" className="py-16 px-4 bg-white">
        <h3 className="text-3xl font-bold text-center mb-10">Quem usa aprova</h3>
        <div className="max-w-4xl mx-auto space-y-8">
          <blockquote className="bg-gray-100 p-6 rounded-xl">
            <p className="italic">“Antes era um caos. Hoje minha agência funciona como um reloginho.”</p>
            <footer className="mt-2 text-sm text-gray-600">— Marina C.</footer>
          </blockquote>
          <blockquote className="bg-gray-100 p-6 rounded-xl">
            <p className="italic">“Como freelancer, consigo organizar meus projetos e parecer mais profissional.”</p>
            <footer className="mt-2 text-sm text-gray-600">— João M.</footer>
          </blockquote>
        </div>
      </section>

      <section className="py-16 px-4 bg-orange-100">
        <h3 className="text-3xl font-bold text-center mb-6">Feito para:</h3>
        <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto text-center">
          {['Pequenas equipes', 'Freelancers', 'Agências', 'Prestadores de serviço'].map((tipo, index) => (
            <div key={index} className="bg-white p-4 rounded-xl shadow">
              <span className="text-2xl">📌</span>
              <p className="mt-2 font-medium">{tipo}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="cadastro" className="py-16 px-4 bg-white text-center">
        <h3 className="text-3xl font-bold mb-4">Crie sua conta gratuita</h3>
        <p className="mb-6">Experimente o FlowTask por tempo ilimitado no plano gratuito. Sem cartão de crédito.</p>
        <form className="max-w-md mx-auto space-y-4">
          <input type="text" placeholder="Seu nome" className="w-full px-4 py-2 border rounded-lg" />
          <input type="email" placeholder="Seu e-mail" className="w-full px-4 py-2 border rounded-lg" />
          <button type="submit" className="bg-orange-500 text-white py-2 px-6 rounded-lg font-semibold hover:bg-orange-600 transition">
            Criar conta
          </button>
        </form>
      </section>

      <footer className="bg-gray-800 text-gray-300 text-center p-6 text-sm">
        &copy; 2025 FlowTask. Todos os direitos reservados. <br />
        <a href="#" className="underline">Política de privacidade</a> | <a href="#" className="underline">Termos de uso</a>
      </footer>
    </main>
  );
}