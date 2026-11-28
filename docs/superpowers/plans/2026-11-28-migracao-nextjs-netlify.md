# Plano de implementação da migração do Movimente-se

**Objetivo.** Migrar o site institucional para Next.js com TypeScript, preservando o conteúdo, a identidade visual e os caminhos que a comunidade já utiliza.

**Arquitetura.** O App Router gera HTML estático em `client/out`. As páginas compartilham cabeçalho, rodapé, metadados e componentes de conteúdo. Menu mobile, tema, vídeo, abas da equipe e diálogo usam somente a interatividade necessária no navegador.

**Stack.** Next.js 16, React 19, TypeScript, CSS existente e Netlify. As imagens responsivas WebP e a mídia do projeto continuam em `client/public/assets`.

## 1. Preparação e critérios de aceite

- [x] Criar a branch `migracao/nextjs-netlify` a partir do checkout Git existente. Inventariar as quatro páginas públicas, a tela de acesso e as URLs antigas.
- [x] Registrar a referência no navegador em 360 px e 1440 px. Inventariar menu, tema, abas, formulário, imagens, vídeo sob demanda, links de contato e navegação por teclado.
- [x] Definir como critérios de aceite as mesmas seções, textos, fotos, canais oficiais e destinos. Incluir menu em orientação horizontal, links diretos e preferência por movimento reduzido na matriz de teste.

## 2. Fundação e rotas

- [x] Criar `client/package.json`, `client/tsconfig.json` e `client/next.config.ts`. Configurar `output: 'export'` e rotas com barra final. Fixar a versão de Node usada pelo build.
- [x] Implementar `client/src/app/layout.tsx`, `globals.css` e metadados compartilhados. Migrar as páginas para `/`, `/atividades/`, `/sobre/`, `/equipe/` e `/login/`. Preservar a diretiva de indexação do acesso restrito e seu contrato de envio para `POST /login`.
- [x] Configurar o build e a pasta de publicação em `netlify.toml`. Redirecionar as cinco URLs `.html` em `client/public/_redirects`. Preservar os IDs de âncora e implementar a página 404.

## 3. Conteúdo e interação

- [x] Implementar `SiteShell`, `SiteHeader`, `SiteFooter` e `ThemeToggle`. Preservar a navegação principal, os atalhos de participação e apoio, o tema persistido e o foco do teclado no menu móvel.
- [x] Definir o catálogo em `client/src/data/activities.ts`, com `ActivityCard` usado na home e em Atividades. Guardar as diferenças editoriais de destaque junto da atividade e calcular os totais a partir dos grupos.
- [x] Definir os grupos e integrantes em `client/src/data/team.ts`. Renderizar os cartões no HTML e usar `TeamTabs` para seleção por toque, clique, setas, Home e End.
- [x] Isolar `ProjectVideo`, `InstagramDialog` e as animações de entrada. Solicitar o MP4 após o clique, manter o estado de erro recuperável e devolver o foco depois de fechar o diálogo.
- [x] Atualizar o README com execução local, edição do conteúdo e publicação. Retirar os arquivos legados e a documentação de trabalho da pasta publicada depois que as rotas correspondentes estiverem prontas.

## 4. Verificação e entrega

- [x] Rodar a checagem do TypeScript e o build de produção. Verificar HTML das cinco páginas, ativos referenciados, metadados, contagens, redirecionamentos e presença do 404.
- [x] Executar a matriz de navegador em celular, tablet e desktop. Conferir navegação por teclado, preferência de tema, abas, foco do diálogo, links profundos, vídeo e ausência de rolagem horizontal.
- [x] Comparar as capturas com a referência e revisar as diferenças de layout, textos e caminhos públicos. Registrar as verificações realizadas e as limitações observadas.
- [x] Validar em Deploy Preview da Netlify. O preview antecede qualquer promoção para o site público.

## Revisão para publicação

- Um visitante que recebe o link antigo de uma atividade chega ao cartão correspondente, inclusive com o fragmento da URL.
- O projeto fica utilizável em uma tela pequena e com teclado. Menu ou diálogo aberto não impede a pessoa de retornar ao conteúdo.
- As imagens e a capa carregam sem adiantar o download do MP4. O estado de erro do vídeo oferece nova tentativa.
- A tela de acesso conserva seus campos e o destino da integração existente. A homologação do backend exige uma integração de teste autorizada.
- Links externos, descrições sociais e ativos usados no export continuam correspondendo ao conteúdo institucional.

## Evidências

- Conferência dos títulos e metadados das cinco páginas, das cinco regras de redirecionamento, dos dez cartões do catálogo, dos três destaques, das sete âncoras existentes e dos 21 integrantes.
- Resolução de 78 arquivos de mídia usados nas páginas. Os documentos de trabalho passaram para `docs`.
- A [execução automatizada](https://github.com/Artur-MF/movimente-se/actions/runs/46160482038) confirmou a checagem de tipos, a geração das páginas estáticas e 39 testes Playwright. Três casos foram marcados como específicos de outros tamanhos de tela.
- A home no site atual e na [prévia da Netlify](https://deploy-preview-1--movimentese.netlify.app/) foi comparada no navegador em 360 px e 1440 px. Cabeçalho, título, enquadramento da imagem e posição dos botões preservaram a composição.
- Na prévia da Netlify, o menu em 360 px abriu com foco em Início, a aba de Bolsistas mostrou sete cartões e `/atividades.html#idosos` chegou ao cartão correspondente. O vídeo reproduziu após o clique.
- Ubuntu 24.04 foi selecionado para a suíte porque a imagem mais recente do GitHub Actions não aceita a instalação do Chromium da versão usada pelo projeto.
