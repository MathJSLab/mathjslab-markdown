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

### Lógica de diodos e resistores: realização elétrica de AND e OR

A implementação física de uma função booleana pode começar com uma rede de
diodos e resistores. Trata-se de uma construção instrutiva porque separa duas
propriedades que, em uma porta integrada moderna, são combinadas internamente:
a **seleção do nível lógico** pela rede de diodos e a **restauração elétrica**
de níveis e capacidade de acionamento por um estágio ativo. Na lógica positiva,
a função AND corresponde à seleção do menor nível de entrada, e a função OR à
seleção do maior, desde que a polarização e a faixa de tensão tornem válida
essa aproximação.

No circuito AND da {@ref fig-diode-resistor-and}, o resistor de _pull-up_ tende
a elevar a saída. Se uma entrada estiver baixa, seu diodo conduz e limita a
tensão do nó comum a um valor próximo à tensão dessa entrada acrescida da queda
direta da junção. Somente quando todas as entradas estiverem suficientemente
altas os diodos deixam de impor um nível baixo, permitindo que o resistor eleve
a saída. Em uma representação ideal, escreve-se $S=a b\cdots n$; no circuito
físico, porém, a saída baixa **não é necessariamente igual** à tensão da
entrada baixa, pois existe a queda direta do diodo.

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

A {@ref fig-diode-resistor-or} apresenta a polaridade inversa dos diodos. Uma
entrada suficientemente alta polariza diretamente o diodo correspondente e
eleva o nó de saída, enquanto o resistor de _pull-down_ estabelece a condição
de repouso quando nenhuma entrada o aciona. Assim, idealmente,
$S=a+b+\cdots+n$. O desenho histórico utiliza um trilho negativo $-V_{CC}$ para
a polarização inferior: **essa escolha não deve ser interpretada como exigência
da lógica OR**. Em circuitos de alimentação unipolar, o resistor pode ser
referido ao potencial baixo apropriado, desde que sejam revistos os níveis de
tensão, a corrente e a margem de ruído.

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

A análise desses circuitos exige distinguir os níveis lógicos abstratos de seus
valores elétricos. Se, apenas como convenção didática, $V(0)=0\,\mathrm{V}$ e
$V(1)=5\,\mathrm{V}$, uma junção de silício diretamente polarizada pode
introduzir uma diferença da ordem de algumas décimas de volt, variável com
corrente e temperatura. Portanto, uma cascata de portas puramente
resistivo-diódicas acumula deslocamentos de nível e apresenta limitação de
velocidade por resistências e capacitâncias. A observação histórica de que
poucos estágios podiam ser ligados em cascata descreve uma limitação dessas
topologias, **não um limite universal de duas portas**. Portas modernas
restauram os níveis lógicos por meio de estágios ativos e são especificadas
para determinado _fan-out_.

### Da seleção por diodos à inversão com transistor

Uma rede AND com diodos pode comandar um estágio inversor BJT, produzindo uma
função NAND; analogamente, uma rede OR seguida de inversão realiza NOR. As duas
figuras seguintes reproduzem topologias discretas de interesse histórico e
didático. A rede de entrada determina se há corrente de comando suficiente para
polarizar o transistor; o estágio de coletor transforma a condução em nível
baixo e o corte em nível alto. A função lógica resulta da associação da rede de
entrada com a inversão, não do transistor considerado isoladamente.

<!-- prettier-ignore -->
::: figure Circuito NAND em lógica positiva implementado com componentes discretos {#fig-positive-discrete-nand}

```circuitikz
\usetikzlibrary{circuits.logic.US,calc}

\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt
]

% ==========================================
% CIRCUITO ELETRÔNICO NAND
% ==========================================

% Transistor inversor NPN
\node[npn] (Q1) at (10,3) {};
\node[anchor=west] at ($(Q1)+(0.45,0)$) {$Q_1$};

% Resistor de coletor e alimentação
\draw (Q1.C) to[R,l=$R_4$,a=$2{,}7\,\mathrm{k}\Omega$]
    ++(0,3) node[vcc] {$+V_{CC}$};

% Saída
\draw (Q1.C) -- ++(2,0)
    node[ocirc] {}
    node[right] {$S$};

% Emissor aterrado
\draw (Q1.E) -- ++(0,-0.5) node[ground] {};

% Rede de diodos: cátodos voltados para as entradas
\draw (1,5) node[left] {$a$}
    to[short,o-] (2,5)
    to[D,invert] (4,5)
    -- (6,5);

\draw (1,4) node[left] {$b$}
    to[short,o-] (2,4)
    to[D,invert] (4,4)
    -- (6,4);

\draw (1,2) node[left] {$n$}
    to[short,o-] (2,2)
    to[D,invert] (4,2)
    -- (6,2);

% Entradas intermediárias
\node at (3,3) {$\vdots$};

% Barramento dos diodos
\draw (6,5) -- (6,2);

% Polarização positiva
\draw (6,5) to[R,l=$R_1$,a=$18\,\mathrm{k}\Omega$]
    ++(0,2) node[vcc] {$+V_{CC}$};

% Resistor de base
\draw (6,4) to[R,l=$R_2$,a=$10\,\mathrm{k}\Omega$]
    (8.5,4) -- (8.5,3) -- (Q1.B);

% Polarização negativa da base
\draw (8.5,3) to[R]
    ++(0,-2.2) node[vee] {$-V_{CC}$};

\node[anchor=east,align=right] at (8.25,1.9)
    {$R_3$\\[2pt]$100\,\mathrm{k}\Omega$};

% Junções elétricas
\draw (6,5) node[circ] {};
\draw (6,4) node[circ] {};
\draw (8.5,3) node[circ] {};
\draw (Q1.C) node[circ] {};

% ==========================================
% BLOCO FUNCIONAL NAND
% ==========================================

\begin{scope}[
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

% Porta NAND deslocada para cima e para a esquerda
\node[
    nand gate US,
    draw,
    logic gate inputs=nnnnn,
    minimum width=1.8cm,
    minimum height=1.5cm
] (gNAND) at (16,5) {};

% Coordenada horizontal comum às entradas
\coordinate (nand-left) at
    ($(gNAND.west)+(-1.0,0)$);

% Entrada a
\draw (nand-left |- gNAND.input 1)
    -- (gNAND.input 1);

\node[terminal]
    at (nand-left |- gNAND.input 1) {};

\node[anchor=east,signal]
    at (nand-left |- gNAND.input 1) {$a$};

% Entrada b
\draw (nand-left |- gNAND.input 2)
    -- (gNAND.input 2);

\node[terminal]
    at (nand-left |- gNAND.input 2) {};

\node[anchor=east,signal]
    at (nand-left |- gNAND.input 2) {$b$};

% Entradas intermediárias
\node at ($(gNAND.input 3)+(-0.45,0)$)
    {$\vdots$};

% Entrada n
\draw (nand-left |- gNAND.input 5)
    -- (gNAND.input 5);

\node[terminal]
    at (nand-left |- gNAND.input 5) {};

\node[anchor=east,signal]
    at (nand-left |- gNAND.input 5) {$n$};

% Saída e expressão booleana
\draw (gNAND.output)
    -- ++(1.0,0)
    coordinate (nand-out);

\node[terminal] at (nand-out) {};

\node[anchor=west,signal]
    at (nand-out)
    {$S=\overline{ab\cdots n}=\bar a+\bar b+\cdots+\bar n$};

\end{scope}

\end{circuitikz}
```

:::

<!-- prettier-ignore -->
::: figure Circuito NOR em lógica positiva implementado com componentes discretos {#fig-positive-discrete-nor}

```circuitikz
\usetikzlibrary{circuits.logic.US,calc}

\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt
]

% ==========================================
% CIRCUITO ELETRÔNICO NOR
% ==========================================

% Transistor inversor NPN
\node[npn] (Q1) at (10,3) {};
\node[anchor=west] at ($(Q1)+(0.45,0)$) {$Q_1$};

% Resistor de coletor
\draw (Q1.C) to[R,l=$R_3$,a=$2{,}7\,\mathrm{k}\Omega$]
    ++(0,3) node[vcc] {$+V_{CC}$};

% Saída
\draw (Q1.C) -- ++(2,0)
    node[ocirc] {}
    node[right] {$S$};

% Emissor aterrado
\draw (Q1.E) -- ++(0,-0.5) node[ground] {};

% Rede de diodos: ânodos voltados para as entradas
\draw (1,5) node[left] {$a$}
    to[short,o-] (2,5)
    to[D] (4,5)
    -- (6,5);

\draw (1,4) node[left] {$b$}
    to[short,o-] (2,4)
    to[D] (4,4)
    -- (6,4);

\draw (1,2) node[left] {$n$}
    to[short,o-] (2,2)
    to[D] (4,2)
    -- (6,2);

% Entradas intermediárias
\node at (3,3) {$\vdots$};

% Barramento comum
\draw (6,5) -- (6,2);

% Resistor de base
\draw (6,4) to[R,l=$R_1$,a=$10\,\mathrm{k}\Omega$]
    (8.5,4) -- (8.5,3) -- (Q1.B);

% Polarização negativa
\draw (8.5,3) to[R]
    ++(0,-2.2) node[vee] {$-V_{CC}$};

\node[anchor=east,align=right] at (8.25,1.9)
    {$R_2$\\[2pt]$100\,\mathrm{k}\Omega$};

% Junções elétricas
\draw (6,4) node[circ] {};
\draw (8.5,3) node[circ] {};
\draw (Q1.C) node[circ] {};

% ==========================================
% BLOCO FUNCIONAL NOR
% ==========================================

\begin{scope}[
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

% Porta NOR deslocada para cima e para a esquerda
\node[
    nor gate US,
    draw,
    logic gate inputs=nnnnn,
    minimum width=1.8cm,
    minimum height=1.5cm
] (gNOR) at (16,5) {};

% Coordenada horizontal comum às entradas
\coordinate (nor-left) at
    ($(gNOR.west)+(-1.0,0)$);

% Entrada a
\draw (nor-left |- gNOR.input 1)
    -- (gNOR.input 1);

\node[terminal]
    at (nor-left |- gNOR.input 1) {};

\node[anchor=east,signal]
    at (nor-left |- gNOR.input 1) {$a$};

% Entrada b
\draw (nor-left |- gNOR.input 2)
    -- (gNOR.input 2);

\node[terminal]
    at (nor-left |- gNOR.input 2) {};

\node[anchor=east,signal]
    at (nor-left |- gNOR.input 2) {$b$};

% Entradas intermediárias
\node at ($(gNOR.input 3)+(-0.45,0)$)
    {$\vdots$};

% Entrada n
\draw (nor-left |- gNOR.input 5)
    -- (gNOR.input 5);

\node[terminal]
    at (nor-left |- gNOR.input 5) {};

\node[anchor=east,signal]
    at (nor-left |- gNOR.input 5) {$n$};

% Saída e expressão booleana
\draw (gNOR.output)
    -- ++(1.0,0)
    coordinate (nor-out);

\node[terminal] at (nor-out) {};

\node[anchor=west,signal]
    at (nor-out)
    {$S=\overline{a+b+\cdots+n}=\bar a\bar b\cdots\bar n$};

\end{scope}

\end{circuitikz}
```

:::

Na {@ref fig-positive-discrete-nand}, se todas as entradas assumirem o nível
alto adequado à polarização, a rede de diodos deixa de desviar a corrente de
comando e o transistor inversor pode conduzir, produzindo saída baixa. Quando
alguma entrada é baixa, a rede limita a polarização da base e a saída tende ao
nível alto. A {@ref fig-positive-discrete-nor} utiliza a seleção complementar
das entradas. As polaridades das fontes, as quedas diretas e os resistores
mostrados são **específicos dos esquemas históricos**; para uma realização
prática devem ser verificados a corrente de base, os limites de junção, a carga
de saída e a tensão admissível nos terminais.

Há uma diferença importante entre **ganho de tensão** e **restauração de
nível**. Um transistor com característica de transferência suficientemente
íngreme pode converter uma transição de entrada relativamente lenta em uma
transição de saída mais abrupta em determinadas condições. Isso não elimina o
atraso de armazenamento em saturação, a capacitância de carga nem a
possibilidade de oscilações diante de sinais muito lentos ou ruidosos. A
característica dinâmica depende da polarização, da topologia e da carga, não
apenas da presença de um transistor.

### Análise por níveis de tensão de uma porta NAND bipolar

A {@ref fig-voltage-nand} aprofunda a passagem de um diagrama funcional para
uma análise de polarização. No exemplo histórico, convencionam-se
$V(1)=5\,\mathrm{V}$ e $V(0)=0{,}3\,\mathrm{V}$, quedas diretas de diodos
próximas de $0{,}6\,\mathrm{V}$ e uma tensão base–emissor da ordem de
$0{,}7\,\mathrm{V}$ na condição indicada. São **hipóteses de cálculo para o
circuito desenhado**, e não níveis universais de TTL, CMOS ou de qualquer
família contemporânea.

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

Com todas as entradas altas, os diodos de entrada podem permanecer sem condução
significativa; a rede de polarização estabelece corrente de base e o transistor
de saída entra em saturação. A análise original indica, para essa hipótese,
aproximadamente $1{,}9\,\mathrm{V}$ no ponto A, $0{,}7\,\mathrm{V}$ na junção
base–emissor e $0{,}3\,\mathrm{V}$ no coletor. Quando uma entrada desce a
$0{,}3\,\mathrm{V}$, o diodo correspondente conduz e limita o ponto A a cerca
de $0{,}9\,\mathrm{V}$; o ponto de comando da base passa a aproximadamente
$0{,}3\,\mathrm{V}$ e o transistor tende ao corte, permitindo que o coletor
seja elevado pelo resistor de carga.

Essa sequência evidencia a **fixação de potenciais por junções polarizadas**. A
aparente pouca dependência de alguns nós em relação aos resistores é válida
enquanto as junções operarem nas regiões pressupostas. Os resistores continuam
determinantes para correntes, dissipação, velocidade e robustez. Um projeto
real deve utilizar as curvas corrente–tensão e os extremos garantidos da folha
de dados, e não apenas valores nominais de $0{,}6$ ou $0{,}7\,\mathrm{V}$.

### Transistor bipolar conectado como diodo

A integração monolítica favoreceu o emprego de junções de transistores para
exercer funções antes atribuídas a diodos discretos. Quando a base e o coletor
de um BJT são interligados, o dispositivo passa a apresentar uma característica
de dois terminais, frequentemente chamada **transistor conectado como diodo**
(_diode-connected BJT_). A condução depende essencialmente da junção
base–emissor e da geometria do dispositivo; essa equivalência funcional não
implica identidade de todos os parâmetros parasitas de um diodo independente.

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

Em processos bipolares históricos, compartilhar regiões semicondutoras entre
dispositivos ligados ao mesmo potencial permitia reduzir área e número de
elementos. O mesmo princípio de exploração da estrutura física permanece
relevante, mas as técnicas atuais de fabricação incluem isolamento, regras de
_layout_, parasitas e modelos de processo que impedem tratar regiões
compartilhadas como uma simples operação geométrica. Essa observação prepara a
discussão das famílias DTL e TTL no Capítulo 13.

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

### Característica de transferência e curvas complementares do inversor CMOS

A tabela lógica do inversor descreve apenas os estados extremos. Para
compreender **onde ocorre a inversão**, é necessário estudar a característica
de transferência de tensão, ou _voltage transfer characteristic_ (VTC),
definida por $V_{out}=F(V_{in})$ sob alimentação, temperatura e carga
especificadas. A operação estática resulta do equilíbrio entre as correntes do
PMOS e do NMOS conectados ao mesmo nó de saída. Desprezando corrente contínua
de carga e fugas, o ponto de equilíbrio obedece a

$$
I_{Dn}(V_{in},V_{out})+I_{Dp}(V_{in},V_{out})\approx 0,
$$

com as correntes tomadas segundo uma convenção algébrica comum. Em uma
formulação por módulos, na região em que ambos conduzem,
$|I_{Dn}|\approx|I_{Dp}|$. O ponto de comutação $V_M$ é frequentemente definido
pela interseção da VTC com a reta $V_{out}=V_{in}$, quando ela existe de forma
única. Seu valor depende das dimensões relativas dos dispositivos, mobilidades,
tensões de limiar, tensão de alimentação e efeitos de canal curto.

A {@ref fig-mos-complementary-curves}, preservada do material histórico,
representa qualitativamente famílias de características MOS justapostas e sua
interpretação por pontos de operação. Não é uma VTC medida nem uma curva
universal para dispositivos contemporâneos. A leitura física fundamental
continua válida: com entrada baixa, o NMOS está em corte e o PMOS conduz,
levando a saída para perto de $V_{DD}$; com entrada alta, o PMOS está em corte
e o NMOS conduz, levando a saída para perto da referência inferior. Na
transição, ambos podem conduzir e a corrente de alimentação aumenta
temporariamente.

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

As curvas de corrente do transistor e a VTC do inversor são **representações
diferentes**: as primeiras relacionam corrente e tensões terminais para
polarizações particulares; a segunda relaciona diretamente as tensões de
entrada e saída do circuito completo. A inclinação $dV_{out}/dV_{in}$ da VTC é
importante para a regeneração dos níveis e para a definição de limites
estáticos de ruído. Em uma análise idealizada, os pontos onde essa inclinação
atinge $-1$ delimitam regiões usadas na definição das margens de ruído do
inversor; em uma interface comercial, entretanto, prevalecem os limites
garantidos de entrada e saída apresentados no Capítulo 13.

O dimensionamento relativo entre PMOS e NMOS é relevante porque, em tecnologias
convencionais, a mobilidade efetiva de elétrons e lacunas difere. Ajustar a
razão entre larguras efetivas permite aproximar a simetria da característica de
transferência e dos tempos de subida e descida. Não há uma razão geométrica
universal: ela depende do processo, da tensão de alimentação, do comprimento de
canal e da carga.

### Limitações dos modelos históricos e dispositivos MOS atuais

A comparação de 1976 entre lógica bipolar e CMOS antecipou uma mudança
tecnológica importante, mas as afirmações de que a dissipação estática CMOS
seria sempre dezenas de milhares de vezes menor não podem ser adotadas como
regra geral. A corrente de fuga cresce com determinadas escolhas de processo e
temperatura, e a potência dinâmica aumenta com a atividade e a capacitância
comutada. Transistores de canais curtos apresentam efeitos como redução de
barreira induzida pelo dreno (_DIBL_), modulação de comprimento de canal,
velocidades de portadores limitadas e fugas sub-limiares. Tecnologias de
múltiplas portas, como FinFETs e dispositivos _gate-all-around_ (GAA),
modificam a geometria de controle eletrostático, mas preservam o princípio
lógico de redes complementares.

No projeto de circuitos digitais, a distinção útil permanece: a **função
booleana** é determinada pela conectividade das redes de transistores; a
**viabilidade elétrica** é determinada por suas características estáticas e
transitórias, pelo processo de fabricação e pelas condições de operação.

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

### Nota sobre a fonte histórica integrada

Os esquemas de lógica de diodos, NAND/NOR bipolares, transistor conectado como
diodo e curvas MOS foram incorporados e reinterpretados a partir do material
histórico de 1976 fornecido para esta obra, intitulado _Implementação de
funções booleanas com componentes discretos em circuitos integrados_. As
hipóteses de polarização e as topologias foram preservadas como objetos de
estudo, enquanto as generalizações tecnológicas e previsões de época foram
contextualizadas. Para projeto e fabricação atuais, devem prevalecer as
especificações e modelos dos componentes efetivamente utilizados.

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
