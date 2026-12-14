/* Curso de Coreano — cartões [coreano, português (romanização), emoji].
   A romanização segue a Romanização Revisada do Coreano. */
window.MODULES.push(
{
 id:'kok', course:'ko', t:'Infantil', lvl:'Pré-A1', color:'#FFC531', kid:true, desc:'Primeiras palavras em coreano com figuras e sons.',
 lessons:[
  {id:'kok1', t:'Cumprimentos', intro:'Em coreano, ao cumprimentar, fazemos uma pequena <b>reverência</b> com a cabeça. Ouça e repita!',
   c:[['안녕하세요','Olá (annyeonghaseyo)','👋'],['감사합니다','Obrigado (gamsahamnida)','🙏'],['네','Sim (ne)','👍'],['아니요','Não (aniyo)','👎'],['잘 자요','Boa noite / durma bem (jal jayo)','🌙'],['미안해요','Desculpa (mianhaeyo)','😔']],
   q:[["'Obrigado' em coreano:",['감사합니다','안녕하세요','아니요'],'Gamsahamnida.']]},
  {id:'kok2', t:'Cores', intro:'As <b>cores</b> em coreano terminam com <b>색</b> (saek), que quer dizer “cor”.',
   c:[['빨간색','vermelho (ppalgansaek)','🟥'],['파란색','azul (paransaek)','🟦'],['노란색','amarelo (noransaek)','🟨'],['초록색','verde (choroksaek)','🟩'],['검은색','preto (geomeunsaek)','⬛'],['하얀색','branco (hayansaek)','⬜'],['분홍색','rosa (bunhongsaek)','🌸']],
   q:[["'색' significa...",['cor','casa','gato'],'Saek = cor.']]},
  {id:'kok3', t:'Números nativos', intro:'O coreano tem <b>dois sistemas</b> de números! Este é o nativo, usado para contar coisas e idade.',
   c:[['하나','um (hana)','1️⃣'],['둘','dois (dul)','2️⃣'],['셋','três (set)','3️⃣'],['넷','quatro (net)','4️⃣'],['다섯','cinco (daseot)','5️⃣'],['여섯','seis (yeoseot)','6️⃣'],['일곱','sete (ilgop)','7️⃣'],['여덟','oito (yeodeol)','8️⃣'],['아홉','nove (ahop)','9️⃣'],['열','dez (yeol)','🔟']],
   q:[["'Três' (nativo):",['셋','둘','열'],'Set.']]},
  {id:'kok4', t:'Animais', intro:'Os <b>animais</b> em coreano. O tigre (호랑이) é um símbolo da Coreia!',
   c:[['개','cachorro (gae)','🐶'],['고양이','gato (goyangi)','🐱'],['새','pássaro (sae)','🐦'],['물고기','peixe (mulgogi)','🐟'],['호랑이','tigre (horangi)','🐯'],['토끼','coelho (tokki)','🐰'],['곰','urso (gom)','🐻']],
   q:[["'고양이' é...",['gato','cachorro','urso'],'Goyangi = gato.']]},
  {id:'kok5', t:'Família', intro:'A <b>família</b> em coreano.',
   c:[['엄마','mamãe (eomma)','👩'],['아빠','papai (appa)','👨'],['할머니','vovó (halmeoni)','👵'],['할아버지','vovô (harabeoji)','👴'],['아기','bebê (agi)','👶'],['동생','irmão(ã) mais novo(a) (dongsaeng)','🧒']],
   q:[["'아빠' é...",['papai','mamãe','vovô'],'Appa = papai.']]}
 ]
},
{
 id:'ko1', course:'ko', t:'Básico 1', lvl:'A1', color:'#E63B2E', desc:'Alfabeto Hangul, apresentações, partículas e números.',
 lessons:[
  {id:'ko1-1', t:'Hangul: vogais', intro:'O <b>Hangul</b> foi criado em 1443 para ser fácil de aprender. As letras se juntam em blocos de sílabas. Uma vogal sozinha é escrita com <b>ㅇ</b> (mudo) antes: ㅏ → 아.',
   c:[['아','vogal ㅏ — som de “a”'],['어','vogal ㅓ — “ó” aberto (eo)'],['오','vogal ㅗ — “ô” fechado (o)'],['우','vogal ㅜ — “u”'],['으','vogal ㅡ — “u” sem arredondar (eu)'],['이','vogal ㅣ — “i”'],['애','vogal ㅐ — “é” (ae)'],['에','vogal ㅔ — “ê” (e)']],
   q:[["Qual bloco tem o som 'i'?",['이','아','우'],'ㅣ = i.'],["O ㅇ antes de uma vogal...",['é mudo','soa como “o”','soa como “ng”'],'No início da sílaba o ㅇ é mudo; no fim, soa “ng”.']]},
  {id:'ko1-2', t:'Hangul: consoantes', intro:'Consoantes básicas + a vogal ㅏ. Repare: <b>ㄹ</b> soa entre “r” e “l”; <b>ㄱ, ㄷ, ㅂ</b> soam mais suaves no início (entre g/k, d/t, b/p).',
   c:[['가','ㄱ — g/k (ga)'],['나','ㄴ — n (na)'],['다','ㄷ — d/t (da)'],['라','ㄹ — r/l (ra)'],['마','ㅁ — m (ma)'],['바','ㅂ — b/p (ba)'],['사','ㅅ — s (sa)'],['하','ㅎ — h aspirado (ha)'],['자','ㅈ — j (ja)']],
   q:[["Como se lê 나?",['na','ma','ra'],'ㄴ + ㅏ = na.'],["E 마?",['ma','ba','ha'],'ㅁ + ㅏ = ma.'],["Junte ㅎ + ㅏ:",['하','가','사'],'Ha.']]},
  {id:'ko1-3', t:'Apresentações', intro:'O coreano tem níveis de formalidade. Comece pelo <b>polido (-요 / -ㅂ니다)</b>: serve para quase tudo com desconhecidos.',
   c:[['안녕하세요','Olá (annyeonghaseyo)','👋'],['저는 안나입니다','Eu sou a Ana (jeoneun anna-imnida)','🙋'],['만나서 반갑습니다','Prazer em conhecer (mannaseo bangapseumnida)','🤝'],['이름이 뭐예요?','Qual é o seu nome? (ireumi mwoyeyo?)','❓'],['저는 브라질 사람이에요','Sou brasileiro(a) (jeoneun beurajil saramieyo)','🇧🇷'],['안녕히 가세요','Tchau — para quem vai (annyeonghi gaseyo)','🚶'],['안녕히 계세요','Tchau — para quem fica (annyeonghi gyeseyo)','🏠']],
   q:[["Você está saindo da loja e o vendedor fica. Você diz:",['안녕히 계세요','안녕히 가세요','잘 자요'],'Gyeseyo = para quem fica.']]},
  {id:'ko1-4', t:'Partículas 은/는, 이/가, 을/를', intro:'Partículas marcam a função da palavra. <b>은/는</b> = tópico (“quanto a…”), <b>이/가</b> = sujeito, <b>을/를</b> = objeto. A primeira forma vem depois de consoante, a segunda depois de vogal.',
   c:[['저는 학생이에요','Eu sou estudante (jeoneun haksaengieyo)','🎓'],['커피를 마셔요','Bebo café (keopireul masyeoyo)','☕'],['날씨가 좋아요','O tempo está bom (nalssiga joayo)','☀️'],['책을 읽어요','Leio um livro (chaegeul ilgeoyo)','📖']],
   q:[["커피 + partícula de objeto:",['커피를','커피을','커피는'],'Termina em vogal → 를.'],["책 + partícula de objeto:",['책을','책를','책가'],'Termina em consoante → 을.']]},
  {id:'ko1-5', t:'Números sino-coreanos', intro:'O segundo sistema, de origem chinesa: usado para <b>datas, dinheiro, telefone e minutos</b>.',
   c:[['일','um (il)','1'],['이','dois (i)','2'],['삼','três (sam)','3'],['사','quatro (sa)','4'],['오','cinco (o)','5'],['십','dez (sip)','10'],['백','cem (baek)','100'],['천','mil (cheon)','1000'],['만','dez mil (man)','10000']],
   q:[["Para dinheiro usamos os números...",['sino-coreanos','nativos','qualquer um'],'Dinheiro → sino-coreanos.'],["'삼' é...",['3','4','10'],'Sam = 3.']]},
  {id:'ko1-6', t:'있어요 / 없어요', intro:'<b>있어요</b> = tem / existe / está. <b>없어요</b> = não tem. Muito úteis!',
   c:[['시간 있어요?','Você tem tempo? (sigan isseoyo?)','⏰'],['돈이 없어요','Não tenho dinheiro (doni eopseoyo)','👛'],['화장실이 어디에 있어요?','Onde fica o banheiro? (hwajangsiri eodie isseoyo?)','🚻'],['괜찮아요','Tudo bem / está ok (gwaenchanayo)','👌']],
   q:[["'Não tem' →",['없어요','있어요','아니요'],'Eopseoyo.']]}
 ]
},
{
 id:'ko2', course:'ko', t:'Básico 2', lvl:'A2', color:'#1F4FD1', desc:'Verbos no presente e passado, negação, desejos e expressões de K-drama.',
 lessons:[
  {id:'ko2-1', t:'Presente -아요 / -어요', intro:'O verbo vai sempre no <b>fim da frase</b>. Presente polido: radical + <b>아요/어요</b>; verbos com 하다 viram <b>해요</b>.',
   c:[['가요','Vou (gayo)','🚶'],['먹어요','Como (meogeoyo)','🍚'],['마셔요','Bebo (masyeoyo)','🥤'],['좋아해요','Gosto (joahaeyo)','❤️'],['공부해요','Estudo (gongbuhaeyo)','📚'],['한국어를 공부해요','Estudo coreano (hangugeoreul gongbuhaeyo)','🇰🇷']],
   q:[["공부하다 no presente polido:",['공부해요','공부하요','공부어요'],'하다 → 해요.']]},
  {id:'ko2-2', t:'Passado -았/었어요', intro:'Passado: <b>-았어요 / -었어요</b>; 하다 → <b>했어요</b>.',
   c:[['갔어요','Fui (gasseoyo)','🚶'],['먹었어요','Comi (meogeosseoyo)','🍜'],['했어요','Fiz (haesseoyo)','✅'],['봤어요','Vi / assisti (bwasseoyo)','👀'],['어제 영화를 봤어요','Ontem assisti a um filme (eoje yeonghwareul bwasseoyo)','🎬']],
   q:[["'Comi' →",['먹었어요','먹어요','먹고 싶어요'],'Meogeosseoyo.']]},
  {id:'ko2-3', t:'Negação 안 / 못', intro:'<b>안</b> + verbo = não (por escolha). <b>못</b> + verbo = não consigo.',
   c:[['안 가요','Não vou (an gayo)','🙅'],['안 먹어요','Não como (an meogeoyo)','🚫'],['못 해요','Não consigo (mot haeyo)','😓'],['수영 못 해요','Não sei nadar (suyeong mot haeyo)','🏊']],
   q:[["'Não consigo' usa...",['못','안','네'],'Mot = incapacidade.']]},
  {id:'ko2-4', t:'Querer: -고 싶어요', intro:'Radical do verbo + <b>고 싶어요</b> = quero (fazer algo).',
   c:[['먹고 싶어요','Quero comer (meokgo sipeoyo)','🍗'],['한국에 가고 싶어요','Quero ir à Coreia (hanguge gago sipeoyo)','✈️'],['뭐 하고 싶어요?','O que você quer fazer? (mwo hago sipeoyo?)','❔'],['자고 싶어요','Quero dormir (jago sipeoyo)','😴']],
   q:[["'Quero ir' →",['가고 싶어요','가요 싶어요','갔어요'],'가 + 고 싶어요.']]},
  {id:'ko2-5', t:'Comida', intro:'A culinária coreana é cheia de acompanhamentos (<b>반찬</b>, banchan).',
   c:[['밥','arroz / refeição (bap)','🍚'],['물','água (mul)','💧'],['김치','kimchi (gimchi)','🥬'],['고기','carne (gogi)','🥩'],['라면','lámen (ramyeon)','🍜'],['맛있어요!','Está gostoso! (masisseoyo)','😋']],
   q:[["'Está gostoso!'",['맛있어요!','맛없어요!','물 있어요!'],'Masisseoyo. (맛없어요 = não está gostoso)']]},
  {id:'ko2-6', t:'Expressões de K-drama', intro:'Expressões que você ouve <b>em todo dorama</b>.',
   c:[['대박!','Incrível! (daebak)','🤩'],['진짜?','Sério? (jinjja?)','😲'],['화이팅!','Força! Vamos lá! (hwaiting)','💪'],['잠깐만요','Um momento (jamkkanmanyo)','✋'],['알겠어요','Entendi (algesseoyo)','👌'],['오빠','irmão mais velho — dito por mulheres (oppa)','🧑']],
   q:[["Para torcer por alguém:",['화이팅!','진짜?','잠깐만요'],'Hwaiting = vamos lá!']]}
 ]
},
{
 id:'kov', course:'ko', t:'Viagens', lvl:'A2', color:'#18A86B', desc:'Restaurante, transporte, compras, hotel e emergências.',
 lessons:[
  {id:'kov1', t:'No restaurante', intro:'<b>주세요</b> (juseyo) = “me dê, por favor”. Com ele você pede quase tudo!',
   c:[['이거 주세요','Isto, por favor (igeo juseyo)','👉'],['물 좀 주세요','Água, por favor (mul jom juseyo)','💧'],['계산해 주세요','A conta, por favor (gyesanhae juseyo)','🧾'],['안 맵게 해 주세요','Sem pimenta, por favor (an maepge hae juseyo)','🌶️']],
   q:[["'주세요' significa...",['me dê, por favor','obrigado','quanto custa'],'Juseyo.']]},
  {id:'kov2', t:'Transporte', intro:'O metrô de Seul (<b>지하철</b>) é excelente e tem placas em inglês.',
   c:[['지하철역이 어디예요?','Onde é a estação de metrô? (jihacheollyeogi eodiyeyo?)','🚇'],['여기 세워 주세요','Pare aqui, por favor (yeogi sewo juseyo)','🚕'],['버스 정류장','ponto de ônibus (beoseu jeongnyujang)','🚏'],['이 버스 명동에 가요?','Este ônibus vai para Myeongdong? (i beoseu myeongdonge gayo?)','🚌']],
   q:[["No táxi, para descer:",['여기 세워 주세요','계산해 주세요','안녕하세요'],'Sewo juseyo = pare.']]},
  {id:'kov3', t:'Compras', intro:'Perguntar <b>preço</b> e pedir desconto.',
   c:[['얼마예요?','Quanto custa? (eolmayeyo?)','💲'],['너무 비싸요','Está muito caro (neomu bissayo)','💸'],['카드 돼요?','Aceita cartão? (kadeu dwaeyo?)','💳'],['깎아 주세요','Me dá um desconto (kkakka juseyo)','🏷️']],
   q:[["'Quanto custa?'",['얼마예요?','뭐예요?','어디예요?'],'Eolmayeyo.']]},
  {id:'kov4', t:'Hotel', intro:'<b>Check-in</b> e pedidos no hotel.',
   c:[['예약했어요','Fiz uma reserva (yeyakhaesseoyo)','📅'],['체크인하고 싶어요','Quero fazer check-in (chekeu-inhago sipeoyo)','🏨'],['와이파이 비밀번호가 뭐예요?','Qual é a senha do wi-fi? (waipai bimilbeonhoga mwoyeyo?)','📶'],['영어 할 줄 아세요?','Você fala inglês? (yeongeo hal jul aseyo?)','🗣️']],
   q:[["'Fiz uma reserva' →",['예약했어요','예약해요','예약 없어요'],'Passado de 하다 → 했어요.']]},
  {id:'kov5', t:'Emergências', intro:'Na Coreia do Sul: <b>119</b> (ambulância e bombeiros) e <b>112</b> (polícia). Há atendimento a turistas pelo <b>1330</b>.',
   c:[['도와주세요!','Socorro! / Me ajude! (dowajuseyo)','🆘'],['병원','hospital (byeongwon)','🏥'],['아파요','Está doendo / estou doente (apayo)','🤕'],['약국이 어디예요?','Onde é a farmácia? (yakgugi eodiyeyo?)','💊']],
   q:[["Número de ambulância na Coreia:",['119','911','190'],'119.']]}
 ]
}
);
