/* Curso de Educação Financeira — mesmo formato das aulas de inglês.
   Cartões: [termo, significado, emoji]. Perguntas: [pergunta, [CORRETA, errada, errada], explicação].
   Conteúdo educativo e geral; regras de impostos e produtos mudam — confira sempre as regras atuais. */
window.MODULES.push(
{
 id:'fk', course:'fin', t:'Finanças para crianças', lvl:'Infantil', color:'#FFC531', kid:true,
 desc:'Dinheiro, cofrinho e escolhas: as primeiras ideias.',
 lessons:[
  {id:'fk1', t:'O que é dinheiro?', intro:'Dinheiro é o que usamos para <b>trocar</b> por coisas que precisamos ou queremos. Ele vem do <b>trabalho</b> das pessoas.',
   c:[['Dinheiro','Usamos para comprar coisas','💵'],['Moeda','Dinheiro de metal','🪙'],['Nota','Dinheiro de papel','💴'],['Trabalho','É assim que os adultos ganham dinheiro','👷'],['Preço','Quanto uma coisa custa','🏷️'],['Troco','O dinheiro que volta quando você paga a mais','🔁']],
   q:[["Se um doce custa 3 reais e você paga com 5, o troco é...",['2 reais','3 reais','8 reais'],'5 − 3 = 2.'],["De onde vem o dinheiro dos adultos?",['Do trabalho','Da árvore','Da TV'],'Dinheiro vem do trabalho.']]},
  {id:'fk2', t:'O cofrinho', intro:'<b>Poupar</b> é guardar um pouco hoje para conseguir algo maior amanhã. Seu cofrinho é seu primeiro banco!',
   c:[['Poupar','Guardar dinheiro para depois','🐷'],['Gastar','Usar o dinheiro para comprar','🛍️'],['Meta','Algo que você quer conquistar','🎯'],['Paciência','Esperar para ter algo melhor','⏳'],['Mesada','Dinheiro que você recebe para aprender a cuidar','📅']],
   q:[["Se guardar 5 reais por semana, em 4 semanas terá...",['20 reais','9 reais','5 reais'],'5 × 4 = 20.'],["Poupar é...",['Guardar para depois','Gastar tudo','Perder dinheiro'],'Poupar = guardar.']]},
  {id:'fk3', t:'Preciso ou quero?', intro:'<b>Necessidade</b> é o que precisamos para viver (comida, casa, escola). <b>Desejo</b> é o que é legal ter, mas dá para esperar.',
   c:[['Necessidade','O que precisamos de verdade','🍎'],['Desejo','O que queremos, mas podemos esperar','🎮'],['Escolha','Decidir entre duas coisas','⚖️'],['Comparar','Ver qual preço é melhor','🔍']],
   q:[["Qual destes é uma necessidade?",['Comida','Videogame novo','Figurinha'],'Comida é necessidade.'],["Antes de comprar é bom...",['Comparar preços','Comprar o primeiro','Pegar dois'],'Comparar ajuda a economizar.']]},
  {id:'fk4', t:'Dividir e compartilhar', intro:'Uma ideia boa: dividir o dinheiro em <b>potes</b> — um para <b>gastar</b>, um para <b>guardar</b> e um para <b>ajudar</b> alguém.',
   c:[['Pote de gastar','Para pequenas compras agora','🍬'],['Pote de guardar','Para sua meta','🏦'],['Pote de doar','Para ajudar outras pessoas','💝'],['Planejar','Pensar antes de usar o dinheiro','📝']],
   q:[["Com 9 reais em 3 potes iguais, cada pote fica com...",['3 reais','9 reais','6 reais'],'9 ÷ 3 = 3.']]}
 ]
},
{
 id:'f1', course:'fin', t:'Finanças Básico', lvl:'Básico', color:'#18A86B',
 desc:'Orçamento, dívidas, cartão de crédito e reserva de emergência.',
 lessons:[
  {id:'f1-1', t:'Orçamento pessoal', intro:'Orçamento é o mapa do seu dinheiro: <b>quanto entra</b> (renda) e <b>quanto sai</b> (despesas). Anote tudo por 30 dias — o resultado costuma surpreender.',
   c:[['Renda','Todo dinheiro que entra (salário, extras)','💰'],['Despesa fixa','Valor que se repete todo mês (aluguel, escola)','📌'],['Despesa variável','Muda a cada mês (mercado, lazer)','📊'],['Saldo','Renda menos despesas','🧮'],['Gasto invisível','Pequenas compras que somam muito','☕']],
   q:[["Renda R$ 3.000, despesas R$ 3.200. O saldo é...",['−R$ 200 (negativo)','+R$ 200','R$ 6.200'],'3.000 − 3.200 = −200.'],["Conta de luz geralmente é despesa...",['Fixa (valor varia um pouco)','De lazer','Invisível'],'Se repete todo mês.']]},
  {id:'f1-2', t:'Regra 50-30-20', intro:'Um ponto de partida simples: <b>50%</b> para necessidades, <b>30%</b> para desejos e <b>20%</b> para objetivos financeiros (reserva, investimentos, quitar dívidas). Ajuste à sua realidade.',
   c:[['50% necessidades','Moradia, comida, transporte, saúde','🏠'],['30% desejos','Lazer, restaurantes, compras','🎉'],['20% futuro','Reserva, investimentos, quitar dívidas','🌱'],['Pagar-se primeiro','Separar o valor do futuro assim que o salário cai','🥇']],
   q:[["Com renda de R$ 4.000, quanto vai para o futuro (20%)?",['R$ 800','R$ 400','R$ 1.200'],'20% de 4.000 = 800.'],["'Pagar-se primeiro' significa...",['Guardar antes de gastar','Pagar as dívidas por último','Comprar algo para você'],'Poupar no início do mês.']]},
  {id:'f1-3', t:'Reserva de emergência', intro:'Dinheiro guardado para <b>imprevistos</b> (desemprego, saúde, conserto). Meta comum: <b>3 a 6 meses</b> do seu custo mensal (mais se a renda for instável), em aplicação <b>segura</b> e com <b>liquidez diária</b>.',
   c:[['Imprevisto','Gasto que você não planejou','⚠️'],['Custo de vida','Quanto você gasta por mês para viver','🧾'],['Liquidez','Facilidade de transformar em dinheiro rápido','💧'],['Reserva de emergência','3 a 6 meses de custo de vida guardados','🛟']],
   q:[["Custo mensal de R$ 2.500. Reserva de 6 meses =",['R$ 15.000','R$ 2.500','R$ 6.000'],'2.500 × 6.'],["A reserva deve ficar em algo...",['Seguro e com resgate rápido','Arriscado e de longo prazo','Em ações'],'Segurança e liquidez.']]},
  {id:'f1-4', t:'Juros e dívidas', intro:'<b>Juros</b> são o “aluguel” do dinheiro. Quando você deve, paga juros; quando investe, recebe. Cheque especial e rotativo do cartão estão entre os juros mais caros do país.',
   c:[['Juros','Preço pago por usar dinheiro emprestado','📈'],['Cheque especial','Limite extra da conta — muito caro','🚨'],['Rotativo do cartão','Pagar só parte da fatura — juros altíssimos','💳'],['Renegociar','Trocar uma dívida cara por condições melhores','🤝'],['CET','Custo Efetivo Total: juros + taxas de um empréstimo','🔎']],
   q:[["Qual costuma ser mais caro?",['Rotativo do cartão','Financiamento imobiliário','Consignado'],'Rotativo e cheque especial têm juros muito altos.'],["Para comparar empréstimos olhe o...",['CET','Valor da parcela apenas','Nome do banco'],'O CET inclui tudo.']]},
  {id:'f1-5', t:'Cartão de crédito', intro:'O cartão é uma ferramenta, não renda extra. Regras de ouro: <b>pague a fatura inteira</b>, acompanhe os gastos e cuidado com muitas <b>parcelas</b> somadas.',
   c:[['Fatura','A conta mensal do cartão','🧾'],['Limite','Quanto o banco deixa você gastar','🔝'],['Parcelamento','Dividir uma compra em meses','🧩'],['Pagamento mínimo','Pagar só uma parte — gera juros','⚠️'],['Data de fechamento','Último dia de compras da fatura atual','📆']],
   q:[["O ideal é pagar...",['A fatura inteira','O mínimo','Metade'],'Evita juros do rotativo.'],["Limite é...",['Quanto o banco empresta','Seu salário','Seu saldo'],'Não confunda limite com dinheiro seu.']]},
  {id:'f1-6', t:'Metas financeiras', intro:'Metas boas são <b>específicas</b>, <b>com valor</b> e <b>com prazo</b>. “Juntar R$ 6.000 em 12 meses para a viagem” = R$ 500 por mês.',
   c:[['Curto prazo','Até 1 ano','🏃'],['Médio prazo','De 1 a 5 anos','🚶'],['Longo prazo','Mais de 5 anos','🧓'],['Meta SMART','Específica, mensurável, alcançável, relevante e com prazo','🎯']],
   q:[["R$ 6.000 em 12 meses = quanto por mês?",['R$ 500','R$ 600','R$ 720'],'6.000 ÷ 12.'],["Aposentadoria é uma meta de...",['Longo prazo','Curto prazo','Médio prazo'],'Mais de 5 anos.']]}
 ]
},
{
 id:'f2', course:'fin', t:'Finanças Intermediário', lvl:'Intermediário', color:'#1F4FD1',
 desc:'Juros compostos, inflação e investimentos de renda fixa.',
 lessons:[
  {id:'f2-1', t:'Juros compostos', intro:'Juros compostos são <b>juros sobre juros</b>. O tempo é o ingrediente principal: começar cedo vale mais que investir muito tarde. Fórmula: <b>M = C × (1 + i)<sup>t</sup></b>.',
   c:[['Capital','Valor inicial investido','💵'],['Taxa','Percentual de rendimento por período','％'],['Montante','Capital + juros no final','📦'],['Juros simples','Juros só sobre o valor inicial','➖'],['Juros compostos','Juros sobre o valor + juros anteriores','❄️']],
   q:[["R$ 1.000 a 10% ao ano por 2 anos (compostos) =",['R$ 1.210','R$ 1.200','R$ 1.100'],'1.000 × 1,1 × 1,1 = 1.210.'],["O que mais potencializa os juros compostos?",['Tempo','Sorte','Sacar todo mês'],'Quanto mais tempo, maior o efeito.']]},
  {id:'f2-2', t:'Inflação', intro:'Inflação é o <b>aumento geral dos preços</b>; seu dinheiro parado perde poder de compra. No Brasil o índice oficial é o <b>IPCA</b>. Rendimento real = rendimento − inflação (aproximadamente).',
   c:[['Inflação','Aumento geral dos preços','🎈'],['IPCA','Índice oficial de inflação do Brasil','🇧🇷'],['Poder de compra','Quanto seu dinheiro consegue comprar','🛒'],['Ganho real','Rendimento acima da inflação','📈']],
   q:[["Rendeu 10% e a inflação foi 4%. Ganho real aproximado:",['6%','14%','4%'],'≈ 10 − 4.'],["Dinheiro parado na gaveta com inflação de 5%...",['Perde poder de compra','Fica igual','Rende 5%'],'Os preços sobem, o dinheiro não.']]},
  {id:'f2-3', t:'Selic e CDI', intro:'A <b>Selic</b> é a taxa básica de juros, definida pelo <b>Copom</b> do Banco Central. O <b>CDI</b> anda muito próximo da Selic e é a referência de muitos investimentos: “rende 100% do CDI”.',
   c:[['Selic','Taxa básica de juros da economia','🏛️'],['Copom','Comitê do Banco Central que define a Selic','👥'],['CDI','Taxa entre bancos, referência da renda fixa','📏'],['100% do CDI','Rende o mesmo que o CDI no período','💯']],
   q:[["Quem define a Selic?",['O Copom (Banco Central)','O presidente da República','A bolsa de valores'],'Copom, a cada ~45 dias.'],["Um CDB de 110% do CDI rende...",['Mais que o CDI','Menos que o CDI','Igual à poupança'],'110% > 100%.']]},
  {id:'f2-4', t:'Renda fixa', intro:'Na <b>renda fixa</b> você empresta dinheiro (ao governo ou a empresas/bancos) e sabe a regra de rendimento. Exemplos: <b>Tesouro Direto</b>, <b>CDB</b>, <b>LCI/LCA</b>.',
   c:[['Tesouro Selic','Título público que acompanha a Selic — bom para reserva','🏦'],['Tesouro IPCA+','Paga inflação + uma taxa — longo prazo','🛡️'],['Prefixado','Taxa definida no dia da compra','📌'],['CDB','Você empresta ao banco','🏢'],['LCI / LCA','Letras de crédito imobiliário e do agronegócio, isentas de IR para pessoa física','🌾'],['FGC','Garante CDB/LCI/LCA até R$ 250 mil por CPF por instituição (com limites)','🛟']],
   q:[["Qual é título público?",['Tesouro Selic','CDB','LCA'],'Tesouro = governo federal.'],["O FGC protege...",['CDB, LCI e LCA (até o limite)','Ações','Tesouro Direto'],'Tesouro é garantido pelo governo, não pelo FGC.']]},
  {id:'f2-5', t:'Imposto de renda na renda fixa', intro:'Na maioria da renda fixa vale a <b>tabela regressiva</b>: quanto mais tempo, menos imposto. Até 180 dias: 22,5%; 181–360: 20%; 361–720: 17,5%; acima de 720 dias: 15%. Confira sempre as regras vigentes.',
   c:[['Tabela regressiva','IR diminui com o tempo de aplicação','📉'],['22,5%','Alíquota até 180 dias','⏱️'],['15%','Alíquota acima de 720 dias','🗓️'],['IOF','Cobrado em resgates antes de 30 dias','⚡'],['Isento','Não paga imposto (ex.: LCI/LCA para pessoa física)','🆓']],
   q:[["Resgate após 3 anos paga...",['15%','22,5%','0%'],'Acima de 720 dias = 15%.'],["IOF incide em resgates antes de...",['30 dias','1 ano','5 anos'],'Depois de 30 dias, IOF zero.']]},
  {id:'f2-6', t:'Perfil de investidor', intro:'O <b>perfil</b> (conservador, moderado, arrojado) depende dos seus objetivos, prazo e de quanto oscilação você aguenta sem perder o sono. Bancos e corretoras aplicam o questionário <b>suitability</b>.',
   c:[['Conservador','Prioriza segurança','🐢'],['Moderado','Aceita algum risco por mais retorno','🦊'],['Arrojado','Aceita oscilações fortes pensando no longo prazo','🦅'],['Suitability','Questionário que define seu perfil','📋'],['Volatilidade','O quanto o preço sobe e desce','🎢']],
   q:[["Quem não suporta ver o investimento cair é...",['Conservador','Arrojado','Especulador'],'Prioriza segurança.']]}
 ]
},
{
 id:'f3', course:'fin', t:'Finanças Avançado', lvl:'Avançado', color:'#D1347A',
 desc:'Renda variável, diversificação, previdência e independência financeira.',
 lessons:[
  {id:'f3-1', t:'Ações', intro:'Comprar uma <b>ação</b> é virar <b>sócio</b> de uma empresa. Você ganha com a <b>valorização</b> e com os <b>dividendos</b>, mas o preço oscila. Pense em anos, não em dias.',
   c:[['Ação','Pedaço de uma empresa','📜'],['B3','A bolsa de valores do Brasil','🏛️'],['Dividendos','Parte do lucro distribuída aos acionistas','🍰'],['Valorização','Aumento do preço da ação','📈'],['Corretora','Instituição que dá acesso à bolsa','🖥️'],['Home broker','Plataforma para comprar e vender','📱']],
   q:[["Quem compra uma ação se torna...",['Sócio da empresa','Credor do governo','Funcionário'],'Ação = participação.'],["Dividendos são...",['Parte do lucro distribuída','Uma taxa da corretora','Um tipo de imposto'],'Lucro dividido com acionistas.']]},
  {id:'f3-2', t:'Fundos imobiliários e ETFs', intro:'<b>FIIs</b> investem em imóveis/títulos imobiliários e costumam distribuir rendimentos mensais. <b>ETFs</b> replicam um índice (como o Ibovespa) — diversificação com uma só compra.',
   c:[['FII','Fundo imobiliário negociado na bolsa','🏢'],['Cota','Fração de um fundo','🧩'],['ETF','Fundo que replica um índice','🧺'],['Ibovespa','Principal índice de ações do Brasil','📊'],['Taxa de administração','Custo anual cobrado pelo fundo','💸']],
   q:[["Para comprar 'o mercado inteiro' de uma vez, use um...",['ETF','CDB','FII'],'ETF replica um índice.'],["FIIs investem principalmente em...",['Imóveis e títulos imobiliários','Moedas digitais','Ouro'],'Fundos imobiliários.']]},
  {id:'f3-3', t:'Risco, retorno e diversificação', intro:'Maior retorno esperado = maior risco. <b>Diversificar</b> é não colocar todos os ovos na mesma cesta: diferentes classes, setores e até países. <b>Rebalancear</b> mantém a carteira no plano.',
   c:[['Risco','Chance de o resultado ser diferente do esperado','🎲'],['Diversificação','Distribuir entre investimentos diferentes','🧺'],['Alocação de ativos','Percentual em cada tipo de investimento','🥧'],['Rebalanceamento','Voltar a carteira aos percentuais planejados','⚖️'],['Correlação','Quanto dois ativos se movem juntos','🔗']],
   q:[["Diversificar serve para...",['Reduzir o risco total','Garantir lucro','Pagar menos imposto'],'Reduz, não elimina.'],["Sua meta é 70% renda fixa / 30% ações, mas está 60/40. Você deve...",['Rebalancear','Vender tudo','Ignorar para sempre'],'Rebalancear volta ao plano.']]},
  {id:'f3-4', t:'Previdência privada', intro:'<b>PGBL</b>: pode deduzir contribuições até 12% da renda bruta tributável para quem faz a declaração completa do IR; o imposto incide sobre o total no resgate. <b>VGBL</b>: sem dedução; o imposto incide só sobre os rendimentos. Compare sempre as taxas.',
   c:[['PGBL','Indicado para declaração completa do IR','📄'],['VGBL','Indicado para declaração simplificada ou isentos','📃'],['Taxa de carregamento','Percentual cobrado sobre cada aporte','⚠️'],['Portabilidade','Mudar o plano de instituição sem pagar IR','🔀'],['Sucessão','Previdência não entra em inventário (em regra)','👪']],
   q:[["Quem faz declaração simplificada geralmente prefere...",['VGBL','PGBL','Nenhum'],'Não se beneficia da dedução do PGBL.']]},
  {id:'f3-5', t:'Independência financeira', intro:'É quando seus investimentos pagam seu custo de vida. Uma referência famosa é a <b>regra dos 4%</b>: patrimônio ≈ <b>25 × gastos anuais</b>. É uma estimativa, não garantia.',
   c:[['Independência financeira','Viver da renda dos investimentos','🏝️'],['Regra dos 4%','Retirar ~4% ao ano do patrimônio','4️⃣'],['Aporte','Valor que você investe regularmente','➕'],['Renda passiva','Renda que não depende do seu trabalho diário','🌳'],['Patrimônio','Tudo o que você tem menos o que deve','🏦']],
   q:[["Gastos de R$ 60.000/ano. Pela regra dos 4%, o patrimônio-alvo é...",['R$ 1.500.000','R$ 600.000','R$ 240.000'],'60.000 × 25.'],["Patrimônio = ...",['Bens − dívidas','Salário anual','Só imóveis'],'O que você tem menos o que deve.']]},
  {id:'f3-6', t:'Armadilhas e golpes', intro:'Promessa de <b>retorno alto, garantido e rápido</b> é o sinal clássico de golpe (pirâmide). Desconfie, pesquise o CNPJ e veja se a empresa é autorizada pela <b>CVM</b> ou pelo <b>Banco Central</b>.',
   c:[['Pirâmide financeira','Paga antigos com dinheiro de novos — sempre quebra','🔺'],['CVM','Regula o mercado de capitais','🛡️'],['Viés de confirmação','Buscar só informações que concordam com você','🙈'],['FOMO','Medo de ficar de fora — leva a decisões ruins','😰'],['Golpe do Pix','Pedido urgente de dinheiro por mensagem','📲']],
   q:[["'Rende 5% ao mês garantido, sem risco' é...",['Sinal de golpe','Ótimo negócio','Tesouro Direto'],'Retorno alto + garantido = alerta.'],["Quem regula fundos e corretoras?",['CVM','Receita Federal','Procon'],'CVM (e Banco Central para instituições financeiras).']]}
 ]
}
);
