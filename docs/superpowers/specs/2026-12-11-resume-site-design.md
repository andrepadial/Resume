# Site do currículo de André Padial: design

Data: 2026-12-11. Status: aprovado pelo André em 2026-12-11.

## Intenção
Substituir o site de CV de 2021 (template antigo) por um site moderno, limpo e rápido, que um recrutador entenda em poucos segundos e que passe nos filtros de triagem. Público: recrutadores de bancos e fintechs brasileiras e de empresas internacionais.

## Objetivos
- Responsivo, com menu hambúrguer, tema claro e escuro.
- Bilíngue PT/EN com alternador por bandeira, lembrando a escolha do visitante.
- Conteúdo fiel ao CV "Padial_Resume_2027_V1", sem métricas inventadas.
- Publicado em https://www.andrepadial.com/Resume/ via Vercel.
- Texto real no HTML (legível por ATS e robôs), metadados de SEO e dados estruturados (JSON-LD Person).
- Carga rápida: sem framework, sem build, imagens otimizadas.

## Não objetivos
- Sem backend, sem Supabase, sem formulário com servidor, sem analytics na v1.
- Sem CMS. O conteúdo é editado em arquivos JSON.

## Anti-objetivos (falha mesmo que "funcione")
- Telefone ou e-mail em texto aberto no HTML.
- Animações que atrasam a leitura ou quebram em celular.
- Tradução com erro técnico bancário.
- Quebrar o que já roda em www.andrepadial.com.

## Restrições
- www.andrepadial.com pertence ao projeto Vercel `andrepadial-hub`; o site do currículo será um projeto Vercel próprio, com basePath `/Resume`, e o hub precisa de um rewrite `/Resume` e `/Resume/:path*` para ele. [Não Verificado] O conteúdo do hub não foi lido; o rewrite deve ser conferido lá antes de mexer.
- Repositório: andrepadial/Resume, branch master. O site de 2021 está preservado no commit 41acb56 do histórico. A branch e a tag de backup não puderam ser enviadas (403).

## Abordagens consideradas
1. HTML/CSS/JS puros com textos em JSON por idioma. ESCOLHIDA (decisão do arquiteto, aceita pelo André): rápida, sem build, simples de manter.
2. Astro com rotas por idioma. Melhor indexação por idioma, mas exige build e Node.
3. Angular. Padrão da ASA, porém pesado para uma página de CV, com pior SEO e carga.

## Decisões já tomadas com o André
- Idiomas: PT e EN, com alternador de bandeira.
- Contato: LinkedIn visível e botão que revela o e-mail ao clique; telefone fora do HTML.
- Supabase: não usar.

## Estrutura da página
1. Topo fixo: logo/nome, menu hambúrguer (âncoras), alternador de idioma, botão de tema, botão "Baixar CV (PDF)".
2. Hero: nome, título (Core Banking Specialist | Senior .NET Engineer | Cloud Migration & Digital Banking Transformation Lead), localização, resumo curto, 4 números animados (100+ sistemas migrados, 150+ APIs, 1M+ clientes no Banco Original, 99%+ de disponibilidade).
3. Destaques da carreira (8 itens do CV).
4. Experiência em linha do tempo (ASA, Sofisa, Modal, Daycoval, Rendimento, Crefisa, Original), cargos expansíveis, métricas em destaque.
5. Skills por categoria, com os termos do CV.
6. Formação, certificações, idiomas.
7. Contato.

## Fica a cargo de quem constrói
Paleta, tipografia, microanimações, ícones de bandeira (SVG próprio), nomes de arquivos, estrutura de pastas, regras de acessibilidade (contraste AA, foco visível, `prefers-reduced-motion`).

## Respostas do André às pendências
- PDF para download: publicar o PDF atual como está (contém telefone e e-mail; o André aceitou). O telefone continua fora do HTML.
- Foto: usar a foto enviada no chat (retrato, fundo de escritório) no hero; será otimizada (WebP/JPEG, recortada em quadrado).
- Tradução PT: aprovada para seguir; Claude escreve a partir do CV em inglês e o André revisa no site publicado.
