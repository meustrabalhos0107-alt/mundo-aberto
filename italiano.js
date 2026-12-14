/* Curso de Italiano — cartões [italiano, português, emoji], perguntas [pergunta, [CORRETA, errada, errada], explicação]. */
window.MODULES.push(
{
 id:'itk', course:'it', t:'Infantil', lvl:'Pré-A1', color:'#FFC531', kid:true, desc:'Primeiras palavras em italiano com figuras e sons.',
 lessons:[
  {id:'itk1', t:'Cumprimentos', intro:'Vamos <b>cumprimentar</b> em italiano! Fale com as mãos, como os italianos.',
   c:[['Ciao','Oi / Tchau','👋'],['Buongiorno','Bom dia','🌅'],['Buonanotte','Boa noite (ao dormir)','🌙'],['Grazie','Obrigado','🙏'],['Per favore','Por favor','🙇'],['Sì','Sim','👍'],['No','Não','👎']],
   q:[["'Obrigado' em italiano:",['Grazie','Ciao','Prego'],'Grazie! (resposta: prego)']]},
  {id:'itk2', t:'Cores', intro:'As <b>cores</b> em italiano!',
   c:[['rosso','vermelho','🟥'],['blu','azul','🟦'],['giallo','amarelo','🟨'],['verde','verde','🟩'],['arancione','laranja','🟧'],['viola','roxo','🟪'],['nero','preto','⬛'],['bianco','branco','⬜']],
   q:[["'Vermelho' em italiano:",['rosso','rosa','giallo'],'Rosso. (rosa = cor-de-rosa)']]},
  {id:'itk3', t:'Números', intro:'Contando até <b>dieci</b>!',
   c:[['uno','um','1️⃣'],['due','dois','2️⃣'],['tre','três','3️⃣'],['quattro','quatro','4️⃣'],['cinque','cinco','5️⃣'],['sei','seis','6️⃣'],['sette','sete','7️⃣'],['otto','oito','8️⃣'],['nove','nove','9️⃣'],['dieci','dez','🔟']],
   q:[["Tre + tre =",['sei','sette','otto'],'3 + 3 = 6.']]},
  {id:'itk4', t:'Animais', intro:'Os <b>animais</b> em italiano.',
   c:[['cane','cachorro','🐶'],['gatto','gato','🐱'],['uccello','pássaro','🐦'],['pesce','peixe','🐟'],['cavallo','cavalo','🐴'],['mucca','vaca','🐮'],['leone','leão','🦁'],['scimmia','macaco','🐵']],
   q:[["'Cane' é...",['cachorro','gato','peixe'],'Il cane.']]},
  {id:'itk5', t:'Família', intro:'A <b>família</b> em italiano.',
   c:[['mamma','mamãe','👩'],['papà','papai','👨'],['sorella','irmã','👧'],['fratello','irmão','👦'],['nonna','vovó','👵'],['nonno','vovô','👴'],['neonato','bebê','👶']],
   q:[["'Fratello' é...",['irmão','primo','pai'],'Fratello = irmão.']]}
 ]
},
{
 id:'it1', course:'it', t:'Básico 1', lvl:'A1', color:'#E63B2E', desc:'Apresentações, essere e avere, artigos, presente e piacere.',
 lessons:[
  {id:'it1-1', t:'Cumprimentos e apresentações', intro:'Frases para <b>se apresentar</b>. Pronúncia: <b>ci/ce</b> = “tchi/tche” (ciao), <b>chi/che</b> = “qui/que” (che).',
   c:[['Come stai?','Como você está?','🙂'],['Sto bene, grazie.','Estou bem, obrigado.','👍'],['Come ti chiami?','Como você se chama?','❓'],['Mi chiamo Ana.','Eu me chamo Ana.','🙋'],['Piacere!','Prazer!','🤝'],['Di dove sei?','De onde você é?','🌎'],['Sono brasiliana.','Sou brasileira.','🇧🇷']],
   q:[["'Como você se chama?'",['Come ti chiami?','Come chiami?','Qual è tuo nome?'],'Chiamarsi = chamar-se.']]},
  {id:'it1-2', t:'Essere e avere (ser e ter)', intro:'<b>Essere</b> (ser/estar): sono, sei, è, siamo, siete, sono. <b>Avere</b> (ter): ho, hai, ha, abbiamo, avete, hanno. Idade e fome usam <b>avere</b>: <i>Ho fame. Ho 30 anni.</i> (o h é mudo)',
   c:[['Sono stanco.','Estou cansado.','😴'],['Lei è italiana.','Ela é italiana.','🇮🇹'],['Ho fame.','Estou com fome.','🍝'],['Ho trent’anni.','Tenho trinta anos.','🎂'],['Abbiamo una casa.','Temos uma casa.','🏠'],['Sei pronto?','Você está pronto?','✅']],
   q:[["'Tenho 20 anos' →",['Ho vent’anni.','Sono vent’anni.','Ho venti anni vecchio.'],'Idade com avere.'],["Lui ___ medico.",['è','ha','e'],'È (com acento) = é.']]},
  {id:'it1-3', t:'Artigos', intro:'Masculino: <b>il</b> (il libro), <b>lo</b> antes de s+consoante, z, gn (lo studente), <b>l’</b> antes de vogal. Plural: <b>i</b> / <b>gli</b>. Feminino: <b>la</b>, <b>l’</b>, plural <b>le</b>.',
   c:[['il libro','o livro','📖'],['lo studente','o estudante','🎓'],['l’amico','o amigo','🧑‍🤝‍🧑'],['la casa','a casa','🏠'],['i libri','os livros','📚'],['gli studenti','os estudantes','👥'],['le case','as casas','🏘️']],
   q:[["___ zaino (mochila)",['lo','il','la'],'Antes de z → lo.'],["Plural de 'l’amico'",['gli amici','i amici','le amici'],'Antes de vogal → gli.']]},
  {id:'it1-4', t:'Presente dos verbos', intro:'Três grupos: <b>-are</b> (parlare → parlo, parli, parla), <b>-ere</b> (prendere → prendo), <b>-ire</b> (dormire → dormo).',
   c:[['Parlo italiano.','Eu falo italiano.','🗣️'],['Dove abiti?','Onde você mora?','📍'],['Mangiamo la pizza.','Comemos pizza.','🍕'],['Lei lavora in banca.','Ela trabalha no banco.','🏦'],['Dormo otto ore.','Durmo oito horas.','😴']],
   q:[["Io ___ (parlare) inglese.",['parlo','parla','parli'],'Io → -o.']]},
  {id:'it1-5', t:'Verbo piacere (gostar)', intro:'Como o espanhol: <b>mi piace</b> + singular, <b>mi piacciono</b> + plural.',
   c:[['Mi piace il caffè.','Eu gosto de café.','☕'],['Mi piacciono i gatti.','Eu gosto de gatos.','🐱'],['Ti piace ballare?','Você gosta de dançar?','💃'],['Non mi piace.','Não gosto.','🙅']],
   q:[["Mi ___ gli spaghetti.",['piacciono','piace','piaccio'],'Plural → piacciono.']]},
  {id:'it1-6', t:'No café', intro:'No <b>bar</b> italiano: o café é rápido, em pé no balcão. <i>Un caffè</i> = um espresso.',
   c:[['Un caffè, per favore.','Um café, por favor.','☕'],['Un cappuccino.','Um cappuccino.','🥛'],['Acqua frizzante o naturale?','Água com ou sem gás?','💧'],['Quanto costa?','Quanto custa?','💶'],['Il conto, per favore.','A conta, por favor.','🧾']],
   q:[["'Com gás' →",['frizzante','gassata naturale','con bolla'],'Frizzante (ou gassata).']]}
 ]
},
{
 id:'it2', course:'it', t:'Básico 2', lvl:'A2', color:'#1F4FD1', desc:'Passado, futuro, preposições e falsos amigos.',
 lessons:[
  {id:'it2-1', t:'Passado (passato prossimo)', intro:'Passado com <b>avere</b> ou <b>essere</b> + particípio: <i>ho mangiato</i>, <i>sono andato</i>. Verbos de movimento e mudança de estado usam essere (e o particípio concorda: <i>è arrivata</i>).',
   c:[['Ho mangiato la pizza.','Comi pizza.','🍕'],['Sono andato a Roma.','Fui a Roma.','🏛️'],['Abbiamo visto un film.','Vimos um filme.','🎬'],['Che cosa hai fatto ieri?','O que você fez ontem?','🤔'],['È arrivata tardi.','Ela chegou tarde.','⏰']],
   q:[["Io ___ andato al mare.",['sono','ho','è'],'Andare usa essere.'],["Noi ___ mangiato bene.",['abbiamo','siamo','hanno'],'Mangiare usa avere.']]},
  {id:'it2-2', t:'Futuro', intro:'<b>Futuro</b>: parlerò, mangerò, andrò, farò. No dia a dia também se usa o presente: <i>Domani vado a Milano.</i>',
   c:[['Domani andrò al mare.','Amanhã irei à praia.','🏖️'],['Che cosa farai?','O que você fará?','❔'],['Pioverà.','Vai chover.','🌧️'],['Ci vediamo domani!','Nos vemos amanhã!','👋']],
   q:[["Futuro de 'fare' (io):",['farò','facerò','fò'],'Farò.']]},
  {id:'it2-3', t:'Preposições com artigo', intro:'Preposição + artigo viram uma palavra: <b>a+il = al</b>, <b>in+il = nel</b>, <b>di+il = del</b>, <b>da+il = dal</b>, <b>su+il = sul</b>.',
   c:[['Vado al cinema.','Vou ao cinema.','🎬'],['Il libro è sul tavolo.','O livro está sobre a mesa.','📖'],['Vengo dal Brasile.','Venho do Brasil.','🇧🇷'],['Abito nella città.','Moro na cidade.','🏙️'],['La casa del mio amico.','A casa do meu amigo.','🏠']],
   q:[["in + la =",['nella','nela','in la'],'Nella (dois l).']]},
  {id:'it2-4', t:'Verbos reflexivos', intro:'Verbos com <b>mi, ti, si, ci, vi, si</b>: <i>mi sveglio</i> (eu acordo), <i>si chiama</i> (ele se chama).',
   c:[['Mi sveglio alle sette.','Acordo às sete.','⏰'],['Si chiama Marco.','Ele se chama Marco.','🙋‍♂️'],['Mi lavo le mani.','Lavo as mãos.','🧼'],['Ci vediamo dopo.','Nos vemos depois.','👋']],
   q:[["Io ___ alzo presto.",['mi','si','ti'],'Io → mi.']]},
  {id:'it2-5', t:'Falsos amigos', intro:'<b>Falsos amigos</b>: parecem português, mas não são!',
   c:[['burro','manteiga','🧈'],['caldo','quente','🔥'],['salire','subir','⬆️'],['guardare','olhar','👀'],['camera','quarto','🛏️'],['fermata','ponto (de ônibus)','🚏'],['palestra','academia','🏋️'],['tasca','bolso','👖']],
   q:[["'Acqua calda' é água...",['quente','fria','com caldo'],'Caldo = quente.'],["'Burro' em italiano é...",['manteiga','asno','bobo'],'Asno = asino.']]}
 ]
},
{
 id:'itv', course:'it', t:'Viagens', lvl:'A2', color:'#18A86B', desc:'Estação, hotel, restaurante, direções e emergências.',
 lessons:[
  {id:'itv1', t:'Estação e aeroporto', intro:'Na Itália o <b>trem</b> é o jeito mais prático de viajar.',
   c:[['Un biglietto per Roma, per favore.','Uma passagem para Roma, por favor.','🎫'],['A che ora parte il treno?','A que horas sai o trem?','🚆'],['Da quale binario parte?','De qual plataforma sai?','🛤️'],['Il mio volo è in ritardo.','Meu voo está atrasado.','⏰'],['Ecco il mio passaporto.','Aqui está meu passaporte.','🛂']],
   q:[["'Plataforma' (trem) →",['binario','piattaforma','marciapiede'],'Binario.']]},
  {id:'itv2', t:'No hotel', intro:'<b>Reserva</b> e <b>check-in</b>.',
   c:[['Ho una prenotazione.','Tenho uma reserva.','🏨'],['Una camera doppia.','Um quarto duplo.','🛏️'],['La colazione è inclusa?','O café da manhã está incluído?','🥐'],['Qual è la password del wifi?','Qual é a senha do wi-fi?','📶'],['L’aria condizionata non funziona.','O ar-condicionado não funciona.','❄️']],
   q:[["'Reserva' →",['prenotazione','riserva','reservazione'],'Prenotazione.']]},
  {id:'itv3', t:'No restaurante', intro:'<b>Vorrei</b> = eu gostaria — a forma educada de pedir.',
   c:[['Un tavolo per due, per favore.','Uma mesa para dois, por favor.','🍽️'],['Posso vedere il menù?','Posso ver o cardápio?','📋'],['Vorrei la lasagna.','Eu gostaria da lasanha.','🍝'],['Che cosa mi consiglia?','O que me recomenda?','👨‍🍳'],['Sono allergico alle noci.','Sou alérgico a nozes.','🥜']],
   q:[["Pedido educado:",['Vorrei…','Voglio…','Dammi…'],'Vorrei = gostaria.']]},
  {id:'itv4', t:'Direções', intro:'Pedir e entender <b>direções</b>.',
   c:[['Come arrivo al museo?','Como chego ao museu?','🏛️'],['Giri a destra.','Vire à direita.','➡️'],['Vada sempre dritto.','Siga sempre em frente.','⬆️'],['È lontano?','É longe?','📍'],['Dov’è la fermata dell’autobus?','Onde fica o ponto de ônibus?','🚏']],
   q:[["'Direita' →",['destra','diritta','sinistra'],'Sinistra = esquerda.']]},
  {id:'itv5', t:'Emergências', intro:'Na Itália, o número de emergência europeu é <b>112</b>.',
   c:[['Ho bisogno di un medico.','Preciso de um médico.','🩺'],['Chiamate un’ambulanza!','Chamem uma ambulância!','🚑'],['Mi fa male la testa.','Estou com dor de cabeça.','🤕'],['Aiuto!','Socorro!','🆘'],['Ho perso il passaporto.','Perdi o passaporte.','🛂']],
   q:[["'Socorro!' →",['Aiuto!','Soccorso mio!','Ayuda!'],'Aiuto!']]}
 ]
}
);
