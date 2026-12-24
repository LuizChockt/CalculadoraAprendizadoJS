# Calculadora JavaScript

Comecei esta calculadora em 2023, quando estava aprendendo JavaScript. Hoje ela aceita uma expressão inteira e permite voltar a uma conta para mudar só uma parte.

[**Experimentar a calculadora →**](https://luizchockt.github.io/CalculadoraAprendizadoJS/)

![Interface da calculadora](./assets/screenshot.png)

## O que faz

- Soma, subtração, multiplicação e divisão com precedência de operações. Por exemplo, `2 + 3 * 4` resulta em `14`.
- Parênteses, sinais negativos e decimais com ponto ou vírgula.
- Expressões coladas com `×`, `÷` e `−`, como `6 × (2 − 1)`.
- Entrada por teclado e botões. Usa `=` ou Enter no campo para calcular e Esc para limpar.
- Seleciona uma das cinco últimas operações para recuperar a expressão e o resultado. Edita a conta e pressiona Enter para recalcular.
- **Limpar histórico** apaga a lista e mantém a conta atual. Ao recarregar a página, tudo é apagado.
- Avisa quando a expressão está incompleta ou há uma divisão por zero.
- **Copiar resultado** usa a precisão exibida e omite o separador de milhar. Assim, `1.234,5` é copiado como `1234,5` para usar em outra operação.
- Interface que acompanha os temas claro e escuro do sistema.

## Executar

Não é necessário instalar dependências para a aplicação. Serve a pasta por HTTP, porque o JavaScript usa módulos ES:

```bash
git clone https://github.com/LuizChockt/CalculadoraAprendizadoJS.git
cd CalculadoraAprendizadoJS
python -m http.server 8000
```

Abre **http://localhost:8000**. Outra opção é a extensão Live Server do VS Code.

## Testar

Os testes usam o executor nativo do Node.js; não há dependências npm.

```bash
# Node.js 22 ou superior
npm test
```

Cobertura de comportamento: precedência, agrupamento, sinais, decimais, entradas inválidas, divisão por zero e rejeição de código executável. O workflow em `.github/workflows/tests.yml` executa os testes em pushes e pull requests.

## Decisões técnicas

- **Parser aritmético em vez de `eval`:** a expressão é interpretada como números e operadores, sem executar JavaScript fornecido na entrada.
- **Lógica separada da interface:** `src/calculator.mjs` concentra o cálculo; `src/app.mjs` trata eventos e atualizações da página.
- **HTML semântico e feedback textual:** labels, botões nativos, foco visível e anúncio de resultado por `aria-live`.
- **Fontes locais:** a interface não precisa requisitar fontes ou bibliotecas a terceiros.

| Arquivo | Função |
| --- | --- |
| `index.html` | Estrutura da interface |
| `styles.css` | Layout e temas |
| `src/calculator.mjs` | Parser e formatação numérica |
| `src/app.mjs` | Eventos e histórico |
| `tests/` | Testes de comportamento |
| `assets/` | Fonte, licença e captura da interface |

## Limites

É um projeto de estudo, não uma calculadora financeira ou científica. Usa números de ponto flutuante do JavaScript e apresenta até 12 algarismos significativos. Não aceita potência, porcentagem, funções ou notação científica. O histórico é mantido somente na sessão.

## Licença

O arquivo [LICENSE](./LICENSE) original foi preservado. A fonte Manrope tem licença própria em [assets/OFL-Manrope.txt](./assets/OFL-Manrope.txt).
