window.PORTFOLIO_PROJECTS = [
  {
    id: 'infratools-suite', title: 'InfraTools — Suíte Operacional de Telecom (OTDR + OZmap + IA)', category: 'telecom', type: 'Aplicação Operacional', status: 'Demo online', year: '2026',
    summary: 'Plataforma web integrada em produção para operações de provedores ISP: localização de rompimentos/atenuações via OTDR + OZmap, viabilidade FTTH, inspeções de POPs, inventário de ativos críticos, frota, ETL NetBox e assistente de IA.',
    challenge: 'Unificar rotinas críticas de engenharia e campo antes dispersas em planilhas e sistemas isolados, reduzindo o tempo de diagnóstico em rompimentos de fibra (MTTR), acelerando consultas de viabilidade e garantindo governança auditável de ativos.',
    approach: [
      'Localizador OTDR multi-fabricante (.SOR e PDFs VIAVI, Yokogawa, EXFO, 1625 nm) com extração automática de circuito/DIO/porta e rastreamento ao vivo no OZmap seguindo fusões e curvas reais da rede com mapa de atenuações.',
      'Módulo de Viabilidade FTTH por coordenadas/endereço com busca de CTOs livres e compartilhamento em 1 clique para Telegram, Google Maps e Waze.',
      'Gestão completa de Inspeções de POPs, Dashboard de Ativos Críticos, Controle de Frota e ETL automatizado para NetBox com perfis RBAC (Operação × Gestão).',
      'Assistente de suporte com IA (Cloudflare Workers AI + KV) com aprendizado contínuo pela gestão, arquitetura sem credenciais no frontend e mais de 110 testes automatizados.'
    ],
    delivery: 'Demonstração interativa pública 100% sanitizada no GitHub Pages (perfis Gestor e Técnico) e repositório documentado no GitHub.',
    note: 'A versão pública utiliza dados fictícios e sanitizados, sem expor credenciais, URLs ou informações reais da operação.',
    tags: ['JavaScript', 'Cloudflare Workers', 'OZmap API', 'NetBox', 'OTDR', 'Leaflet', 'Workers AI'],
    links: [
      { label: 'Testar demo interativa', url: 'https://mateuscdev.github.io/infratools-demo/' },
      { label: 'Ver repositório', url: 'https://github.com/MateusCDev/infratools-demo' }
    ],
    visual: 'inspection'
  },
  {
    id: 'dashboard-telecom', title: 'Infraestrutura & Operações de Telecom', category: 'bi', type: 'Business Intelligence', status: 'Publicado', year: '2026',
    summary: 'Painel operacional em Looker Studio para consolidar reparos, pendências, ampliações e produtividade em redes de telecomunicações.',
    challenge: 'Reunir indicadores técnicos que estavam distribuídos em acompanhamentos operacionais e dar contexto para priorização de atividades.',
    approach: ['Organização de quatro visões: reparos, atividades, pendências e ampliações.', 'Criação de indicadores e filtros temporais para comparar regiões, tipos de atendimento e evolução mensal.', 'Tratamento visual e anonimização dos dados de demonstração, preservando o contexto operacional.'],
    delivery: 'Dashboard interativo público acompanhado de imagens das páginas e documentação técnica no GitHub.',
    note: 'A demonstração usa dados anonimizados; não expõe informações individuais de clientes ou infraestrutura interna.',
    tags: ['Looker Studio','KPIs','Telecom','DataViz'],
    links: [{label:'Abrir dashboard',url:'https://datastudio.google.com/u/0/reporting/e73db293-7323-451a-913a-ffdbba79512b/page/vJY7F'}, {label:'Documentação e capturas',url:'https://github.com/MateusCDev/telecom-infrastructure-dashboard'}],
    image:'https://raw.githubusercontent.com/MateusCDev/telecom-infrastructure-dashboard/master/relatorio-reparos.png', visual:'dashboard'
  },
  {
    id: 'conectividade-bahia', title: 'Conectividade Digital na Bahia', category: 'analise', type: 'Análise de Dados', status: 'Artigo publicado', year: '2025',
    summary: 'Investigação da cobertura 4G/5G, concentração de mercado (HHI) e relação com o PIB municipal usando dados públicos da Anatel e do IBGE.',
    challenge: 'Transformar indicadores dispersos de conectividade em uma leitura regional sobre acesso digital e competição entre municípios baianos.',
    approach: ['Importação de bases públicas e integração por identificadores municipais.', 'Limpeza, recorte da Bahia e análise da evolução de cobertura e de concentração de mercado.', 'Visualizações temporais, ranking municipal, dispersão entre PIB e cobertura e interpretação dos indicadores.'],
    delivery: 'Estudo publicado no Medium com explicações metodológicas e código de referência em Google Colab.',
    note: 'A relação entre PIB e cobertura é avaliada de forma exploratória.',
    tags: ['Python','Pandas','Plotly','Anatel','IBGE'],
    links: [{label:'Ler artigo no Medium',url:'https://medium.com/@mateus.cesararaujo/conectividade-digital-na-bahia-an%C3%A1lise-da-cobertura-4g-5g-e-competitividade-91b558b51c18'}, {label:'Notebook no Colab',url:'https://colab.research.google.com/drive/1-Ke0m_hDQ5ESxKMfShpLCDEw2YsLSuUB?usp=sharing'}], visual:'bahia'
  },
  {
    id: 'anatel-engenharia', title: 'Pipeline de Conectividade — Bahia', category: 'engenharia', type: 'Engenharia de Dados', status: 'Em desenvolvimento', year: '2026',
    summary: 'Evolução do estudo da Anatel para um projeto de dados reprodutível: ingestão, transformação, validações e camada analítica para visualização.',
    challenge: 'Sair de uma análise pontual em notebook para uma arquitetura organizada, rastreável e reexecutável.',
    approach: ['Planejamento do fluxo com Python, SQL e DuckDB para dados públicos municipais.', 'Definição de verificações de qualidade e consistência entre fontes e períodos.', 'Previsão de camada de consumo em Looker Studio voltada à comparação entre municípios.'],
    delivery: 'Repositório público inicial com documentação e notebook de fundamentos; evolução do pipeline em andamento.',
    note: 'A implantação das validações e o painel no Looker Studio fazem parte das próximas etapas.',
    tags: ['Python','SQL','DuckDB','Qualidade de Dados'],
    links: [{label:'Acompanhar no GitHub',url:'https://github.com/MateusCDev/anatel-conectividade-bahia'}], visual:'pipeline'
  },
  {
    id: 'fibra-import', title: 'Fibra Import — KML/KMZ para OZmap', category: 'telecom', type: 'Ferramenta Web', status: 'Demo online', year: '2026',
    summary: 'Aplicação web que lê redes em KML/KMZ, permite revisar elementos geográficos e gera arquivos CSV para importação manual no OZmap.',
    challenge: 'Reduzir trabalho manual na preparação de elementos de rede mapeados em ferramentas geográficas.',
    approach: ['Leitura local de arquivos KML/KMZ, classificação e revisão de elementos no navegador.', 'Visualização geográfica por mapas, conferência de geometria e exportação de CSVs por categoria.', 'Validação de nomes, coordenadas e limites de processamento antes da exportação.'],
    delivery: 'Aplicação estática utilizável no GitHub Pages, com projeto demonstrativo e documentação de escopo.',
    note: 'A importação final no OZmap é manual. O README registra que a validação em uma instância real ainda não foi concluída.',
    tags: ['JavaScript','Leaflet','KML/KMZ','OZmap'],
    links: [{label:'Experimentar aplicação',url:'https://mateuscdev.github.io/fibra-import/'}, {label:'Ver repositório',url:'https://github.com/MateusCDev/fibra-import'}], visual:'map'
  },
  {
    id: 'churn-telecom', title: 'Análise de Churn em Telecom', category: 'analise', type: 'BI & Retenção', status: 'Estudo publicado', year: '2025',
    summary: 'Estudo de cancelamentos com base sintética de clientes, modelada em PostgreSQL e explorada visualmente no Power BI.',
    challenge: 'Identificar padrões associados ao cancelamento de serviços em um cenário fictício de telecomunicações.',
    approach: ['Construção de um cenário de dados sintéticos para representar clientes e cancelamentos.', 'Organização relacional em PostgreSQL.', 'Visualização de indicadores de churn e exploração de fatores associados no Power BI.'],
    delivery: 'Projeto registrado no LinkedIn e artigo “Analisando Churn em Telecom: Da Geração de Dados à Visualização no Power BI” no Medium.',
    note: 'A base é fictícia, e os resultados não representam uma operação real. Acesso ao artigo pelo perfil do autor.',
    tags: ['PostgreSQL','Power BI','SQL','Churn'],
    links: [{label:'Publicações no Medium',url:'https://medium.com/@mateus.cesararaujo'}, {label:'Projeto no LinkedIn',url:'https://www.linkedin.com/in/mateusca/'}], visual:'churn'
  },
  {
    id: 'etl-netbox', title: 'ETL / ELT — NetBox', category: 'engenharia', type: 'Automação de Dados', status: 'Notebook público', year: '2026',
    summary: 'Experimento de integração e transformação de dados de infraestrutura em Google Colab, a partir de lógica de fluxo definida para o NetBox.',
    challenge: 'Estruturar processos de tratamento e movimentação de dados de inventário técnico com passos verificáveis.',
    approach: ['Organização do fluxo de integração em notebook.', 'Definição da lógica e dos requisitos técnicos do processamento.', 'Implementação assistida por Codex/IA, com direcionamento funcional e revisão humana.'],
    delivery: 'Notebook e descrição do processo disponíveis em repositório público.',
    note: 'Defini a lógica e os requisitos do fluxo. A implementação no notebook contou com assistência de IA.',
    tags: ['Colab','ETL/ELT','NetBox','Automação'],
    links: [{label:'Explorar notebook',url:'https://github.com/MateusCDev/ETL_NETBOX'}], visual:'etl'
  }
];
