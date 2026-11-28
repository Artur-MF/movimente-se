# Movimente-se

Site institucional do projeto de extensão do IF Sudeste MG, Campus Cataguases. O projeto oferece atividades gratuitas de esporte, saúde e lazer e divulga as inscrições pelos seus canais oficiais.

[Acessar o site](https://movimentese.netlify.app/)

## Executar localmente

O site usa HTML, CSS e JavaScript. Com o Python 3 instalado, rode os comandos abaixo para clonar o repositório e iniciar um servidor local.

```sh
git clone https://github.com/Artur-MF/movimente-se.git
cd movimente-se
python -m http.server 8000 --bind 127.0.0.1 --directory client/public
```

Abra [localhost:8000](http://localhost:8000/).

## Estrutura do repositório

| Caminho | Conteúdo |
| --- | --- |
| [`client/public/`](client/public/) | Páginas inicial, atividades, sobre, equipe e acesso da equipe |
| [`client/public/css/`](client/public/css/) e [`client/public/js/`](client/public/js/) | Estilos, menu, tema e demais interações |
| [`client/public/assets/`](client/public/assets/) | Imagens, identidade visual e vídeo |
| [`docs/referencia/`](docs/referencia/) | Contexto do projeto, auditoria mobile e notas sobre o vídeo |
| [`docs/acervo/`](docs/acervo/) | Materiais de referência da equipe |
| [`netlify.toml`](netlify.toml) e [`client/public/_headers`](client/public/_headers) | Pasta publicada e cabeçalhos de segurança |

## Variáveis de ambiente

O site estático funciona sem variáveis de ambiente. O [`.env.example`](.env.example) registra essa configuração. Arquivos `.env` locais ficam fora do Git e da pasta publicada.

Se uma integração futura precisar de credenciais, use as variáveis de ambiente da Netlify com acesso restrito ao serviço que as utiliza. Qualquer valor enviado ao navegador fica visível para os visitantes.

## Publicação na Netlify

O [`netlify.toml`](netlify.toml) publica `client/public` a partir da raiz do repositório. O site dispensa comando de compilação. Use o Deploy Preview de um pull request para conferir as páginas no celular e no desktop, os links de inscrição e o vídeo antes de publicar.

`/login.html` orienta a equipe a solicitar acesso pelo canal oficial. As inscrições e os contatos do público são feitos pelos links nas páginas do projeto.

## Segurança

Para relatar uma vulnerabilidade, siga as orientações da [política de segurança](SECURITY.md).
