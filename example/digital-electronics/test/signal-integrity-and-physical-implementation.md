# 14. Integridade de sinais e implementação física {#chapter-14}

No capítulo anterior, os níveis lógicos, as margens de ruído e a capacidade de
acionamento foram apresentados como condições para interligar circuitos
integrados. Na montagem real, entretanto, os condutores não são ideais:
apresentam resistência, indutância, capacitância e atraso de propagação. Uma
saída digital pode produzir níveis estáticos corretos e, ainda assim,
apresentar oscilações, reflexões ou perturbações que causem falhas de
temporização.

A **integridade de sinais** estuda a preservação das características elétricas
necessárias à interpretação correta de um sinal durante sua transmissão. Seu
estudo envolve tanto o circuito integrado quanto as trilhas, cabos, conectores,
retornos de corrente e redes de alimentação. O objetivo não é obter uma forma
de onda perfeitamente retangular, mas garantir que tensões e tempos permaneçam
dentro das condições admissíveis para o receptor.

## 14.1. Modelos reais de entradas e saídas digitais {#sec-signal-integrity-io-models}

Uma saída digital pode ser aproximada, em primeira análise, por uma fonte de
tensão dependente do estado lógico, associada a uma resistência de saída
$R_{\mathrm{out}}$. A entrada do receptor apresenta capacitância
$C_{\mathrm{in}}$, correntes de fuga e limites de tensão especificados. A
interconexão acrescenta elementos parasitas.

<!-- prettier-ignore -->
::: figure Modelo elétrico simplificado de uma interligação digital {#fig-signal-integrity-lumped-link}

```tikz
\begin{circuitikz}[scale=1.25,transform shape]
\draw (0,0) node[ground] {} to[V,l_=$V_{\mathrm{drv}}$] (0,3)
      to[R,l=$R_{\mathrm{out}}$] (3,3)
      to[R,l=$R_{\mathrm{trilha}}$] (6,3)
      -- (8,3);
\draw (8,3) to[C,l=$C_L$] (8,0) node[ground] {};
\draw (8,3) -- (9.4,3);
\node[right] at (9.4,3) {$V_{\mathrm{in}}$};
\end{circuitikz}
```

:::

A {@ref fig-signal-integrity-lumped-link} é um modelo **concentrado**
(_lumped_): substitui uma interconexão distribuída por componentes
equivalentes. Ele é útil quando o tempo de propagação ao longo da conexão é
pequeno em comparação com o tempo de transição do sinal. A figura omite a
indutância e as não linearidades do estágio de saída; não deve ser interpretada
como um modelo universal.

<!-- prettier-ignore -->
::: table Elementos de um modelo de interligação digital {#tbl-signal-integrity-elements .full-width}

| Elemento              | Origem física                   | Efeito predominante                   |
| --------------------- | ------------------------------- | ------------------------------------- |
| $R_{\mathrm{out}}$    | Transistores de saída           | Limitação da corrente e amortecimento |
| $C_{\mathrm{in}}$     | Estruturas internas do receptor | Carga capacitiva                      |
| $R_{\mathrm{trilha}}$ | Resistividade do condutor       | Queda de tensão e perdas              |
| $L_{\mathrm{trilha}}$ | Campo magnético da corrente     | Sobretensões e resposta transitória   |
| $C_{\mathrm{trilha}}$ | Campo elétrico entre condutores | Carga e acoplamento                   |
| $t_p$                 | Propagação eletromagnética      | Atraso e possibilidade de reflexões   |

:::

A validade do modelo depende da geometria e da escala temporal do problema.
Quando a conexão se comporta como linha de transmissão, seus parâmetros devem
ser tratados como distribuídos ao longo do comprimento.

### Restauração de níveis e degradação em cascatas reais

O estudo das redes resistivo-diódicas do Capítulo 12 evidencia uma distinção
essencial: um circuito pode realizar corretamente uma função booleana para
entradas isoladas e, ainda assim, não ser adequado a uma cadeia de portas. Em
uma cascata sem restauração, quedas diretas sucessivas deslocam os níveis de
tensão e reduzem a margem disponível para distinguir 0 e 1. A inserção de
estágios ativos — BJT em DTL/TTL, seguidores de emissor em determinadas
arquiteturas bipolares e pares complementares em CMOS — permite obter novamente
níveis de saída próximos aos valores garantidos para a família.

A restauração não é ilimitada. Cada porta tem uma característica de
transferência $V_{out}=F(V_{in})$, uma resistência de saída dependente do
estado, correntes de fuga e uma carga admissível. Em termos estáticos, a
interligação entre o estágio transmissor $A$ e o receptor $B$ requer

$$
V_{OL,\max}^{(A)}\le V_{IL,\max}^{(B)},\qquad
V_{OH,\min}^{(A)}\ge V_{IH,\min}^{(B)}.
$$

As diferenças entre os termos de cada desigualdade constituem margens de ruído
estáticas. A análise é necessária, mas não suficiente: ruídos impulsivos,
desvio de referência, _overshoot_, _undershoot_ e violações temporais podem
causar erros mesmo quando as desigualdades são satisfeitas.

Em circuitos bipolares saturados, a carga armazenada influencia o desligamento;
em ECL, o direcionamento de corrente evita a saturação profunda, mas requer
níveis de referência estáveis; em CMOS, a carga de porta e as capacitâncias de
interconexão dominam parte importante do esforço de acionamento. Essas
diferenças tecnológicas se manifestam como diferentes impedâncias de saída,
tempos de propagação e sensibilidades a ruído, parâmetros que devem ser medidos
ou simulados sob condições comparáveis.

### Modelo de Thévenin, dependência do estado e carga não linear

O modelo com fonte ideal e $R_{out}$ é útil para uma estimativa inicial, mas
uma saída CMOS _push-pull_ apresenta resistência efetiva diferente ao fornecer
e absorver corrente. Uma aproximação mais fiel pode empregar $R_{PU}$ para o
caminho de elevação e $R_{PD}$ para o de descarga, ambos dependentes da tensão,
da temperatura e do processo. A corrente de saída não é, portanto, determinada
por uma resistência constante em toda a excursão. Os diodos de proteção ESD, as
capacitâncias dependentes de tensão e a eventual limitação de corrente também
podem tornar a carga não linear.

Modelos de comportamento de entrada e saída, como IBIS (_Input/Output Buffer
Information Specification_), permitem representar curvas de corrente–tensão e
de comutação sem revelar a estrutura transistorada proprietária do componente.
Para ligações críticas, um modelo IBIS ou SPICE validado e uma extração de
parasitas da placa podem revelar fenômenos que um cálculo RC de primeira ordem
não prevê. A seleção do modelo deve ser proporcional à velocidade de borda, à
geometria e à criticidade do sistema.

## 14.2. Capacitâncias parasitas e cargas {#sec-signal-integrity-capacitance}

A capacitância total acionada por uma saída pode incluir as entradas dos
receptores, a interconexão e os elementos de proteção:

$$
C_L \approx \sum_{k=1}^{N}C_{\mathrm{in},k}+C_{\mathrm{trilha}}+C_{\mathrm{extra}}. \tag{14.1}
$$

Essa soma é uma aproximação válida quando os elementos podem ser representados
como capacitâncias concentradas. A energia fornecida pela alimentação para
carregar uma capacitância ideal de $0$ até $V_{DD}$, através de uma chave
resistiva, é $C_LV_{DD}^2$; metade fica armazenada no capacitor e metade é
dissipada no processo resistivo idealizado. A energia armazenada é

$$
E_C=\frac{1}{2}C_LV^2. \tag{14.2}
$$

Uma carga maior geralmente eleva os tempos de transição e a energia de
comutação. Contudo, o comportamento real também depende da impedância de saída,
das condições de operação e da distribuição espacial da carga.

::: example Estimativa de carga capacitiva {#ex-signal-integrity-load}

Uma saída aciona quatro entradas de $5\,\mathrm{pF}$ cada e uma trilha cuja
capacitância equivalente é $18\,\mathrm{pF}$. Desconsiderando outras
contribuições,

$$
C_L=4(5)+18=38\,\mathrm{pF}.
$$

Para uma excursão de $3{,}3\,\mathrm{V}$, a energia armazenada ao final da
carga é aproximadamente $E_C=0{,}207\,\mathrm{nJ}$. A estimativa não inclui a
energia dissipada nos circuitos internos.

:::

## 14.3. Tempos de subida e descida {#sec-signal-integrity-edges}

O **tempo de subida** $t_r$ é medido entre dois níveis de referência durante
uma transição ascendente; o **tempo de descida** $t_f$ é definido de maneira
análoga na transição descendente. São comuns as referências de 10% e 90% da
amplitude, mas alguns fabricantes utilizam outros percentuais. A convenção deve
ser indicada.

No modelo RC de primeira ordem, para um degrau aplicado a uma capacitância
inicialmente descarregada,

$$
v_C(t)=V_{DD}\left(1-e^{-t/(RC)}\right). \tag{14.3}
$$

Para referências de 10% e 90%,

$$
t_r=RC\ln 9\approx 2{,}20RC. \tag{14.4}
$$

O tempo para atingir metade da excursão é $t_{50\%}=RC\ln2$. Esses resultados
descrevem um circuito RC ideal; não substituem os tempos especificados para
portas lógicas reais.

<!-- prettier-ignore -->
::: figure Resposta RC e referências de tempo de subida {#fig-signal-integrity-rc-rise}

```tikz
\begin{tikzpicture}[scale=1.45,transform shape]
\draw[->] (0,0)--(7,0) node[right] {$t$};
\draw[->] (0,0)--(0,4.0) node[above] {$v_C$};
\draw[thick,domain=0:6.5,samples=90,smooth,variable=\x]
  plot ({\x},{3.5*(1-exp(-\x/1.2))});
\draw[dashed] (0,0.35)--(6.6,0.35);
\draw[dashed] (0,3.15)--(6.6,3.15);
\node[left] at (0,0.35) {$10\%$};
\node[left] at (0,3.15) {$90\%$};
\draw[dotted] (0.126,0)--(0.126,0.35);
\draw[dotted] (2.763,0)--(2.763,3.15);
\draw[<->] (0.126,-0.45)--(2.763,-0.45);
\node[below] at (1.45,-0.45) {$t_r$};
\end{tikzpicture}
```

:::

Na {@ref fig-signal-integrity-rc-rise}, o tempo foi normalizado para ilustrar a
curva; as marcas de 10% e 90% correspondem aproximadamente aos instantes
$0{,}105RC$ e $2{,}303RC$.

::: example Tempo de subida de uma carga {#ex-signal-integrity-rise-time}

Com $R=100\,\Omega$ e $C=50\,\mathrm{pF}$, a constante de tempo é
$\tau=5\,\mathrm{ns}$. Assim, o tempo de subida de 10% a 90% é aproximadamente
$t_r=11\,\mathrm{ns}$.

:::

### Atraso de propagação, tempo de transição e temporização de cascatas

O tempo de subida ou descida de um nó não é o mesmo que o atraso de propagação
de uma porta. O atraso $t_{PLH}$ mede a separação temporal entre uma referência
de entrada e a referência correspondente da transição de saída de baixo para
alto; $t_{PHL}$ é definido de maneira análoga para a transição de alto para
baixo. Já $t_r$ e $t_f$ descrevem a duração das bordas da própria forma de
onda. A tensão de referência usada na medição deve coincidir com a
especificação do componente.

Em uma cadeia de $N$ portas, uma estimativa conservadora de atraso de um
caminho combinacional é a soma dos atrasos máximos pertinentes, acrescida dos
atrasos de interconexão:

$$
t_{\mathrm{caminho},\max}\approx
\sum_{i=1}^{N}t_{pd,i,\max}+\sum_{j}t_{\mathrm{interconexao},j,\max}.
$$

A aproximação exige considerar a polaridade de cada transição, as cargas e o
efeito de inclinação de entrada (_input slew_). Não é correto multiplicar
simplesmente um atraso típico de catálogo pelo número de portas quando as
condições de carga ou de temperatura diferem. Para sistemas síncronos, o atraso
combinacional integra as verificações de _setup_ e _hold_ dos elementos
sequenciais; caminhos assíncronos podem exigir análise de pulsos espúrios,
metastabilidade e filtros de entrada.

### Carga dinâmica e correntes de comutação simultânea

A energia necessária para alterar o estado de uma carga capacitiva é
transferida em intervalos finitos. A corrente instantânea $i=C\,dv/dt$ explica
por que um barramento com muitas saídas comutando simultaneamente pode produzir
picos de corrente muito superiores à corrente média. Em um encapsulamento, a
indutância dos terminais e vias de retorno converte variações de corrente em
perturbações de referência:

$$
\Delta V_L\approx L_{\mathrm{retorno}}\frac{di}{dt}.
$$

Esse mecanismo contribui para o **ruído de comutação simultânea**
(_simultaneous switching noise_, SSN), também chamado _ground bounce_ quando a
referência local de terra se desloca. A magnitude depende do número de saídas,
da simultaneidade das bordas, do encapsulamento, da distribuição de alimentação
e da geometria da placa. A escolha de um CI com bordas mais rápidas pode
aumentar a exigência de projeto da rede de alimentação mesmo que a frequência
de relógio permaneça inalterada.

## 14.4. Reflexões e linhas de transmissão {#sec-signal-integrity-transmission-lines}

Uma interconexão deve ser tratada como **linha de transmissão** quando seu
atraso de propagação não é desprezível em relação ao tempo de transição. O
critério não depende apenas da frequência de repetição dos pulsos: uma onda com
bordas rápidas pode exigir esse tratamento mesmo em um sistema de baixa
frequência de relógio.

Em uma linha aproximadamente uniforme, a impedância característica $Z_0$
relaciona tensão e corrente das ondas viajantes. Para uma linha ideal sem
perdas, com indutância e capacitância por unidade de comprimento $L'$ e $C'$,

$$
Z_0=\sqrt{\frac{L'}{C'}}, \qquad
v_p=\frac{1}{\sqrt{L'C'}}. \tag{14.5}
$$

O atraso unidirecional de uma conexão de comprimento $\ell$ é

$$
t_p=\frac{\ell}{v_p}. \tag{14.6}
$$

Quando uma onda encontra uma terminação resistiva $R_L$, o coeficiente de
reflexão de tensão é

$$
\Gamma_L=\frac{R_L-Z_0}{R_L+Z_0}. \tag{14.7}
$$

Assim, uma terminação igual a $Z_0$ produz $\Gamma_L=0$ no modelo resistivo
ideal. Uma extremidade aberta aproxima-se de $\Gamma_L=+1$ e um curto-circuito,
de $\Gamma_L=-1$.

<!-- prettier-ignore -->
::: figure Linha de transmissão com fonte, impedância característica e terminação {#fig-signal-integrity-line}

```tikz
\begin{circuitikz}[scale=1.3,transform shape]
\draw (0,0) node[ground] {} to[V,l_=$V_s$] (0,3)
      to[R,l=$R_s$] (2.5,3)
      -- (4,3);
\draw[thick] (4,3)--(7.5,3);
\draw[thick] (4,0)--(7.5,0);
\draw (4,0)--(0,0);
\draw (7.5,3) to[R,l=$R_L$] (7.5,0);
\node[above] at (5.75,3.2) {$Z_0,\ t_p$};
\node[above] at (7.5,3.3) {$V_L$};
\end{circuitikz}
```

:::

A {@ref fig-signal-integrity-line} é uma representação conceitual: os dois
condutores indicam o caminho de ida e o de retorno da corrente. A impedância
característica não é um resistor discreto inserido em série na trilha.

::: example Reflexão em uma terminação {#ex-signal-integrity-reflection}

Uma linha de $Z_0=50\,\Omega$ termina em $R_L=100\,\Omega$. Pela equação
(14.7),

$$
\Gamma_L=\frac{100-50}{100+50}=\frac{1}{3}.
$$

A onda refletida de tensão tem amplitude igual a um terço da onda incidente,
com a mesma polaridade, no modelo ideal.

:::

## 14.5. Ruído, interferência e diafonia {#sec-signal-integrity-noise}

O ruído em circuitos digitais pode ser conduzido pela alimentação, acoplado por
campos elétricos ou magnéticos ou introduzido por retornos de corrente
compartilhados. A **diafonia** (_crosstalk_) é a perturbação de um sinal por
outro através do acoplamento entre condutores próximos.

O acoplamento capacitivo tende a aumentar com a taxa de variação de tensão,
pois a corrente através de uma capacitância é

$$
i_C=C\frac{dv}{dt}. \tag{14.8}
$$

Já a tensão associada à indutância é

$$
v_L=L\frac{di}{dt}. \tag{14.9}
$$

Essas relações ajudam a compreender por que transições rápidas podem produzir
perturbações mesmo quando a corrente média é pequena. Não permitem,
isoladamente, prever o ruído em uma placa real: a geometria, as impedâncias e
os caminhos de retorno também importam.

<!-- prettier-ignore -->
::: table Fontes de perturbação e medidas de mitigação {#tbl-signal-integrity-noise .full-width}

| Fenômeno               | Manifestação possível                        | Medidas usuais                                           |
| ---------------------- | -------------------------------------------- | -------------------------------------------------------- |
| Acoplamento capacitivo | Pulso induzido em trilha vizinha             | Afastamento, referência contínua, redução de paralelismo |
| Acoplamento indutivo   | Tensão induzida por variação de corrente     | Redução da área de laço, retorno próximo                 |
| Ruído na alimentação   | Variação transitória de $V_{DD}$             | Desacoplamento e distribuição de baixa impedância        |
| Reflexão               | Sobressinal, subsinal, múltiplos cruzamentos | Terminação e controle de impedância                      |
| Retorno compartilhado  | Deslocamento de referência local             | Plano de referência e topologia adequada                 |

:::

As margens de ruído estudadas no capítulo 13 referem-se a condições estáticas
especificadas. Um pulso transitório de duração suficiente para atravessar a
lógica ou violar a temporização pode provocar falhas mesmo quando os níveis
estáticos são compatíveis.

### Acoplamento entre trilhas e perturbações dos limiares de decisão

Duas trilhas próximas compartilham campos elétricos e magnéticos. Uma mudança
rápida na tensão de uma delas pode injetar corrente na outra por capacitância
mútua; uma mudança de corrente pode induzir tensão por indutância mútua. Para
um modelo simplificado de acoplamento capacitivo entre agressor e vítima,

$$
i_{\mathrm{acoplamento}}\approx C_m\frac{d(v_a-v_v)}{dt},
$$

em que $C_m$ é a capacitância mútua equivalente. Essa relação mostra por que o
acoplamento aumenta com a rapidez da borda, mas não determina, sozinha, a
tensão perturbadora: a impedância de terminação e os caminhos de retorno
definem como a corrente se converte em tensão na vítima.

Em linhas de transmissão acopladas, os modos de propagação e os efeitos de
diafonia de extremidade próxima (_near-end crosstalk_, NEXT) e distante
(_far-end crosstalk_, FEXT) dependem da geometria e do dielétrico. Trilhas
paralelas extensas, descontinuidades de plano de referência, conectores e vias
podem intensificar o problema. Estratégias usuais incluem aumentar o
espaçamento, reduzir comprimentos paralelos, manter um retorno contínuo,
controlar a impedância e, quando compatível com o sistema, reduzir a taxa de
variação da borda.

Os limiares de decisão de um receptor são referidos à sua alimentação e ao seu
potencial local de referência. Assim, uma perturbação da alimentação ou do
retorno pode deslocar efetivamente a tensão percebida na entrada. A margem
estática calculada com níveis de catálogo não deve ser interpretada como
imunidade garantida a pulsos arbitrariamente breves ou a oscilações repetidas.
Entradas com histerese, como os disparadores de Schmitt, podem melhorar a
tolerância a transições lentas e ruído em aplicações apropriadas, mas não
substituem o controle da origem da interferência.

## 14.6. Aterramento e desacoplamento {#sec-signal-integrity-ground-decoupling}

O termo **terra** pode designar funções distintas: referência de potencial do
circuito, retorno de corrente, ligação de proteção ou conexão ao solo. Em uma
placa digital, a referência de sinais é parte do caminho físico percorrido
pelas correntes de retorno; não deve ser imaginada como um nó de impedância
rigorosamente nula.

Uma trilha de sinal sobre um plano de referência contínuo tende a apresentar
retorno de alta frequência próximo à projeção da trilha, reduzindo a área do
laço. Interrupções no plano podem obrigar a corrente a contornar aberturas,
aumentando a indutância e o acoplamento.

Os **capacitores de desacoplamento** fornecem corrente local durante variações
rápidas de consumo e ajudam a reduzir a impedância da rede de alimentação em
determinadas faixas de frequência. Seu desempenho depende da capacitância,
resistência série equivalente, indutância série equivalente, montagem e
posição.

<!-- prettier-ignore -->
::: figure Desacoplamento local de um circuito integrado digital {#fig-signal-integrity-decoupling}

```tikz
\begin{circuitikz}[scale=1.3,transform shape]

% Alimentação VDD
\draw (0,5.3) node[vcc] {$V_{DD}$} -- (0,4.5);
\draw (0,4.5) -- (5.5,4.5);

% Capacitor de desacoplamento
\draw (1.5,4.5)
  to[C,l=$C_{\mathrm{dec}}$] (1.5,0)
  node[ground] {};

% Bloco do circuito integrado
\draw[thick] (4,1) rectangle (6.5,3.7);
\node[align=center] at (5.25,2.35) {Circuito\\integrado};

% Conexão da alimentação ao terminal superior
\draw (5.5,4.5) -- (5.5,3.7);

% Conexão do terminal inferior ao terra
\draw (5.5,1) -- (5.5,0)
  node[ground] {};

\end{circuitikz}
```

:::

A {@ref fig-signal-integrity-decoupling} ilustra a função elétrica do
capacitor. Na placa, o desacoplamento deve ser conectado aos pinos apropriados
com trajetos curtos e baixa indutância; a representação não indica a geometria
física ideal.

### Rede de distribuição de potência: impedância, ressonância e desacoplamento

A alimentação de um circuito digital é distribuída por condutores com
resistência e indutância, além de capacitores reais com resistência série
equivalente (ESR) e indutância série equivalente (ESL). Uma aproximação de
primeira ordem para a impedância de um capacitor é

$$
Z_C(j\omega)\approx R_{ESR}+j\omega L_{ESL}+\frac{1}{j\omega C}.
$$

Abaixo de sua frequência de autorressonância, o comportamento capacitivo tende
a dominar; acima dela, a indutância série pode elevar a impedância. A
associação de capacitores de valores diferentes, a indutância das vias e os
planos da placa pode criar ressonâncias e antirressonâncias. Por isso, a
simples soma das capacitâncias nominais não caracteriza o desempenho da rede de
alimentação (_power distribution network_, PDN).

Uma forma de estabelecer um objetivo inicial de projeto é definir a
**impedância-alvo**:

$$
Z_{\mathrm{alvo}}\approx\frac{\Delta V_{\mathrm{admissivel}}}{\Delta I_{\mathrm{transitorio}}},
$$

na qual $\Delta V_{\mathrm{admissivel}}$ é a variação de tensão permitida para
uma faixa de frequências e $\Delta I_{\mathrm{transitorio}}$ a correspondente
demanda de corrente. O cálculo é uma estimativa de engenharia: a especificação
final requer considerar espectro de corrente, ressonâncias, margens e limites
do regulador. Capacitores próximos aos pinos, vias curtas, planos de referência
contínuos e capacitores de reserva em escalas adequadas contribuem para reduzir
a impedância em diferentes bandas.

A documentação técnica da Analog Devices sobre desacoplamento (MT-101) enfatiza
que o ruído da alimentação pode degradar a margem de ruído de circuitos
digitais e que a eficácia de um capacitor depende de sua instalação, não apenas
de seu valor. O dimensionamento e a distribuição devem seguir a folha de dados
do circuito integrado e as características físicas da placa. A separação
indiscriminada de planos de terra também não constitui uma regra geral: o
caminho efetivo da corrente de retorno é o critério determinante.

### Interação entre encapsulamento, plano de referência e bordas rápidas

O circuito integrado não termina no silício. Fios de ligação, esferas de BGA,
pinos, vias e trilhas formam um conjunto eletromagnético que acrescenta
parasitas à interface. A redução de indutância de retorno e a colocação dos
capacitores em trajetórias de baixa impedância ajudam a conter variações locais
de alimentação. Em frequências elevadas, a geometria do plano de referência e o
acoplamento entre planos podem ser tão importantes quanto os componentes
discretos. A verificação deve incluir, conforme a complexidade do projeto,
simulação da PDN, análise de _ground bounce_ e medição de ruído próximo aos
terminais do dispositivo.

## 14.7. Terminação de sinais {#sec-signal-integrity-termination}

A **terminação** busca controlar reflexões e melhorar a forma de onda recebida.
Sua necessidade depende do comprimento elétrico da conexão, da impedância
característica, dos tempos de borda, da topologia e das características do
transmissor e do receptor.

Na **terminação paralela**, coloca-se uma impedância próxima da carga para
aproximar a impedância vista pela onda incidente de $Z_0$. Em uma terminação
resistiva ideal, $R_T\approx Z_0$, mas a dissipação estática pode ser
relevante.

Na **terminação série**, acrescenta-se um resistor próximo à fonte, de modo que
a resistência efetiva do transmissor mais a resistência externa se aproxime de
$Z_0$:

$$
R_{\mathrm{out}}+R_T\approx Z_0. \tag{14.10}
$$

Essa abordagem pode funcionar bem em conexões ponto a ponto com receptor de
alta impedância, mas exige avaliar a reflexão no receptor e o tempo de
estabelecimento. Terminações Thévenin, em corrente alternada e diferenciais são
alternativas conforme o barramento.

<!-- prettier-ignore -->
::: table Estratégias usuais de terminação {#tbl-signal-integrity-termination .full-width}

| Estratégia  | Local típico                    | Principal compromisso                                      |
| ----------- | ------------------------------- | ---------------------------------------------------------- |
| Série       | Próximo ao transmissor          | Baixa dissipação estática; resposta depende da topologia   |
| Paralela    | Próximo ao receptor             | Reduz reflexão na carga; pode consumir potência contínua   |
| Thévenin    | Próximo ao receptor             | Define nível de polarização; requer dois resistores        |
| RC          | Próximo ao receptor             | Reduz corrente contínua; resposta dependente da frequência |
| Diferencial | Entre os dois condutores do par | Adequada a padrões diferenciais especificados              |

:::

<!-- prettier-ignore -->
::: example Estimativa de resistor série {#ex-signal-integrity-series-termination}

Para uma linha de $Z_0=60\,\Omega$ e um transmissor com resistência de saída
efetiva de $20\,\Omega$, uma estimativa inicial é $R_T\approx40\,\Omega$. O
valor final deve ser verificado com as tolerâncias, a forma de onda e as
especificações do circuito integrado.

:::

## 14.8. Interligação de circuitos integrados {#sec-signal-integrity-interconnect}

Ao interligar circuitos integrados, é necessário verificar simultaneamente
**compatibilidade lógica, compatibilidade elétrica, temporização e integridade
de sinais**. Uma interface não se torna segura apenas porque ambos os
dispositivos usam lógica binária.

Entre os pontos de verificação estão: tensões de alimentação e limites
absolutos; níveis $V_{OH}$, $V_{OL}$, $V_{IH}$ e $V_{IL}$; correntes de saída e
entrada; capacitância e número de cargas; tempos de propagação, _setup_ e
_hold_; estados durante inicialização; direção e habilitação de barramentos; e
requisitos de proteção contra descargas eletrostáticas.

Em interligações entre domínios de tensão diferentes, podem ser necessários
conversores de nível. Um pino não tolerante a tensões superiores à sua
alimentação não deve receber diretamente um nível mais alto, mesmo que a lógica
pareça funcionar em testes ocasionais.

Sinais assíncronos que cruzam domínios de relógio exigem técnicas específicas
de sincronização. A integridade elétrica da forma de onda não elimina o risco
de metastabilidade discutido no capítulo 9.

<!-- prettier-ignore -->
::: example Verificação de compatibilidade estática {#ex-signal-integrity-compatibility}

Um transmissor garante $V_{OH,\min}=2{,}7\,\mathrm{V}$ e
$V_{OL,\max}=0{,}4\,\mathrm{V}$. O receptor exige
$V_{IH,\min}=2{,}0\,\mathrm{V}$ e $V_{IL,\max}=0{,}8\,\mathrm{V}$. As margens
estáticas são:

$$
NM_H=2{,}7-2{,}0=0{,}7\,\mathrm{V},\qquad
NM_L=0{,}8-0{,}4=0{,}4\,\mathrm{V}.
$$

Os valores são positivos, mas ainda é preciso conferir correntes, alimentação,
limites absolutos e condições dinâmicas.

:::

## 14.9. Cuidados no projeto de placas de circuito impresso {#sec-signal-integrity-pcb}

O projeto de uma placa de circuito impresso (PCI) transforma o esquema elétrico
em uma geometria tridimensional. Largura e espessura de trilhas, distância até
planos de referência, material dielétrico, vias e conectores influenciam a
impedância e o atraso de propagação.

Boas práticas incluem manter caminhos de retorno contínuos, posicionar
desacoplamentos junto aos pinos de alimentação, evitar ramificações longas em
sinais rápidos, controlar impedâncias quando necessário, limitar áreas de laço
e preservar o espaçamento adequado entre redes sensíveis. Em pares
diferenciais, o equilíbrio geométrico e as recomendações do padrão elétrico
utilizado são especialmente importantes.

<!-- prettier-ignore -->
::: figure Caminho de sinal sobre plano de referência contínuo {#fig-signal-integrity-return-path}

```tikz
\begin{tikzpicture}[scale=1.5,transform shape]
\draw[very thick,->] (0,2.4)--(7,2.4);
\node[above] at (3.5,2.4) {Trilha de sinal};
\draw[fill=gray!15] (0,0.4) rectangle (7,0.8);
\node[below] at (3.5,0.4) {Plano de referência};
\draw[thick,->] (6.3,0.6)--(0.7,0.6);
\draw[dashed] (1.2,2.25)--(1.2,0.85);
\draw[dashed] (5.8,2.25)--(5.8,0.85);
\node[right] at (7.1,1.45) {Dielétrico};
\end{tikzpicture}
```

:::

A {@ref fig-signal-integrity-return-path} é conceitual: o retorno de corrente
não está confinado a uma única linha. Sua distribuição depende da frequência e
da geometria eletromagnética.

O uso de vias, mudanças de camada e descontinuidades de referência deve ser
avaliado conforme a velocidade das bordas. Para sinais críticos, modelos de
campo, calculadoras de impedância e simulações podem complementar as regras
práticas.

### Continuidade do caminho de retorno e transições entre camadas

Uma trilha sobre um plano de referência contínuo possui um caminho de retorno
eletromagneticamente próximo ao sinal. Quando a trilha muda de camada ou passa
sobre uma fenda no plano, a corrente de retorno pode ser obrigada a percorrer
uma trajetória maior, aumentando indutância, emissão e acoplamento. A colocação
de vias de retorno próximas às vias de sinal e a preservação de planos de
referência coerentes ajudam a manter o circuito de alta frequência fechado. O
requisito não é que todas as correntes percorram uma única linha geométrica,
mas que o campo encontre um caminho de baixa impedância e pequena área de laço.

Em projetos de alta velocidade, convém documentar a pilha de camadas
(_stack-up_), as constantes dielétricas, as larguras e espaçamentos de trilhas,
a geometria de vias, a continuidade dos planos e as condições de terminação.
Para pares diferenciais, o equilíbrio geométrico, a impedância diferencial, o
acoplamento e o descasamento de comprimentos são aspectos adicionais. A regra
de comprimento deve ser derivada da tolerância de atraso do protocolo, não
aplicada indiscriminadamente a todas as trilhas.

### Verificação de margem temporal e robustez da interface

Uma interface deve ser examinada em pelo menos três escalas: **estática**, pela
compatibilidade entre níveis e correntes; **transitória**, pelos tempos de
subida, reflexões e ruído; e **sistêmica**, pelos requisitos de temporização e
confiabilidade. A avaliação de casos extremos considera temperatura,
alimentação, dispersão de processo, tolerâncias de componentes e variação de
carga. A medição de um protótipo nominal é útil, mas não demonstra por si só a
conformidade em todos os extremos.

Um roteiro de validação pode incluir formas de onda com sondagem de baixa
indutância, verificação de sobretensões nos pinos, medição de níveis alto e
baixo sob carga, análise de tempos de propagação e transição, ensaios de
comutação simultânea e verificação de energização e desligamento. Em interfaces
sensíveis, simulações IBIS/SPICE e análise de integridade de potência podem
anteceder a fabricação, enquanto medições com osciloscópio e analisador lógico
confirmam o comportamento do sistema físico. A sonda de medição também
acrescenta capacitância e indutância: resultados devem ser interpretados à luz
da largura de banda, do tipo de ponta e da conexão de referência.

## 14.10. Testes, medições e diagnóstico de falhas {#sec-signal-integrity-testing}

A observação de uma forma de onda digital exige instrumentos e procedimentos
compatíveis com sua escala temporal. Um osciloscópio com largura de banda
insuficiente pode apresentar bordas artificialmente lentas; uma ponta de prova
com conexão longa de terra pode introduzir indutância e oscilações que não
pertencem ao circuito sob teste.

Como estimativa para um sistema de medição com resposta aproximadamente
gaussiana,

$$
t_{r,\mathrm{instrumento}}\approx\frac{0{,}35}{BW}. \tag{14.11}
$$

A relação é aproximada e depende da resposta em frequência do instrumento.
Quando as respostas podem ser tratadas como gaussianas, uma estimativa para a
composição de tempos de subida é

$$
t_{r,\mathrm{medido}}^2\approx
t_{r,\mathrm{sinal}}^2+t_{r,\mathrm{instrumento}}^2. \tag{14.12}
$$

Em uma investigação, deve-se distinguir defeitos permanentes de falhas
intermitentes e correlacionar as formas de onda com eventos de relógio,
chaveamento e alimentação.

<!-- prettier-ignore -->
::: table Procedimento orientativo de diagnóstico {#tbl-signal-integrity-diagnosis .full-width}

| Etapa | Verificação                                   | Possível conclusão                           |
| ----- | --------------------------------------------- | -------------------------------------------- |
| 1     | Alimentações, referências e limites absolutos | Problema de energia ou conexão               |
| 2     | Níveis estáticos e margens                    | Incompatibilidade elétrica                   |
| 3     | Tempos de subida, descida e propagação        | Carga excessiva ou limitação de acionamento  |
| 4     | Sobressinal, subsinal e múltiplos cruzamentos | Reflexões, acoplamento ou medição inadequada |
| 5     | Ruído nos pinos de alimentação                | Desacoplamento ou retorno insuficiente       |
| 6     | Comparação com temporização especificada      | Violação de requisitos dinâmicos             |

:::

::: example Largura de banda e tempo de subida {#ex-signal-integrity-scope}

Para um osciloscópio com $BW=100\,\mathrm{MHz}$, a aproximação (14.11) fornece
$t_{r,\mathrm{instrumento}}\approx3{,}5\,\mathrm{ns}$. Se a borda real for de
$2\,\mathrm{ns}$ e a aproximação gaussiana for aplicável, o tempo medido seria
aproximadamente $\sqrt{2^2+3{,}5^2}=4{,}03\,\mathrm{ns}$. Portanto, a medição
pode superestimar significativamente o tempo de subida do sinal.

:::

## Síntese do capítulo {#sec-signal-integrity-summary}

A implementação física acrescenta resistência, capacitância, indutância e
atraso às conexões lógicas. Para interligações eletricamente curtas, modelos RC
concentrados permitem estimar tempos de transição e cargas; para conexões
eletricamente longas, a análise de linhas de transmissão e reflexões torna-se
necessária. O desempenho depende ainda dos caminhos de retorno, da alimentação,
do acoplamento entre condutores e das condições de medição.

Um projeto digital confiável exige integrar as especificações das famílias
lógicas, a temporização dos circuitos, a geometria das interligações e a
verificação experimental. As equações deste capítulo são modelos de primeira
aproximação e devem ser confrontadas com as folhas de dados e com as condições
reais de operação.

## Exercícios propostos {#sec-signal-integrity-exercises}

1. Explique a diferença entre um modelo concentrado e um modelo distribuído de
   interligação.
2. Uma saída aciona três entradas de $6\,\mathrm{pF}$ e uma trilha equivalente
   a $12\,\mathrm{pF}$. Estime $C_L$.
3. Calcule a energia armazenada em $C=30\,\mathrm{pF}$ submetido a
   $3{,}3\,\mathrm{V}$.
4. Para $R=150\,\Omega$ e $C=40\,\mathrm{pF}$, estime $t_r$ entre 10% e 90%.
5. Uma linha ideal tem $L'=250\,\mathrm{nH/m}$ e $C'=100\,\mathrm{pF/m}$.
   Determine $Z_0$ e $v_p$.
6. Para $Z_0=75\,\Omega$ e $R_L=150\,\Omega$, calcule $\Gamma_L$.
7. Uma conexão de $0{,}6\,\mathrm{m}$ apresenta
   $v_p=2\times10^8\,\mathrm{m/s}$. Calcule seu atraso unidirecional.
8. Estime um resistor de terminação série para $Z_0=50\,\Omega$ e
   $R_{\mathrm{out}}=15\,\Omega$.
9. Explique por que um plano de referência interrompido pode aumentar a
   interferência.
10. Um osciloscópio de $200\,\mathrm{MHz}$ observa uma borda de
    $3\,\mathrm{ns}$. Estime o tempo de subida instrumental e, sob a
    aproximação gaussiana, o tempo real do sinal.

## Respostas e soluções selecionadas {#sec-signal-integrity-solutions}

1. O modelo concentrado reúne os efeitos elétricos em componentes equivalentes;
   o distribuído considera sua variação ao longo da conexão e o atraso das
   ondas.
2. $C_L=3(6)+12=30\,\mathrm{pF}$.
3. $E_C=\frac12(30\,\mathrm{pF})(3{,}3\,\mathrm{V})^2\approx0{,}163\,\mathrm{nJ}$.
4. $\tau=RC=6\,\mathrm{ns}$ e $t_r\approx2{,}20\tau=13{,}2\,\mathrm{ns}$.
5. $Z_0=\sqrt{250\,\mathrm{nH/m}/(100\,\mathrm{pF/m})}=50\,\Omega$;
   $v_p=1/\sqrt{L'C'}=2\times10^8\,\mathrm{m/s}$.
6. $\Gamma_L=(150-75)/(150+75)=1/3$.
7. $t_p=0{,}6/(2\times10^8)=3\,\mathrm{ns}$.
8. $R_T\approx50-15=35\,\Omega$.
9. O retorno precisa contornar a interrupção, podendo aumentar a área do laço,
   a indutância e o acoplamento.
10. $t_{r,\mathrm{instrumento}}\approx0{,}35/(200\,\mathrm{MHz})=1{,}75\,\mathrm{ns}$;
    $t_{r,\mathrm{sinal}}\approx\sqrt{3^2-1{,}75^2}=2{,}44\,\mathrm{ns}$. A
    estimativa depende do modelo de resposta adotado.

### Fontes técnicas complementares para aprofundamento

A análise dos efeitos de carga, de comutação e de restauração de níveis retoma
os problemas de interconexão discutidos no material histórico de 1976,
reinterpretando-os à luz da modelagem moderna de entradas e saídas. Para estudo
adicional, recomendam-se os documentos técnicos **Analog Devices, MT-101 —
Decoupling Techniques**
(https://www.analog.com/media/en/training-seminars/tutorials/MT-101.pdf),
**Analog Devices, Staying Well Grounded**
(https://www.analog.com/en/resources/analog-dialogue/articles/staying-well-grounded.html)
e **Texas Instruments, C5000 DSP-Based Low-Power System Design**
(https://www.ti.com/lit/an/sprac07/sprac07.pdf). As orientações específicas de
cada componente devem ser obtidas em sua documentação atual.

## Referências bibliográficas {#sec-signal-integrity-references}

1. JOHNSON, Howard; GRAHAM, Martin. **High-Speed Digital Design: A Handbook of
   Black Magic**. Prentice Hall, 1993.
2. BOGATIN, Eric. **Signal and Power Integrity — Simplified**. 3. ed.
   Pearson, 2018.
3. OTT, Henry W. **Electromagnetic Compatibility Engineering**. Wiley, 2009.
4. PAUL, Clayton R. **Analysis of Multiconductor Transmission Lines**. 2. ed.
   Wiley-IEEE Press, 2007.
5. WAKERLY, John F. **Digital Design: Principles and Practices**. 4. ed.
   Pearson, 2005.
6. TEXAS INSTRUMENTS. **Documentação técnica de lógica digital e integridade de
   sinais**. Notas de aplicação e folhas de dados do fabricante.

7. ANALOG DEVICES. **MT-101: Decoupling Techniques**.
   https://www.analog.com/media/en/training-seminars/tutorials/MT-101.pdf.
8. ANALOG DEVICES. **Staying Well Grounded**.
   https://www.analog.com/en/resources/analog-dialogue/articles/staying-well-grounded.html.

---

[Voltar ao sumário](../pt/README.md) ·
[Capítulo 13 — Famílias lógicas e circuitos integrados digitais](logic-families-and-digital-integrated-circuits.md)
· [Capítulo 15 — Memórias semicondutoras](../pt/semiconductor-memories.md)
