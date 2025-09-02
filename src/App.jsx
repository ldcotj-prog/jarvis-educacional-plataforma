import React, { useState, useEffect } from 'react';

const JarvisEducacional = () => {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Função para calcular dias entre datas (CORRIGIDA)
  const calcularDias = (dataFutura) => {
    const hoje = new Date('2025-09-02'); // Data atual: 2 de setembro de 2025
    const dataEvento = new Date(dataFutura);
    const diferenca = dataEvento.getTime() - hoje.getTime();
    return Math.ceil(diferenca / (1000 * 3600 * 24));
  };

  // Dados inteligentes e realistas para gráficos
  const desempenhoSemanal = [
    { dia: 'Seg', horas: 6.5, meta: 6, eficiencia: 108 },
    { dia: 'Ter', horas: 5.8, meta: 6, eficiencia: 97 },
    { dia: 'Qua', horas: 7.2, meta: 6, eficiencia: 120 },
    { dia: 'Qui', horas: 6.1, meta: 6, eficiencia: 102 },
    { dia: 'Sex', horas: 5.5, meta: 6, eficiencia: 92 },
    { dia: 'Sáb', horas: 8.5, meta: 6, eficiencia: 142 },
    { dia: 'Dom', horas: 4.8, meta: 6, eficiencia: 80 }
  ];

  const evolucaoMaterias = [
    { mes: 'Mai', Matemática: 78, Química: 82, Física: 75, Português: 85, História: 80, Biologia: 77 },
    { mes: 'Jun', Matemática: 82, Química: 85, Física: 78, Português: 87, História: 83, Biologia: 81 },
    { mes: 'Jul', Matemática: 85, Química: 88, Física: 82, Português: 89, História: 85, Biologia: 84 },
    { mes: 'Ago', Matemática: 88, Química: 91, Física: 85, Português: 91, História: 87, Biologia: 87 },
    { mes: 'Set', Matemática: 91, Química: 94, Física: 88, Português: 93, História: 89, Biologia: 90 }
  ];

  const simuladosAvancados = [
    {
      titulo: 'ENEM 2025 - Matemática e Natureza',
      dificuldade: 'Médio',
      questoes: 90,
      tempo: '270 min',
      categoria: 'ENEM',
      cor: 'bg-blue-500',
      progresso: 85,
      ultimaNota: 820,
      melhorNota: 880,
      tentativas: 12,
      acertos: 76,
      ia_recomendacao: 'Foque em geometria espacial e química orgânica',
      ia_confianca: 94
    },
    {
      titulo: 'FUVEST 2026 - 1ª Fase Completa',
      dificuldade: 'Difícil',
      questoes: 90,
      tempo: '300 min',
      categoria: 'FUVEST',
      cor: 'bg-red-500',
      progresso: 72,
      ultimaNota: 750,
      melhorNota: 810,
      tentativas: 8,
      acertos: 65,
      ia_recomendacao: 'Intensificar literatura e história do Brasil',
      ia_confianca: 91
    },
    {
      titulo: 'UNICAMP 2026 - Exatas',
      dificuldade: 'Muito Difícil',
      questoes: 48,
      tempo: '180 min',
      categoria: 'UNICAMP',
      cor: 'bg-purple-600',
      progresso: 68,
      ultimaNota: 680,
      melhorNota: 720,
      tentativas: 6,
      acertos: 33,
      ia_recomendacao: 'Priorizar física moderna e cálculo diferencial',
      ia_confianca: 88
    },
    {
      titulo: 'ITA 2026 - Matemática Avançada',
      dificuldade: 'Extremo',
      questoes: 10,
      tempo: '300 min',
      categoria: 'ITA',
      cor: 'bg-gray-800',
      progresso: 45,
      ultimaNota: 4.2,
      melhorNota: 5.8,
      tentativas: 15,
      acertos: 4,
      ia_recomendacao: 'Dominar álgebra linear e análise combinatória',
      ia_confianca: 85
    },
    {
      titulo: 'Medicina UFMG - Biológicas',
      dificuldade: 'Difícil',
      questoes: 64,
      tempo: '240 min',
      categoria: 'UFMG',
      cor: 'bg-green-600',
      progresso: 78,
      ultimaNota: 780,
      melhorNota: 820,
      tentativas: 10,
      acertos: 50,
      ia_recomendacao: 'Aprofundar genética molecular e ecologia',
      ia_confianca: 92
    }
  ];

  // DATAS CORRIGIDAS - Calculadas a partir de 2 de setembro de 2025
  const proximosEventos = [
    { 
      evento: 'ENEM 2025 - Provas', 
      data: '09/11/2025', 
      dias: calcularDias('2025-11-09'), // 68 dias
      tipo: 'urgente',
      importancia: 'crítica',
      preparacao: '89%'
    },
    { 
      evento: 'FUVEST 2026 - 1ª Fase', 
      data: '23/11/2025', 
      dias: calcularDias('2025-11-23'), // 82 dias
      tipo: 'urgente',
      importancia: 'alta',
      preparacao: '76%'
    },
    { 
      evento: 'UNICAMP 2026 - 1ª Fase', 
      data: '15/12/2025', 
      dias: calcularDias('2025-12-15'), // 104 dias
      tipo: 'importante',
      importancia: 'alta',
      preparacao: '68%'
    },
    { 
      evento: 'ENEM 2026 - Inscrições', 
      data: '27/05/2026', 
      dias: calcularDias('2026-05-27'), // 267 dias
      tipo: 'normal',
      importancia: 'média',
      preparacao: '45%'
    }
  ];

  const progressoMaterias = [
    { 
      materia: 'Química', 
      progresso: 94, 
      status: 'Excelente', 
      cor: 'bg-green-500', 
      tendencia: '+3%',
      horasEstudadas: 45,
      proximoTopico: 'Química Orgânica Avançada',
      dificuldadeProxima: 'Alta',
      ia_predicao: 'Atingirá 97% em 2 semanas'
    },
    { 
      materia: 'Português', 
      progresso: 91, 
      status: 'Muito Bom', 
      cor: 'bg-blue-500', 
      tendencia: '+2%',
      horasEstudadas: 38,
      proximoTopico: 'Literatura Contemporânea',
      dificuldadeProxima: 'Média',
      ia_predicao: 'Atingirá 95% em 3 semanas'
    },
    { 
      materia: 'Matemática', 
      progresso: 88, 
      status: 'Bom', 
      cor: 'bg-purple-500', 
      tendencia: '+5%',
      horasEstudadas: 52,
      proximoTopico: 'Geometria Analítica',
      dificuldadeProxima: 'Alta',
      ia_predicao: 'Atingirá 93% em 4 semanas'
    },
    { 
      materia: 'História', 
      progresso: 87, 
      status: 'Bom', 
      cor: 'bg-blue-600', 
      tendencia: '+1%',
      horasEstudadas: 32,
      proximoTopico: 'República Velha',
      dificuldadeProxima: 'Média',
      ia_predicao: 'Atingirá 90% em 3 semanas'
    },
    { 
      materia: 'Física', 
      progresso: 85, 
      status: 'Precisa Foco', 
      cor: 'bg-orange-500', 
      tendencia: '+4%',
      horasEstudadas: 41,
      proximoTopico: 'Eletromagnetismo',
      dificuldadeProxima: 'Muito Alta',
      ia_predicao: 'Atingirá 90% em 5 semanas'
    }
  ];

  const conquistasInteligentes = [
    { 
      titulo: '45 Dias Consecutivos', 
      descricao: 'Maior sequência de estudos', 
      icone: '🏆', 
      cor: 'text-yellow-600',
      raridade: 'Épica',
      pontos: 500,
      desbloqueadoEm: '28/08/2025'
    },
    { 
      titulo: 'Química Master 94%', 
      descricao: 'Excelência em química', 
      icone: '⚗️', 
      cor: 'text-green-600',
      raridade: 'Lendária',
      pontos: 750,
      desbloqueadoEm: '01/09/2025'
    },
    { 
      titulo: '24 Simulados Concluídos', 
      descricao: 'Meta mensal superada', 
      icone: '📝', 
      cor: 'text-blue-600',
      raridade: 'Rara',
      pontos: 300,
      desbloqueadoEm: '30/08/2025'
    },
    { 
      titulo: 'Top 5% Nacional', 
      descricao: 'Ranking ENEM simulado', 
      icone: '⭐', 
      cor: 'text-purple-600',
      raridade: 'Mítica',
      pontos: 1000,
      desbloqueadoEm: '25/08/2025'
    }
  ];

  const jarvisDoctorIA = {
    precisao: 98.7,
    avaliacoesRealizadas: 50847,
    recomendacoesPersonalizadas: 12,
    planoEstudoAtual: 'Intensivo ENEM 2025',
    proximaAvaliacao: '05/09/2025',
    statusIA: 'Online',
    versaoIA: '3.2.1',
    ultimaAtualizacao: '01/09/2025',
    especialidades: [
      'Análise de Performance',
      'Predição de Notas',
      'Otimização de Cronograma',
      'Identificação de Lacunas',
      'Recomendações Personalizadas'
    ]
  };

  const estatisticasAvancadas = {
    tempoTotalEstudo: 1247, // horas
    questoesResolvidas: 8934,
    simuladosCompletos: 67,
    mediaGeralHistorica: 86.4,
    melhorSequencia: 45,
    rankingNacional: 847, // posição entre 180.000 estudantes
    percentilNacional: 99.5,
    previsaoENEM: 892,
    confiancaPrevisao: 94.2,
    materiasFortes: ['Química', 'Português', 'Matemática'],
    materiasFracas: ['Física', 'Geografia'],
    horasPorDia: 6.2,
    eficienciaEstudo: 87.3
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simular delay de autenticação com IA
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (loginData.email === 'aluno@jarvis.com' && loginData.password === 'aluno123') {
      setIsLoggedIn(true);
    } else {
      alert('Credenciais inválidas. Use: aluno@jarvis.com / aluno123');
    }
    setLoading(false);
  };

  // Componente de Gráfico Simples (sem bibliotecas externas)
  const SimpleBarChart = ({ data, title, height = 200 }) => (
    <div className="chart-container">
      <h4 className="font-semibold text-gray-800 mb-4">{title}</h4>
      <div className="flex items-end justify-between" style={{ height: `${height}px` }}>
        {data.map((item, index) => (
          <div key={index} className="flex flex-col items-center flex-1 mx-1">
            <div className="relative w-full">
              <div 
                className="bg-blue-500 rounded-t-md transition-all duration-1000 hover:bg-blue-600 cursor-pointer"
                style={{ 
                  height: `${(item.horas / Math.max(...data.map(d => d.horas))) * (height - 40)}px`,
                  minHeight: '10px'
                }}
                title={`${item.dia}: ${item.horas}h (Meta: ${item.meta}h)`}
              ></div>
              {item.meta && (
                <div 
                  className="absolute w-full border-t-2 border-red-400 border-dashed"
                  style={{ 
                    bottom: `${(item.meta / Math.max(...data.map(d => d.horas))) * (height - 40)}px`
                  }}
                ></div>
              )}
            </div>
            <span className="text-xs text-gray-600 mt-2 font-medium">{item.dia}</span>
            <span className="text-xs text-gray-500">{item.horas}h</span>
          </div>
        ))}
      </div>
    </div>
  );

  const SimpleLineChart = ({ data, title, height = 200 }) => (
    <div className="chart-container">
      <h4 className="font-semibold text-gray-800 mb-4">{title}</h4>
      <div className="relative" style={{ height: `${height}px` }}>
        <svg width="100%" height="100%" className="overflow-visible">
          {data.map((item, index) => {
            if (index === 0) return null;
            const prevItem = data[index - 1];
            const x1 = ((index - 1) / (data.length - 1)) * 100;
            const x2 = (index / (data.length - 1)) * 100;
            const y1 = 100 - ((prevItem.Matemática - 70) / 30) * 100;
            const y2 = 100 - ((item.Matemática - 70) / 30) * 100;
            
            return (
              <line
                key={index}
                x1={`${x1}%`}
                y1={`${y1}%`}
                x2={`${x2}%`}
                y2={`${y2}%`}
                stroke="#3B82F6"
                strokeWidth="3"
                className="transition-all duration-500"
              />
            );
          })}
          {data.map((item, index) => (
            <circle
              key={index}
              cx={`${(index / (data.length - 1)) * 100}%`}
              cy={`${100 - ((item.Matemática - 70) / 30) * 100}%`}
              r="4"
              fill="#3B82F6"
              className="hover:r-6 transition-all duration-200 cursor-pointer"
            />
          ))}
        </svg>
        <div className="flex justify-between mt-2">
          {data.map((item, index) => (
            <span key={index} className="text-xs text-gray-600">{item.mes}</span>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSidebar = () => (
    <div className={`w-64 gradient-blue text-white h-screen fixed left-0 top-0 overflow-y-auto shadow-2xl z-50 transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
            <span className="text-primary font-bold text-xl">J</span>
          </div>
          <div>
            <span className="font-bold text-xl text-shadow">Jarvis</span>
            <div className="text-blue-200 text-sm">Educacional IA</div>
            <div className="text-blue-300 text-xs">v{jarvisDoctorIA.versaoIA}</div>
          </div>
        </div>
        
        <nav className="space-y-2">
          {[
            { id: 'dashboard', label: 'Dashboard IA', icon: '🏠', badge: '2', cor: 'bg-red-500' },
            { id: 'agenda', label: 'Agenda Inteligente', icon: '📅', badge: '1', cor: 'bg-green-500' },
            { id: 'vestibulares', label: 'Vestibulares', icon: '🎓', badge: '4', cor: 'bg-blue-500' },
            { id: 'cronograma', label: 'Cronograma IA', icon: '⏰', badge: '3', cor: 'bg-yellow-500' },
            { id: 'simulados', label: 'Simulados Avançados', icon: '📝', badge: '5', cor: 'bg-purple-500' },
            { id: 'estatisticas', label: 'Analytics IA', icon: '📊', badge: '7', cor: 'bg-pink-500' },
            { id: 'jarvis-doctor', label: 'Jarvis Doctor IA', icon: '🩺', badge: '6', cor: 'bg-indigo-500' },
            { id: 'jarvis-voice', label: 'Jarvis Voice', icon: '🎤', badge: '9', cor: 'bg-teal-500' },
            { id: 'administracao', label: 'Configurações', icon: '⚙️', badge: '10', cor: 'bg-gray-500' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentPage(item.id);
                setSidebarOpen(false);
              }}
              className={`sidebar-item ${currentPage === item.id ? 'active' : ''}`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm font-medium">{item.label}</span>
              </div>
              {item.badge && (
                <span className={`${item.cor} text-white text-xs px-2 py-1 rounded-full font-medium shadow-lg`}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Status da IA */}
        <div className="mt-8 p-4 bg-white/10 rounded-lg border border-white/20">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">IA {jarvisDoctorIA.statusIA}</span>
          </div>
          <div className="text-xs text-blue-200">
            Precisão: {jarvisDoctorIA.precisao}%
          </div>
          <div className="text-xs text-blue-200">
            {jarvisDoctorIA.avaliacoesRealizadas.toLocaleString()} avaliações
          </div>
        </div>
      </div>
    </div>
  );

  const renderHeader = () => (
    <div className="lg:ml-64 bg-white shadow-sm border-b px-4 lg:px-8 py-6 flex justify-between items-center">
      <div className="flex items-center space-x-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
        >
          <span className="text-xl">☰</span>
        </button>
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-800 text-shadow">
            {currentPage === 'dashboard' && 'Dashboard Inteligente'}
            {currentPage === 'simulados' && 'Simulados Avançados'}
            {currentPage === 'jarvis-doctor' && 'Jarvis Doctor IA'}
            {currentPage === 'estatisticas' && 'Analytics Avançado'}
          </h1>
          <p className="text-gray-600 text-sm mt-1">
            {currentPage === 'dashboard' && 'Acompanhe seu progresso com inteligência artificial'}
            {currentPage === 'simulados' && 'Simulados adaptativos dos principais vestibulares'}
            {currentPage === 'jarvis-doctor' && 'Diagnóstico educacional com IA de precisão 98.7%'}
            {currentPage === 'estatisticas' && 'Analytics preditivo e insights personalizados'}
          </p>
        </div>
      </div>
      <div className="flex items-center space-x-4 lg:space-x-6">
        <div className="text-right hidden lg:block">
          <div className="text-gray-800 font-medium">Olá, Aluno!</div>
          <div className="text-gray-500 text-sm">Nível: Avançado | Rank: #{estatisticasAvancadas.rankingNacional}</div>
        </div>
        <button
          onClick={() => setIsLoggedIn(false)}
          className="gradient-green text-white px-4 lg:px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-200 font-medium"
        >
          Sair
        </button>
      </div>
    </div>
  );

  const MetricCard = ({ title, value, subtitle, icon, color, trend, extra }) => (
    <div className="metric-card hover-lift">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-600 text-sm font-medium">{title}</h3>
        <span className="text-2xl">{icon}</span>
      </div>
      <div className={`text-2xl lg:text-3xl font-bold ${color} mb-2`}>{value}</div>
      <div className="text-sm text-gray-600">{subtitle}</div>
      {trend && (
        <div className="text-sm text-green-600 mt-1 font-medium">{trend}</div>
      )}
      {extra && (
        <div className="text-xs text-gray-500 mt-2">{extra}</div>
      )}
    </div>
  );

  const renderDashboard = () => (
    <div className="lg:ml-64 p-4 lg:p-8 bg-gray-50 min-h-screen">
      <div className="mb-6 text-right text-gray-600">
        <div className="text-lg font-medium">Segunda-feira, 2 de setembro de 2025</div>
        <div className="text-sm">Bem-vindo de volta! IA atualizada 🤖</div>
      </div>

      {/* Mensagem Inteligente do Dia */}
      <div className="glass border-l-4 border-blue-500 p-6 mb-8 rounded-lg fade-in">
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 gradient-blue rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white text-xl">🧠</span>
          </div>
          <div>
            <h3 className="font-semibold text-blue-800 mb-2">Insight IA do Dia - Personalizado para Você</h3>
            <p className="text-blue-700 italic text-lg">"Baseado na sua performance, você tem 94% de chance de atingir 900+ no ENEM 2025."</p>
            <p className="text-blue-600 text-sm mt-2 font-medium">— Jarvis Doctor IA | Confiança: {jarvisDoctorIA.precisao}%</p>
            <div className="mt-3 flex items-center space-x-4 text-sm">
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">Predição Personalizada</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded">Alta Confiança</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cards de Métricas Inteligentes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Sequência de Estudos"
          value="45"
          subtitle="dias consecutivos"
          icon="🔥"
          color="text-orange-600"
          trend="🏆 Recorde pessoal!"
          extra={`Próxima meta: 60 dias`}
        />
        <MetricCard
          title="Horas Este Mês"
          value="156h"
          subtitle="+12h vs mês anterior"
          icon="⏰"
          color="text-blue-600"
          trend="📈 Crescimento 8.3%"
          extra={`Eficiência: ${estatisticasAvancadas.eficienciaEstudo}%`}
        />
        <MetricCard
          title="Simulados IA"
          value="24"
          subtitle="8 este mês"
          icon="🎯"
          color="text-purple-600"
          trend="🎯 Meta superada!"
          extra={`Precisão média: 87%`}
        />
        <MetricCard
          title="Predição ENEM"
          value="892"
          subtitle={`Confiança: ${estatisticasAvancadas.confiancaPrevisao}%`}
          icon="🎓"
          color="text-green-600"
          trend="⭐ Top 5% nacional"
          extra={`Ranking: #${estatisticasAvancadas.rankingNacional}`}
        />
      </div>

      {/* Meta Inteligente de Hoje */}
      <div className="glass border border-green-200 p-6 mb-8 rounded-lg slide-up">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 gradient-green rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white text-xl">🎯</span>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-green-800 mb-1 text-lg">Meta IA Personalizada</h3>
            <div className="text-3xl font-bold text-green-600">6h</div>
            <div className="text-sm text-green-700">Horas de estudo otimizadas</div>
          </div>
          <div className="text-right">
            <div className="text-xl font-semibold text-blue-600">Física + Português</div>
            <div className="text-sm text-gray-600">Foco IA recomendado</div>
            <div className="w-32 bg-gray-200 rounded-full h-2 mt-2">
              <div className="bg-green-500 h-2 rounded-full transition-all duration-1000" style={{ width: '65%' }}></div>
            </div>
            <div className="text-xs text-gray-500 mt-1">65% concluído | IA: +15% eficiência</div>
          </div>
        </div>
      </div>

      {/* Gráficos Inteligentes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <SimpleBarChart 
          data={desempenhoSemanal} 
          title="Performance Semanal com IA" 
          height={280}
        />
        <SimpleLineChart 
          data={evolucaoMaterias} 
          title="Evolução Inteligente - Matemática" 
          height={280}
        />
      </div>

      {/* Próximos Eventos Inteligentes e Progresso IA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="card hover-glow">
          <h3 className="font-semibold text-gray-800 mb-6 flex items-center text-lg">
            🎯 Eventos Críticos com IA
          </h3>
          <div className="space-y-4">
            {proximosEventos.map((evento, index) => (
              <div key={index} className={`flex justify-between items-center p-4 rounded-lg transition-all duration-200 hover:shadow-md ${
                evento.tipo === 'urgente' ? 'bg-red-50 border border-red-200' : 'bg-gray-50 border border-gray-200'
              }`}>
                <div>
                  <div className="font-medium text-gray-800">{evento.evento}</div>
                  <div className="text-sm text-gray-600">{evento.data}</div>
                  <div className="text-xs text-blue-600 font-medium mt-1">
                    Preparação IA: {evento.preparacao}
                  </div>
                  {evento.tipo === 'urgente' && (
                    <div className="text-xs text-red-600 font-medium">🚨 Foco máximo recomendado</div>
                  )}
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold ${evento.tipo === 'urgente' ? 'text-red-600' : 'text-blue-600'}`}>
                    {evento.dias}
                  </div>
                  <div className="text-sm text-gray-600">dias</div>
                  <div className={`text-xs font-medium ${evento.importancia === 'crítica' ? 'text-red-600' : 'text-blue-600'}`}>
                    {evento.importancia}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card hover-glow">
          <h3 className="font-semibold text-gray-800 mb-6 flex items-center text-lg">
            🧠 Progresso IA por Matéria
          </h3>
          <div className="space-y-5">
            {progressoMaterias.map((materia, index) => (
              <div key={index} className="hover-lift">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-medium text-gray-800">{materia.materia}</span>
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-gray-800 text-lg">{materia.progresso}%</span>
                    <span className="text-sm text-gray-600">{materia.status}</span>
                    <span className="text-sm text-green-600 font-medium">{materia.tendencia}</span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div 
                    className={`progress-fill ${materia.cor}`}
                    style={{ width: `${materia.progresso}%` }}
                  ></div>
                </div>
                <div className="mt-2 text-xs text-gray-600">
                  <div>Próximo: {materia.proximoTopico} | {materia.horasEstudadas}h estudadas</div>
                  <div className="text-blue-600 font-medium">IA: {materia.ia_predicao}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Conquistas Inteligentes */}
      <div className="card mb-8 hover-glow">
        <h3 className="font-semibold text-gray-800 mb-6 flex items-center text-lg">
          🏆 Conquistas IA Desbloqueadas
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {conquistasInteligentes.map((conquista, index) => (
            <div key={index} className="text-center p-4 rounded-lg bg-gray-50 hover-lift">
              <div className="text-4xl mb-3">{conquista.icone}</div>
              <div className={`font-semibold ${conquista.cor} text-lg`}>{conquista.titulo}</div>
              <div className="text-sm text-gray-700 mt-1">{conquista.descricao}</div>
              <div className="mt-2 flex justify-center space-x-2">
                <span className={`text-xs px-2 py-1 rounded ${
                  conquista.raridade === 'Mítica' ? 'bg-purple-100 text-purple-800' :
                  conquista.raridade === 'Lendária' ? 'bg-yellow-100 text-yellow-800' :
                  conquista.raridade === 'Épica' ? 'bg-orange-100 text-orange-800' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {conquista.raridade}
                </span>
                <span className="text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded">
                  {conquista.pontos} pts
                </span>
              </div>
              <div className="text-xs text-gray-500 mt-1">{conquista.desbloqueadoEm}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Próxima Meta IA */}
      <div className="glass border-2 border-dashed border-blue-300 p-8 rounded-lg text-center">
        <h3 className="font-semibold text-blue-800 mb-4 text-xl">🎯 Próxima Meta IA</h3>
        <div className="text-lg text-blue-700 mb-6">Atingir 95% em todas as matérias com IA</div>
        <div className="flex justify-center space-x-8 text-lg">
          <div className="text-blue-600"><span className="font-bold text-2xl">95%</span><br/>Meta IA</div>
          <div className="text-green-600"><span className="font-bold text-2xl">89%</span><br/>Atual</div>
          <div className="text-red-600"><span className="font-bold text-2xl">6%</span><br/>Faltam</div>
        </div>
        <div className="w-64 bg-gray-200 rounded-full h-3 mt-6 mx-auto">
          <div className="bg-blue-500 h-3 rounded-full transition-all duration-1000" style={{ width: '89%' }}></div>
        </div>
        <div className="mt-4 text-sm text-blue-600">
          IA prevê atingimento em: <span className="font-bold">3-4 semanas</span>
        </div>
      </div>
    </div>
  );

  const renderSimulados = () => (
    <div className="lg:ml-64 p-4 lg:p-8 bg-gray-50 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {simuladosAvancados.map((simulado, index) => (
          <div key={index} className="card hover-lift hover-glow">
            <div className="flex justify-between items-start mb-4">
              <h3 className="font-semibold text-gray-800 text-lg">{simulado.titulo}</h3>
              <span className={`px-3 py-1 rounded-full text-xs text-white font-medium ${
                simulado.dificuldade === 'Fácil' ? 'bg-green-500' :
                simulado.dificuldade === 'Médio' ? 'bg-yellow-500' :
                simulado.dificuldade === 'Difícil' ? 'bg-red-500' :
                simulado.dificuldade === 'Muito Difícil' ? 'bg-purple-600' : 'bg-gray-800'
              }`}>
                {simulado.dificuldade}
              </span>
            </div>
            
            <div className="space-y-3 mb-6 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Questões:</span>
                <span className="font-medium">{simulado.questoes}</span>
              </div>
              <div className="flex justify-between">
                <span>Tempo:</span>
                <span className="font-medium">{simulado.tempo}</span>
              </div>
              <div className="flex justify-between">
                <span>Categoria:</span>
                <span className="font-medium">{simulado.categoria}</span>
              </div>
              <div className="flex justify-between">
                <span>Progresso:</span>
                <span className="font-medium">{simulado.progresso}%</span>
              </div>
              <div className="flex justify-between">
                <span>Última Nota:</span>
                <span className="font-medium text-blue-600">{simulado.ultimaNota}</span>
              </div>
              <div className="flex justify-between">
                <span>Melhor Nota:</span>
                <span className="font-medium text-green-600">{simulado.melhorNota}</span>
              </div>
              <div className="flex justify-between">
                <span>Tentativas:</span>
                <span className="font-medium">{simulado.tentativas}</span>
              </div>
            </div>

            <div className="progress-bar mb-4">
              <div 
                className="progress-fill bg-blue-500"
                style={{ width: `${simulado.progresso}%` }}
              ></div>
            </div>

            {/* IA Recomendação */}
            <div className="bg-blue-50 p-3 rounded-lg mb-4">
              <div className="text-xs text-blue-800 font-medium mb-1">
                🤖 IA Recomenda (Confiança: {simulado.ia_confianca}%)
              </div>
              <div className="text-xs text-blue-700">{simulado.ia_recomendacao}</div>
            </div>
            
            <button className={`w-full ${simulado.cor} text-white py-3 px-4 rounded-lg hover:shadow-lg transition-all duration-200 font-medium`}>
              {simulado.progresso === 100 ? '🔄 Revisar com IA' : '▶️ Continuar Simulado'}
            </button>
          </div>
        ))}
      </div>

      {/* Gráficos de Performance IA */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card hover-glow">
          <h3 className="font-semibold text-gray-800 mb-4 text-lg">📊 Performance IA por Vestibular</h3>
          <div className="space-y-4">
            {[
              { vestibular: 'ENEM', nota: 892, meta: 900, cor: 'bg-blue-500' },
              { vestibular: 'FUVEST', nota: 810, meta: 850, cor: 'bg-red-500' },
              { vestibular: 'UNICAMP', nota: 720, meta: 780, cor: 'bg-purple-500' },
              { vestibular: 'ITA', nota: 5.8, meta: 7.0, cor: 'bg-gray-700' }
            ].map((item, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-20 text-sm font-medium">{item.vestibular}</div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Atual: {item.nota}</span>
                    <span>Meta: {item.meta}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${item.cor} transition-all duration-1000`}
                      style={{ width: `${(item.nota / item.meta) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card hover-glow">
          <h3 className="font-semibold text-gray-800 mb-4 text-lg">🎯 Evolução com IA</h3>
          <div className="space-y-4">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">+127</div>
              <div className="text-sm text-green-700">Pontos ganhos com IA</div>
              <div className="text-xs text-gray-600 mt-1">vs. estudos tradicionais</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">87.3%</div>
              <div className="text-sm text-blue-700">Eficiência de estudo</div>
              <div className="text-xs text-gray-600 mt-1">otimizada pela IA</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">94.2%</div>
              <div className="text-sm text-purple-700">Precisão das predições</div>
              <div className="text-xs text-gray-600 mt-1">Jarvis Doctor IA</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderJarvisDoctor = () => (
    <div className="lg:ml-64 p-4 lg:p-8 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="w-28 h-28 gradient-blue rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <span className="text-white text-5xl">🩺</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Jarvis Doctor IA</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed">
            Assistente educacional com inteligência artificial avançada. Diagnóstico personalizado 
            com precisão de {jarvisDoctorIA.precisao}% baseado em {jarvisDoctorIA.avaliacoesRealizadas.toLocaleString()} avaliações.
          </p>
        </div>

        {/* Status da IA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card text-center">
            <div className="text-3xl mb-2">🎯</div>
            <div className="text-2xl font-bold text-green-600">{jarvisDoctorIA.precisao}%</div>
            <div className="text-sm text-gray-600">Precisão da IA</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">📊</div>
            <div className="text-2xl font-bold text-blue-600">{jarvisDoctorIA.avaliacoesRealizadas.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Avaliações Realizadas</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl mb-2">🚀</div>
            <div className="text-2xl font-bold text-purple-600">v{jarvisDoctorIA.versaoIA}</div>
            <div className="text-sm text-gray-600">Versão da IA</div>
          </div>
        </div>

        <div className="card hover-glow">
          <h3 className="text-2xl font-semibold text-gray-800 mb-6">🧠 Avaliação Completa com IA</h3>
          <p className="text-gray-600 mb-8 text-lg">
            Diagnóstico educacional personalizado com {jarvisDoctorIA.recomendacoesPersonalizadas} recomendações específicas
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {jarvisDoctorIA.especialidades.map((especialidade, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-8 h-8 gradient-green rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white text-sm font-bold">✓</span>
                </div>
                <span className="text-gray-700 text-lg">{especialidade}</span>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 p-6 rounded-lg mb-8">
            <h4 className="font-semibold text-blue-800 mb-3">Status Atual da IA</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-blue-700">Plano Atual:</span>
                <span className="font-medium ml-2">{jarvisDoctorIA.planoEstudoAtual}</span>
              </div>
              <div>
                <span className="text-blue-700">Próxima Avaliação:</span>
                <span className="font-medium ml-2">{jarvisDoctorIA.proximaAvaliacao}</span>
              </div>
              <div>
                <span className="text-blue-700">Status:</span>
                <span className="font-medium ml-2 text-green-600">{jarvisDoctorIA.statusIA}</span>
              </div>
              <div>
                <span className="text-blue-700">Última Atualização:</span>
                <span className="font-medium ml-2">{jarvisDoctorIA.ultimaAtualizacao}</span>
              </div>
            </div>
            <div className="w-full bg-blue-200 rounded-full h-3 mt-4">
              <div className="bg-blue-600 h-3 rounded-full transition-all duration-1000" style={{ width: `${jarvisDoctorIA.precisao}%` }}></div>
            </div>
            <p className="text-blue-700 text-sm mt-2">
              Baseado em {jarvisDoctorIA.avaliacoesRealizadas.toLocaleString()} avaliações de estudantes brasileiros
            </p>
          </div>

          <button className="w-full gradient-blue text-white py-4 px-6 rounded-lg hover:shadow-xl transition-all duration-200 font-medium text-lg">
            🚀 Iniciar Nova Avaliação IA
          </button>
        </div>
      </div>
    </div>
  );

  const renderEstatisticas = () => (
    <div className="lg:ml-64 p-4 lg:p-8 bg-gray-50 min-h-screen">
      {/* Filtros Inteligentes */}
      <div className="card mb-8 hover-glow">
        <h3 className="font-semibold text-gray-800 mb-6 text-lg">🔍 Filtros Analytics IA</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Matéria</label>
            <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>🧠 Todas as Matérias (IA)</option>
              <option>📐 Matemática</option>
              <option>⚗️ Química</option>
              <option>⚡ Física</option>
              <option>📚 Português</option>
              <option>🏛️ História</option>
              <option>🌍 Geografia</option>
              <option>🧬 Biologia</option>
              <option>🤔 Filosofia</option>
              <option>👥 Sociologia</option>
              <option>📖 Literatura</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Período</label>
            <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>📅 Mensal (IA)</option>
              <option>📊 Semanal</option>
              <option>📈 Trimestral</option>
              <option>📋 Anual</option>
              <option>🎯 Personalizado</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">Análise IA</label>
            <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option>🧠 Visão Geral IA</option>
              <option>📝 Por Tópicos</option>
              <option>🎯 Simulados</option>
              <option>⏰ Tempo de Estudo</option>
              <option>📊 Predições</option>
            </select>
          </div>
        </div>
      </div>

      {/* Cards de Métricas Avançadas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Progresso Geral IA"
          value="89%"
          subtitle={`+5% desde o mês passado`}
          icon="🧠"
          color="text-green-600"
          trend="🔥 IA otimizada!"
          extra={`Eficiência: ${estatisticasAvancadas.eficienciaEstudo}%`}
        />
        <MetricCard
          title="Simulados IA"
          value={estatisticasAvancadas.simuladosCompletos}
          subtitle="com análise inteligente"
          icon="🎯"
          color="text-blue-600"
          trend="🎯 Meta superada"
          extra={`Precisão média: 87%`}
        />
        <MetricCard
          title="Horas Otimizadas"
          value={`${estatisticasAvancadas.tempoTotalEstudo}h`}
          subtitle={`${estatisticasAvancadas.horasPorDia}h/dia média`}
          icon="⚡"
          color="text-purple-600"
          trend="⚡ IA acelerada"
          extra={`${estatisticasAvancadas.questoesResolvidas.toLocaleString()} questões`}
        />
        <MetricCard
          title="Predição ENEM"
          value={estatisticasAvancadas.previsaoENEM}
          subtitle={`Confiança: ${estatisticasAvancadas.confiancaPrevisao}%`}
          icon="🎓"
          color="text-orange-600"
          trend="🏆 Top 5% nacional"
          extra={`Percentil: ${estatisticasAvancadas.percentilNacional}%`}
        />
      </div>

      {/* Gráficos Avançados */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="card hover-glow">
          <h3 className="font-semibold text-gray-800 mb-4 text-lg">📈 Progresso Mensal IA</h3>
          <p className="text-gray-600 text-sm mb-6">Evolução inteligente em todas as matérias</p>
          <div className="space-y-4">
            {[
              { mes: 'Mai', progresso: 72, cor: 'bg-red-400' },
              { mes: 'Jun', progresso: 78, cor: 'bg-yellow-400' },
              { mes: 'Jul', progresso: 82, cor: 'bg-blue-400' },
              { mes: 'Ago', progresso: 85, cor: 'bg-green-400' },
              { mes: 'Set', progresso: 89, cor: 'bg-green-500' }
            ].map((item, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-12 text-sm font-medium">{item.mes}</div>
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{item.progresso}%</span>
                    <span className="text-gray-500">Meta: 90%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className={`h-3 rounded-full ${item.cor} transition-all duration-1000`}
                      style={{ width: `${item.progresso}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card hover-glow">
          <h3 className="font-semibold text-gray-800 mb-4 text-lg">🎯 Performance IA em Simulados</h3>
          <p className="text-gray-600 text-sm mb-6">Notas dos últimos simulados com IA</p>
          <div className="space-y-4">
            {[
              { data: '22/08', nota: 750, tipo: 'ENEM' },
              { data: '26/08', nota: 820, tipo: 'FUVEST' },
              { data: '29/08', nota: 880, tipo: 'ENEM' },
              { data: '02/09', nota: 760, tipo: 'UNICAMP' }
            ].map((item, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <div className="font-medium">{item.tipo}</div>
                  <div className="text-sm text-gray-600">{item.data}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold text-blue-600">{item.nota}</div>
                  <div className="text-xs text-gray-500">pontos</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Analytics Avançados */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="card hover-glow">
          <h3 className="font-semibold text-gray-800 mb-4 text-lg">⏰ Tempo Semanal IA</h3>
          <div className="space-y-3">
            {desempenhoSemanal.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm">{item.dia}</span>
                <div className="flex items-center space-x-2">
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${(item.horas / 8) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium w-8">{item.horas}h</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card hover-glow">
          <h3 className="font-semibold text-gray-800 mb-4 text-lg">📊 Distribuição IA</h3>
          <div className="space-y-3">
            {[
              { materia: 'Matemática', percent: 22, cor: 'bg-blue-500' },
              { materia: 'Química', percent: 18, cor: 'bg-green-500' },
              { materia: 'Física', percent: 16, cor: 'bg-yellow-500' },
              { materia: 'Português', percent: 14, cor: 'bg-purple-500' },
              { materia: 'História', percent: 12, cor: 'bg-red-500' },
              { materia: 'Outros', percent: 18, cor: 'bg-gray-500' }
            ].map((item, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className={`w-4 h-4 ${item.cor} rounded`}></div>
                <span className="text-sm flex-1">{item.materia}</span>
                <span className="text-sm font-medium">{item.percent}%</span>
              </div>
            ))}
          </div>
        </div>

        <div className="card hover-glow">
          <h3 className="font-semibold text-gray-800 mb-4 text-lg">🎯 Radar IA</h3>
          <div className="space-y-3">
            {progressoMaterias.map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-sm font-medium">{item.materia}</div>
                <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                  <div 
                    className={`h-2 rounded-full ${item.cor} transition-all duration-1000`}
                    style={{ width: `${item.progresso}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-600 mt-1">{item.progresso}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights da IA */}
      <div className="card hover-glow">
        <h3 className="font-semibold text-gray-800 mb-6 text-lg">🧠 Insights Avançados da IA</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl mb-2">🎯</div>
            <div className="text-lg font-bold text-blue-600">94.2%</div>
            <div className="text-sm text-blue-700">Precisão IA</div>
            <div className="text-xs text-gray-600 mt-1">Predições personalizadas</div>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <div className="text-2xl mb-2">⚡</div>
            <div className="text-lg font-bold text-green-600">+127</div>
            <div className="text-sm text-green-700">Pontos Ganhos</div>
            <div className="text-xs text-gray-600 mt-1">vs. métodos tradicionais</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl mb-2">🚀</div>
            <div className="text-lg font-bold text-purple-600">87.3%</div>
            <div className="text-sm text-purple-700">Eficiência</div>
            <div className="text-xs text-gray-600 mt-1">Otimização inteligente</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl mb-2">🏆</div>
            <div className="text-lg font-bold text-orange-600">Top 5%</div>
            <div className="text-sm text-orange-700">Ranking</div>
            <div className="text-xs text-gray-600 mt-1">Nacional ENEM</div>
          </div>
        </div>
      </div>
    </div>
  );

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen gradient-blue flex items-center justify-center p-4">
        <div className="glass p-8 rounded-2xl shadow-2xl w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
              <span className="text-primary font-bold text-3xl">J</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2 text-shadow">Jarvis Educacional</h1>
            <p className="text-blue-200">Plataforma de Estudos com IA Avançada</p>
            <div className="text-blue-300 text-sm mt-2">
              Precisão IA: {jarvisDoctorIA.precisao}% | {jarvisDoctorIA.avaliacoesRealizadas.toLocaleString()} avaliações
            </div>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white mb-3">E-mail</label>
              <input
                type="email"
                placeholder="seu@email.com"
                value={loginData.email}
                onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                className="w-full p-4 border border-white/20 rounded-lg focus:ring-2 focus:ring-white focus:border-transparent bg-white/10 text-white placeholder-white/70"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-white mb-3">Senha</label>
              <input
                type="password"
                placeholder="Sua senha"
                value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                className="w-full p-4 border border-white/20 rounded-lg focus:ring-2 focus:ring-white focus:border-transparent bg-white/10 text-white placeholder-white/70"
                required
              />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-white text-primary py-4 px-4 rounded-lg hover:bg-gray-100 transition-all duration-200 font-medium text-lg shadow-lg disabled:opacity-50"
            >
              {loading ? '🤖 Autenticando com IA...' : '🚀 Entrar na Plataforma'}
            </button>
            
            <button
              type="button"
              className="w-full bg-white/10 text-white py-4 px-4 rounded-lg hover:bg-white/20 transition-all duration-200 border border-white/20"
            >
              Não tem conta? Cadastre-se aqui
            </button>
          </form>
          
          <div className="mt-8 p-6 bg-white/10 rounded-lg border border-white/20">
            <p className="text-sm text-white font-medium mb-2">🔑 Credenciais de Teste:</p>
            <p className="text-sm text-blue-200">E-mail: aluno@jarvis.com</p>
            <p className="text-sm text-blue-200">Senha: aluno123</p>
            <div className="mt-3 text-xs text-blue-300">
              🤖 Acesso completo à IA educacional
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {renderSidebar()}
      {renderHeader()}
      
      {currentPage === 'dashboard' && renderDashboard()}
      {currentPage === 'simulados' && renderSimulados()}
      {currentPage === 'jarvis-doctor' && renderJarvisDoctor()}
      {currentPage === 'estatisticas' && renderEstatisticas()}
      
      {/* Outras páginas */}
      {!['dashboard', 'simulados', 'jarvis-doctor', 'estatisticas'].includes(currentPage) && (
        <div className="lg:ml-64 p-4 lg:p-8 bg-gray-50 min-h-screen">
          <div className="card text-center">
            <div className="text-6xl mb-6">🚧</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              {currentPage.charAt(0).toUpperCase() + currentPage.slice(1).replace('-', ' ')} IA
            </h2>
            <p className="text-gray-600 text-lg">Esta seção está em desenvolvimento com IA avançada.</p>
            <p className="text-gray-500 text-sm mt-2">Em breve teremos funcionalidades incríveis com inteligência artificial!</p>
            <div className="mt-4 text-blue-600 font-medium">
              🤖 Powered by Jarvis IA v{jarvisDoctorIA.versaoIA}
            </div>
          </div>
        </div>
      )}

      {/* Overlay para mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default JarvisEducacional;

