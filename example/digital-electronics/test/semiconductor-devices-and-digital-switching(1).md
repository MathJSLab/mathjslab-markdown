# 12. Dispositivos semicondutores e chaveamento digital {#chapter-12}

Nos capítulos anteriores, portas lógicas, registradores e máquinas de estados
foram estudados como estruturas funcionais. A implementação física desses
blocos, entretanto, depende de componentes que respondem a tensões e correntes
reais. Neste capítulo, investigamos os **dispositivos semicondutores**
utilizados para construir chaves eletrônicas, com ênfase nos transistores
bipolares de junção (BJT) e nos transistores de efeito de campo de óxido
metálico (MOSFET).

O objetivo não é substituir um curso de Física dos Semicondutores, mas
estabelecer a ligação necessária entre a lógica binária e o comportamento
elétrico. Uma variável lógica ideal assume os valores 0 e 1; um terminal físico
apresenta tensão, corrente, capacitância, dissipação e atraso. Essa distinção
orienta a análise de todos os circuitos deste capítulo.

## 12.1. Fundamentos de semicondutores aplicados à lógica digital {#sec-semiconductor-fundamentals}

Materiais semicondutores, como o silício, apresentam condutividade elétrica que
pode ser modificada pela temperatura, pela iluminação, por campos elétricos e
pela introdução controlada de impurezas. Em termos de bandas de energia, existe
uma **banda de valência**, uma **banda de condução** e uma região de energias
proibidas entre elas. No silício, a largura da banda proibida é de
aproximadamente $1{,}12\,\mathrm{eV}$ à temperatura ambiente; esse valor varia
com a temperatura.

A dopagem com impurezas doadoras produz material do **tipo n**, no qual os
elétrons são os portadores majoritários. A dopagem com impurezas aceitadoras
produz material do **tipo p**, no qual as lacunas são os portadores
majoritários. Em ambos os casos existem portadores minoritários. O equilíbrio
entre geração, recombinação e transporte de portadores determina as
propriedades elétricas do dispositivo.

A junção entre regiões p e n origina uma região de depleção e uma barreira de
potencial. A aplicação de tensão externa modifica essa barreira e,
consequentemente, a corrente que atravessa a junção.

<!-- prettier-ignore -->
::: table Conceitos físicos relevantes para o chaveamento {#tbl-semiconductor-concepts .full-width}

| Conceito                | Significado                               | Relevância para circuitos digitais             |
| ----------------------- | ----------------------------------------- | ---------------------------------------------- |
| Dopagem                 | Introdução controlada de impurezas        | Formação de regiões p e n                      |
| Junção p–n              | Interface entre materiais dopados         | Retificação e controle de corrente             |
| Portadores minoritários | Elétrons ou lacunas em menor concentração | Armazenamento de carga em BJTs                 |
| Campo elétrico          | Força sobre portadores de carga           | Controle de canal em MOSFETs                   |
| Capacitância parasita   | Armazenamento involuntário de carga       | Atrasos e consumo dinâmico                     |
| Temperatura de junção   | Temperatura interna do dispositivo        | Limites de corrente, potência e confiabilidade |

:::

A tensão que representa um nível lógico não é determinada diretamente pelo
valor da banda proibida. Ela resulta da arquitetura do circuito e das
especificações de alimentação e de entrada/saída. As margens de ruído e a
compatibilidade entre famílias lógicas serão examinadas no Capítulo 13.

## 12.2. Diodos e transistores como chaves {#sec-semiconductor-switches}

Uma **chave eletrônica** alterna entre condições de baixa e alta condução. O
modelo ideal considera resistência nula no estado fechado e infinita no estado
aberto. Dispositivos reais possuem queda de tensão, correntes de fuga,
capacitâncias e tempos de comutação finitos.

O diodo é um dispositivo de dois terminais que, em condições usuais, conduz
mais facilmente quando polarizado diretamente do que quando polarizado
inversamente. Uma aproximação frequente para sua característica corrente–tensão
é a equação de Shockley:

$$
I_D=I_S\left(e^{V_D/(nV_T)}-1\right),\qquad V_T=\frac{kT}{q}. \tag{12.1}
$$

Nessa expressão, $I_S$ é a corrente de saturação do modelo, $n$ é o fator de
idealidade, $k$ é a constante de Boltzmann, $T$ é a temperatura absoluta e $q$
é o módulo da carga elementar. A equação descreve a junção em condições
apropriadas, mas não incorpora, por si só, todos os efeitos de resistência
série, ruptura e alta injeção.

Transistores permitem que um sinal de controle altere a corrente entre outros
terminais. Essa propriedade é essencial à implementação de inversores e portas
lógicas, porque a saída de um estágio deve ser controlada por uma ou mais
entradas.

<!-- prettier-ignore -->
::: table Comparação funcional de dispositivos usados como chaves {#tbl-semiconductor-switch-types .full-width}

| Dispositivo | Terminais principais        | Mecanismo de controle                | Limitação importante                         |
| ----------- | --------------------------- | ------------------------------------ | -------------------------------------------- |
| Diodo       | Ânodo e cátodo              | Polarização da junção                | Não oferece entrada de controle independente |
| BJT         | Base, coletor e emissor     | Injeção de portadores pela base      | Corrente de base e carga armazenada          |
| MOSFET      | Porta, dreno, fonte e corpo | Campo elétrico controlado pela porta | Carga de porta e capacitâncias parasitas     |

:::

Um circuito de chaveamento deve ser analisado considerando a **carga**
conectada à saída. A mesma chave pode funcionar adequadamente com uma carga
resistiva pequena e apresentar transições lentas ao acionar uma capacitância
elevada.

## 12.3. Transistores bipolares de junção {#sec-semiconductor-bjt}

O transistor bipolar de junção (BJT) é formado por três regiões semicondutoras,
constituindo dispositivos NPN ou PNP. Na configuração NPN, uma corrente de base
pode controlar uma corrente de coletor maior. Em operação ativa direta,
utiliza-se frequentemente a aproximação:

$$
I_C\approx\beta I_B, \tag{12.2}
$$

em que $\beta$ representa o ganho de corrente em condições específicas. Essa
relação **não deve ser aplicada indiscriminadamente à saturação**, na qual a
corrente de coletor passa a depender principalmente da alimentação e da carga.

Em um chaveamento NPN de baixa tensão com resistor de coletor $R_C$,
alimentação $V_{CC}$ e emissor aterrado, uma estimativa da corrente de coletor
em saturação é:

$$
I_{C,\mathrm{sat}}\approx\frac{V_{CC}-V_{CE,\mathrm{sat}}}{R_C}. \tag{12.3}
$$

Para assegurar saturação com margem, é comum projetar uma razão forçada
$\beta_{\mathrm{forçado}}=I_C/I_B$ inferior ao ganho mínimo esperado na região
ativa, respeitando as condições da folha de dados. Não existe um valor
universal de corrente de base adequado a todos os BJTs.

<!-- prettier-ignore -->
::: figure Chave inversora com transistor bipolar NPN {#fig-semiconductor-bjt-switch}

```tikz
\begin{circuitikz}[scale=1.5,transform shape]
% Transistor bipolar NPN
\node[npn] (Q1) at (4,2.5) {};
\node[right] at (Q1) {$Q_1$};

% Resistor de coletor e alimentação
\draw (Q1.C) to[R,l=$R_C$] (4,5.5) node[vcc] {$V_{CC}$};

% Saída no coletor, com rótulo afastado do terminal
\draw (Q1.C) -- (6.5,3.3);
\draw (6.5,3.3) node[ocirc] {};
\node[right] at (6.8,3.3) {$V_{out}$};

% Resistor de base e entrada
\draw (Q1.B) to[R,l_=$R_B$] (0.5,2.5);
\draw (0.5,2.5) node[ocirc] {};
\node[left] at (0.1,2.5) {$V_{in}$};

% Emissor aterrado
\draw (Q1.E) -- (4,0.8) node[ground] {};
\end{circuitikz}
```

:::

A {@ref fig-semiconductor-bjt-switch} apresenta uma chave inversora com
transistor bipolar NPN na configuração de emissor comum. O resistor $R_B$
limita a corrente de base, enquanto $R_C$ conecta o coletor à alimentação
$V_{CC}$. Quando a entrada $V_{in}$ fornece corrente de base suficiente para
levar o transistor à saturação, a tensão de saída $V_{out}$ aproxima-se de
$V_{CE,\mathrm{sat}}$. Quando a entrada mantém o transistor em corte, a saída
tende a $V_{CC}$, desde que a carga conectada não altere significativamente
esse nível.

<!-- prettier-ignore -->
::: example Dimensionamento aproximado de uma chave BJT {#ex-semiconductor-bjt-current}

Considere $V_{CC}=5\,\mathrm{V}$, $R_C=1\,\mathrm{k\Omega}$ e
$V_{CE,\mathrm{sat}}=0{,}2\,\mathrm{V}$ como hipótese de projeto. Pela equação
(12.3), $I_{C,\mathrm{sat}}\approx4{,}8\,\mathrm{mA}$. Se for adotado
$\beta_{\mathrm{forçado}}=10$, a corrente de base desejada é de aproximadamente
$0{,}48\,\mathrm{mA}$. Para uma entrada de $5\,\mathrm{V}$ e uma hipótese de
$V_{BE}=0{,}8\,\mathrm{V}$, obtém-se
$R_B\approx(5-0{,}8)/0{,}48\,\mathrm{mA}=8{,}75\,\mathrm{k\Omega}$. A escolha
comercial deve ser validada pela folha de dados, pela capacidade da fonte de
controle e pela dissipação.

:::

## 12.4. Transistores MOSFET {#sec-semiconductor-mosfet}

O MOSFET utiliza um campo elétrico associado à tensão entre porta e fonte para
controlar a condução entre dreno e fonte. Em MOSFETs de enriquecimento, o canal
condutor é formado quando a tensão de porta ultrapassa uma condição de limiar.
Existem dispositivos de canal n (NMOS) e de canal p (PMOS).

O terminal de porta é isolado do canal por um dielétrico, de modo que a
corrente contínua ideal de porta é nula. Entretanto, **a porta possui
capacitância**: durante as transições, é necessário fornecer ou retirar carga.
Assim, uma corrente média pequena não implica ausência de demanda transitória
de corrente.

Em um modelo elementar de NMOS de canal longo, desprezando modulação de
comprimento de canal, as regiões de operação podem ser aproximadas por:

$$
I_D\approx
\begin{cases}
0, & V_{GS}\le V_{TH},\\
k_n\!\left[(V_{GS}-V_{TH})V_{DS}-\dfrac{V_{DS}^{2}}{2}\right],
& 0\le V_{DS}<V_{GS}-V_{TH},\\
\dfrac{k_n}{2}(V_{GS}-V_{TH})^2,
& V_{DS}\ge V_{GS}-V_{TH}.
\end{cases} \tag{12.4}
$$

Aqui, $k_n=\mu_n C_{ox}(W/L)$ é um parâmetro simplificado, $V_{TH}$ é a tensão
de limiar e as tensões são referidas à fonte. O modelo não descreve
adequadamente todos os transistores modernos, especialmente os de canal curto,
e não deve ser empregado para estimar com precisão a resistência de condução de
um MOSFET de potência.

É importante distinguir duas utilizações da palavra **saturação**: em um BJT,
saturação costuma designar o estado de baixa tensão coletor–emissor da chave
ligada; em um MOSFET, a região denominada saturação no modelo de canal longo
ocorre para $V_{DS}\ge V_{GS}-V_{TH}$, enquanto uma chave MOSFET ligada com
baixa queda de tensão normalmente opera na região ôhmica (ou triodo).

<!-- prettier-ignore -->
::: table Comparação de características de BJTs e MOSFETs {#tbl-semiconductor-bjt-mosfet .full-width}

| Aspecto                        | BJT                                      | MOSFET                                                     |
| ------------------------------ | ---------------------------------------- | ---------------------------------------------------------- |
| Grandeza de controle principal | Corrente de base / tensão base–emissor   | Tensão porta–fonte                                         |
| Condução                       | Portadores majoritários e minoritários   | Predominantemente portadores majoritários                  |
| Entrada de controle            | Requer corrente em regime ativo          | Requer principalmente carga e descarga capacitivas         |
| Chave ligada                   | Queda $V_{CE,\mathrm{sat}}$ em saturação | Queda aproximadamente $I_D R_{DS(on)}$ na região ôhmica    |
| Comutação                      | Pode envolver carga armazenada           | Fortemente influenciada por capacitâncias e carga de porta |

:::

A tensão de limiar $V_{TH}$ **não** é a tensão que garante baixa resistência de
condução. Para escolher um MOSFET acionado por uma tensão específica, é
necessário consultar a especificação de $R_{DS(on)}$ nessa tensão de porta, nas
condições relevantes de corrente e temperatura.

## 12.5. Regiões de operação e chaveamento {#sec-semiconductor-operating-regions}

O projeto de uma chave procura estabelecer dois estados estáveis bem definidos
e atravessar rapidamente a região de transição. Para um BJT NPN, costuma-se
distinguir corte, região ativa direta e saturação. Para um NMOS de
enriquecimento, distinguem-se corte, região ôhmica e saturação de canal,
conforme o modelo utilizado.

<!-- prettier-ignore -->
::: table Regiões de operação e interpretação em chaveamento {#tbl-semiconductor-operating-regions .full-width}

| Dispositivo | Região          | Interpretação física                               | Utilização típica                  |
| ----------- | --------------- | -------------------------------------------------- | ---------------------------------- |
| BJT         | Corte           | Corrente de coletor muito pequena                  | Chave aberta                       |
| BJT         | Ativa direta    | Corrente de coletor controlada pela base           | Amplificação ou transição          |
| BJT         | Saturação       | Junções de entrada e saída polarizadas diretamente | Chave fechada                      |
| NMOS        | Corte           | Canal não formado no modelo ideal                  | Chave aberta                       |
| NMOS        | Ôhmica / triodo | Canal conduz com baixa $V_{DS}$                    | Chave fechada                      |
| NMOS        | Saturação       | Canal com região de pinçamento próxima ao dreno    | Amplificação ou parte da transição |

:::

A mudança de estado exige redistribuição de cargas elétricas. Em circuitos
rápidos, a dinâmica de carga pode ser mais importante que a relação estática
corrente–tensão. Para uma carga puramente capacitiva, a corrente instantânea é:

$$
i_C=C_L\frac{dV_{out}}{dt}. \tag{12.5}
$$

A equação evidencia que, para uma mesma capacitância $C_L$, transições mais
rápidas exigem maior corrente instantânea. Em dispositivos reais, a corrente
varia durante a transição, e o atraso depende também da resistência efetiva de
condução e das capacitâncias internas.

## 12.6. Características estáticas e dinâmicas {#sec-semiconductor-static-dynamic}

As **características estáticas** descrevem correntes e tensões em condições
aproximadamente estacionárias. Entre elas estão correntes de fuga, quedas de
tensão, resistência de condução e limiares de entrada. As **características
dinâmicas** descrevem a resposta às mudanças: tempos de subida e descida,
atrasos de propagação, carga de porta e capacitâncias parasitas.

Para um circuito equivalente de primeira ordem, formado por resistência $R$ e
capacitância $C$, a constante de tempo é:

$$
\tau=RC. \tag{12.6}
$$

Na carga de um capacitor inicialmente descarregado por uma fonte ideal
$V_{DD}$, tem-se:

$$
V_C(t)=V_{DD}\left(1-e^{-t/RC}\right). \tag{12.7}
$$

<!-- prettier-ignore -->
O instante em que $V_C$ atinge metade de $V_{DD}$ é $t_{50\%}=RC\ln 2\approx0{,}693RC$.
Esse resultado é útil como aproximação de atraso de uma
transição, mas **não** substitui a medição ou os parâmetros de temporização
especificados para uma porta lógica real.

<!-- prettier-ignore -->
::: example Atraso aproximado de uma carga capacitiva {#ex-semiconductor-rc-delay}

Se a resistência equivalente de acionamento for $R=200\,\Omega$ e a carga total
$C=50\,\mathrm{pF}$, então $\tau=10\,\mathrm{ns}$. O tempo para alcançar 50% do
valor final, sob as hipóteses do modelo RC, é aproximadamente
$6{,}93\,\mathrm{ns}$. A presença de interconexões, correntes dependentes da
tensão e capacitâncias não lineares altera o resultado real.

:::

<!-- prettier-ignore -->
::: figure Resposta de primeira ordem de uma carga capacitiva normalizada {#fig-semiconductor-rc-response}

```tikz
\begin{tikzpicture}[scale=1.65,transform shape]
\draw[->] (0,0)--(5.8,0) node[right] {$t/RC$};
\draw[->] (0,0)--(0,3.2) node[above] {$V_C/V_{DD}$};
\draw[dashed] (0,2.6)--(5.5,2.6);
\node[left] at (0,2.6) {$1$};
\draw[thick,domain=0:5,samples=70,smooth] plot (\x,{2.6*(1-exp(-\x))});
\draw[dashed] (0,1.3)--(0.693,1.3)--(0.693,0);
\node[left] at (0,1.3) {$0{,}5$};
\node[below] at (0.693,0) {$\ln 2$};
\end{tikzpicture}
```

:::

A {@ref fig-semiconductor-rc-response} mostra a resposta normalizada de um
modelo RC ideal. Ela não representa uma forma de onda medida em um componente
específico.

## 12.7. Inversores implementados com transistores {#sec-semiconductor-inverters}

Um **inversor lógico** produz um nível de saída oposto ao nível de entrada. O
inversor pode ser implementado com uma chave transistorada e um resistor de
carga, como no exemplo BJT da Seção 12.3. Entretanto, o uso de resistores de
carga pode provocar dissipação estática significativa quando a chave conduz.

Na arquitetura **CMOS complementar**, um PMOS conecta a saída à alimentação
positiva quando a entrada está baixa, enquanto um NMOS conecta a saída ao
potencial de referência quando a entrada está alta. Idealmente, nos estados
estáveis, apenas um dos transistores conduz de forma significativa. Durante a
comutação, ambos podem conduzir por um intervalo, produzindo corrente
transitória de curto-circuito entre os trilhos de alimentação.

<!-- prettier-ignore -->
::: figure Inversor CMOS complementar com transistores PMOS e NMOS {#fig-mos-complementary-inverter}

```circuitikz
\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt
]

% --------------------------------------------------
% Transistores MOS complementares
% --------------------------------------------------

% QP: transistor PMOS superior
\node[pmos] (QP) at (5.0,5.5) {};

% QN: transistor NMOS inferior
\node[nmos] (QN) at (5.0,2.5) {};

% --------------------------------------------------
% Identificação dos transistores
% --------------------------------------------------

\node[right] at (QP) {$Q_P$};
\node[right] at (QN) {$Q_N$};

% --------------------------------------------------
% Alimentação positiva
% --------------------------------------------------

\draw (QP.S)
    -- ++(0,1.0)
    node[vcc] {$V_{DD}$};

% --------------------------------------------------
% Aterramento
% --------------------------------------------------

\draw (QN.S)
    -- ++(0,-1.0)
    node[ground] {};

% --------------------------------------------------
% Entrada E: portas interligadas
% --------------------------------------------------

\coordinate (GIN) at (2.5,4.0);

\draw (QP.G)
    -- (3.5,5.5)
    -- (3.5,4.0);

\draw (QN.G)
    -- (3.5,2.5)
    -- (3.5,4.0);

\draw (GIN)
    node[ocirc] {}
    node[left] {$V_{in}$}
    -- (3.5,4.0);

\node[circ] at (3.5,4.0) {};

% --------------------------------------------------
% Drenos interligados: saída S
% --------------------------------------------------

\coordinate (OUT) at (5.0,4.0);

\draw (QP.D) -- (OUT);
\draw (QN.D) -- (OUT);

\draw (OUT)
    -- ++(1.8,0)
    node[ocirc] {}
    node[right] {$V_{out}$};

\node[circ] at (OUT) {};

\end{circuitikz}
```

:::

A {@ref fig-mos-complementary-inverter} apresenta o esquema eletrônico de um
inversor CMOS complementar, constituído por um transistor PMOS e um transistor
NMOS. As portas dos dois dispositivos estão conectadas à entrada $V_{in}$,
enquanto seus drenos compartilham o nó de saída $V_{out}$. O PMOS estabelece o
caminho de condução entre $V_{DD}$ e a saída quando a entrada está em nível
lógico baixo; o NMOS estabelece o caminho entre a saída e o terra quando a
entrada está em nível lógico alto. Essa disposição complementar permite obter
os dois níveis lógicos com dissipação estática idealmente desprezível,
desconsideradas as correntes de fuga.

<!-- prettier-ignore -->
::: table Comportamento lógico ideal de um inversor CMOS {#tbl-semiconductor-cmos-truth .full-width}

| Entrada $V_{in}$ | PMOS     | NMOS     | Saída $V_{out}$ |
| ---------------- | -------- | -------- | --------------- |
| Baixa (0)        | Conduz   | Bloqueia | Alta (1)        |
| Alta (1)         | Bloqueia | Conduz   | Baixa (0)       |

:::

Na implementação física, o **corpo** de cada transistor deve receber a
polarização apropriada, e a faixa admissível de tensão de entrada deve ser
respeitada. A saída de um inversor CMOS não deve ser confundida com uma fonte
ideal capaz de fornecer corrente ilimitada.

## 12.8. Dissipação de potência e limitações físicas {#sec-semiconductor-power}

A potência dissipada por um dispositivo elétrico é, instantaneamente,

$$
p(t)=v(t)i(t). \tag{12.8}
$$

Em um MOSFET conduzindo na região ôhmica, uma estimativa da potência de
condução é:

$$
P_{\mathrm{cond}}\approx I_{D,\mathrm{rms}}^2R_{DS(on)}. \tag{12.9}
$$

Em uma chave BJT saturada, uma aproximação para a dissipação no caminho
coletor–emissor é $P_{CE}\approx V_{CE,\mathrm{sat}}I_C$, à qual se somam
contribuições relevantes de outros terminais e das transições. Para circuitos
CMOS, a potência dinâmica associada à carga e descarga de capacitâncias pode
ser aproximada por:

$$
P_{\mathrm{din}}\approx\alpha C_LV_{DD}^{2}f, \tag{12.10}
$$

em que $\alpha$ é o número médio de transições de carga $0\to1$ por ciclo de
relógio, na convenção adotada, $C_L$ é a capacitância efetivamente comutada e
$f$ é a frequência de referência. A potência total também inclui fuga e
corrente de curto-circuito durante as transições.

::: example Potência dinâmica de uma saída CMOS {#ex-semiconductor-cmos-power}

Uma saída com $C_L=20\,\mathrm{pF}$, $V_{DD}=3{,}3\,\mathrm{V}$,
$f=10\,\mathrm{MHz}$ e $\alpha=0{,}25$ apresenta potência dinâmica estimada de
$P_{\mathrm{din}}\approx0{,}5445\,\mathrm{mW}$. O resultado considera somente a
carga capacitiva representada no modelo; não inclui fugas, perdas internas nem
outros nós do circuito.

:::

O aquecimento do dispositivo pode ser estimado por uma resistência térmica
equivalente, em condições especificadas:

$$
T_J\approx T_A+P_D\theta_{JA}, \tag{12.11}
$$

em que $T_J$ é a temperatura de junção, $T_A$ a temperatura ambiente, $P_D$ a
potência dissipada e $\theta_{JA}$ a resistência térmica junção–ambiente. A
relação é uma aproximação de regime estacionário; seu uso depende do
encapsulamento, da placa, do fluxo de ar e das condições de montagem.

A confiabilidade também depende de sobretensões, descargas eletrostáticas,
corrente máxima, polarização do corpo, envelhecimento, limites de temperatura e
efeitos parasitas. Para um projeto real, **as folhas de dados e as condições de
operação recomendadas prevalecem sobre os modelos simplificados deste
capítulo**.

## 12.9. Lógica de diodos e a passagem do circuito ideal à implementação física {#sec-semiconductor-diode-logic-expanded}

A realização eletrônica de uma função booleana não decorre apenas da identidade
algébrica. É preciso definir a convenção de lógica positiva, os níveis de
tensão, a polarização dos componentes e a carga conectada ao nó de saída. A
lógica de diodos e resistores, historicamente denominada **DRL**
(_diode–resistor logic_), constitui uma demonstração particularmente clara
dessa passagem entre os modelos abstrato e físico.

Na rede **AND** da {@ref fig-diode-resistor-and}, o resistor de _pull-up_ tende
a elevar a saída. Uma entrada em nível baixo polariza diretamente seu diodo e
limita a tensão do nó comum. Somente quando todas as entradas se encontram
suficientemente altas é que a saída pode alcançar o nível alto. Trata-se de uma
realização de lógica positiva sob condições específicas de alimentação e
limiares; a queda direta dos diodos impede que a saída seja rigorosamente igual
à tensão de entrada ou de alimentação.

Na rede **OR** da {@ref fig-diode-resistor-or}, os diodos são orientados para
conduzir das entradas em nível alto em direção ao nó de saída, enquanto o
resistor de _pull-down_ estabelece a condição baixa na ausência de entradas
ativas. A tensão de saída é aproximadamente a maior tensão aplicada às
entradas, subtraída da queda direta do diodo condutor. A alimentação negativa
indicada na representação histórica é uma escolha de polarização daquele
circuito, e não uma exigência geral da função OR: em implementações atuais, uma
referência de 0 V pode ser empregada quando compatível com os níveis e a
arquitetura.

A distinção entre operação lógica e comportamento analógico pode ser
formalizada pelas aproximações de condução, para uma rede OR com carga
suficientemente leve:

$$
V_{out,H}\approx V_{in,H}-V_F,
$$

e, para uma rede AND com uma entrada baixa:

$$
V_{out,L}\approx V_{in,L}+V_F.
$$

Essas expressões não substituem a análise nodal completa: $V_F$ varia com
corrente e temperatura, e as demais entradas, a resistência de polarização e a
carga modificam o ponto de operação. A cascata de portas de diodos não
proporciona restauração ativa dos níveis; quedas acumuladas, impedância de
saída e capacitâncias parasitas limitam sua utilização. Por essa razão, DRL tem
hoje importância sobretudo didática e em funções especiais de combinação e
proteção, enquanto portas integradas regenerativas são construídas
predominantemente com transistores.

<!-- prettier-ignore -->
::: figure Circuito AND com diodos e resistor de polarização {#fig-diode-resistor-and}

```circuitikz
\usetikzlibrary{circuits.logic.US,calc}

\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt,
    signal/.style={
        font=\normalsize,
        inner sep=8pt
    },
    terminal/.style={
        circle,
        draw=black,
        fill=white,
        line width=0.6pt,
        inner sep=0pt,
        minimum size=2.5pt
    }
]

% ==========================================
% Circuito AND com diodos
% ==========================================

% Barramento vertical e resistor de pull-up
\draw (6,4.5) to[R,l=$R$] (6,6)
    -- (6,6.5)
    node[vcc] {$+V_{CC} \geq 5\,\mathrm{V}$};

% Entradas a, b e n
% Diodos: cátodo à esquerda, ânodo à direita

\draw (1,4.5) node[left] {$a$}
    to[short,o-] (2,4.5)
    to[D,invert] (4,4.5)
    -- (6,4.5);

\draw (1,3.5) node[left] {$b$}
    to[short,o-] (2,3.5)
    to[D,invert] (4,3.5)
    -- (6,3.5);

\draw (1,1.5) node[left] {$n$}
    to[short,o-] (2,1.5)
    to[D,invert] (4,1.5)
    -- (6,1.5);

% Barramento comum
\draw (6,4.5) -- (6,1.5);

% Junções elétricas
\draw (6,4.5) node[circ] {};
\draw (6,3.5) node[circ] {};
\draw (6,1.5) node[circ] {};

% Reticências indicando entradas intermediárias
\node at (3,2.5) {$\vdots$};

% Saída
\draw (6,1.5) -- (8,1.5)
    node[ocirc] {}
    node[right] {$S$};

% ==========================================
% Bloco funcional AND à direita
% ==========================================

\node[
    and gate US,
    draw,
    logic gate inputs=nnnnn,
    minimum width=1.8cm,
    minimum height=1.5cm
] (g) at (11,3.5) {};

% Coordenada horizontal comum dos terminais
\coordinate (left) at ($(g.west)+(-1.2,0)$);

% Entrada a
\draw (left |- g.input 1) -- (g.input 1);
\node[terminal] at (left |- g.input 1) {};
\node[anchor=east,signal]
    at (left |- g.input 1) {$a$};

% Entrada b
\draw (left |- g.input 2) -- (g.input 2);
\node[terminal] at (left |- g.input 2) {};
\node[anchor=east,signal]
    at (left |- g.input 2) {$b$};

% Entradas intermediárias omitidas
\node at ($(g.input 3)+(-0.45,0)$)
    {$\vdots$};

% Última entrada n
\draw (left |- g.input 5) -- (g.input 5);
\node[terminal] at (left |- g.input 5) {};
\node[anchor=east,signal]
    at (left |- g.input 5) {$n$};

% Saída do bloco funcional
\draw (g.output) -- ++(1.0,0)
    coordinate (out);

\node[terminal] at (out) {};

\node[anchor=west,signal] at (out)
    {$S=ab\cdots n$};

\end{circuitikz}
```

:::

<!-- prettier-ignore -->
::: figure Circuito OR com diodos e resistor de polarização {#fig-diode-resistor-or}

```circuitikz
\usetikzlibrary{circuits.logic.US,calc}

\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt,
    signal/.style={
        font=\normalsize,
        inner sep=8pt
    },
    terminal/.style={
        circle,
        draw=black,
        fill=white,
        line width=0.6pt,
        inner sep=0pt,
        minimum size=2.5pt
    }
]

% ==========================================
% Circuito OR com diodos
% ==========================================

% Entradas a, b e n
% Diodos: ânodo à esquerda, cátodo à direita

\draw (1,5.5) node[left] {$a$}
    to[short,o-] (2,5.5)
    to[D] (4,5.5)
    -- (6,5.5);

\draw (1,4.5) node[left] {$b$}
    to[short,o-] (2,4.5)
    to[D] (4,4.5)
    -- (6,4.5);

\draw (1,2.5) node[left] {$n$}
    to[short,o-] (2,2.5)
    to[D] (4,2.5)
    -- (6,2.5);

% Reticências indicando entradas intermediárias
\node at (3,3.5) {$\vdots$};

% Barramento comum
\draw (6,5.5) -- (6,2.5);

% Junções elétricas
\draw (6,4.5) node[circ] {};
\draw (6,2.5) node[circ] {};

% Saída
\draw (6,2.5) -- (8,2.5)
    node[ocirc] {}
    node[right] {$S$};

% Resistor de pull-down e alimentação negativa
\draw (6,2.5) to[R,l=$R$] (6,0.8)
    -- (6,0.3)
    node[vee] {$-V_{CC}$};

% ==========================================
% Bloco funcional OR à direita
% ==========================================

\node[
    or gate US,
    draw,
    logic gate inputs=nnnnn,
    minimum width=1.8cm,
    minimum height=1.5cm
] (g) at (11,3.5) {};

% Coordenada horizontal comum dos terminais
\coordinate (left) at ($(g.west)+(-1.2,0)$);

% Entrada a
\draw (left |- g.input 1) -- (g.input 1);
\node[terminal] at (left |- g.input 1) {};
\node[anchor=east,signal]
    at (left |- g.input 1) {$a$};

% Entrada b
\draw (left |- g.input 2) -- (g.input 2);
\node[terminal] at (left |- g.input 2) {};
\node[anchor=east,signal]
    at (left |- g.input 2) {$b$};

% Entradas intermediárias omitidas
\node at ($(g.input 3)+(-0.45,0)$)
    {$\vdots$};

% Última entrada n
\draw (left |- g.input 5) -- (g.input 5);
\node[terminal] at (left |- g.input 5) {};
\node[anchor=east,signal]
    at (left |- g.input 5) {$n$};

% Saída do bloco funcional
\draw (g.output) -- ++(1.0,0)
    coordinate (out);

\node[terminal] at (out) {};

\node[anchor=west,signal] at (out)
    {$S=a+b+\cdots+n$};

\end{circuitikz}
```

:::

## 12.10. Junções bipolares e transistores conectados como diodos {#sec-semiconductor-diode-connected-bjt}

<!-- prettier-ignore -->
Na fabricação monolítica bipolar, a junção base–emissor ou a junção base–coletor pode ser utilizada como elemento de comportamento retificador mediante interconexão apropriada dos terminais. A {@ref fig-transistor-as-diode} documenta uma dessas topologias históricas. A expressão **transistor conectado como diodo** exige, portanto, indicar quais terminais estão unidos e qual junção é efetivamente utilizada: não existe uma única configuração universal.

A curva corrente–tensão de uma junção semicondutora depende da área, da
dopagem, da temperatura e da densidade de corrente. Em um circuito integrado, o
compartilhamento de etapas de fabricação permite construir junções e
transistores em uma mesma pastilha; isso não torna automaticamente idênticos
seus parâmetros elétricos. O uso de transistores conectados como diodos
continua relevante em circuitos de polarização, espelhos de corrente e
proteção, mas as tecnologias CMOS modernas também empregam MOSFETs conectados
como diodos, com mecanismo físico distinto.

<!-- prettier-ignore -->
::: figure Interconexão entre base e coletor de um transistor de junção para operação como diodo {#fig-transistor-as-diode}

```circuitikz
\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt
]

% Transistor NPN:
% emissor à esquerda, coletor à direita,
% base voltada para baixo
\node[npn,rotate=-90,xscale=-1] (Q1) at (5,3) {};

% Identificação
\node[above] at (5,3.65) {$Q_1$};

% Emissor: terminal esquerdo, sem conexão com a base
\draw (Q1.E) -- ++(-1.5,0)
    node[ocirc] {};

% Coletor: terminal direito
\draw (Q1.C) -- ++(1.5,0)
    coordinate (J)
    -- ++(1,0)
    node[ocirc] {};

% Interligação exclusiva entre base e coletor
\draw (Q1.B)
    -- ++(0,-1.2)
    -| (J);

% Junção elétrica entre base e coletor
\node[circ] at (J) {};

\end{circuitikz}
```

:::

## 12.11. Análise elétrica de uma porta NAND discreta {#sec-semiconductor-discrete-nand-analysis}

A porta **NAND** de diodos e transistor da {@ref fig-voltage-nand} permite
examinar a restauração de nível produzida por um estágio ativo. A rede de
entrada determina a polarização da base; o transistor inversor converte essa
condição em uma tensão de coletor elevada ou reduzida. Os valores anotados na
figura pertencem a um **exemplo histórico de polarização** e não devem ser
tratados como níveis normativos de TTL ou como garantias aplicáveis a um
componente comercial.

Quando pelo menos uma entrada assume o nível baixo, a condução de seu diodo
desvia corrente e pode manter o transistor em corte; a saída tende então ao
nível alto por meio da carga de coletor. Com todas as entradas altas, a
corrente de base pode levar o transistor à condução e à saturação, reduzindo a
tensão de saída. A validade dessa sequência exige verificar correntes, quedas
nas junções, limites de saturação e carga externa. Em particular, a tensão
baixa de saída não é necessariamente zero e o nível alto depende da corrente
exigida pela carga.

A comutação entre corte e saturação envolve capacitâncias de junção e, no BJT
saturado, remoção de carga armazenada. O tempo de armazenamento pode tornar o
desligamento mais lento que o ligamento. Essa assimetria explica a motivação
histórica de técnicas antissaturação e de arquiteturas bipolares de maior
velocidade, retomadas no Capítulo 13.

<!-- prettier-ignore -->
::: figure Valores de tensão em um circuito NAND {#fig-voltage-nand}

```circuitikz
\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt
]

% ==================================================
% Coordenadas principais
% ==================================================

% Barramento de entrada: x = 5
% Ponto B: x = 12
% Transistor: x = 15

% ==================================================
% Transistor inversor NPN
% ==================================================

\node[npn] (Q1) at (15,2.5) {};

% Identificação do transistor
\node[anchor=west] at ($(Q1)+(0.35,0)$)
    {$Q_1$};

% Emissor aterrado
\draw (Q1.E)
    -- ++(0,-1)
    node[ground] {};

% ==================================================
% Resistor R3 e alimentação positiva
% ==================================================

\draw (Q1.C)
    to[R,l=$R_3$] ++(0,3)
    node[vcc] {$+5\,\mathrm{V}$};

% ==================================================
% Ponto C e saída S
% ==================================================

% Condutor de saída
\draw (Q1.C)
    -- ++(3.2,0)
    node[ocirc] {}
    node[right] {$S$};

% Junção entre R3, coletor de Q1 e saída
\node[circ] at (Q1.C) {};

% Identificação C à direita e acima da junção
\node[
    anchor=south west,
    inner sep=3pt
] at ($(Q1.C)+(0.10,0.10)$)
    {$C$};

% Tensões possíveis no ponto C:
% acima do condutor e alinhadas pela direita
\coordinate (VOUT) at ($(Q1.C)+(2.50,0.15)$);

\node[
    anchor=south east,
    font=\scriptsize,
    align=right,
    inner sep=1pt
] at (VOUT)
    {$\begin{array}{r}
        0{,}3\,\mathrm{V}\\[2pt]
        5{,}0\,\mathrm{V}
    \end{array}$};

% ==================================================
% Entradas a, b e n
% Diodos com cátodos voltados para as entradas
% ==================================================

\draw (0.5,4.5)
    node[left] {$a$}
    to[short,o-] (1.5,4.5)
    to[D,invert,l=$D_1$] (3.5,4.5)
    -- (5,4.5);

\draw (0.5,2.5)
    node[left] {$b$}
    to[short,o-] (1.5,2.5)
    to[D,invert,l=$D_2$] (3.5,2.5)
    -- (5,2.5);

\draw (0.5,-1.5)
    node[left] {$n$}
    to[short,o-] (1.5,-1.5)
    to[D,invert,l=$D_n$] (3.5,-1.5)
    -- (5,-1.5);

% Entradas intermediárias
\node at (2.5,0.4) {$\vdots$};

% Barramento comum dos diodos
\draw (5,4.5) -- (5,-1.5);

% Junção entre D1, R1 e o barramento
\draw (5,4.5) node[circ] {};

% ==================================================
% Resistor R1 e alimentação positiva
% ==================================================

\draw (5,4.5)
    to[R,l=$R_1$] (5,6)
    node[vcc] {$+5\,\mathrm{V}$};

% ==================================================
% Ponto A e tensões correspondentes
% ==================================================

\draw (5,2.5) node[circ] {};

% Identificação do ponto A
\node[below left,inner sep=3pt]
    at (5,2.5) {$A$};

% Tensões do ponto A
\coordinate (VA) at (5.0,3.0);

\node[
    anchor=west,
    font=\scriptsize,
    align=center,
    inner sep=1pt
] at (VA)
    {$\begin{array}{c}
        1{,}9\,\mathrm{V}\\[2pt]
        0{,}9\,\mathrm{V}
    \end{array}$};

% ==================================================
% Diodos DA e DB
% Condução da esquerda para a direita
% ==================================================

\draw (5,2.5)
    -- (6,2.5)
    to[D,l_=$D_A$] (8,2.5)
    -- (8.5,2.5)
    to[D,l_=$D_B$] (10.5,2.5)
    -- (12,2.5);

% Queda de tensão nos dois diodos
\draw[<->] (6.5,4) -- (10,4);

\node[
    above,
    font=\scriptsize,
    inner sep=2pt
] at (8.25,4)
    {$1{,}2\,\mathrm{V}$};

% ==================================================
% Ponto B
% ==================================================

\draw (12,2.5) node[circ] {};

\node[above,inner sep=3pt]
    at (12,2.7) {$B$};

% ==================================================
% Resistor R2 e alimentação negativa
% ==================================================

\draw (12,2.5)
    to[R,l=$R_2$] (12,-0.5)
    node[vee] {$-5\,\mathrm{V}$};

% ==================================================
% Ligação à base do transistor
% ==================================================

\draw (12,2.5) -- (Q1.B);

% Tensões características no ponto B:
% acima do condutor e alinhadas pela direita
\coordinate (VB) at (14.00,2.65);

\node[
    anchor=south east,
    font=\scriptsize,
    align=right,
    inner sep=1pt
] at (VB)
    {$\begin{array}{r}
        0{,}7\,\mathrm{V}\\[2pt]
        -0{,}3\,\mathrm{V}
    \end{array}$};

\end{circuitikz}
```

:::

## 12.12. Inversor CMOS: transferência estática e curvas complementares {#sec-semiconductor-cmos-transfer-expanded}

O inversor CMOS já representado pela {@ref fig-mos-complementary-inverter}
utiliza um PMOS entre a alimentação positiva e a saída e um NMOS entre a saída
e a referência inferior. As portas recebem o mesmo sinal de entrada; os drenos
estão ligados ao nó de saída. Essa complementaridade permite que, em condições
estáticas ideais, um dos dispositivos conduza fortemente enquanto o outro
permaneça predominantemente desligado.

A contribuição adicional da {@ref fig-mos-complementary-curves} é deslocar a
análise do esquema de conexões para a **interseção das características de
corrente** dos dispositivos. Para cada tensão de entrada, a tensão de saída em
equilíbrio satisfaz, com a convenção de sinais apropriada,

$$
I_{Dn}(V_{in},V_{out})+I_{Dp}(V_{in},V_{out})=0.
$$

Em um circuito sem carga de corrente contínua relevante, o ponto de operação é
determinado pela igualdade entre a corrente fornecida pelo PMOS e a corrente
absorvida pelo NMOS. À medida que $V_{in}$ aumenta, o NMOS ganha capacidade de
descarga e o PMOS perde capacidade de elevação; a interseção desloca-se do
nível alto para o nível baixo. A curva de transferência $V_{out}(V_{in})$
apresenta, assim, uma região de transição de grande ganho incremental negativo,
essencial à regeneração de níveis lógicos.

A justaposição de curvas deve ser interpretada como uma construção de
**modelo**, não como uma caracterização universal de dispositivos atuais. Em
transistores de canal curto, efeitos de velocidade de saturação, modulação do
comprimento efetivo, fuga sub-limiar e dependência térmica alteram as curvas. O
ponto de comutação depende ainda das razões geométricas $W/L$, mobilidades e
tensões de limiar. Para um inversor aproximadamente simétrico, procura-se
frequentemente posicionar o ponto de transição próximo à metade da alimentação,
sem que essa simetria seja obrigatória.

O baixo consumo estático ideal do CMOS decorre da ausência de caminho resistivo
permanente significativo entre os trilhos nos estados lógicos estáveis. Em
tecnologias reais há correntes de fuga e, durante a transição, ambos os
transistores podem conduzir simultaneamente por um intervalo, originando
corrente de curto-circuito. Portanto, a afirmação histórica de que a potência
seria desprezível ou invariavelmente muitas ordens de grandeza inferior à
bipolar não é válida como regra quantitativa geral: consumo depende da
tecnologia, da frequência, da atividade, da carga e da tensão de alimentação.

<!-- prettier-ignore -->
::: figure Curvas características justapostas dos transistores MOS complementares {#fig-mos-complementary-curves}

```vega-lite
{
  "$schema": "https://vega.github.io/schema/vega-lite/v5.json",
  "description": "Reconstrução qualitativa das características justapostas de transistores MOS complementares, com famílias de curvas, escalas opostas e trajetória de operação.",
  "width": 900,
  "height": 500,
  "padding": {
    "left": 85,
    "right": 95,
    "top": 65,
    "bottom": 80
  },
  "background": "white",
  "config": {
    "view": {
      "stroke": null
    },
    "axis": {
      "grid": false,
      "domain": false,
      "ticks": false,
      "labels": false,
      "title": null
    }
  },
  "encoding": {
    "x": {
      "field": "x",
      "type": "quantitative",
      "scale": {
        "domain": [-1.65, 12],
        "nice": false,
        "zero": false
      },
      "axis": null
    },
    "y": {
      "field": "y",
      "type": "quantitative",
      "scale": {
        "domain": [-2.2, 11.7],
        "nice": false,
        "zero": false
      },
      "axis": null
    }
  },
  "layer": [
    {
      "data": {
        "values": [
          {"x": 0, "y": -0.8, "x2": 0, "y2": 10.2},
          {"x": 10, "y": -0.8, "x2": 10, "y2": 10.2},
          {"x": -1.1, "y": 0, "x2": 11.15, "y2": 0}
        ]
      },
      "mark": {
        "type": "rule",
        "color": "black",
        "strokeWidth": 2.2
      },
      "encoding": {
        "x2": {"field": "x2"},
        "y2": {"field": "y2"}
      }
    },
    {
      "data": {
        "values": [
          {"x": 0, "y": 10.2, "angle": 0},
          {"x": 10, "y": 10.2, "angle": 0},
          {"x": -1.1, "y": 0, "angle": 270},
          {"x": 11.15, "y": 0, "angle": 90}
        ]
      },
      "mark": {
        "type": "point",
        "shape": "triangle",
        "filled": true,
        "size": 240,
        "fill": "#000000",
        "stroke": "#000000",
        "strokeWidth": 0,
        "opacity": 1,
        "fillOpacity": 1
      },
      "encoding": {
        "angle": {
          "field": "angle",
          "type": "quantitative",
          "scale": null
        }
      }
    },

    {
      "data": {
        "sequence": {
          "start": 0,
          "stop": 8.151,
          "step": 0.005,
          "as": "x"
        }
      },
      "transform": [
        {
          "calculate": "4.05*(1-exp(-pow(datum.x/0.7514166,0.95)))",
          "as": "base"
        },
        {
          "calculate": "0.38",
          "as": "xb"
        },
        {
          "calculate": "4.05*(1-exp(-pow(datum.xb/0.7514166,0.95)))",
          "as": "yb"
        },
        {
          "calculate": "4.05*(1-exp(-pow(datum.x/0.74,0.95)))",
          "as": "orig3"
        },
        {
          "calculate": "6.4*(1-exp(-pow(datum.x/1.27,1.07)))",
          "as": "orig6"
        },
        {
          "calculate": "8.75*(1-exp(-pow(datum.x/1.35,1.4)))",
          "as": "orig9"
        },
        {
          "calculate": "4.05*(1-exp(-pow(datum.xb/0.74,0.95)))",
          "as": "orig3b"
        },
        {
          "calculate": "6.4*(1-exp(-pow(datum.xb/1.27,1.07)))",
          "as": "orig6b"
        },
        {
          "calculate": "8.75*(1-exp(-pow(datum.xb/1.35,1.4)))",
          "as": "orig9b"
        },
        {
          "calculate": "datum.x <= datum.xb ? datum.base : datum.yb + (4.05-datum.yb)*(datum.orig3-datum.orig3b)/(4.05-datum.orig3b)",
          "as": "c0"
        },
        {
          "calculate": "datum.x <= datum.xb ? datum.base : datum.yb + (6.4-datum.yb)*(datum.orig6-datum.orig6b)/(6.4-datum.orig6b)",
          "as": "c1"
        },
        {
          "calculate": "datum.x <= datum.xb ? datum.base : datum.yb + (8.75-datum.yb)*(datum.orig9-datum.orig9b)/(8.75-datum.orig9b)",
          "as": "c2"
        },
        {
          "fold": ["c0", "c1", "c2"],
          "as": ["serie", "y"]
        }
      ],
      "mark": {
        "type": "line",
        "color": "black",
        "strokeWidth": 2.3,
        "interpolate": "linear"
      },
      "encoding": {
        "detail": {
          "field": "serie",
          "type": "nominal"
        },
        "order": {
          "field": "x",
          "type": "quantitative"
        }
      }
    },

    {
      "data": {
        "sequence": {
          "start": -0.5,
          "stop": 10.001,
          "step": 0.025,
          "as": "x"
        }
      },
      "transform": [
        {
          "calculate": "(datum.x+0.5)/10.5",
          "as": "u"
        },
        {
          "calculate": "1.65*(1-0.018*datum.u)*(1-pow(datum.u,8))",
          "as": "c0"
        },
        {
          "calculate": "4.65*(1-0.018*datum.u)*(1-pow(datum.u,8))",
          "as": "c1"
        },
        {
          "calculate": "6.9*(1-0.018*datum.u)*(1-pow(datum.u,10))",
          "as": "c2"
        },
        {
          "calculate": "9.2*(1-0.018*datum.u)*(1-pow(datum.u,12))",
          "as": "c3"
        },
        {
          "fold": ["c0", "c1", "c2", "c3"],
          "as": ["serie", "y"]
        }
      ],
      "mark": {
        "type": "line",
        "color": "black",
        "strokeWidth": 2.3,
        "interpolate": "linear"
      },
      "encoding": {
        "detail": {
          "field": "serie",
          "type": "nominal"
        },
        "order": {
          "field": "x",
          "type": "quantitative"
        }
      }
    },

    {
      "data": {
        "sequence": {
          "start": 0.1,
          "stop": 9.651,
          "step": 0.025,
          "as": "x"
        }
      },
      "transform": [
        {
          "calculate": "0.85*(1-exp(-(datum.x-0.1)/1.35))",
          "as": "c0"
        },
        {
          "fold": ["c0"],
          "as": ["serie", "y"]
        }
      ],
      "mark": {
        "type": "line",
        "color": "black",
        "strokeWidth": 2.3,
        "interpolate": "linear"
      },
      "encoding": {
        "detail": {
          "field": "serie",
          "type": "nominal"
        },
        "order": {
          "field": "x",
          "type": "quantitative"
        }
      }
    },

    {
      "data": {
        "sequence": {
          "start": 0,
          "stop": 1.0001,
          "step": 0.001,
          "as": "t"
        }
      },
      "transform": [
        {
          "calculate": "datum.t",
          "as": "u"
        },
        {
          "calculate": "1-datum.u",
          "as": "v"
        },
        {
          "calculate": "6.75*pow(datum.v,3)+3*6.75*pow(datum.v,2)*datum.u+3*7.70*datum.v*pow(datum.u,2)+9.0718678*pow(datum.u,3)",
          "as": "x"
        },
        {
          "calculate": "9.50*pow(datum.v,3)+3*6.20*pow(datum.v,2)*datum.u+3*1.55*datum.v*pow(datum.u,2)+0.8488955*pow(datum.u,3)",
          "as": "y"
        }
      ],
      "mark": {
        "type": "line",
        "interpolate": "linear",
        "strokeDash": [10, 7],
        "strokeWidth": 2.2,
        "color": "black"
      },
      "encoding": {
        "x": {
          "field": "x",
          "type": "quantitative"
        },
        "y": {
          "field": "y",
          "type": "quantitative"
        },
        "order": {
          "field": "t",
          "type": "quantitative"
        }
      }
    },

    {
      "data": {
        "values": [
          {"x": 0.38, "y": 1.65},
          {"x": 9.0718678, "y": 0.8488955}
        ]
      },
      "mark": {
        "type": "point",
        "filled": true,
        "size": 65,
        "color": "black",
        "opacity": 1
      }
    },

    {
      "data": {
        "values": [
          {"x": 0.50, "y": 1.10, "label": "B"},
          {"x": 9.25, "y": 1.30, "label": "A"}
        ]
      },
      "mark": {
        "type": "text",
        "fontSize": 22,
        "fontWeight": "bold",
        "color": "black"
      },
      "encoding": {
        "text": {"field": "label"}
      }
    },

    {
      "data": {
        "values": [
          {"x": -0.59, "y": 1.65, "label": "0"},
          {"x": -0.59, "y": 4.65, "label": "−4"},
          {"x": -0.59, "y": 6.9, "label": "−8"},
          {"x": -0.59, "y": 9.2, "label": "−12"}
        ]
      },
      "mark": {
        "type": "text",
        "fontSize": 19,
        "align": "right",
        "baseline": "middle",
        "color": "black"
      },
      "encoding": {
        "text": {"field": "label"}
      }
    },

    {
      "data": {
        "values": [
          {"x": 8.4, "y": 0.48, "label": "0"},
          {"x": 8.37, "y": 4.5, "label": "4"},
          {"x": 8.37, "y": 6.77, "label": "8"},
          {"x": 8.37, "y": 8.75, "label": "12"}
        ]
      },
      "mark": {
        "type": "text",
        "fontSize": 19,
        "align": "left",
        "baseline": "middle",
        "color": "black"
      },
      "encoding": {
        "text": {"field": "label"}
      }
    },

    {
      "data": {
        "values": [
          {"x": 0.55, "y": 10.25, "label": "Iᴅ₂"},
          {"x": 10.5, "y": 10.25, "label": "Iᴅ₁"},
          {"x": -1.15, "y": -0.65, "label": "Vᴅꜰ₂"},
          {"x": 11.15, "y": -0.65, "label": "Vᴅꜰ₁"}
        ]
      },
      "mark": {
        "type": "text",
        "fontSize": 21,
        "color": "black"
      },
      "encoding": {
        "text": {"field": "label"}
      }
    }
  ],
  "resolve": {
    "scale": {
      "x": "shared",
      "y": "shared"
    }
  }
}
```

:::

## 12.13. Redes complementares CMOS de múltiplas entradas {#sec-semiconductor-cmos-multigate}

A extensão do inversor a portas de várias entradas fundamenta-se na dualidade
entre redes de **pull-up** (PUN, _pull-up network_) e **pull-down** (PDN,
_pull-down network_). Na implementação estática complementar, a PDN é
constituída por NMOS e conecta a saída à referência inferior quando a condição
lógica de descarga é verdadeira; a PUN, formada por PMOS, conecta a saída à
alimentação positiva nas condições complementares.

Na porta **NOR** de três entradas da {@ref fig-cmos-nor-3-input}, a rede NMOS
realiza uma conexão em paralelo: basta uma entrada alta para existir caminho de
descarga. A rede PMOS correspondente é série, de modo que a saída só pode ser
elevada quando todas as entradas são baixas. Sua função é $Y=\overline{a+b+c}$.

Na porta **NAND** de três entradas da {@ref fig-cmos-nand-3-input}, a rede NMOS
é série e a rede PMOS é paralela. A saída somente é descarregada quando todas
as entradas estão altas, realizando $Y=\overline{abc}$. Essas redes são
manifestações físicas das leis de De Morgan; não basta trocar os símbolos das
portas para deduzir sua topologia.

O empilhamento de transistores em série aumenta a resistência efetiva do
caminho condutor e pode modificar atrasos e níveis internos. As redes paralelas
introduzem capacitâncias de difusão adicionais. A escolha de tamanhos de
transistores e a ordenação dos dispositivos em caminhos críticos fazem parte do
projeto físico da célula lógica. Em bibliotecas modernas, a comparação entre
NAND, NOR e portas complexas também considera área, carga de entrada, potência
de fuga, esforço lógico e condições de temporização.

<!-- prettier-ignore -->
::: figure Bloco NOR de três entradas {#fig-cmos-nor-3-input}

```circuitikz
\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt
]

% ==================================================
% Transistores PMOS — associação em série
% ==================================================

\node[pmos] (P2) at (8.0,8.0) {};
\node[pmos] (P4) at (8.0,6.2) {};
\node[pmos] (P6) at (8.0,4.4) {};

\node[right] at (P2) {$Q_2$};
\node[right] at (P4) {$Q_4$};
\node[right] at (P6) {$Q_6$};

% Alimentação
\draw (P2.S)
    -- ++(0,0.6)
    node[vcc] {$+V_{CC}$};

% Associação em série
\draw (P2.D) -- (P4.S);
\draw (P4.D) -- (P6.S);

% ==================================================
% Transistores NMOS — associação em paralelo
% ==================================================

\node[nmos] (N1) at (4.0,2.0) {};
\node[nmos] (N3) at (6.0,2.0) {};
\node[nmos] (N5) at (8.0,2.0) {};

\node[right] at (N1) {$Q_5$};
\node[right] at (N3) {$Q_3$};
\node[right] at (N5) {$Q_1$};

% ==================================================
% Barramento superior dos NMOS e saída S
% ==================================================

\coordinate (OUT) at (8.0,3.2);

\draw (P6.D) -- (OUT);

\draw (N1.D) -- (N1.D |- OUT);
\draw (N3.D) -- (N3.D |- OUT);
\draw (N5.D) -- (OUT);

\draw (N1.D |- OUT) -- (OUT);

% Junções elétricas efetivas
% Sem ponto na extremidade esquerda do barramento
\node[circ] at (N3.D |- OUT) {};
\node[circ] at (OUT) {};

% Saída
\draw (OUT)
    -- ++(2.0,0)
    node[ocirc] {}
    node[right] {$S$};

% ==================================================
% Barramento inferior dos NMOS
% ==================================================

\coordinate (GND) at (6.0,0.7);

\draw (N1.S) -- (N1.S |- GND);
\draw (N3.S) -- (GND);
\draw (N5.S) -- (N5.S |- GND);

\draw (N1.S |- GND) -- (N5.S |- GND);

\node[circ] at (GND) {};

\draw (GND)
    -- ++(0,-0.5)
    node[ground] {};

% ==================================================
% Entrada a — transistores Q2 e Q5
% ==================================================

\coordinate (A) at (1.0,8.0);

\draw (A)
    node[ocirc] {}
    node[left] {$a$}
    -- (P2.G);

% Derivação vertical para Q5
% Pontes sobre as entradas b e c e sobre
% o barramento superior dos NMOS

\draw (6.7,8.0)
    -- (6.7,6.35)
    to[crossing] (6.7,6.05)
    -- (6.7,4.55)
    to[crossing] (6.7,4.25)
    -- (6.7,3.35)
    to[crossing] (6.7,3.05)
    -- (6.7,2.0)
    -- (N5.G);

\node[circ] at (6.7,8.0) {};

% ==================================================
% Entrada b — transistores Q4 e Q3
% ==================================================

\coordinate (B) at (1.0,6.2);

\draw (B)
    node[ocirc] {}
    node[left] {$b$}
    -- (P4.G);

% Derivação vertical para Q3
% Pontes sobre a entrada c e o barramento
% superior dos NMOS

\draw (5.0,6.2)
    -- (5.0,4.55)
    to[crossing] (5.0,4.25)
    -- (5.0,3.35)
    to[crossing] (5.0,3.05)
    -- (5.0,2.0)
    -- (N3.G);

\node[circ] at (5.0,6.2) {};

% ==================================================
% Entrada c — transistores Q6 e Q1
% ==================================================

\coordinate (C) at (1.0,4.4);

\draw (C)
    node[ocirc] {}
    node[left] {$c$}
    -- (P6.G);

% Derivação direta para Q1
\draw (3.0,4.4)
    -- (3.0,2.0)
    -- (N1.G);

\node[circ] at (3.0,4.4) {};

\end{circuitikz}
```

:::

<!-- prettier-ignore -->
::: figure Bloco NAND de três entradas {#fig-cmos-nand-3-input}

```circuitikz
\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt
]

% ==================================================
% Transistores PMOS — associação em paralelo
% ==================================================

\node[pmos] (P2) at (3.0,7.0) {};
\node[pmos] (P4) at (5.5,7.0) {};
\node[pmos] (P6) at (8.0,7.0) {};

% Numeração após inversão das entradas a e c
\node[right] at (P2) {$Q_6$};
\node[right] at (P4) {$Q_4$};
\node[right] at (P6) {$Q_2$};

% Barramento de alimentação
\coordinate (VCC) at (5.5,8.3);

\draw (P2.S) -- (P2.S |- VCC);
\draw (P4.S) -- (VCC);
\draw (P6.S) -- (P6.S |- VCC);

\draw (P2.S |- VCC) -- (P6.S |- VCC);

\node[circ] at (VCC) {};

\draw (VCC)
    -- ++(0,0.5)
    node[vcc] {$+V_{CC}$};

% ==================================================
% Barramento de saída dos PMOS
% ==================================================

\coordinate (OUT) at (8.0,5.6);

\draw (P2.D) -- (P2.D |- OUT);
\draw (P4.D) -- (P4.D |- OUT);
\draw (P6.D) -- (OUT);

% Ponte 1: barramento de saída sobre a
% derivação vertical da entrada b (x=4.2)
\draw (P2.D |- OUT)
    -- (4.05,5.6)
    to[crossing] (4.35,5.6)
    -- (5.5,5.6);

% Ponte 2: barramento de saída sobre a
% derivação vertical da entrada a (x=6.7)
\draw (5.5,5.6)
    -- (6.55,5.6)
    to[crossing] (6.85,5.6)
    -- (OUT);

\node[circ] at (P4.D |- OUT) {};
\node[circ] at (OUT) {};

% Terminal de saída
\draw (OUT)
    -- ++(2.0,0)
    node[ocirc] {}
    node[right] {$S$};

% ==================================================
% Transistores NMOS — associação em série
% ==================================================

\node[nmos] (N5) at (8.0,4.1) {};
\node[nmos] (N3) at (8.0,2.6) {};
\node[nmos] (N1) at (8.0,1.1) {};

% Numeração após inversão das entradas a e c
\node[right] at (N5) {$Q_1$};
\node[right] at (N3) {$Q_3$};
\node[right] at (N1) {$Q_5$};

% Associação em série
\draw (OUT) -- (N5.D);
\draw (N5.S) -- (N3.D);
\draw (N3.S) -- (N1.D);

% Aterramento
\draw (N1.S)
    -- ++(0,-0.5)
    node[ground] {};

% ==================================================
% Entrada c — transistores Q5 e Q6
% Posição inferior
% ==================================================

\coordinate (C) at (0.5,1.1);

\draw (C)
    node[ocirc] {}
    node[left] {$c$}
    -- (N1.G);

% Derivação para o PMOS da esquerda
\draw (1.7,1.1)
    -- (1.7,7.0)
    -- (P2.G);

\node[circ] at (1.7,1.1) {};

% ==================================================
% Entrada b — transistores Q3 e Q4
% Posição intermediária
% ==================================================

\coordinate (B) at (0.5,2.6);

% Ponte 3: entrada b sobre a derivação
% vertical da entrada c (x=1.7)
\draw (B)
    node[ocirc] {}
    node[left] {$b$}
    -- (1.55,2.6)
    to[crossing] (1.85,2.6)
    -- (N3.G);

% Derivação para o PMOS central
\draw (4.2,2.6)
    -- (4.2,7.0)
    -- (P4.G);

\node[circ] at (4.2,2.6) {};

% ==================================================
% Entrada a — transistores Q1 e Q2
% Posição superior
% ==================================================

\coordinate (A) at (0.5,4.1);

% Ponte 4: entrada a sobre a derivação
% vertical da entrada c (x=1.7)
\draw (A)
    node[ocirc] {}
    node[left] {$a$}
    -- (1.55,4.1)
    to[crossing] (1.85,4.1)
    -- (4.05,4.1);

% Ponte 5: entrada a sobre a derivação
% vertical da entrada b (x=4.2)
\draw (4.05,4.1)
    to[crossing] (4.35,4.1)
    -- (N5.G);

% Derivação para o PMOS da direita
\draw (6.7,4.1)
    -- (6.7,7.0)
    -- (P6.G);

\node[circ] at (6.7,4.1) {};

\end{circuitikz}
```

:::

## Síntese do capítulo {#sec-semiconductor-summary}

A implementação de funções digitais depende de dispositivos que atuam como
chaves eletrônicas. Os BJTs utilizam a injeção de portadores e podem sofrer
armazenamento de carga; os MOSFETs utilizam o controle eletrostático de um
canal e exigem carga e descarga de capacitâncias. O inversor CMOS combina
dispositivos complementares para obter níveis lógicos com baixa dissipação
estática ideal. Em todos os casos, corrente, tensão, atraso, carga capacitiva,
potência e temperatura impõem limites físicos à abstração booleana.

## Exercícios propostos {#sec-semiconductor-exercises}

1. Explique por que a dopagem altera a condutividade de um semicondutor e
   diferencie portadores majoritários e minoritários.
2. Por que um diodo isolado não substitui diretamente um transistor como chave
   controlada por uma entrada independente?
3. Um NPN saturado possui $V_{CC}=12\,\mathrm{V}$,
   $R_C=2{,}2\,\mathrm{k\Omega}$ e $V_{CE,\mathrm{sat}}=0{,}2\,\mathrm{V}$.
   Estime a corrente de coletor.
4. Para o circuito do exercício 3, estime a corrente de base correspondente a
   $\beta_{\mathrm{forçado}}=10$.
5. Diferencie a região de saturação de um BJT da região de saturação de um
   MOSFET.
6. Explique por que $V_{TH}$ não garante que um MOSFET esteja adequadamente
   ligado como chave de baixa resistência.
7. Calcule a constante de tempo de um circuito com $R=500\,\Omega$ e
   $C=40\,\mathrm{pF}$.
8. Para o circuito do exercício 7, estime o tempo para a tensão alcançar 50% de
   seu valor final.
9. Descreva os estados ideais de condução do PMOS e do NMOS de um inversor CMOS
   para entrada alta e entrada baixa.
10. Estime a potência dinâmica de uma carga de $10\,\mathrm{pF}$, alimentada a
    $2{,}5\,\mathrm{V}$, com frequência de $20\,\mathrm{MHz}$ e fator de
    atividade $\alpha=0{,}1$.

## Respostas e soluções selecionadas {#sec-semiconductor-solutions}

1. A dopagem introduz níveis doadores ou aceitadores e altera a concentração de
   elétrons ou lacunas. Os portadores majoritários predominam em cada material
   dopado; os minoritários são menos abundantes.
2. O diodo possui apenas dois terminais; a polarização aplicada a eles
   determina diretamente a condução. O transistor dispõe de um terminal de
   controle adicional.
3. $I_C\approx(12-0{,}2)/2200=5{,}36\,\mathrm{mA}$.
4. $I_B\approx I_C/10=0{,}536\,\mathrm{mA}$.
5. A saturação do BJT corresponde à condição usual de chave fechada; a
   saturação do MOSFET, no modelo de canal longo, corresponde à região
   $V_{DS}\ge V_{GS}-V_{TH}$.
6. O limiar é definido para uma condição de corrente especificada e não
   informa, sozinho, a resistência de condução na corrente de trabalho.
7. $\tau=RC=20\,\mathrm{ns}$.
8. $t_{50\%}=\tau\ln2\approx13{,}9\,\mathrm{ns}$.
9. Entrada baixa: PMOS conduz e NMOS bloqueia. Entrada alta: PMOS bloqueia e
   NMOS conduz.
10. $P_{\mathrm{din}}=0{,}1\cdot10\,\mathrm{pF}\cdot(2{,}5\,\mathrm{V})^2\cdot20\,\mathrm{MHz}=0{,}125\,\mathrm{mW}$.

## Referências bibliográficas {#sec-semiconductor-references}

1. SEDRA, Adel S.; SMITH, Kenneth C. **Microelectronic Circuits**. 7. ed.
   Oxford University Press, 2014.
2. RAZAVI, Behzad. **Fundamentals of Microelectronics**. 2. ed. Wiley, 2013.
3. NEAMEN, Donald A. **Semiconductor Physics and Devices: Basic
   Principles**. 4. ed. McGraw-Hill, 2012.
4. RABAEY, Jan M.; CHANDRAKASAN, Anantha; NIKOLIĆ, Borivoje. **Digital
   Integrated Circuits: A Design Perspective**. 2. ed. Prentice Hall, 2003.
5. WAKERLY, John F. **Digital Design: Principles and Practices**. 4. ed.
   Pearson, 2005.

---

[Voltar ao sumário](../pt/README.md) ·
[Capítulo 11 — Máquinas de estados finitos](../pt/finite-state-machines.md) ·
[Capítulo 13 — Famílias lógicas e circuitos integrados digitais](logic-families-and-digital-integrated-circuits.md)
