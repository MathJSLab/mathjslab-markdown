# Termos elementares, funções booleanas e circuitos lógicos com diodos

> **Nota editorial de transcrição.** Texto reconstruído a partir das 17 imagens
> fornecidas, preservando a sequência dos tópicos e a notação sempre que
> legíveis. As figuras são redesenhos vetoriais esquemáticos, não fac-símiles.
> Trechos cuja leitura ou reprodução integral exige conferência são
> explicitamente assinalados. As fórmulas do original são mantidas mesmo quando
> sua validade depende das hipóteses do modelo adotado.

## 1.7 Termos elementares e formas elementares das funções booleanas

_Em oposição às formas canônicas é possível a colocação de uma função booleana
na forma elementar._

Vimos que é possível reduzir o número de termos de uma função booleana, de modo
a obtermos um número menor de operações soma e produto, realizando-se assim uma
simplificação. Por outro lado, para obtermos as formas canônicas, aumentamos o
número de termos realizando uma expansão da função booleana.

Vamos definir agora os termos elementares de uma função booleana. Consideremos
dado um número $n$ de variáveis. É possível construir um número finito de
termos distintos, realizando a operação soma ou a operação produto de $n$ ou
menor número de variáveis de entrada. Uma soma de variáveis simples será
chamada de **termo elementar soma**. Um produto de variáveis simples será
chamado de **termo elementar produto**. Na tabela seguinte temos os termos
elementares possíveis para uma, duas e três variáveis.

<!-- prettier-ignore -->
::: table Exemplos de termos elementares {#tab-termos-elementares}

| $n$ | Variáveis                    | Termos elementares produto (P): exemplos                                                                                                                                         | Termos elementares soma (S): exemplos                                                                                                                                                         |
| :-: | :--------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
|  1  | $A,\bar A$                   | $A$, $\bar A$                                                                                                                                                                    | $A$, $\bar A$                                                                                                                                                                                 |
|  2  | $A,\bar A,B,\bar B$          | $A$, $\bar A$, $B$, $\bar B$; $AB$, $A\bar B$, $\bar AB$, $\bar A\bar B$                                                                                                         | $A$, $\bar A$, $B$, $\bar B$; $A+B$, $A+\bar B$, $\bar A+B$, $\bar A+\bar B$                                                                                                                  |
|  3  | $A,\bar A,B,\bar B,C,\bar C$ | Termos de uma variável; produtos de duas variáveis distintas; $ABC$, $AB\bar C$, $A\bar BC$, $\bar ABC$, $A\bar B\bar C$, $\bar AB\bar C$, $\bar A\bar BC$, $\bar A\bar B\bar C$ | Termos de uma variável; somas de duas variáveis distintas; $A+B+C$, $A+B+\bar C$, $A+\bar B+C$, $\bar A+B+C$, $A+\bar B+\bar C$, $\bar A+B+\bar C$, $\bar A+\bar B+C$, $\bar A+\bar B+\bar C$ |

:::

Observe que os termos elementares são em maior número do que os termos produtos
ou termos soma das formas canônicas. Na tabela seguinte, temos o número
possível de termos elementares em função do número de variáveis. Para
possibilitar uma comparação apresentamos, também, uma tabela de termos
canônicos em função do número de variáveis.

<!-- prettier-ignore -->
::: table Número de termos elementares e canônicos, conforme o original {#tab-contagem-termos}

| Número de variáveis | Número de termos elementares | Número de termos canônicos |
| ------------------: | ---------------------------: | -------------------------: |
|                   1 |                            2 |                          2 |
|                   2 |                           12 |                          8 |
|                   3 |                           46 |                         16 |
|                   4 |                          152 |                         32 |
|                   5 |                          474 |                         64 |
|                   6 |                         1444 |                        128 |

:::

Outrossim, diremos que uma função booleana expressa em termos elementares está
numa **forma elementar**. Evidentemente, uma função booleana na forma elementar
pode estar numa **forma elementar produto** ou **forma elementar P**, a qual é
constituída por uma soma de termos produtos elementares. Outrossim, pode estar
em uma **forma elementar soma** ou **forma elementar S**, constituída por um
produto de termos soma elementares. Como exemplo, temos:

$$
F_1=A+BCE+\bar CDF \qquad \text{(forma elementar P)}.
$$

$$
F_2=(A+\bar B+C)(\bar E+F)\qquad \text{(forma elementar S)}.
$$

Observe que as formas acima diferem das formas canônicas, sendo que as formas
canônicas são únicas enquanto as formas elementares não o são.

Em oposição às formas elementares temos as formas **não elementares**. Uma
função booleana numa forma não elementar possui combinações repetidas de soma e
produto de termos elementares. Como exemplo, temos as funções $F_3$ e $F_4$
abaixo:

$$
F_3=A+B\bigl[C+\bar D(A+B)\bigr].
$$

$$
F_4=\bigl[(A+B)D+A(C+\bar D)+D(A+\bar C)\bigr].
$$

A título de ilustração temos representadas em termos de portas **OR** e **AND**
as funções $F_1$, $F_2$, $F_3$ e $F_4$. Observe que as variáveis das formas
elementares se conectam à saída por meio de duas operações lógicas, ou
circuitos de dois níveis, enquanto as formas não elementares podem exigir um
número maior de níveis lógicos.

<!-- prettier-ignore -->
::: figure Representação de $F_1=A+BCE+\bar CDF$ por portas lógicas (esquemática; inversões indicadas nos sinais) {#fig-original-1-14a}

```tikz
\usetikzlibrary{circuits.logic.US}
\begin{tikzpicture}[scale=1.1,transform shape,gate/.style={draw,minimum width=1.1cm,minimum height=1.0cm}]
\node[and gate US,gate,logic gate inputs=nnn] (g1) at (3,2) {};
\node[and gate US,gate,logic gate inputs=nnn] (g2) at (3,-1) {};
\node[or gate US,gate,logic gate inputs=nnn] (g3) at (6,0.5) {};
\foreach \i/\v in {1/B,2/C,3/E}{\draw (g1.input \i)--++(-1,0) node[left] {$\v$};}
\foreach \i/\v in {1/\bar C,2/D,3/F}{\draw (g2.input \i)--++(-1,0) node[left] {$\v$};}
\draw (g1.output) -- ++(0.5,0) |- (g3.input 1);
\draw (g2.output) -- ++(0.5,0) |- (g3.input 3);
\draw (g3.input 2) -- ++(-3.2,0) node[left] {$A$};
\draw (g3.output)--++(1,0) node[right] {$F_1$};
\end{tikzpicture}
```

:::

<!-- prettier-ignore -->
::: figure Representação de $F_2=(A+\bar B+C)(\bar E+F)$ por portas lógicas {#fig-original-1-14b}

```tikz
\usetikzlibrary{circuits.logic.US}
\begin{tikzpicture}[scale=1.1,transform shape,gate/.style={draw,minimum width=1.1cm,minimum height=1.0cm}]
\node[or gate US,gate,logic gate inputs=nnn] (g1) at (2,1.5) {};
\node[or gate US,gate,logic gate inputs=nn] (g2) at (2,-1) {};
\node[and gate US,gate,logic gate inputs=nn] (g3) at (5,0.25) {};
\foreach \i/\v in {1/A,2/\bar B,3/C}{\draw (g1.input \i)--++(-1,0) node[left] {$\v$};}
\foreach \i/\v in {1/\bar E,2/F}{\draw (g2.input \i)--++(-1,0) node[left] {$\v$};}
\draw (g1.output)--++(0.6,0)|-(g3.input 1);
\draw (g2.output)--++(0.6,0)|-(g3.input 2);
\draw (g3.output)--++(1,0) node[right] {$F_2$};
\end{tikzpicture}
```

:::

<!-- prettier-ignore -->
::: figure Realização multinível de $F_3=A+B[C+\bar D(A+B)]$ {#fig-original-1-14c}

```tikz
\usetikzlibrary{circuits.logic.US}
\begin{tikzpicture}[scale=1.0,transform shape,gate/.style={draw,minimum width=1.0cm,minimum height=0.9cm}]
\node[or gate US,gate,logic gate inputs=nn] (g1) at (2,1.2) {};
\node[and gate US,gate,logic gate inputs=nn] (g2) at (4,0.2) {};
\node[or gate US,gate,logic gate inputs=nn] (g3) at (6,0.2) {};
\node[and gate US,gate,logic gate inputs=nn] (g4) at (8,0.2) {};
\node[or gate US,gate,logic gate inputs=nn] (g5) at (10,0.2) {};
\draw (g1.input 1)--++(-1,0) node[left] {$A$};
\draw (g1.input 2)--++(-1,0) node[left] {$B$};
\draw (g1.output)--++(0.4,0)|-(g2.input 1);
\draw (g2.input 2)--++(-0.7,0) node[left] {$\bar D$};
\draw (g2.output)--++(0.3,0)|-(g3.input 2);
\draw (g3.input 1)--++(-0.6,0) node[left] {$C$};
\draw (g3.output)--++(0.3,0)|-(g4.input 1);
\draw (g4.input 2)--++(-0.6,0) node[left] {$B$};
\draw (g4.output)--++(0.3,0)|-(g5.input 2);
\draw (g5.input 1)--++(-0.6,0) node[left] {$A$};
\draw (g5.output)--++(0.8,0) node[right] {$F_3$};
\end{tikzpicture}
```

:::

A representação original da função $F_4$ (Fig. 1.14d) contém ramificações e
cruzamentos de condutores que exigem revisão geométrica antes de uma reprodução
fiel. Sua expressão algébrica foi preservada acima.

Os conceitos apresentados acima serão importantes nas considerações práticas do
próximo capítulo. Em certas circunstâncias, não é possível associar um grande
número de circuitos lógicos em cascata, devido à degeneração da forma de onda
do sinal e à perda de caracterização dos níveis lógicos.

## 1.8 Blocos funcionais “Ou Exclusivo” e “Coincidência”

_Por suas propriedades de simetria, as funções “Ou exclusivo” e “Coincidência”
merecem destaque especial._

Devido ao fato de as operações “Ou exclusivo” e “Coincidência” gozarem de uma
série de propriedades importantes, é conveniente na prática definir os
respectivos blocos funcionais. Adotaremos $\oplus$ para **XOR** e $\odot$ para
**XNOR** (coincidência).

<!-- prettier-ignore -->
::: figure Símbolos das funções Ou exclusivo e Coincidência {#fig-original-1-15}

```tikz
\usetikzlibrary{circuits.logic.US}
\begin{tikzpicture}[scale=1.3,transform shape,gate/.style={draw,minimum width=1.5cm,minimum height=1.3cm}]
\node[xor gate US,gate,logic gate inputs=nn] (x) at (2,1.2) {};
\node[xnor gate US,gate,logic gate inputs=nn] (n) at (2,-1.2) {};
\foreach \g/\y/\t in {x/1.2/XOR,n/-1.2/XNOR}{
  \draw (\g.input 1)--++(-1,0) node[ocirc] {};
  \draw (\g.input 2)--++(-1,0) node[ocirc] {};
  \draw (\g.output)--++(1,0) node[ocirc] {};
  \node[right] at (4,\y) {\t};
}
\end{tikzpicture}
```

:::

<!-- prettier-ignore -->
::: table Propriedades selecionadas de XOR e XNOR {#tab-propriedades-xor-xnor}

| XOR ($\oplus$)                           | XNOR ($\odot$)                       |
| :--------------------------------------- | :----------------------------------- |
| $A\oplus0=A$                             | $A\odot0=\bar A$                     |
| $A\oplus1=\bar A$                        | $A\odot1=A$                          |
| $A\oplus A=0$                            | $A\odot A=1$                         |
| $A\oplus\bar A=1$                        | $A\odot\bar A=0$                     |
| $A\oplus B=B\oplus A$                    | $A\odot B=B\odot A$                  |
| $A\oplus(B\oplus C)=(A\oplus B)\oplus C$ | $A\odot(B\odot C)=(A\odot B)\odot C$ |
| $A\oplus B=\bar AB+A\bar B$              | $A\odot B=AB+\bar A\bar B$           |
| $A\oplus B=\overline{A\odot B}$          | $A\odot B=\overline{A\oplus B}$      |

:::

A tabela original 1-4 contém 21 relações e exemplos de relações inválidas; a
tabela acima apresenta somente as propriedades mais claramente recuperáveis e
pertinentes à definição dos blocos. **A transcrição linha a linha da tabela 1-4
permanece pendente de conferência.**

## 1.9 Funções booleanas simétricas

_Existem funções booleanas que não se alteram quando se permutam as variáveis
de entrada. Estas funções são denominadas simétricas._

Diz-se que uma função booleana de $n$ variáveis é **simétrica** se a permutação
de suas variáveis deixa a função inalterada. Como exemplo, temos as funções de
três variáveis:

$$F_1=AB+AC+BC.$$

$$F_2=(A+B)(A+C)(B+C).$$

Em oposição às funções simétricas, as demais funções são chamadas de
**assimétricas**. Podemos ter funções simétricas com relação à barra da
variável. Assim, no original são apresentadas funções com variáveis
complementadas, para as quais a simetria se refere a um conjunto específico de
literais.

## 1.10 Funções booleanas majoritárias e minoritárias

_Dependendo das características dos dispositivos, as operações lógicas
majoritárias e minoritárias podem ser facilmente realizadas na prática._

Denomina-se **operação lógica majoritária** a função que tem valor 1 quando a
maioria das variáveis que a compõem tiver valor 1. Denomina-se **operação
minoritária** a função que tem valor 1 quando a maioria das variáveis que a
compõem tiver valor zero. Na Fig. 1.16 temos os símbolos comumente usados para
funções majoritárias e minoritárias.

Para três variáveis, uma expressão da função majoritária é:

$$M(A,B,C)=AB+AC+BC.$$

Sua complementar representa a função minoritária:

$$m(A,B,C)=\overline{AB+AC+BC}.$$

<!-- prettier-ignore -->
::: figure Representação funcional das operações majoritária e minoritária {#fig-original-1-16}

```tikz
\usetikzlibrary{circuits.logic.US}
\begin{tikzpicture}[scale=1.1,transform shape]
\foreach \y/\name/\expr in {2/M/M,-1/m/\bar M}{
  \draw (1,\y+0.5)--(2,\y+0.5);
  \draw (1,\y)--(2,\y);
  \draw (1,\y-0.5)--(2,\y-0.5);
  \draw (2,\y-0.9) rectangle (3.6,\y+0.9);
  \node at (2.8,\y) {$\name$};
  \draw (3.6,\y)--(5,\y) node[right] {$\expr$};
}
\node[below] at (3,-2.2) {Representação em blocos funcionais};
\end{tikzpicture}
```

:::

# 2. Circuitos lógicos com diodos

> _Quando contemplo os céus, lavor de vossos dedos, a lua e as estrelas que
> criastes. Que é o homem para dele vos lembrardes? Ou o filho do homem para
> dele cuidardes?_ — Livro dos Salmos, livro I, 9 (epígrafe conforme a fonte).

## 2.1 Elementos passivos e modelos

_Conceituam-se aqui elementos passivos e modelos físicos representativos dos
mesmos._

Denominamos de **elementos passivos** dispositivos elétricos ou eletrônicos
que, em seu emprego normal, não realizam transformação de energia da fonte de
alimentação do equipamento em energia de sinal alternado; em outras palavras,
não permitem amplificação ou oscilação. Como elementos passivos, podemos citar
os resistores, os capacitores, os diodos etc.

Como é impossível a representação exata de um dispositivo físico, por exemplo o
resistor, normalmente o substituímos por seu **modelo**, o qual representa este
dispositivo físico com determinada precisão. Assim, o resistor é substituído
pela lei de Ohm; obtemos então uma resistência elétrica dada pela relação:

$$R=\frac{V}{I}.$$

Do mesmo modo, o capacitor $C$ é substituído pela capacitância $C$, na qual
$I=C\,dV/dt$, e o indutor $L$ é substituído pela indutância $L$, que obedece à
relação $V=L\,dI/dt$.

<!-- prettier-ignore -->
::: figure Modelos ideais de resistor, capacitor e indutor {#fig-original-2-1}

```circuitikz
\begin{circuitikz}[scale=1.1,transform shape]
\draw (0,2) to[R,l=$R$,o-o] (3,2);
\draw (0,0) to[C,l=$C$,o-o] (3,0);
\draw (0,-2) to[L,l=$L$,o-o] (3,-2);
\node[right] at (3.6,2) {Resistor};
\node[right] at (3.6,0) {Capacitor};
\node[right] at (3.6,-2) {Indutor};
\end{circuitikz}
```

:::

### 2.1.1 Diodos a semicondutor. Modelos

_O modelo físico de um diodo semicondutor representa este dispositivo com
bastante precisão, se considerarmos correntes no sentido direto, tais que a
resistência ôhmica intrínseca do dispositivo seja desprezível, e se
considerarmos tensões no sentido reverso muito menores do que a tensão de
ruptura de avalanche._

Os diodos semicondutores são normalmente fabricados de germânio, silício,
arseneto de gálio ou carbeto de silício, e constam normalmente de uma junção
semicondutora P-N.

Um modelo físico do dispositivo diodo, que relaciona a corrente $I$ através do
dispositivo com a tensão $V$ aplicada em seus terminais, é bastante preciso
quando opera em baixas velocidades de transição e é dado pela expressão:

$$
I=I_0\left[\exp\left(\frac{qV}{kT}\right)-1\right].\tag{2.1}
$$

Na relação (2.1): $k$ é a constante de Boltzmann; $q$ é a carga elementar; $T$
é a temperatura absoluta; $I_0$ é a corrente de saturação do diodo, dependente
da área da junção, do material semicondutor e da concentração de impurezas de
cada lado da junção.

A característica corrente–tensão apresenta condução direta para tensões
positivas e, em polarização reversa suficientemente elevada, a região de
ruptura. A relação (2.1) não prevê a ruptura inversa. A tensão de início de
condução é frequentemente aproximada por $0{,}6\,\mathrm{V}$ para o silício e
$0{,}3\,\mathrm{V}$ para o germânio, nas condições consideradas pelo texto
original.

Em circuitos lógicos é comum a substituição do modelo físico do diodo pelo
**modelo de diodo ideal**. Ao modelo ideal acrescenta-se uma fonte de tensão
para representar a queda direta de tensão de um diodo real e, em seguida, uma
resistência ôhmica, para representar a queda de tensão devida à resistência
intrínseca do material.

<!-- prettier-ignore -->
::: figure Símbolo do diodo e modelos com queda de tensão e resistência série {#fig-original-2-2-2-4}

```circuitikz
\begin{circuitikz}[scale=1.1,transform shape]
\draw (0,3) to[D,l=$D$,o-o] (4,3);
\draw (0,1) to[D,l=$D$,o-] (1.7,1) to[battery1,l=$V_D$] (3.2,1) to[short,-o] (4,1);
\draw (0,-1) to[D,l=$D$,o-] (1.5,-1) to[battery1,l=$V_D$] (3,-1) to[R,l=$R_d$,-o] (5,-1);
\node[right] at (5.4,3) {Diodo semicondutor};
\node[right] at (5.4,1) {Modelo com queda direta};
\node[right] at (5.4,-1) {Modelo com resistência série};
\end{circuitikz}
```

:::

## 2.2 O circuito “Ou” com diodos e resistores. Lógica de diodos

_Devido a problemas de natureza prática, os circuitos lógicos constituídos
apenas de diodos e resistências dificilmente têm mais do que dois níveis
lógicos. Um circuito “Ou” executa eletricamente a função lógica “Ou”._

Os circuitos constituídos apenas de diodos e resistores sofrem uma limitação
bastante séria na prática, pois, se associados em cascata, degeneram
rapidamente os valores digitais, a forma de onda e a velocidade de transição do
sinal. Por isso definimos **circuitos de um nível lógico** como os circuitos
que realizam apenas uma operação booleana; **circuitos de dois níveis lógicos**
como os que realizam duas operações booleanas em cascata; e **circuitos de
níveis lógicos múltiplos** como os que realizam mais de duas operações em
cascata.

Denominamos de circuito lógico “Ou” um circuito cuja correspondência das
tensões com as variáveis booleanas é tal que a saída obedece à função:

$$Y=A+B+C+\cdots+N.$$

Ou seja, a saída corresponde ao valor digital 1 quando uma ou mais entradas
estiverem no nível lógico 1.

<!-- prettier-ignore -->
::: figure Circuito OR com diodos, lógica positiva {#fig-original-2-5a}

```circuitikz
\begin{circuitikz}[scale=1.2,transform shape]
\draw (0,3) node[left] {$A$} to[short,o-] (0.7,3) to[D] (2.3,3) -- (3,3);
\draw (0,2) node[left] {$B$} to[short,o-] (0.7,2) to[D] (2.3,2) -- (3,2);
\draw (0,1) node[left] {$C$} to[short,o-] (0.7,1) to[D] (2.3,1) -- (3,1);
\draw (3,3) -- (3,1) (3,2) -- (4,2) to[short,-o] (5,2) node[right] {$Y$};
\draw (3,1) to[R,l=$R$] (3,-1) node[vee] {$-V_{CC}$};
\foreach \y in {1,2,3}{\node[circ] at (3,\y) {};}
\end{circuitikz}
```

:::

### 2.2.1 Lógica negativa

_Toma-se lógica negativa quando a passagem do valor digital 0 para o valor
digital 1 corresponder a uma excursão de tensão negativa._

A lógica será negativa quando fizermos a correspondência: valor digital 0 $\to
V(0)$ $\to$ tensão zero; valor digital 1 $\to V(1)$ $\to$ tensão negativa. Como
os níveis de tensão dependem da referência tomada, teremos lógica negativa
quando a passagem de $V(0)$ para $V(1)$ corresponder a uma variação negativa de
tensão.

Vamos admitir inicialmente a tensão de entrada de um diodo genérico $V_i=0$
para todas as entradas, ou seja:

$$V_A=V_B=\cdots=V_N=0.$$

Neste caso, $V_Y\cong0$. Admitindo agora que apenas uma entrada seja igual a
$-V(1)$, nas condições do modelo original, podemos escrever:

$$
V_Y=-V(1)+\frac{R_d}{R+R_d}\left[V_{CC}+V(1)\right]
\cong -V(1),\quad R\gg R_d.\tag{2.2}
$$

Feita a correspondência entre níveis elétricos e valores digitais, obtemos a
função OR.

### 2.2.2 Análise de aplicabilidade considerando diodos ideais

Vamos considerar um circuito OR, lógica negativa, e a tensão $V(0)=0$. Quando a
saída $Y$ tiver valor booleano zero, a tensão poderá ser calculada pelo
circuito equivalente:

$$
V_Y=\frac{V_{CC}}{R+R_d/n}\frac{R_d}{n}
=\frac{V_{CC}R_d}{nR+R_d}.\tag{2.3}
$$

A resistência interna do diodo pode ser composta de uma parte ôhmica constante
e uma resistência diferencial, função da corrente, definida por:

$$
R_d=\frac{\partial V}{\partial I}=\frac{kT}{q|I|}.\tag{2.4}
$$

No caso da saída $Y=1$, consideram-se duas situações: apenas uma entrada
ativada ou todas as entradas ativadas. Para uma entrada:

$$
V_{Y_1}=-V(1)+\frac{R_d}{R_d+R}\left[V_{CC}+V(1)\right].\tag{2.5}
$$

Para todas as entradas:

$$
V_{Y_2}=-V(1)+\frac{R_d/n}{R_d/n+R}\left[V_{CC}+V(1)\right].\tag{2.6}
$$

A variação entre os dois casos é obtida por $\Delta V_Y=V_{Y_2}-V_{Y_1}$. O
texto original desenvolve a expressão e considera a aproximação $nR\gg R_d$,
observando que a variação depende do número de entradas acionadas, além das
tolerâncias dos componentes e das tensões de alimentação.

### 2.2.3 Lógica positiva

_Temos lógica positiva quando a passagem do valor digital 0 para o valor
digital 1 corresponder a uma excursão de tensão positiva._

Quando a correspondência entre os níveis lógicos e os valores de tensão é tal
que valor digital 0 $\to V(0)$ $\to$ tensão zero e valor digital 1 $\to V(1)$
$\to$ tensão positiva, teremos lógica positiva.

Se todas as entradas estiverem com tensão $V_i=0$, então a tensão de saída será
aproximadamente zero. Se pelo menos uma entrada tiver $V_i=V(1)$, a tensão de
saída será aproximadamente $V(1)$. Levando em conta a resistência do diodo:

$$
V_{Y_1}=V(1)-\frac{R_d}{R+R_d}\left[V(1)+V_{CC}\right].\tag{2.8}
$$

<!-- prettier-ignore -->
::: figure Circuito OR com diodos e lógica positiva, com resistência de entrada {#fig-original-2-9a}

```circuitikz
\begin{circuitikz}[scale=1.1,transform shape]
\foreach \y/\name in {3/A,2/B,1/C}{
  \draw (0,\y) node[left] {$\name$} to[short,o-] (0.5,\y) to[R,l=$R_d$] (2,\y) to[D] (3.3,\y) -- (4,\y);
  \node[circ] at (4,\y) {};
}
\draw (4,3)--(4,1) (4,2)--(5,2) to[short,-o] (5.7,2) node[right] {$V_Y$};
\draw (4,1) to[R,l=$R$] (4,-1) node[vee] {$-V_{CC}$};
\end{circuitikz}
```

:::

## 2.3 Comportamento dinâmico do circuito “Ou”

_Concentrando todas as capacidades de parasitários em um único ponto, podemos
fazer uma análise que nos dá a ordem de grandeza do tempo gasto pelo circuito
para passar de um valor digital a outro._

Nos dispositivos físicos existem elementos parasitários capacitivos que atuam
principalmente quando temos transições rápidas. Nos circuitos com componentes
discretos, são relevantes as capacitâncias devidas às cargas espaciais nas
junções, à difusão de portadores nos diodos e as capacitâncias parasitárias
entre fiação e terra. Em circuitos integrados monolíticos, acrescentam-se
capacitâncias entre ilhas isoladas e substrato.

Uma aproximação consiste em representar o efeito de todas as capacitâncias
presentes por uma capacitância concentrada $C_o$ na saída.

<!-- prettier-ignore -->
::: figure Modelo simplificado com capacitância parasitária na saída {#fig-original-2-10a}

```circuitikz
\begin{circuitikz}[scale=1.1,transform shape]
\draw (0,2) node[left] {$A$} to[short,o-] (0.6,2) to[R,l=$R_d$] (2,2) to[D] (3.3,2) -- (4.5,2) to[short,-o] (6,2) node[right] {$V_Y$};
\draw (4.5,2) to[C,l=$C_o$] (4.5,0) node[ground] {};
\draw (5.5,2) to[R,l=$R$] (5.5,0) node[vee] {$-V_{CC}$};
\node[circ] at (4.5,2) {};
\node[circ] at (5.5,2) {};
\end{circuitikz}
```

:::

Admitindo inicialmente que a tensão de saída tenha aproximadamente o valor zero
e que apenas uma entrada passe ao valor digital 1, o circuito pode ser
simplificado e aplicado o teorema de Thévenin.

$$
V_Y=-V(1)+\frac{R_d}{R+R_d}\left[V(1)+V_{CC}\right].\tag{2.9}
$$

Sendo $V_Y$ a tensão em aberto do gerador equivalente de Thévenin e $R_{//}$
sua resistência interna:

$$R_{//}=R_d\parallel R.$$

A tensão através de $C_o$ será dada pela relação:

$$
e_C(t)=V_Y\left[1-\exp\left(-\frac{t}{R_{//}C_o}\right)\right].\tag{2.10}
$$

A expressão (2.10) permite concluir que, embora a tensão de entrada possa ter
transição instantânea entre dois valores digitais, a tensão de saída levará um
intervalo de tempo diferente de zero para comutar. A constante de tempo é
$R_{//}C_o$.

No caso inverso, em que a tensão de entrada retorna a $V(0)$ e o capacitor
$C_o$ encontra-se carregado, a tensão de saída se mantém durante a transição
devido à capacitância, e o diodo deixa de conduzir. A corrente de descarga é
dada por:

$$
i_C(t)=\frac{V_{CC}-V_Y}{R}\exp\left(-\frac{t}{RC_o}\right).\tag{2.11}
$$

A tensão do capacitor é:

$$
e_C(t)=V_{CC}-(V_{CC}-V_Y)\exp\left(-\frac{t}{RC_o}\right).\tag{2.12}
$$

No original, o tempo de descarga é obtido pela condição de cruzamento de um
nível de referência:

$$
T=RC_o\ln\left(1-\frac{V_Y}{V_{CC}}\right).
$$

<!-- prettier-ignore -->
::: figure Representação esquemática de transições e tempos de subida e descida {#fig-original-2-13-2-15}

```tikz
\begin{tikzpicture}[scale=1.1]
\draw[->] (0,0)--(7,0) node[right] {$t$};
\draw[->] (0,0)--(0,3.4) node[above] {$V$};
\draw[dashed] (0,2.7)--(6.5,2.7);
\draw[thick] (0,0.4)--(1.4,0.4) .. controls (2,1.8) and (2.6,2.5) .. (3.3,2.65) -- (4,2.65) .. controls (4.5,1.3) and (5.1,0.5) .. (6.5,0.4);
\draw[dashed] (1.4,0)--(1.4,2.9) (4,0)--(4,2.9);
\node[below] at (2.3,0) {subida};
\node[below] at (5.1,0) {descida};
\end{tikzpicture}
```

:::

## 2.4 Circuito “E” — Lógica de diodos

_Um circuito “E” executa eletricamente a função lógica “E”._

Um circuito “E” é um circuito cuja correspondência das variáveis booleanas com
os níveis de tensão é tal que a saída obedece à definição lógica E. Se $Y$ for
a correspondência de saída e $A,B,C,\ldots,N$ forem as entradas, devemos ter:

$$Y=A\cdot B\cdot C\cdots N.$$

Ou seja, $Y$ estará no valor 1 quando todas as entradas estiverem no valor 1.
Também aqui são válidas as restrições de realização de níveis lógicos múltiplos
com circuitos contendo apenas diodos e resistências.

### 2.4.1 Circuito “E” para lógica negativa

Quando a transição entre o valor digital 0 e o nível lógico 1 corresponder a
uma excursão de tensão negativa, teremos lógica negativa.

No circuito do original (Fig. 2.16), considerando lógica negativa, quando
apenas uma das entradas $V_i$ for igual a $V(0)$, teremos $V_Y\cong V(0)$.
Quando todas as entradas forem iguais a $V(1)$, teremos $V_Y\cong V(1)$. Assim,
a função lógica associada ao circuito é AND.

### 2.4.2 Circuito “E” para lógica positiva

Quando a transição entre o valor digital 0 e o nível lógico 1 corresponder a
uma excursão de tensão positiva, teremos lógica positiva.

No circuito da Fig. 2.17, se pelo menos uma entrada for igual a $V(0)$, então
$V_Y\cong V(0)$. Se todas as entradas forem iguais a $V(1)$, então $V_Y\cong
V(1)$. Portanto:

$$Y=A\cdot B\cdot C\cdots N.$$

Observe que a mudança de lógica positiva para negativa acarreta a mudança do
comportamento de um circuito “E” para “Ou” e vice-versa. Deve-se tomar especial
cuidado com as correspondências entre valores digitais e valores de tensão.

<!-- prettier-ignore -->
::: figure Circuito AND com diodos, lógica positiva {#fig-original-2-17}

```circuitikz
\begin{circuitikz}[scale=1.1,transform shape]
\foreach \y/\name in {3/A,2/B,1/C}{
  \draw (0,\y) node[left] {$\name$} to[short,o-] (0.6,\y) to[R,l=$R_d$] (2,\y) to[D,invert] (3.3,\y) -- (4,\y);
  \node[circ] at (4,\y) {};
}
\draw (4,3)--(4,1) (4,2)--(5.2,2) to[short,-o] (6,2) node[right] {$V_Y$};
\draw (4,3) to[R,l=$R$] (4,5) node[vcc] {$+V_{CC}$};
\end{circuitikz}
```

:::

### 2.4.3 Análise de funcionamento considerando diodos ideais

Considerando um circuito AND, lógica positiva, adotam-se condições análogas às
da análise anterior. A diferença entre a tensão de saída quando temos apenas um
diodo ativado e quando temos $n$ diodos ativados é relacionada à diferença de
resistências equivalentes. A fonte apresenta, entre outras, a relação:

$$
V_{Y_1}=V(0)+\frac{R_d}{R_d+nR}\left[V_{CC}-V(0)\right].\tag{2.15}
$$

A expressão de variação apresentada no original pode ser escrita, nas hipóteses
explicitadas na página:

$$
\Delta V_Y=\frac{V_{CC}-V(0)}{n}\,
\frac{R_d(n-1)}{R_d+R},\qquad R_d\ll nR.
$$

Devemos observar que a variação de tensão é devida ao número de entradas
acionadas. As tolerâncias dos componentes e das fontes de alimentação, não
consideradas nessa análise, aumentam a incerteza sobre os níveis de saída.

## 2.5 Outros circuitos que utilizam o diodo como chave

_A natureza não linear dos diodos permite que um dispositivo como chave
síncrona seja utilizado na construção de inúmeros circuitos._

A aplicação dos diodos semicondutores não se limita aos circuitos lógicos.
Existe uma vasta faixa de circuitos, desde os detectores de sinal até
retificadores industriais e circuitos amplificadores em escala logarítmica. Em
geral, quando se quer modificar a forma de onda de um sinal elétrico, usa-se um
diodo, explorando a relação não linear entre tensão e corrente.

### 2.5.1 Circuitos retificadores

_O circuito retificador transforma sinais alternados no tempo em sinais
contínuos no tempo._

Na fonte são apresentados circuitos de retificação de meia onda e de onda
completa, além de retificação em ponte e multiplicadores de tensão. O
retificador de onda completa utiliza os dois semiciclos da senoide, ao
contrário do retificador de meia onda.

<!-- prettier-ignore -->
::: figure Retificador de meia onda {#fig-original-2-18a}

```circuitikz
\begin{circuitikz}[scale=1.1,transform shape]
\draw (0,0) to[sV,l=$v_i(t)$] (0,3) to[D,l=$D$] (3,3) to[R,l=$R_L$] (3,0) -- (0,0);
\draw (3,3) -- (4,3) node[ocirc] {} node[right] {$v_o$};
\end{circuitikz}
```

:::

<!-- prettier-ignore -->
::: figure Retificador de onda completa com derivação central {#fig-original-2-18b}

```circuitikz
\begin{circuitikz}[scale=1.1,transform shape]
\draw (0,0) to[sV,l=$v_i$] (0,3);
\draw (0,3) to[L,l=$L_p$] (2,3) -- (2,0) -- (0,0);
\draw (3,0) to[L,l=$L_{s1}$] (3,2) to[D] (5,2) -- (6,2);
\draw (3,0) to[L,l_=$L_{s2}$] (3,-2) to[D] (5,-2) -- (6,-2) -- (6,2);
\draw (3,0) -- (3,-3) -- (7,-3);
\draw (6,2) to[R,l=$R_L$] (7,2) -- (7,-3);
\end{circuitikz}
```

:::

### 2.5.2 Circuitos grampeadores e cortadores a diodos

_Quando queremos mudar a componente contínua do sinal, usamos circuitos
grampeadores; quando queremos mudar a forma de onda do mesmo, usamos circuitos
ceifadores._

Os **grampeadores** servem para mudar o nível médio dos sinais de entrada,
enquanto os **cortadores**, **ceifadores** ou **limitadores** servem para
eliminar as partes de uma forma de onda que ultrapassem determinado valor de
tensão. O original apresenta os circuitos e as respectivas formas de onda.

<!-- prettier-ignore -->
::: figure Exemplo de grampeador a diodo {#fig-original-2-21a}

```circuitikz
\begin{circuitikz}[scale=1.1,transform shape]
\draw (0,2) node[left] {$v_i$} to[short,o-] (0.5,2) to[C,l=$C$] (2.5,2) -- (4,2) to[short,-o] (5,2) node[right] {$v_o$};
\draw (4,2) to[D,invert,l=$D$] (4,0) node[ground] {};
\end{circuitikz}
```

:::

<!-- prettier-ignore -->
::: figure Exemplo de limitador com dois diodos e fontes de referência {#fig-original-2-21b}

```circuitikz
\begin{circuitikz}[scale=1.1,transform shape]
\draw (0,2) node[left] {$v_i$} to[short,o-] (0.5,2) to[R,l=$R$] (2.5,2) -- (5,2) to[short,-o] (6,2) node[right] {$v_o$};
\draw (3.5,2) to[D,l=$D_1$] (3.5,0.7) to[battery1,l=$E_1$] (3.5,-1) node[ground] {};
\draw (5,2) to[D,invert,l=$D_2$] (5,0.7) to[battery1,l=$E_2$] (5,-1) node[ground] {};
\node[circ] at (3.5,2) {};
\node[circ] at (5,2) {};
\end{circuitikz}
```

:::

### 2.5.3 Análise de circuitos com diodos ideais

_O método dos pontos de transição permite analisar sistematicamente circuitos
com diodos que não contenham elementos armazenadores de energia._

Considera-se um dos diodos em transição e analisam-se, a partir dessa
imposição, as condições de tensão e corrente dos demais diodos. Um diodo ideal
tem tensão e corrente iguais a zero no ponto de transição. Essa particularidade
permite obter conclusões e fazer aproximações que facilitam o cálculo.

No primeiro exemplo, a fonte analisa o circuito da Fig. 2.22, determina os
pontos de transição de $D_1$ e $D_2$ e constrói curvas de transferência. No
segundo exemplo, analisa um circuito com três diodos (Fig. 2.24), considerando
os possíveis estados de condução e corte dos diodos $D_2$ e $D_3$. As curvas
originais das Figuras 2.23c e 2.25 e os esquemas detalhados das Figuras
2.22–2.24 **não foram reproduzidos integralmente nesta versão**, para evitar
atribuir conexões ou valores incorretos a imagens de baixa definição.

## 2.6 Matrizes com diodos

_As matrizes com diodos permitem a transformação de uma família de funções
lógicas em outro conjunto de funções mais adaptáveis à aplicação em vista._

Os números, ordens e informações, de um modo geral, quando operados em sistemas
lógicos, são normalmente codificados em um sistema de algarismos binário. Uma
vez realizada determinada operação, é necessário o retorno ao sistema original
de numeração.

Usamos para a codificação binária blocos lógicos denominados **codificadores**
ou **tradutores**. O retorno ao sistema original é feito por
**decodificadores**.

Como exemplo, suponhamos que queremos construir um contador decimal utilizando
variáveis booleanas. Normalmente, na prática, dispomos de quatro variáveis
booleanas $A,B,C,D$ e de seus complementos $\bar A,\bar B,\bar C,\bar D$, por
meio de oito terminais independentes. As quatro variáveis permitem a geração de
$2^4=16$ combinações distintas.

Se quisermos passar da numeração binária para a hexadecimal, poderemos acender
lâmpadas numeradas conforme o valor da entrada. Com essa finalidade,
construímos a tabela-verdade dessas funções lógicas e as sintetizamos. Esse
conjunto de funções forma uma **matriz de diodos**.

O texto observa que a construção de blocos muito complexos com componentes
discretos é difícil, enquanto circuitos integrados permitem matrizes com
milhares de componentes. Em matrizes programáveis de diodos, as conexões
indesejadas podem ser eliminadas por pulsos de corrente que fundem elementos
fusíveis.

### 2.6.1 Sistema de numeração e complementos numéricos

_É possível utilizar diversos sistemas de numeração, embora o mais usado seja o
decimal. Quando desejamos realizar operações aritméticas, é interessante
definir o complemento numérico de um número._

Qualquer número $N$ pode ser colocado na forma:

$$
N=a_n\lambda^n+a_{n-1}\lambda^{n-1}+\cdots+a_0\lambda^0
+a_{-1}\lambda^{-1}+a_{-2}\lambda^{-2}+\cdots,
$$

onde $\lambda$ é um número inteiro denominado **base** ou **raiz** do sistema
de numeração e os algarismos ou dígitos $a_i$ satisfazem $0\le a_i<\lambda$.

No caso do sistema binário, $\lambda=2$, e cada algarismo $a_i$ pode assumir o
valor 0 ou 1. O dígito binário é denominado **bit**. Chama-se complemento de um
dígito a diferença positiva entre o dígito e o maior dígito da base; no caso
decimal, o complemento de 3 é $9-3=6$; no caso binário, o complemento de 1 é 0
e o complemento de 0 é 1.

Para operar com números negativos, é conveniente definir o complemento de um
número. O complemento de dez de $N$, para $n$ algarismos à esquerda da vírgula,
é:

$$
\bar N=10^n-N.\tag{2.16}
$$

O complemento de nove, para $m$ algarismos à direita da vírgula, é:

$$
\bar N=10^n-N-10^{-m}.\tag{2.17}
$$

Para exemplificar, a fonte considera uma década contadora de três dígitos
decimais, de módulo 1000, e a subtração $532-49$. Representa-se $-49$ por seu
complemento de dez:

$$\bar N=1000-49=951.$$

Somando o complemento ao primeiro operando:

$$532+951=1483\equiv483\pmod{1000}.$$

O resultado da subtração é, portanto, 483.

---

## Controle de fidelidade e itens a revisar

Esta edição oferece uma **transcrição estruturada parcial**, não uma
transcrição diplomática integral das 17 páginas. Estão preservadas as seções
1.7–1.10 e 2.1–2.6.1, as definições centrais, diversas equações numeradas e
exemplos, e foram recriados esquemas com `circuitikz` e `tikz`. Não foram
integralmente transcritos: a Tabela 1-2 original em sua diagramação exaustiva;
as 21 linhas da Tabela 1-4; os esquemas originais 1.14d, 2.5b–c, 2.6–2.8,
2.10b, 2.11–2.12, 2.14, 2.16, 2.18–2.20, 2.22–2.25; todas as passagens
intermediárias dos exemplos numéricos; e algumas equações de baixa
legibilidade. Os diagramas reconstruídos devem ser conferidos quanto à
topologia e à orientação dos diodos antes de uso didático. O material deve ser
revisado em uma segunda etapa, página a página, para alcançar fidelidade
integral.
