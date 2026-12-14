# Mundo Aberto — idiomas e educação financeira

App para estudar **Inglês, Espanhol, Italiano, Coreano** e **Educação Financeira** no notebook, no celular e no tablet, com perfis para **adultos e crianças**.

## Como abrir no notebook
1. Dê dois cliques em **`iniciar.bat`**.
2. O navegador abre em `http://localhost:8080`. Use **Chrome** ou **Edge** (o microfone da pronúncia funciona melhor neles).
3. Para instalar como aplicativo: no Edge/Chrome, clique no ícone de instalar na barra de endereço.

> Abrir o `index.html` direto (duplo clique) também funciona, mas o microfone e o modo offline precisam do endereço `http://localhost`.

## Como usar no celular e no tablet
O microfone do celular só funciona em endereços **https**. Escolha uma opção:
- **Publicar grátis** (GitHub Pages, Netlify ou Cloudflare Pages): envie esta pasta e abra o link no celular. Depois toque em "Adicionar à tela inicial".
- **Gerar o APK** para Android ou um instalador do Windows: peça ao Claude `/gerar-apk-windows`.

O progresso fica salvo em cada aparelho. Para levar de um aparelho para outro, use **Perfil → Copiar backup** e cole em **Restaurar backup** no outro.

## O que tem
| Parte | O que faz |
|---|---|
| Trilha | Módulos e aulas em ordem (Kids, Básico 1 e 2, Viagens, Intermediário, Avançado, Expert, Vocabulário, IELTS; nos outros idiomas: Kids, Básico 1, Básico 2 e Viagens). |
| Aula | Explicação → exemplos com áudio → exercícios variados (escolha, figura, escuta, montar frase, falar, escrever, ditado). Os erros voltam no fim da aula. |
| Pronúncia | O microfone pinta cada palavra de verde ou vermelho **enquanto você fala** e mostra a nota e uma dica para os sons que você errou. |
| Escrita | Tradução e ditado com correção palavra por palavra; escrita guiada (inglês) com dicas de erros comuns de brasileiros. |
| Revisar | Repetição espaçada: os cartões voltam em 1, 2, 4, 7, 15, 30 e 60 dias. |
| Provas | Prova de cada módulo (70% para aprovar e ganhar o carimbo no passaporte) e teste de nivelamento de inglês. |
| Finanças | Kids, Básico, Intermediário e Avançado, simulador de juros compostos e calculadora 50-30-20. |
| Modo Criança | Figuras, botões maiores, aulas mais curtas e comemorações. |
| Progresso | Calendário de estudo de 26 semanas, recorde de sequência, porcentagem de acertos, cartões dominados e aulas por curso. |
| Busca rápida | `Ctrl K` (ou `/`) encontra qualquer aula, prova ou palavra em todos os cursos. |
| Aparência | Tema automático, claro ou escuro; sons e vibração podem ser desligados no Perfil. |
| Atalhos nas aulas | `1` a `4` escolhem a resposta, `Enter` continua, `Esc` pergunta se quer sair. |

## Como adicionar aulas
O conteúdo fica em arquivos simples: `data.js` (inglês), `espanhol.js`, `italiano.js`, `coreano.js` e `financas.js`. Copie um bloco de aula e edite:

```js
{id:'b1-17', t:'Título da aula', intro:'Explicação em português',
 c:[['frase no idioma','tradução','emoji opcional']],
 q:[['Pergunta', ['RESPOSTA CERTA','errada','errada'], 'explicação']]}
```
A primeira alternativa de cada pergunta é sempre a correta (o app embaralha). Use um `id` novo e único. Depois de editar, aumente a versão em `sw.js` (`mundo-aberto-v6`) para os aparelhos baixarem o conteúdo novo.

O conteúdo de finanças é educativo e geral; regras de impostos e de produtos mudam. Confira sempre as regras atuais.
