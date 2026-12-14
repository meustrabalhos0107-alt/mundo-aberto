/* Curso de Espanhol — mesmo formato: cartões [espanhol, português, emoji], perguntas [pergunta, [CORRETA, errada, errada], explicação]. */
window.MODULES.push(
{
 id:'esk', course:'es', t:'Infantil', lvl:'Pré-A1', color:'#FFC531', kid:true, desc:'Primeiras palavras em espanhol com figuras e sons.',
 lessons:[
  {id:'esk1', t:'Cumprimentos', intro:'Vamos <b>cumprimentar</b> em espanhol! Repita em voz alta.',
   c:[['Hola','Olá','👋'],['Buenos días','Bom dia','🌅'],['Buenas noches','Boa noite','🌙'],['Gracias','Obrigado','🙏'],['Por favor','Por favor','🙇'],['Sí','Sim','👍'],['No','Não','👎']],
   q:[["'Obrigado' em espanhol:",['Gracias','Hola','Adiós'],'Gracias!']]},
  {id:'esk2', t:'Cores', intro:'As <b>cores</b> em espanhol. Aponte para algo de cada cor!',
   c:[['rojo','vermelho','🟥'],['azul','azul','🟦'],['amarillo','amarelo','🟨'],['verde','verde','🟩'],['naranja','laranja','🟧'],['morado','roxo','🟪'],['negro','preto','⬛'],['blanco','branco','⬜']],
   q:[["'Amarelo' em espanhol:",['amarillo','rojo','blanco'],'Amarillo — o “ll” soa como “j/i”.']]},
  {id:'esk3', t:'Números', intro:'Vamos contar até <b>diez</b>!',
   c:[['uno','um','1️⃣'],['dos','dois','2️⃣'],['tres','três','3️⃣'],['cuatro','quatro','4️⃣'],['cinco','cinco','5️⃣'],['seis','seis','6️⃣'],['siete','sete','7️⃣'],['ocho','oito','8️⃣'],['nueve','nove','9️⃣'],['diez','dez','🔟']],
   q:[["Dos + dos =",['cuatro','tres','cinco'],'2 + 2 = 4.']]},
  {id:'esk4', t:'Animais', intro:'Os <b>animais</b> em espanhol. Imite o som de cada um!',
   c:[['perro','cachorro','🐶'],['gato','gato','🐱'],['pájaro','pássaro','🐦'],['pez','peixe','🐟'],['caballo','cavalo','🐴'],['vaca','vaca','🐮'],['león','leão','🦁'],['mono','macaco','🐵']],
   q:[["'Cachorro' em espanhol:",['perro','gato','pez'],'Perro (com rr vibrante).']]},
  {id:'esk5', t:'Família', intro:'Quem é quem na <b>família</b>?',
   c:[['mamá','mamãe','👩'],['papá','papai','👨'],['hermana','irmã','👧'],['hermano','irmão','👦'],['abuela','avó','👵'],['abuelo','avô','👴'],['bebé','bebê','👶']],
   q:[["'Abuela' é a...",['avó','irmã','mãe'],'Abuela = avó.']]}
 ]
},
{
 id:'es1', course:'es', t:'Básico 1', lvl:'A1', color:'#E63B2E', desc:'Apresentações, ser e estar, presente e o verbo gustar.',
 lessons:[
  {id:'es1-1', t:'Cumprimentos e apresentações', intro:'Frases prontas para <b>se apresentar</b>. Em espanhol o <b>h</b> é mudo e o <b>j</b> soa como um “r” forte: <i>Juan</i> = “Ruan”.',
   c:[['¿Cómo estás?','Como você está?','🙂'],['Estoy bien, gracias.','Estou bem, obrigado.','👍'],['¿Cómo te llamas?','Como você se chama?','❓'],['Me llamo Ana.','Eu me chamo Ana.','🙋'],['Mucho gusto.','Muito prazer.','🤝'],['¿De dónde eres?','De onde você é?','🌎'],['Soy de Brasil.','Sou do Brasil.','🇧🇷']],
   q:[["'Como você se chama?'",['¿Cómo te llamas?','¿Cómo llamas?','¿Qué es tu nombre?'],'Llamarse = chamar-se.'],["Em espanhol, perguntas começam com...",['¿','?','¡'],'Ponto de interrogação invertido no início.']]},
  {id:'es1-2', t:'Ser e estar', intro:'Como no português: <b>ser</b> para características e origem (soy alto), <b>estar</b> para estados e localização (estoy cansado, está en casa). Presente: soy/eres/es — estoy/estás/está.',
   c:[['Soy brasileña.','Sou brasileira.','🇧🇷'],['Estoy cansado.','Estou cansado.','😴'],['Ella es médica.','Ela é médica.','🩺'],['Estamos en casa.','Estamos em casa.','🏠'],['¿Dónde está el baño?','Onde fica o banheiro?','🚻']],
   q:[["Ella ___ muy simpática.",['es','está','son'],'Característica → ser.'],["¿Dónde ___ el hotel?",['está','es','hay'],'Localização → estar.']]},
  {id:'es1-3', t:'Artigos e gênero', intro:'<b>el</b> (o), <b>la</b> (a), <b>los</b> (os), <b>las</b> (as), <b>un/una</b>. Atenção: <i>el agua</i> (feminino, mas usa el), <i>la leche</i> e <i>la sal</i> (femininos em espanhol!).',
   c:[['el libro','o livro','📖'],['la casa','a casa','🏠'],['los chicos','os meninos','👦'],['las mesas','as mesas','🪑'],['la leche','o leite','🥛'],['el agua','a água','💧'],['una ciudad','uma cidade','🏙️']],
   q:[["___ leche está fría.",['La','El','Lo'],'Leche é feminino em espanhol.'],["'Os carros' →",['los coches','las coches','el coches'],'Coche é masculino.']]},
  {id:'es1-4', t:'Presente dos verbos regulares', intro:'Três grupos: <b>-ar</b> (hablar → hablo, hablas, habla), <b>-er</b> (comer → como, comes, come), <b>-ir</b> (vivir → vivo, vives, vive).',
   c:[['Hablo español.','Eu falo espanhol.','🗣️'],['¿Dónde vives?','Onde você mora?','📍'],['Comemos a las dos.','Comemos às duas.','🍽️'],['Ella trabaja en un banco.','Ela trabalha em um banco.','🏦'],['¿Qué estudias?','O que você estuda?','📚']],
   q:[["Yo ___ (comer) pizza.",['como','come','comes'],'Yo → -o.'],["Nosotros ___ (vivir) aquí.",['vivimos','vivemos','viven'],'-ir → -imos.']]},
  {id:'es1-5', t:'Verbo gustar (gostar)', intro:'<b>Gustar</b> funciona ao contrário do português: <i>me gusta</i> + singular, <i>me gustan</i> + plural. Literalmente: “o café me agrada”.',
   c:[['Me gusta el café.','Eu gosto de café.','☕'],['Me gustan los perros.','Eu gosto de cachorros.','🐶'],['¿Te gusta bailar?','Você gosta de dançar?','💃'],['No me gusta.','Não gosto.','🙅'],['A ella le gusta leer.','Ela gosta de ler.','📖']],
   q:[["Me ___ las películas.",['gustan','gusta','gusto'],'Plural → gustan.'],["'Ele gosta de futebol' →",['Le gusta el fútbol.','Él gusta fútbol.','Se gusta el fútbol.'],'A él le gusta…']]},
  {id:'es1-6', t:'Comida e compras', intro:'Vocabulário de <b>comida</b> e para pagar.',
   c:[['el pan','o pão','🍞'],['el queso','o queijo','🧀'],['el pollo','o frango','🍗'],['la manzana','a maçã','🍎'],['¿Cuánto cuesta?','Quanto custa?','💲'],['La cuenta, por favor.','A conta, por favor.','🧾']],
   q:[["'Frango' em espanhol:",['pollo','polvo','pollito'],'Polvo = pó!']]}
 ]
},
{
 id:'es2', course:'es', t:'Básico 2', lvl:'A2', color:'#1F4FD1', desc:'Passado, futuro, comparações e falsos amigos.',
 lessons:[
  {id:'es2-1', t:'Passado (pretérito indefinido)', intro:'Passado de ações terminadas: <b>hablé, comí, viví</b>. Irregulares comuns: ir/ser → <b>fui</b>, hacer → <b>hice</b>, tener → <b>tuve</b>.',
   c:[['Ayer comí paella.','Ontem comi paella.','🥘'],['Fui al cine.','Fui ao cinema.','🎬'],['¿Qué hiciste?','O que você fez?','🤔'],['Hablé con mi madre.','Falei com minha mãe.','📞'],['Viajamos a México.','Viajamos para o México.','🇲🇽']],
   q:[["Ayer yo ___ al parque.",['fui','iba','voy'],'Ir → fui.'],["¿Qué ___ tú el sábado?",['hiciste','hizo','haces'],'Hacer (tú) → hiciste.']]},
  {id:'es2-2', t:'Futuro próximo (ir a + verbo)', intro:'Futuro próximo, igual ao português: <b>voy a</b> + verbo. Repare no <b>a</b>: <i>Voy <b>a</b> estudiar</i>.',
   c:[['Voy a estudiar.','Vou estudar.','📚'],['¿Qué vas a hacer?','O que você vai fazer?','❔'],['Vamos a viajar en julio.','Vamos viajar em julho.','✈️'],['Va a llover.','Vai chover.','🌧️']],
   q:[["Mañana ___ trabajar.",['voy a','voy','vou'],'Ir + a + infinitivo.']]},
  {id:'es2-3', t:'Comparativos', intro:'<b>más ... que</b> (mais que), <b>menos ... que</b> (menos que), <b>tan ... como</b> (tão quanto). Irregulares: mejor, peor.',
   c:[['Ella es más alta que yo.','Ela é mais alta que eu.','📏'],['Es menos caro que el otro.','É menos caro que o outro.','💰'],['Es tan grande como tu casa.','É tão grande quanto sua casa.','🏠'],['Es el mejor restaurante.','É o melhor restaurante.','⭐']],
   q:[["Tan alto ___ su padre.",['como','que','de'],'Tan … como.']]},
  {id:'es2-4', t:'Falsos amigos', intro:'Palavras parecidas com o português, mas com <b>outro sentido</b>. Cuidado!',
   c:[['embarazada','grávida','🤰'],['exquisito','delicioso','😋'],['oficina','escritório','🏢'],['un rato','um momento','⏱️'],['polvo','pó','🌫️'],['la cena','o jantar','🍽️'],['apellido','sobrenome','🪪'],['largo','comprido','📏']],
   q:[["'Estoy embarazada' significa...",['Estou grávida','Estou envergonhada','Estou embaraçada'],'Envergonhado = avergonzado.'],["'Oficina' em espanhol é...",['escritório','oficina mecânica','fábrica'],'Oficina mecânica = taller.']]},
  {id:'es2-5', t:'Hay e está (tem e fica)', intro:'<b>Hay</b> = existe/tem (hay un banco). <b>Está</b> = localiza algo conhecido (el banco está cerca).',
   c:[['Hay un banco cerca.','Tem um banco perto.','🏦'],['¿Hay wifi?','Tem wi-fi?','📶'],['El banco está a la derecha.','O banco fica à direita.','➡️'],['No hay leche.','Não tem leite.','🥛']],
   q:[["¿___ una farmacia por aquí?",['Hay','Está','Es'],'Existência → hay.']]}
 ]
},
{
 id:'esv', course:'es', t:'Viagens', lvl:'A2', color:'#18A86B', desc:'Aeroporto, hotel, restaurante, direções e emergências.',
 lessons:[
  {id:'esv1', t:'No aeroporto', intro:'Frases para o <b>aeroporto</b> e a imigração.',
   c:[['¿Dónde está la puerta de embarque?','Onde fica o portão de embarque?','🚪'],['Mi vuelo está retrasado.','Meu voo está atrasado.','⏰'],['Aquí tiene mi pasaporte.','Aqui está meu passaporte.','🛂'],['Estoy de vacaciones.','Estou de férias.','🏖️'],['¿Ventanilla o pasillo?','Janela ou corredor?','💺']],
   q:[["'Atrasado' (voo) →",['retrasado','atrasado','tardío'],'Em espanhol: retrasado.']]},
  {id:'esv2', t:'No hotel', intro:'<b>Reserva</b> e <b>check-in</b>.',
   c:[['Tengo una reserva.','Tenho uma reserva.','🏨'],['Una habitación doble.','Um quarto duplo.','🛏️'],['¿El desayuno está incluido?','O café da manhã está incluído?','🥐'],['¿Cuál es la contraseña del wifi?','Qual é a senha do wi-fi?','📶'],['El aire acondicionado no funciona.','O ar-condicionado não funciona.','❄️']],
   q:[["'Quarto' de hotel →",['habitación','cuarto de baño','sala'],'Habitación.']]},
  {id:'esv3', t:'No restaurante', intro:'Pedir comida com educação: <b>quisiera</b> = eu gostaria.',
   c:[['Una mesa para dos, por favor.','Uma mesa para dois, por favor.','🍽️'],['¿Me trae la carta?','Pode me trazer o cardápio?','📋'],['Quisiera el pescado.','Eu gostaria do peixe.','🐟'],['¿Qué me recomienda?','O que me recomenda?','👨‍🍳'],['Soy alérgico al maní.','Sou alérgico a amendoim.','🥜']],
   q:[["'Cardápio' →",['la carta','el cardápio','la lista'],'La carta / el menú.']]},
  {id:'esv4', t:'Direções', intro:'Pedir e entender <b>direções</b>.',
   c:[['¿Cómo llego al museo?','Como chego ao museu?','🏛️'],['Gire a la izquierda.','Vire à esquerda.','⬅️'],['Siga todo recto.','Siga em frente.','⬆️'],['¿Está lejos?','É longe?','📍'],['Un billete de ida y vuelta.','Uma passagem de ida e volta.','🎫']],
   q:[["'Esquerda' →",['izquierda','esquierda','siniestra'],'Izquierda.']]},
  {id:'esv5', t:'Emergências', intro:'Na Espanha e em toda a União Europeia, o número de emergência é <b>112</b>.',
   c:[['Necesito un médico.','Preciso de um médico.','🩺'],['¡Llame a una ambulancia!','Chame uma ambulância!','🚑'],['Me duele la cabeza.','Estou com dor de cabeça.','🤕'],['¡Ayuda!','Socorro!','🆘'],['He perdido mi pasaporte.','Perdi meu passaporte.','🛂']],
   q:[["'Dói minha cabeça' →",['Me duele la cabeza.','Me dolor cabeza.','Tengo duele.'],'Doler funciona como gustar.']]}
 ]
}
);
