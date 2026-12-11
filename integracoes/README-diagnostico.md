# Diagnóstico · para onde vai o lead

Quando a pessoa termina o diagnóstico (na tela "Montando a planta"), o site manda o lead para dois lugares:

1. **E-mail** para `marcelomelo.nold@gmail.com`, pelo FormSubmit. O assunto já diz a temperatura:
   `Diagnóstico · QUENTE · Nome do negócio · nota 62`.
   No e-mail vêm todas as respostas, um link de WhatsApp com a mensagem das 48 horas pronta
   e o **link do retrato**, que abre o resultado da pessoa para você baixar o PDF e mandar.
2. **Google Planilha**, se a URL do Apps Script estiver configurada (passo a passo abaixo).

## Ligar a planilha (uma vez, uns 5 minutos)

1. Crie uma planilha nova no Google Drive (ex.: "Nold · Leads do diagnóstico").
2. Na planilha: **Extensões → Apps Script**.
3. Apague o que estiver no editor e cole todo o conteúdo de `diagnostico-planilha.gs`. Salve.
4. (Opcional) Escolha a função `teste` no menu de cima e clique em **Executar**. Autorize com a sua conta.
   Deve aparecer uma linha "Teste" na aba **Leads**. Pode apagar depois.
5. **Implantar → Nova implantação** → tipo **App da Web**.
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
6. Copie a URL que termina em `/exec`.
7. Cole a URL em `src/pages/diagnostico.astro`, no campo `planilha:` do `cfg`, e publique o site.

Se um dia mudar o script, use **Implantar → Gerenciar implantações → editar → Nova versão**,
assim a URL continua a mesma.

## Primeira vez do FormSubmit

Se o FormSubmit pedir confirmação, chega um e-mail "Confirm your email" no Gmail.
É só clicar em confirmar uma vez. Os formulários antigos do site já usavam esse mesmo e-mail.

## Fase 2 (precisa da API do WhatsApp)

- Mandar o PDF sozinho para o WhatsApp da pessoa.
- Avisar o Marcelo no WhatsApp na hora em que entra um lead quente.

Até lá: o e-mail chega na hora, com o assunto QUENTE/MORNO/FRIO, o link do retrato (PDF) e a mensagem pronta.
