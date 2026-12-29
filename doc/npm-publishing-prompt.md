# MathJSLab — Publicação local no npm por Staged Packages e 2FA

Conduza a publicação seguindo o processo já implementado no repositório.
Examine os arquivos atuais antes de executar comandos; não dependa apenas deste
resumo.

## Ambiente e escopo

Repositório:
`H:\workarea\mathjslab-project\mathjslab-repositories\mathjslab-markdown`

Referência, somente leitura:
`H:\workarea\mathjslab-project\mathjslab-repositories\mathjslab`

Publicação iniciada na VM-01, Windows, PowerShell 7 e terminal do VSCode.

Conta npm: `sergiolindau`.

Confirme os caminhos, o estado Git, as alterações existentes e as versões
instaladas de Node.js/npm. Preserve todas as alterações existentes.

Leia principalmente:

- `package.json`
- `script/npm-release.mjs`
- `script/npm-stage-session.ps1`
- `script/npm-stage-run.ps1`
- `test/release/npm-release.test.mjs`
- `test/release/npm-stage-session.test.ps1`
- `doc/npm-publishing.md`

A documentação contém registros históricos: use os registros mais recentes e
confirme o estado no registro npm.

## Regras de autorização

Este prompt descreve o procedimento; não concede autorização permanente para
publicar.

Você pode examinar arquivos, consultar o registro e executar testes locais não
destrutivos.

Solicite autorização explícita antes de:

- Alterar a versão ou as notas de release.
- Enviar um pacote ao staging.
- Repetir um envio que falhou ou teve resultado incerto.
- Realizar commits, pushes, tags ou releases no GitHub.
- Alterar credenciais, configurações da conta ou políticas do pacote.

Não utilize publicação direta, OIDC, Trusted Publishing ou CI/CD. Não
automatize a aprovação humana com 2FA. Não enfraqueça TLS nem configurações de
segurança. Não modifique outros repositórios.

## Autenticação existente

Use o token Stage Only já configurado para `mathjslab` e `mathjslab-markdown`.
Não crie outro token nem substitua o existente por padrão.

Armazenamento: `%LOCALAPPDATA%\MathJSLab\npm-stage\token.clixml`

Configuração separada: `%USERPROFILE%\.npmrc-stage`

Conteúdo esperado:

```ini
registry=https://registry.npmjs.org/
//registry.npmjs.org/:_authToken=${NPM_TOKEN}
```

O token é protegido pelo Windows DPAPI e depende do mesmo usuário e máquina.
Não copie a credencial para outra máquina.

Os scripts `release:stage`, `release:complete` e `release:resume` carregam
automaticamente a sessão segura em um processo filho PowerShell e restauram o
ambiente ao terminar.

Execute-os no contexto do mantenedor que armazenou a credencial. Se o sandbox
impedir acesso ao DPAPI ou à rede, utilize o mecanismo de aprovação do
ambiente; não altere ACLs nem migre a credencial.

Nunca imprima tokens, arquivos de credenciais, dumps de ambiente, senhas, OTPs
ou códigos de recuperação. Não coloque segredos em argumentos, logs ou arquivos
versionados.

Para consultas manuais, use uma sessão delimitada no mesmo processo PowerShell:

```powershell
try {
    & ./script/npm-stage-session.ps1 -Action Enter
    npm whoami --fetch-retries=0 --fetch-timeout=15000 --logs-max=0
    npm stage list mathjslab-markdown --json --fetch-retries=0 --fetch-timeout=15000 --logs-max=0
} finally {
    & ./script/npm-stage-session.ps1 -Action Leave
}
```

Apresente apenas os resultados necessários e sanitizados.

## Preparação de uma nova versão

Primeiro verifique se já existe um candidato preservado ou um estágio pendente
para a versão desejada.

Se já existir candidato, examine seu recibo e sua integridade. Não o substitua
nem execute novamente a preparação automaticamente.

Para uma nova versão, após aprovação da versão e das notas:

1. Atualize `package.json`, os campos de versão do lockfile e `CHANGES.md`.
2. Preserve as dependências e demais alterações existentes.
3. Execute:

```shell
npm run release:prepare
```

Esse comando realiza os gates locais, build, verificação da distribuição e
empacotamento. Confira sua definição atual antes de executar.

Execute também os testes de navegador e de consumo adequados às mudanças.
Registre exatamente quais suites foram executadas; não declare que
`release:validate` passou se executou apenas parte dele.

Não execute `do:all` como simples validação: ele pode iniciar um envio. Não
execute `release:validate` sobre um candidato existente sem analisar sua etapa
de preparação.

## Artefato imutável

O candidato fica em:

```text
test-results/npm-release/mathjslab-markdown-VERSION/
    mathjslab-markdown-VERSION.tgz
    release.json
```

O recibo vincula pacote, versão, registry, dist-tag, SHA-512 e SHA-1.

Há também uma cópia compatível do tarball na raiz. O envio utiliza o arquivo
preservado em `test-results`.

Antes de enviar:

- Recalcule SHA-512 e SHA-1 e compare com `release.json`.
- Confira versão, registry e dist-tag.
- Confira o conteúdo do pacote e a ausência de credenciais.
- Apresente os testes e solicite autorização para o envio.

Não edite o recibo. Não reconstrua o tarball durante a aprovação ou a retomada.
Não execute `clean:results` ou `clean:all` enquanto houver release em
andamento. Não execute processos de release simultâneos.

## Envio ao staging

Somente após autorização explícita:

```shell
npm run release:stage
```

O helper consulta o registro e o staging, valida o candidato e envia o tarball
preservado com scripts de lifecycle desabilitados.

Sucesso significa recebimento pelo staging, não publicação efetiva.

Registre o ID retornado e confira, por consulta, versão, tag e integridade
disponível. O estado inicial pode ser `validating`: aguarde a validação do npm
antes da aprovação humana.

Não aprove, rejeite ou altere dist-tags automaticamente.

## Falhas e novas tentativas

`FETCH_ERROR`, `ECONNRESET` ou timeout podem deixar a entrega incerta.

Depois de uma falha:

1. Preserve tarball, recibo e `submission-attempted`.
2. Consulte staging e registro público.
3. Se houver estágio correspondente, não reenvie.
4. Se já estiver publicado, confira os hashes e a tag.
5. Se não houver estágio nem publicação, apresente o diagnóstico.
6. Só tente novamente após nova autorização explícita:

```shell
npm run release:stage -- --retry
```

O marcador `submission-attempted` impede reenvio automático. Nunca o apague
para contornar essa proteção.

Não implemente polling contínuo nem fallback para `npm publish`.

Os timeouts ajustados são:

- Envio: HTTP 300000 ms; processo filho 360000 ms.
- Consultas: HTTP 15000 ms; processo filho 120000 ms.
- Repetições automáticas desabilitadas.

Os diagnósticos devem mostrar apenas códigos permitidos, categoria, duração e
limites. Não exponha mensagens brutas, cabeçalhos ou corpos de resposta.

## Aprovação humana com 2FA

A aprovação é feita pelo mantenedor no site do npm, em Staged Packages.

Ambiente já funcional: DESKTOP-01, Debian, Google Chrome, acessado por RDP,
usando passkey e PIN.

A VM não precisa de Bluetooth, TPM virtual ou chave USB para realizar o envio.
A aprovação ocorre no dispositivo físico.

Informe pacote, versão, tag e ID do estágio. Aguarde minha confirmação de
aprovação. Não solicite segredos pelo chat.

## Confirmação após aprovação

Depois que eu confirmar a aprovação, execute:

```shell
npm run release:complete
```

Esse comando consulta o registro e verifica a publicação; ele não realiza a
aprovação.

Confirme:

- Existência da versão pública.
- SHA-512 e SHA-1 iguais aos do tarball preservado.
- Dist-tag pretendida.
- Preservação das demais tags.
- Metadados e instalação em ambiente isolado, quando aplicável.

Somente depois dessas verificações declare a publicação confirmada. Operações
Git ou outras etapas posteriores continuam dependendo de autorização própria.

Prefira `release:stage` e `release:complete` separados. `release:resume` é
interativo e pode enviar um pacote; não o use como simples consulta.

## Particularidade da rede

A conexão disponível utiliza um roteador de celular.

Houve falhas `ECONNRESET` em uploads anteriores. Consultas pequenas
funcionaram, mas isso não demonstrou capacidade de upload sustentado.

O tarball 0.12.0 tem 47500030 bytes e gera pelo menos 63333376 bytes de
conteúdo base64 no envio. Uma tentativa posterior conseguiu chegar ao staging
pela mesma conexão.

Não considere a causa dos resets confirmada. Não faça testes de upload externos
nem novas tentativas sem autorização. Preserve o candidato e consulte o staging
antes de qualquer repetição.

## Estado conhecido da primeira publicação staged

`mathjslab-markdown@0.12.0` foi recebido com sucesso pelo npm.

Stage ID: `066d68db-9568-4460-a3b5-f91817146e1f`

Tag pretendida: `latest`

Último estado consultado: `validating`

SHA-512:
`sha512-xFOw2c5TJVg2iOEo6LqF/1DfEfMX+rDScyy05out2Rl8qHktdP8n/PSw30aLJ+2ecxjDsf7L+v51+HHqMffMtg==`

SHA-1: `bf6cfe6ae0a4d858699de407104c7e9a244a71e5`

Na última consulta, 0.12.0 ainda não estava pública e `latest` continuava em
0.11.0. A aprovação e a confirmação pública não foram demonstradas neste
registro.

Ao retomar essa versão, comece por consultas. Não prepare nem envie novamente o
pacote. O estado pode ter mudado desde este resumo.

## Forma de trabalho

Comunique resultados e falhas com clareza. Atualize `doc/npm-publishing.md` com
as evidências relevantes. Diferencie preparação local, recebimento no staging,
aprovação humana e publicação pública. Nunca declare o release concluído apenas
porque o envio terminou com sucesso.

Comece pelo diagnóstico somente leitura e informe o estado atual e o próximo
passo autorizado.
