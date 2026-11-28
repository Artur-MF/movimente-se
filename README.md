# Movimente-se

Site institucional do projeto de extensão do IF Sudeste MG, Campus Cataguases. O site reúne atividades gratuitas de saúde, esporte e lazer e direciona inscrições e contatos para os canais oficiais.

## Executar localmente

Use Node.js 24 e npm. Os comandos da aplicação partem da pasta `client`.

```sh
cd client
npm install
npm run dev
```

Acesse [localhost:3000](http://localhost:3000).

## Atualizar conteúdo

| Conteúdo | Local |
| --- | --- |
| Atividades e destaques da home | `client/src/data/activities.ts` |
| Integrantes e grupos da equipe | `client/src/data/team.ts` |
| Links de inscrição, apoio e redes sociais | `client/src/data/site.ts` |
| Páginas e estilos | `client/src/app/` |
| Cabeçalho, rodapé, cartões e interações | `client/src/components/` |
| Imagens e vídeo | `client/public/assets/` |

Cada atividade possui um identificador usado no link direto. As três atividades da home usam os mesmos registros do catálogo e podem ter um resumo próprio para a home. Os totais das atividades e da equipe são calculados a partir das listas. As variantes WebP para as imagens de projetos ficam em `assets/optimized/responsive/`. A capa e o vídeo ficam em `assets/videos/`.

## Verificar antes de publicar

```sh
npm run typecheck
npm run build
npx playwright install chromium
npm test
```

A suíte usa a saída de produção em `out` e cobre desktop, tablet e celular. Para navegar nessa saída localmente, execute `npm run preview` e acesse [localhost:4173](http://localhost:4173). Para usar um preview remoto nos testes, configure `PLAYWRIGHT_BASE_URL` com o endereço do preview.

## Publicar na Netlify

A configuração na raiz do repositório usa `client` como base, executa `npm run build` e publica `out`. As URLs antigas terminadas em `.html` redirecionam para as rotas do Next.js. Para testar uma mudança fora da produção, use o Deploy Preview do pull request em um projeto integrado ao repositório.

A tela `/login/` mantém o formulário legado com o destino `POST /login`. A validação do acesso depende do serviço responsável por este endpoint. Os testes do site verificam o formulário sem enviar dados pessoais.

[Plano da migração](docs/superpowers/plans/2026-11-28-migracao-nextjs-netlify.md)
