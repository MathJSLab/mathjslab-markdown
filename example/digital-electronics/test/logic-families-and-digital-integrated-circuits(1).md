# 13. Famílias lógicas e circuitos integrados digitais {#chapter-13}

O capítulo anterior mostrou como transistores bipolares e MOSFETs podem
realizar o chaveamento eletrônico. Entretanto, o projeto de um sistema digital
exige mais do que obter uma porta lógica isolada: é necessário assegurar que a
saída de um circuito seja reconhecida pela entrada do seguinte, que os atrasos
sejam compatíveis com a temporização do sistema e que o consumo e a dissipação
permaneçam dentro dos limites especificados.

Uma **família lógica** reúne circuitos que compartilham uma tecnologia e
determinadas características de alimentação, níveis de tensão, capacidade de
acionamento e desempenho. As denominações TTL, CMOS, ECL e BiCMOS identificam
princípios tecnológicos; já os prefixos comerciais de séries específicas
identificam conjuntos de características que precisam ser consultadas nas
respectivas folhas de dados. Não se deve presumir compatibilidade elétrica
apenas porque dois componentes implementam a mesma função booleana.

Este capítulo compara as famílias clássicas e introduz critérios quantitativos
de seleção e interligação de circuitos integrados digitais.

## 13.1. Parâmetros elétricos das famílias lógicas {#sec-logic-families-parameters}

Um circuito lógico real opera dentro de uma faixa de alimentação, temperatura e
carga. Sua folha de dados distingue **valores recomendados de operação** de
**limites absolutos máximos**: estes últimos não constituem condições normais
de funcionamento.

Os parâmetros fundamentais incluem tensões de entrada reconhecidas como baixa e
alta ($V_{IL}$ e $V_{IH}$), tensões de saída garantidas ($V_{OL}$ e $V_{OH}$),
correntes de entrada e saída, corrente de alimentação, atrasos de propagação,
tempos de subida e descida e capacitância de entrada. As letras $L$ e $H$
indicam os estados baixo e alto; índices adicionais como $\min$ e $\max$
identificam os extremos garantidos.

<!-- prettier-ignore -->
::: table Parâmetros elétricos de uma interface digital {#tbl-logic-families-parameters .full-width}

| Símbolo              | Significado                                    | Uso no projeto                        |
| -------------------- | ---------------------------------------------- | ------------------------------------- |
| $V_{IL,\max}$        | Maior tensão garantidamente reconhecida como 0 | Verificação do nível baixo            |
| $V_{IH,\min}$        | Menor tensão garantidamente reconhecida como 1 | Verificação do nível alto             |
| $V_{OL,\max}$        | Maior tensão de saída garantida em 0           | Margem de ruído baixa                 |
| $V_{OH,\min}$        | Menor tensão de saída garantida em 1           | Margem de ruído alta                  |
| $I_{IL}$, $I_{IH}$   | Correntes de entrada nos níveis especificados  | Carga estática da saída anterior      |
| $I_{OL}$, $I_{OH}$   | Correntes de saída nas condições especificadas | Capacidade de acionamento             |
| $t_{PLH}$, $t_{PHL}$ | Atrasos de propagação para transições de saída | Temporização                          |
| $C_{in}$             | Capacitância de entrada                        | Carga dinâmica e integridade do sinal |

:::

Os atrasos de propagação são definidos entre pontos de referência das formas de
onda e dependem da tensão de alimentação, da temperatura, da carga e da direção
da transição. Por isso, comparar números de catálogo sem comparar suas
condições de medição pode levar a conclusões incorretas.

## 13.2. Níveis de tensão e margens de ruído {#sec-logic-families-noise-margins}

Entre os níveis garantidos de entrada existe uma **região não especificada**,
na qual o fabricante não assegura a interpretação lógica. Essa região não deve
ser confundida com um terceiro nível lógico válido.

As margens de ruído estáticas, para uma saída que aciona uma entrada
compatível, são definidas por:

$$
NM_L=V_{IL,\max}-V_{OL,\max}. \tag{13.1}
$$

$$
NM_H=V_{OH,\min}-V_{IH,\min}. \tag{13.2}
$$

Valores positivos indicam uma separação estática entre os níveis garantidos,
mas não dispensam a análise de ruído transitório, deslocamentos de referência e
reflexões.

<!-- prettier-ignore -->
::: figure Faixas garantidas de tensão de saída e de entrada e margens de ruído {#fig-logic-families-noise-margins}

```tikz
\begin{tikzpicture}[
    x=1.7cm,
    y=1.05cm,
    scale=2,
    transform shape,
    >=stealth
]

% ==================================================
% Eixo vertical de tensão
% ==================================================

\draw[->,thick] (0,0) -- (0,4.05)
    node[above] {$V$};

% ==================================================
% Títulos das colunas
% ==================================================

\node[above] at (1.35,3.65) {Entrada};
\node[above] at (3.75,3.65) {Saída};

% ==================================================
% Faixas garantidas de entrada
% ==================================================

% Entrada 0
\draw[thick] (0.75,0) rectangle (1.95,0.8);

\node[font=\scriptsize]
    at (1.35,0.40) {Entrada 0};

% Entrada 1
\draw[thick] (0.75,2.0) rectangle (1.95,3.35);

\node[font=\scriptsize]
    at (1.35,2.675) {Entrada 1};

% ==================================================
% Faixas garantidas de saída
% ==================================================

% Saída 0
\draw[thick] (3.15,0) rectangle (4.35,0.4);

\node[font=\scriptsize]
    at (3.75,0.20) {Saída 0};

% Saída 1
\draw[thick] (3.15,2.4) rectangle (4.35,3.35);

\node[font=\scriptsize]
    at (3.75,2.875) {Saída 1};

% ==================================================
% Linhas de referência dos limites
% ==================================================

\draw[densely dotted,gray]
    (0.15,0.4) -- (5.25,0.4);

\draw[densely dotted,gray]
    (0.15,0.8) -- (5.25,0.8);

\draw[densely dotted,gray]
    (0.15,2.0) -- (5.25,2.0);

\draw[densely dotted,gray]
    (0.15,2.4) -- (5.25,2.4);

% ==================================================
% Identificação dos limites de entrada
% ==================================================

\node[
    anchor=south west,
    font=\scriptsize,
    inner sep=2pt
] at (0.75,0.8)
    {$V_{IL,\max}$};

\node[
    anchor=north west,
    font=\scriptsize,
    inner sep=2pt
] at (0.75,2.0)
    {$V_{IH,\min}$};

% ==================================================
% Identificação dos limites de saída
% ==================================================

\node[
    anchor=south west,
    font=\scriptsize,
    inner sep=2pt
] at (4.40,0.4)
    {$V_{OL,\max}$};

\node[
    anchor=south west,
    font=\scriptsize,
    inner sep=2pt
] at (4.40,2.4)
    {$V_{OH,\min}$};

% ==================================================
% Margem de ruído para nível baixo
% ==================================================

\draw[<->,thick]
    (2.55,0.4) -- (2.55,0.8);

\node[
    right,
    font=\scriptsize,
    inner sep=3pt
] at (2.58,0.6)
    {$NM_L$};

% ==================================================
% Margem de ruído para nível alto
% ==================================================

\draw[<->,thick]
    (2.55,2.0) -- (2.55,2.4);

\node[
    right,
    font=\scriptsize,
    inner sep=3pt
] at (2.58,2.2)
    {$NM_H$};

% ==================================================
% Região de tensão não garantida
% ==================================================

\node[
    align=center,
    font=\scriptsize
] at (3.75,1.35)
    {região não\\garantida};

\end{tikzpicture}
```

:::

A {@ref fig-logic-families-noise-margins} é conceitual: os níveis foram
desenhados em posições ilustrativas, sem representar uma família específica. As
duas colunas devem ser interpretadas com as equações (13.1) e (13.2), não como
uma escala numérica comum de valores garantidos.

::: example Cálculo das margens de ruído {#ex-logic-families-noise-margin}

Considere uma interface hipotética com $V_{OL,\max}=0{,}4\,\mathrm{V}$,
$V_{IL,\max}=0{,}8\,\mathrm{V}$, $V_{IH,\min}=2{,}0\,\mathrm{V}$ e
$V_{OH,\min}=2{,}4\,\mathrm{V}$. As margens são $NM_L=0{,}4\,\mathrm{V}$ e
$NM_H=0{,}4\,\mathrm{V}$. Esses valores são ilustrativos e não substituem a
especificação de um componente real.

:::

## 13.3. _Fan-in_, _fan-out_ e capacidade de acionamento {#sec-logic-families-fan-in-fan-out}

O **fan-in** é o número de entradas lógicas de uma porta. Aumentá-lo pode
alterar o número de transistores, a capacitância de entrada e a complexidade
interna, mas não determina sozinho o atraso de um circuito integrado.

O **fan-out** expressa quantas entradas podem ser acionadas por uma saída sob
condições definidas. Para cargas estáticas iguais e especificações de corrente
compatíveis, uma estimativa conservadora é:

$$
FO_L=\left\lfloor\frac{|I_{OL,\max}|}{|I_{IL}|}\right\rfloor,\qquad
FO_H=\left\lfloor\frac{|I_{OH,\max}|}{|I_{IH}|}\right\rfloor. \tag{13.3}
$$

$$
FO_{\mathrm{est}}=\min(FO_L,FO_H). \tag{13.4}
$$

Os módulos evitam ambiguidades de convenção de sinais. Os valores usados devem
corresponder às condições garantidas do fabricante. Em CMOS, correntes
estáticas de entrada pequenas podem produzir estimativas elevadas de fan-out
estático, enquanto a **capacitância total** e o tempo de transição impõem
limites dinâmicos muito mais restritivos.

::: example Capacidade de acionamento estática {#ex-logic-families-fan-out}

Uma saída hipotética pode absorver $8\,\mathrm{mA}$ em nível baixo e fornecer
$4\,\mathrm{mA}$ em nível alto. Cada entrada consome, em módulo,
$0{,}4\,\mathrm{mA}$ em nível baixo e $0{,}1\,\mathrm{mA}$ em nível alto.
Assim, $FO_L=20$, $FO_H=40$ e $FO_{\mathrm{est}}=20$. A conexão de vinte
entradas ainda exigiria verificar a carga capacitiva e os tempos de transição.

:::

## 13.4. Família TTL e Schottky TTL {#sec-logic-families-ttl}

A família **TTL** (_transistor–transistor logic_) emprega transistores
bipolares para realizar funções lógicas. Em suas arquiteturas clássicas, a
estrutura de entrada e os estágios de saída são projetados para distinguir
níveis de tensão e fornecer capacidade de acionamento. Variantes históricas
incluem TTL padrão, de baixa potência, de alta velocidade e séries Schottky.

O uso de diodos ou estruturas **Schottky** em determinados nós reduz a entrada
profunda em saturação de transistores, diminuindo o armazenamento de carga e
melhorando a velocidade de comutação. Esse ganho depende da arquitetura
específica e não significa que toda porta TTL Schottky tenha menor potência que
qualquer outra família.

Um estágio de saída **totem-pole** utiliza dispositivos ativos para elevar e
reduzir o nível da saída. Esse tipo de saída não deve ser ligado diretamente em
paralelo com outra saída push-pull, pois comandos opostos podem produzir
correntes excessivas.

<!-- prettier-ignore -->
::: table Comparação qualitativa de arquiteturas TTL {#tbl-logic-families-ttl .full-width}

| Arquitetura                  | Característica predominante                           | Observação                                   |
| ---------------------------- | ----------------------------------------------------- | -------------------------------------------- |
| TTL bipolar clássica         | Portas com transistores bipolares                     | Correntes de entrada e saída assimétricas    |
| TTL Schottky                 | Redução de armazenamento de carga em nós selecionados | Favorece comutação rápida                    |
| TTL de baixa potência        | Compromisso entre consumo e atraso                    | Verificar série e condições de carga         |
| TTL com saída coletor aberto | Necessita resistor de elevação externo                | Permite determinadas conexões compartilhadas |

:::

## 13.5. Famílias NMOS e pseudo-NMOS {#sec-logic-families-nmos}

Circuitos **NMOS** podem implementar funções lógicas com transistores de canal
n e uma carga que eleva a saída. Em arquiteturas clássicas, a carga pode ser
resistiva ou realizada por transistor. Na lógica **pseudo-NMOS**, um PMOS
mantido conduzindo funciona como carga ativa, enquanto a rede NMOS determina a
condição de descarga.

<!-- prettier-ignore -->
::: figure Estrutura conceitual de um inversor pseudo-NMOS {#fig-logic-families-pseudo-nmos}

```tikz
\begin{circuitikz}[scale=1.4,transform shape]
\node[pmos] (MP) at (4,5) {};
\node[nmos] (MN) at (4,2) {};
\draw (MP.S) -- ++(0,0.8) node[vcc] {$V_{DD}$};
\draw (MN.S) -- ++(0,-0.8) node[ground] {};
\draw (MP.D) -- (MN.D);
\draw (4,3.5) -- (6.4,3.5);
\node[right] at (6.4,3.5) {$V_{out}$};
\draw (MN.G) -- (1.5,2);
\node[left] at (1.5,2) {$V_{in}$};
\draw (MP.G) -- (2.6,5) -- (2.6,4.3) node[ground] {};
\node[right] at (MP) {$M_P$};
\node[right] at (MN) {$M_N$};
\end{circuitikz}
```

:::

Na {@ref fig-logic-families-pseudo-nmos}, a porta do PMOS permanece em
potencial baixo, mantendo-o ligado. Quando o NMOS conduz, há caminho estático
entre $V_{DD}$ e o terra. Portanto, diferentemente de um inversor CMOS
complementar ideal, o pseudo-NMOS pode dissipar potência estática significativa
no estado baixo de saída. As dimensões relativas dos transistores influenciam o
nível baixo obtido.

## 13.6. Tecnologia CMOS {#sec-logic-families-cmos}

A tecnologia **CMOS** (_complementary metal–oxide–semiconductor_) combina redes
de transistores PMOS e NMOS. Em uma porta estática complementar bem projetada,
a rede de elevação e a rede de redução implementam condições lógicas
complementares. Nos estados estáveis ideais, não existe caminho contínuo de
baixa resistência entre a alimentação e o terra.

O inversor CMOS estudado no Capítulo 12 é o exemplo mais simples. Uma porta
NAND de duas entradas pode ser construída com dois PMOS em paralelo na rede de
elevação e dois NMOS em série na rede de redução. A porta NOR utiliza o arranjo
dual: PMOS em série e NMOS em paralelo.

<!-- prettier-ignore -->
::: table Redes de transistores em portas CMOS estáticas {#tbl-logic-families-cmos-gates .full-width}

| Porta              | Rede de elevação (PMOS) | Rede de redução (NMOS) |
| ------------------ | ----------------------- | ---------------------- |
| NOT                | Um PMOS                 | Um NMOS                |
| NAND de 2 entradas | Dois PMOS em paralelo   | Dois NMOS em série     |
| NOR de 2 entradas  | Dois PMOS em série      | Dois NMOS em paralelo  |

:::

A tecnologia CMOS abrange muitas séries e tensões de alimentação. Um componente
CMOS de $3{,}3\,\mathrm{V}$ não deve ser considerado tolerante a sinais de
$5\,\mathrm{V}$ sem confirmação explícita da folha de dados. As entradas MOS
apresentam alta impedância estática, mas são sensíveis a cargas eletrostáticas
e não devem permanecer flutuantes em condições de uso não previstas.

## 13.7. Tecnologia BiCMOS {#sec-logic-families-bicmos}

A tecnologia **BiCMOS** integra dispositivos bipolares e MOSFETs no mesmo
processo de fabricação. Os MOSFETs podem realizar funções de controle com
elevada densidade de integração, enquanto transistores bipolares podem oferecer
características úteis em estágios de acionamento ou circuitos analógicos de
alta velocidade.

Não existe um único circuito BiCMOS universal. Sua vantagem depende da
aplicação, do processo de fabricação e da arquitetura. A combinação de
dispositivos também aumenta a complexidade tecnológica e pode não compensar em
produtos que priorizam custo e consumo muito baixos.

## 13.8. Família ECL {#sec-logic-families-ecl}

A família **ECL** (_emitter-coupled logic_) utiliza pares diferenciais
bipolares e evita, em arquiteturas clássicas, a saturação profunda dos
transistores. A comutação ocorre por redistribuição de corrente entre ramos,
com pequenas excursões de tensão. Essa abordagem favorece alta velocidade, mas
frequentemente exige corrente de polarização contínua.

A ECL histórica utiliza convenções de alimentação e níveis de tensão diferentes
dos encontrados em TTL e CMOS. Interfaces entre essas tecnologias requerem
análise dos níveis comuns de tensão, da polarização, da terminação e da
capacidade de acionamento. Não é correto ligar sinais ECL diretamente a
entradas CMOS apenas porque ambos representam 0 e 1.

## 13.9. Portas especiais, saídas de três estados e coletor/dreno aberto {#sec-logic-families-special-outputs}

Uma saída **push-pull** possui dispositivos ativos para estabelecer tanto o
nível alto quanto o baixo. Uma saída de **três estados** acrescenta a condição
de alta impedância, usualmente denotada por $Z$. Essa condição desconecta
eletricamente o estágio de saída dentro dos limites de fuga especificados; não
representa um terceiro valor lógico armazenado.

<!-- prettier-ignore -->
::: table Comportamento ideal de um buffer de três estados habilitado em nível alto {#tbl-logic-families-three-state .full-width}

| Habilitação $EN$ | Entrada $A$ | Saída $Y$ |
| ---------------- | ----------- | --------- |
| 0                | 0           | $Z$       |
| 0                | 1           | $Z$       |
| 1                | 0           | 0         |
| 1                | 1           | 1         |

:::

<!-- prettier-ignore -->
::: figure Barramento compartilhado com duas saídas de três estados {#fig-logic-families-three-state-bus}

```tikz
\begin{tikzpicture}[scale=1.5,transform shape]
\draw[thick] (1,3.2) rectangle (3.8,4.5);
\node at (2.4,3.85) {Buffer 1};
\draw[thick] (1,0.8) rectangle (3.8,2.1);
\node at (2.4,1.45) {Buffer 2};
\draw[->] (0,3.85)--(1,3.85) node[midway,above] {$A_1$};
\draw[->] (0,1.45)--(1,1.45) node[midway,above] {$A_2$};
\draw[->] (3.8,3.85)--(5.3,3.85)--(5.3,2.65);
\draw[->] (3.8,1.45)--(5.3,1.45)--(5.3,2.65);
\draw[thick] (5.3,1.1)--(5.3,4.2);
\draw[->] (5.3,2.65)--(7.0,2.65) node[right] {Barramento};
\draw[->] (2.4,5.3)--(2.4,4.5) node[midway,right] {$EN_1$};
\draw[->] (2.4,0.0)--(2.4,0.8) node[midway,right] {$EN_2$};
\end{tikzpicture}
```

:::

A {@ref fig-logic-families-three-state-bus} mostra a organização funcional de
duas saídas que compartilham um condutor. **No máximo uma saída push-pull deve
estar habilitada por vez**, salvo se o fabricante permitir explicitamente outra
configuração. O projeto precisa considerar os intervalos de desabilitação e
habilitação, pois uma breve sobreposição pode causar contenção de barramento.

Saídas de **coletor aberto** (BJT) ou **dreno aberto** (MOSFET) normalmente só
forçam o nível baixo; o nível alto é estabelecido por um resistor de _pull-up_
ou por outro circuito apropriado. Várias dessas saídas podem compartilhar um nó
para determinadas funções, desde que as tensões, correntes e limites de fuga
sejam respeitados.

<!-- prettier-ignore -->
::: figure Saída de dreno aberto com resistor de elevação {#fig-logic-families-open-drain}

```tikz
\begin{circuitikz}[scale=1.45,transform shape]
\node[nmos] (MN) at (4,2) {};
\draw (MN.S) -- ++(0,-0.9) node[ground] {};
\draw (MN.D) -- (4,3.6) to[R,l=$R_P$] (4,5.5) node[vcc] {$V_{DD}$};
\draw (4,3.6) -- (6.2,3.6);
\node[right] at (6.2,3.6) {$V_{out}$};
\draw (MN.G) -- (1.5,2);
\node[left] at (1.5,2) {$V_{in}$};
\node[right] at (MN) {$Q_1$};
\end{circuitikz}
```

:::

Para uma carga capacitiva equivalente $C_L$, o tempo de subida de uma saída de
dreno aberto pode ser aproximado por um circuito RC. Uma estimativa entre 10% e
90% da tensão final é:

$$
t_r\approx 2{,}2R_PC_L. \tag{13.5}
$$

A resistência menor acelera a subida, mas aumenta a corrente absorvida pelo
transistor quando a saída está baixa. Assim, o dimensionamento exige um
compromisso entre tempo de subida e corrente de condução.

## 13.10. Compatibilidade e interfaces entre famílias {#sec-logic-families-interfaces}

Uma interligação é válida somente se o dispositivo transmissor satisfizer
simultaneamente os requisitos de tensão, corrente, temporização e limites de
tensão aplicados ao receptor. Para os níveis estáticos, verificam-se:

$$
V_{OH,\min}^{(\mathrm{origem})}\ge V_{IH,\min}^{(\mathrm{destino})}, \tag{13.6}
$$

$$
V_{OL,\max}^{(\mathrm{origem})}\le V_{IL,\max}^{(\mathrm{destino})}. \tag{13.7}
$$

As desigualdades não bastam quando a tensão de saída pode ultrapassar os
limites absolutos de entrada do receptor. Também é necessário avaliar as
correntes de proteção, os circuitos parcialmente alimentados e a sequência de
energização.

<!-- prettier-ignore -->
::: example Interface de saída alta insuficiente {#ex-logic-families-level-interface}

Uma saída hipotética garante $V_{OH,\min}=2{,}4\,\mathrm{V}$, enquanto a
entrada de destino exige $V_{IH,\min}=0{,}7V_{DD}$, com $V_{DD}=5\,\mathrm{V}$.
O requisito é $3{,}5\,\mathrm{V}$; portanto, o nível alto **não é
garantidamente compatível**. A solução pode exigir um receptor com limiares
adequados ou um tradutor de níveis, conforme as folhas de dados.

:::

<!-- prettier-ignore -->
::: table Perguntas essenciais antes de conectar duas famílias {#tbl-logic-families-compatibility .full-width}

| Verificação          | Pergunta de projeto                                   |
| -------------------- | ----------------------------------------------------- |
| Alimentação          | As tensões recomendadas são respeitadas?              |
| Níveis lógicos       | $V_{OH}$ e $V_{OL}$ satisfazem $V_{IH}$ e $V_{IL}$?   |
| Limites de entrada   | A entrada suporta toda a excursão do sinal?           |
| Corrente             | A saída suporta a soma das cargas estáticas?          |
| Capacitância         | Os tempos de transição permanecem admissíveis?        |
| Sequenciamento       | Há risco de alimentação parasita com um CI desligado? |
| Integridade de sinal | Reflexões e ruído podem ultrapassar os limites?       |

:::

## 13.11. Potência estática, dinâmica e produto potência-atraso {#sec-logic-families-power-delay}

A potência média consumida por um circuito depende das correntes de alimentação
em repouso e durante as transições. Em primeira aproximação:

$$
P_{\mathrm{total}}\approx P_{\mathrm{est}}+P_{\mathrm{din}}+P_{\mathrm{curto}}. \tag{13.8}
$$

Para uma carga capacitiva efetiva em CMOS, sob a convenção de $\alpha$ como
número médio de transições $0\to1$ por ciclo:

$$
P_{\mathrm{din}}\approx \alpha C_LV_{DD}^{2}f. \tag{13.9}
$$

A potência estática inclui correntes de fuga e, em algumas famílias, correntes
de polarização ou de caminhos de condução permanentes. O termo de
curto-circuito representa a condução simultânea transitória dos dispositivos de
elevação e redução, quando aplicável.

Um indicador de compromisso entre consumo e velocidade é o **produto
potência-atraso**:

$$
PDP=P_{\mathrm{médio}}t_{pd}. \tag{13.10}
$$

Sua unidade é o joule. A interpretação como energia associada a uma operação
depende da definição de potência média, da frequência e da atividade de
comutação; portanto, não se deve equiparar automaticamente o PDP à energia real
de toda operação lógica.

::: example Estimativa de potência dinâmica {#ex-logic-families-dynamic-power}

Para $C_L=15\,\mathrm{pF}$, $V_{DD}=3{,}3\,\mathrm{V}$, $f=25\,\mathrm{MHz}$ e
$\alpha=0{,}2$, obtemos $P_{\mathrm{din}}\approx0{,}817\,\mathrm{mW}$. A
estimativa considera apenas a capacitância indicada, sem contabilizar outros
nós ou correntes internas.

:::

## 13.12. Seleção de componentes por folhas de dados {#sec-logic-families-datasheets}

A escolha de um circuito integrado começa pela função lógica e termina com a
verificação das condições físicas de uso. A mesma porta NAND pode existir em
encapsulamentos, tensões de alimentação, capacidades de acionamento e
tecnologias diferentes. Um código de série não deve ser interpretado
isoladamente: sufixos e variantes podem modificar o encapsulamento, a
temperatura de operação e outras características.

Uma sequência prática de seleção é: definir a função e o número de canais;
identificar a alimentação disponível; verificar níveis e tolerância de entrada;
calcular a carga; comparar atrasos e tempos de transição; estimar a potência;
verificar temperatura, encapsulamento e proteção; e conferir as condições de
teste dos parâmetros. Também se devem consultar notas de aplicação quando o
circuito opera com barramentos, cargas indutivas, sinais externos ou domínios
de alimentação distintos.

<!-- prettier-ignore -->
::: table Exemplo de ficha de verificação para escolha de um CI {#tbl-logic-families-datasheet-checklist .full-width}

| Item                                 | Registro a preencher                                |
| ------------------------------------ | --------------------------------------------------- |
| Função lógica e quantidade de portas | Tipo, canais e polaridade                           |
| Alimentação recomendada              | Faixa de $V_{CC}$ ou $V_{DD}$                       |
| Entradas                             | $V_{IL}$, $V_{IH}$, correntes e limites absolutos   |
| Saídas                               | $V_{OL}$, $V_{OH}$ e correntes garantidas           |
| Temporização                         | $t_{PLH}$, $t_{PHL}$, carga e condições de teste    |
| Consumo                              | Corrente estática e contribuição dinâmica           |
| Ambiente                             | Temperatura, dissipação e encapsulamento            |
| Integração                           | Desacoplamento, sinais não utilizados e energização |

:::

Uma especificação obtida em uma folha de dados é válida apenas dentro de suas
condições de ensaio e de operação. Valores típicos são úteis para estimativas,
mas, quando a confiabilidade exige garantia, o dimensionamento deve utilizar os
limites pertinentes.

## 13.13. Da lógica discreta à lógica diodo–transistor (DTL) {#sec-logic-families-dtl-expanded}

As primeiras famílias de portas bipolares integradas exploraram a combinação de
uma rede de diodos de entrada com um transistor de amplificação e inversão. A
denominação internacional atual é **DTL** (_diode–transistor logic_),
correspondente à expressão histórica em português “lógica de diodos e
transistores”, por vezes abreviada **LTD**. A atualização da sigla não modifica
o princípio físico representado.

As {@ref fig-positive-discrete-nand} e {@ref fig-positive-discrete-nor}
apresentam realizações discretas de funções complementadas. O estágio de
entrada estabelece uma condição de polarização; o transistor acrescenta ganho e
inversão, tornando possível recuperar níveis que seriam degradados por redes
exclusivamente passivas. A função NAND é particularmente natural na lógica
positiva de diodos com polarização apropriada: somente a combinação de todas as
entradas altas permite acionar a descarga da saída.

A integração monolítica substituiu componentes discretos por estruturas
construídas na mesma pastilha. A {@ref fig-dtl-circuit} ilustra uma arquitetura
histórica de DTL integrada, incluindo transistores de múltiplos emissores e
elementos conectados como diodos. A utilização do transistor multiemissor
antecipou a arquitetura de entrada associada à TTL clássica; a identificação
precisa de uma família depende, entretanto, da topologia completa, não apenas
da presença desse dispositivo.

Em todos esses circuitos, valores de resistores e tensões de junção
apresentados em esquemas de época são exemplos de projeto. Para prever os
níveis reais, devem-se resolver as correntes de polarização em cada combinação
de entrada e considerar dispersão de fabricação, temperatura, carga e
tolerâncias. O ganho regenerativo melhora a possibilidade de cascata, mas não
elimina atrasos de armazenamento e limitações de _fan-out_.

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

<!-- prettier-ignore -->
::: figure Esquema histórico de um circuito de lógica diodo–transistor (DTL) integrado {#fig-dtl-circuit}

```circuitikz
\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt
]

% --------------------------------------------------
% Transistores
% --------------------------------------------------

% Transistores conectados como diodos
\node[npn,rotate=90,xscale=-1] (DA) at (6.2,4) {};
\node[npn,rotate=90,xscale=-1] (DB) at (8.6,4) {};

% D1: coletor alinhado horizontalmente ao de DA
\node[bjtnpn,emitters=3,rotate=-90,anchor=C]
    (D1) at (3.8,4 |- DA.C) {};

% Transistor de saída
\node[npn] (Q1) at (11.8,4) {};

% --------------------------------------------------
% Identificação dos transistores e do ponto A
% --------------------------------------------------

% Linha de base comum aos quatro rótulos
\def\labelX{3.4}
\def\labelY{3.5}

\node[anchor=base] at (\labelX,\labelY) {$D_1$};
\node[anchor=base] at (\labelX,3.0) {$D_2$};
\node[anchor=base] at (\labelX,2.5) {$D_3$};
\node[anchor=base] at (DA.C |- 0,\labelY) {$A$};
\node[anchor=base] at (6.2,\labelY) {$D_A$};
\node[anchor=base] at (8.6,\labelY) {$D_B$};

\node[right] at (Q1) {$Q_1$};

% --------------------------------------------------
% Entradas independentes de D1
% --------------------------------------------------

% Entradas alinhadas verticalmente
% Espaçamento uniforme de 0.6 unidade
% A entrada a fica alinhada ao emissor E3

\coordinate (INa) at (1,4 |- D1.E3);
\coordinate (INb) at ($(INa)+(0,-0.6)$);
\coordinate (INc) at ($(INa)+(0,-1.2)$);

% Entrada a: ligação horizontal direta
\draw (INa)
    node[ocirc] {}
    node[left] {$a$}
    -- (D1.E3);

% Entrada b: ligação ortogonal
\draw (D1.E2)
    -- (D1.E2 |- INb)
    -- (INb)
    node[ocirc] {}
    node[left] {$b$};

% Entrada c: ligação ortogonal
\draw (D1.E1)
    -- (D1.E1 |- INc)
    -- (INc)
    node[ocirc] {}
    node[left] {$c$};

% --------------------------------------------------
% Polarização de D1
% --------------------------------------------------

\draw (D1.B)
    to[R,l=$R_1$] ++(0,2)
    node[vcc] {$+V_{CC}$};

% --------------------------------------------------
% Ligação horizontal direta D1 -> DA
% --------------------------------------------------

\draw (D1.C) -- (DA.C);

% Ponto A: junção elétrica
\node[circ] at (DA.C) {};

% --------------------------------------------------
% DA: conexão base-coletor pela parte superior
% --------------------------------------------------

\draw (DA.B)
    -- ++(0,1.0)
    -| (DA.C);

% Ligação horizontal ao estágio DB
\draw (DA.E) -- (DB.C);

% --------------------------------------------------
% DB: conexão base-coletor pela parte superior
% --------------------------------------------------

\draw (DB.B)
    -- ++(0,1.0)
    -| (DB.C);

\node[circ] at (DB.C) {};

% --------------------------------------------------
% Estágio de saída
% --------------------------------------------------

% Ligação de DB à base de Q1
\draw (DB.E) -- (Q1.B);

% Resistor R2 ligado ao nó da base de Q1
\coordinate (JB) at ($(DB.E)!0.55!(Q1.B)$);

\draw (JB)
    to[R,l=$R_2$] ++(0,-2.5)
    node[vee] {$-V_{CC}$};

\node[circ] at (JB) {};

% Emissor aterrado
\draw (Q1.E)
    -- ++(0,-0.6)
    node[ground] {};

% Resistor de coletor
\draw (Q1.C)
    to[R,l=$R_3$] ++(0,2.5)
    node[vcc] {$+V_{CC}$};

% Saída S
\draw (Q1.C)
    -- ++(1.5,0)
    node[ocirc] {}
    node[right] {$S$};

\end{circuitikz}
```

:::

## 13.14. Origem e evolução da lógica transistor–transistor (TTL) {#sec-logic-families-ttl-expanded}

A expressão histórica **LTT** corresponde à atual **TTL**
(_transistor–transistor logic_). A transformação de DTL em TTL não deve ser
entendida como uma simples alteração de sigla: nas arquiteturas clássicas, a
entrada multiemissor e os estágios transistorizados de acoplamento e saída
modificam o modo como a função booleana é implementada, a impedância vista
pelas entradas e a capacidade de fornecer ou absorver corrente.

A {@ref fig-ttl-from-transistor-diode} permite acompanhar os caminhos de
polarização da porta bipolar em diferentes combinações lógicas. Com uma entrada
baixa, a junção de entrada correspondente pode desviar corrente e impedir que o
estágio seguinte seja acionado; com todas as entradas altas, a polarização se
redistribui e a cadeia de transistores comuta a saída. A descrição deve ser
aplicada ao esquema específico, pois TTL padrão, Schottky TTL, low-power
Schottky e séries avançadas apresentam redes internas distintas.

A arquitetura de saída _totem-pole_ combina um caminho ativo de fornecimento e
outro de absorção de corrente. Sua vantagem é a menor impedância de saída nas
duas direções de comutação, em comparação com uma saída simples de coletor
aberto. A desvantagem é que duas saídas _push-pull_ não devem ser diretamente
interligadas, pois comandos conflitantes provocam contenção de corrente. O
acionamento de cargas capacitivas também exige examinar correntes transitórias
e tempos de subida e descida.

Em dispositivos bipolares saturados, o armazenamento de carga pode limitar a
velocidade. O uso de estruturas Schottky para restringir a saturação profunda é
uma das soluções históricas; outras famílias modernas atingem desempenho
elevado com mecanismos diferentes. Não é adequado extrapolar valores de tensão,
atraso ou dissipação de um esquema didático de 1976 para componentes atuais,
ainda que a designação TTL permaneça em uso.

<!-- prettier-ignore -->
::: figure Circuito TTL derivado da lógica diodo–transistor {#fig-ttl-from-transistor-diode}

```circuitikz
\usetikzlibrary{circuits.logic.US,calc}

\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt
]

\begin{scope}[xshift=2cm]

% --------------------------------------------------
% Transistores
% --------------------------------------------------

\node[bjtnpn,emitters=3,rotate=-90,anchor=C]
    (Q1) at (3.5,4.0) {};

\node[npn] (Q2) at (6.5,4.0) {};
\node[npn] (Q3) at (9.5,5.7) {};
\node[npn] (Q4) at (13.0,4.6) {};
\node[npn] (Q5) at (13.0,1.6) {};

% Identificação
\node[below right,yshift=-7pt] at (Q1) {$Q_1$};
\node[right] at (Q2) {$Q_2$};
\node[right] at (Q3) {$Q_3$};
\node[right] at (Q4) {$Q_4$};
\node[right] at (Q5) {$Q_5$};

% --------------------------------------------------
% Barramento positivo de alimentação
% --------------------------------------------------

\coordinate (VCC1) at (3.5,8.2);
\coordinate (VCC2) at (6.5,8.2);
\coordinate (VCC3) at (9.5,8.2);
\coordinate (VCC4) at (13.0,8.2);

\draw (VCC1) -- (VCC4);

\draw (VCC4)
    -- ++(0,0.55)
    node[vcc] {$+V_{CC}=5\,\mathrm{V}$};

\node[circ] at (VCC2) {};
\node[circ] at (VCC3) {};
\node[circ] at (VCC4) {};

% --------------------------------------------------
% Entradas a, b e c
% --------------------------------------------------

\coordinate (INa) at (-1.0,4.0 |- Q1.E3);
\coordinate (INb) at ($(INa)+(0,-0.6)$);
\coordinate (INc) at ($(INa)+(0,-1.2)$);

% Entrada a
\draw (INa)
    node[ocirc] {}
    node[left] {$a$}
    -- (Q1.E3);

% Entrada b
\draw (Q1.E2)
    -- (Q1.E2 |- INb)
    -- (INb)
    node[ocirc] {}
    node[left] {$b$};

% Entrada c
\draw (Q1.E1)
    -- (Q1.E1 |- INc)
    -- (INc)
    node[ocirc] {}
    node[left] {$c$};

% Tensões nas entradas: mesma coordenada horizontal
\coordinate (VINa) at (0.35,4.0 |- INa);
\coordinate (VINb) at (0.35,4.0 |- INb);
\coordinate (VINc) at (0.35,4.0 |- INc);

\node[above,font=\scriptsize,inner sep=1pt]
    at (VINa) {$5\,\mathrm{V};\ 0{,}3\,\mathrm{V}$};

\node[above,font=\scriptsize,inner sep=1pt]
    at (VINb) {$5\,\mathrm{V};\ 0{,}3\,\mathrm{V}$};

\node[above,font=\scriptsize,inner sep=1pt]
    at (VINc) {$5\,\mathrm{V};\ 0{,}3\,\mathrm{V}$};

% --------------------------------------------------
% R1: polarização da base de Q1
% --------------------------------------------------

\coordinate (R1top) at (Q1.B |- VCC1);

\draw (Q1.B)
    to[R,l=$R_1$] (R1top);

\draw (R1top) -- (VCC1);

% --------------------------------------------------
% Ponto A e suas tensões
% --------------------------------------------------

\coordinate (Aref) at ($(Q1.B)+(0,0.65)$);

\node[left] at (Aref) {$A$};

\node[
    right,
    font=\scriptsize,
    align=center,
    inner sep=1pt
] at ($(Aref)+(0.25,0)$)
    {$\begin{array}{c}
        2{,}0\,\mathrm{V}\\[2pt]
        1{,}0\,\mathrm{V}
    \end{array}$};

% --------------------------------------------------
% Ponto B: coletor de Q1 à base de Q2
% --------------------------------------------------

\draw (Q1.C) -- (Q2.B);

\coordinate (B) at ($(Q1.C)!0.78!(Q2.B)$);

\node[above] at (B) {$B$};

\node[below,font=\scriptsize,yshift=-3pt]
    at (B)
    {$\begin{array}{c}
        1{,}4\,\mathrm{V}\\
        0{,}4\,\mathrm{V}
    \end{array}$};

% --------------------------------------------------
% R2 e ponto D
% --------------------------------------------------

\coordinate (D) at (6.5,5.7);

\draw (D)
    to[R,l=$R_2$] (D |- VCC2);

\draw (Q2.C) |- (D);

\node[circ] at (D) {};

\coordinate (Dlabel) at ($(D)+(0.45,0.03)$);

\node[anchor=south] at (Dlabel) {$D$};

\node[
    anchor=north,
    font=\scriptsize,
    align=center
] at ($(Dlabel)+(0,-0.13)$)
    {$\begin{array}{c}
        1{,}0\,\mathrm{V}\\
        4{,}6\,\mathrm{V}
    \end{array}$};

% --------------------------------------------------
% Q3
% --------------------------------------------------

\draw (D) -- (Q3.B);

\draw (Q3.C) -- (Q3.C |- VCC3);

% --------------------------------------------------
% Ponto C e resistor R3
% --------------------------------------------------

\coordinate (C) at (6.5,2.5);

\draw (Q2.E) -- (C);

\node[circ] at (C) {};
\node[above left] at (C) {$C$};

\draw (C)
    to[R,l=$R_3$] ++(0,-2.0)
    node[ground] {};

% --------------------------------------------------
% Ponto E: emissor de Q3 e base de Q4
% --------------------------------------------------

\coordinate (E) at (9.5,4.6);

\draw (Q3.E) -- (E);
\draw (E) -- (Q4.B);

\node[circ] at (E) {};

\coordinate (Elabel) at ($(E)+(0.45,0.03)$);

\node[anchor=south] at (Elabel) {$E$};

\node[
    anchor=north,
    font=\scriptsize,
    align=center
] at ($(Elabel)+(0,-0.13)$)
    {$\begin{array}{c}
        0{,}4\,\mathrm{V}\\
        4{,}2\,\mathrm{V}
    \end{array}$};

% R4
\draw (E)
    -- ++(0,-2.1)
    to[R,l=$R_4$] ++(0,-2.0)
    node[ground] {};

% --------------------------------------------------
% Ponto C conectado à base de Q5
% --------------------------------------------------

\coordinate (C5) at (11.2,2.5);

% Cruzamento sem conexão com R4
\draw (C)
    -- ($(E |- C)+(-0.18,0)$);

\draw
    ($(E |- C)+(-0.18,0)$)
    arc[start angle=180,end angle=0,radius=0.18];

\draw
    ($(E |- C)+(0.18,0)$)
    -- (C5)
    |- (Q5.B);

% Tensão na base de Q5
\node[below left,font=\scriptsize,xshift=-2pt]
    at (Q5.B) {$0{,}7\,\mathrm{V}$};

% --------------------------------------------------
% R5: coletor de Q4 ao barramento positivo
% --------------------------------------------------

\draw (Q4.C)
    to[R,l=$R_5$] (Q4.C |- VCC4);

% --------------------------------------------------
% Estágio de saída Q4 e Q5
% --------------------------------------------------

\coordinate (F) at (13.0,3.0);

\draw (Q4.E) -- (F);
\draw (Q5.C) -- (F);

\node[circ] at (F) {};

\coordinate (Flabel) at ($(F)+(0.45,0.03)$);

\node[anchor=south] at (Flabel) {$F$};

\node[
    anchor=north,
    font=\scriptsize,
    align=center
] at ($(Flabel)+(0,-0.13)$)
    {$\begin{array}{c}
        0{,}3\,\mathrm{V}\\
        3{,}6\,\mathrm{V}
    \end{array}$};

% Emissor de Q5 aterrado
\draw (Q5.E)
    -- (Q5.E |- 6.5,0.5)
    node[ground] {};

% Saída S
\draw (F)
    -- ++(2.5,0)
    node[ocirc] {}
    node[right] {$S$};

\end{scope}

% ==========================================
% Bloco funcional NAND de três entradas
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
    logic gate inputs=nnn,
    minimum width=1.8cm,
    minimum height=1.5cm,
    inner sep=5pt
] (gNAND) at (19.5,5.0) {};

% Coordenada comum dos terminais de entrada
\coordinate (nand-left) at
    ($(gNAND.west)+(-1.2,0)$);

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

% Entrada c
\draw (nand-left |- gNAND.input 3)
    -- (gNAND.input 3);

\node[terminal]
    at (nand-left |- gNAND.input 3) {};

\node[anchor=east,signal]
    at (nand-left |- gNAND.input 3) {$c$};

% Saída S
\draw (gNAND.output)
    -- ++(1.2,0)
    coordinate (nand-out);

\node[terminal] at (nand-out) {};

\node[anchor=west,signal]
    at (nand-out) {$S$};

\end{scope}

\end{circuitikz}
```

:::

## 13.15. Lógica por acoplamento de emissor (ECL) e seguidores de emissor {#sec-logic-families-ecl-expanded}

A família **ECL** (_emitter-coupled logic_) utiliza pares diferenciais
bipolares e fontes ou resistores de corrente para dirigir a corrente entre
ramos de acordo com a relação entre uma entrada e uma tensão de referência. Ao
evitar a saturação profunda dos transistores de comutação e empregar excursões
de tensão relativamente pequenas, reduz determinados atrasos associados ao
armazenamento de carga e à amplitude das transições.

A {@ref dtl-emitter-coupled} apresenta uma realização histórica do princípio.
Em uma análise simplificada de um par diferencial, a corrente de cauda se
distribui entre os transistores em função da diferença de tensão entre suas
bases. No limite ideal de comutação, a corrente é desviada predominantemente
para um ramo ou para o outro, alterando as quedas nos resistores de coletor. A
polarização de referência, as resistências e a carga determinam as tensões de
saída; portanto, o circuito não deve ser tratado como uma porta de níveis CMOS
ou TTL.

Uma consequência importante é o consumo quase contínuo de corrente em muitas
arquiteturas ECL, mesmo sem atividade lógica. Esse custo energético pode ser
compensado por requisitos específicos de velocidade e previsibilidade temporal.
ECL permanece relevante em aplicações especializadas de alta velocidade e em
circuitos de comunicação, embora a lógica CMOS domine a maior parte dos
sistemas digitais de propósito geral.

A {@ref fig-sfl-sender-follower} representa uma topologia histórica de **lógica
com seguidores de emissor**, associada à utilização de estágios de _buffer_ com
ganho de tensão próximo da unidade, mas capacidade de acionamento de carga. Um
seguidor de emissor não deve ser confundido com uma porta inversora: a saída
acompanha a entrada com deslocamento aproximado de uma queda base–emissor,
dependendo da corrente e da carga. A designação histórica SFL deve ser
apresentada como denominação contextual, não como família de compatibilidade
universalmente padronizada na eletrônica contemporânea.

<!-- prettier-ignore -->
::: figure Circuito integrado lógico utilizando lógica por acoplamento de emissor {#dtl-emitter-coupled}

```circuitikz
\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt
]

\usetikzlibrary{circuits.logic.US}

% --------------------------------------------------
% Transistores NPN
% --------------------------------------------------

% Transistores de entrada
\node[npn] (Q1) at (3.0,4.0) {};
\node[npn] (Q2) at (5.5,4.0) {};
\node[npn] (Q3) at (8.0,4.0) {};

% Transistor de referência espelhado
\node[npn,xscale=-1] (Q4) at (9.6,4.0) {};

% Seguidores de emissor
\node[npn] (Q5) at (12.8,4.7) {};
\node[npn] (Q6) at (15.8,5.8) {};

% --------------------------------------------------
% Identificação dos transistores
% --------------------------------------------------

\node[below left,xshift=-2pt,yshift=9pt]
    at (Q1.E) {$Q_1$};

\node[below left,xshift=-2pt,yshift=9pt]
    at (Q2.E) {$Q_2$};

\node[below left,xshift=-2pt,yshift=9pt]
    at (Q3.E) {$Q_3$};

% Demais rótulos
\node[left] at (Q4) {$Q_4$};
\node[right] at (Q5) {$Q_5$};
\node[right] at (Q6) {$Q_6$};

% --------------------------------------------------
% Barramento positivo de alimentação
% --------------------------------------------------

\coordinate (VCC2) at (5.5,8.0);
\coordinate (VCC4) at (9.6,8.0);
\coordinate (VCC5) at (12.8,8.0);
\coordinate (VCC6) at (15.8,8.0);

\draw (VCC2) -- (VCC6);

\draw (VCC6)
    -- ++(0,0.6)
    node[vcc] {$+V_{CC}=5\,\mathrm{V}$};

% Junções no barramento
\node[circ] at (VCC4) {};
\node[circ] at (VCC5) {};
\node[circ] at (VCC6) {};

% --------------------------------------------------
% Entradas a, b e c
% --------------------------------------------------

\draw (Q1.B)
    -- ++(-1.0,0)
    node[ocirc] {}
    node[left] {$a$};

\draw (Q2.B)
    -- ++(-1.0,0)
    node[ocirc] {}
    node[left] {$b$};

\draw (Q3.B)
    -- ++(-1.0,0)
    node[ocirc] {}
    node[left] {$c$};

% --------------------------------------------------
% Barramento comum dos coletores Q1, Q2 e Q3
% --------------------------------------------------

\coordinate (B1) at (Q1.C |- 3.0,5.8);
\coordinate (B2) at (Q2.C |- B1);
\coordinate (B3) at (Q3.C |- B1);

\draw (Q1.C) -- (B1);
\draw (Q2.C) -- (B2);
\draw (Q3.C) -- (B3);

\draw (B1) -- (B3);

% Ponto B
\coordinate (B) at (5.5,5.8);

\node[circ] at (B) {};
\node[below right] at (B) {$B$};

% --------------------------------------------------
% R2: alimentação do barramento B
% --------------------------------------------------

\draw (B)
    to[R,l=$R_2$] (B |- VCC2);

% --------------------------------------------------
% Barramento comum dos emissores
% --------------------------------------------------

\coordinate (A1) at (Q1.E |- 3.0,2.6);
\coordinate (A2) at (Q2.E |- A1);
\coordinate (A3) at (Q3.E |- A1);
\coordinate (A4) at (Q4.E |- A1);

\draw (Q1.E) -- (A1);
\draw (Q2.E) -- (A2);
\draw (Q3.E) -- (A3);
\draw (Q4.E) -- (A4);

\draw (A1) -- (A4);

% --------------------------------------------------
% Ponto A: alinhado verticalmente ao coletor de Q2
% --------------------------------------------------

\coordinate (A) at (Q2.C |- A1);

\node[circ] at (A) {};
\node[above right] at (A) {$A$};

% Junção do emissor de Q3
\node[circ] at (A3) {};

% --------------------------------------------------
% R3: resistor comum dos emissores
% --------------------------------------------------

\draw (A)
    to[R,l=$R_3$] ++(0,-2.0)
    node[ground] {};

% --------------------------------------------------
% Base de Q4: tensão de referência Vbb
% --------------------------------------------------

\coordinate (VBB) at ($(Q4.B)+(1.0,0)$);

\draw (Q4.B)
    -- (VBB)
    node[ocirc] {};

\node[
    below,
    xshift=-5pt,
    yshift=-5pt
] at (VBB) {$V_{bb}=4{,}1\,\mathrm{V}$};

% --------------------------------------------------
% R4 e ponto C
% --------------------------------------------------

\coordinate (C) at (9.6,5.8);

\draw (Q4.C) -- (C);

\draw (C)
    to[R,l=$R_4$] (C |- VCC4);

\node[circ] at (C) {};
\node[below right] at (C) {$C$};

% --------------------------------------------------
% Base de Q5: conexão ao coletor de Q3
% --------------------------------------------------

\coordinate (X) at (C |- Q5.B);
\coordinate (B5) at (Q3.C |- Q5.B);

\def\bridgeRadius{0.18}

% Trecho à direita do cruzamento
\draw (Q5.B)
    -- ($(X)+(\bridgeRadius,0)$);

% Semicírculo indicando cruzamento sem conexão
\draw
    ($(X)+(\bridgeRadius,0)$)
    arc[
        start angle=0,
        end angle=180,
        radius=\bridgeRadius
    ];

% Trecho à esquerda do cruzamento
\draw
    ($(X)+(-\bridgeRadius,0)$)
    -- (B5);

% Junção no coletor de Q3
\node[circ] at (B5) {};

% --------------------------------------------------
% Ponto C conectado à base de Q6
% Cruzamento sem conexão com o coletor de Q5
% --------------------------------------------------

\def\jumpRadius{0.18}

\coordinate (CrossT5) at (Q5.C |- C);

\draw (C)
    -- ($(CrossT5)+(-\jumpRadius,0)$);

\draw
    ($(CrossT5)+(-\jumpRadius,0)$)
    arc[
        start angle=180,
        end angle=0,
        radius=\jumpRadius
    ];

\draw
    ($(CrossT5)+(\jumpRadius,0)$)
    -- (Q6.B);

% --------------------------------------------------
% Coletores de Q5 e Q6
% --------------------------------------------------

\draw (Q5.C) -- (Q5.C |- VCC5);
\draw (Q6.C) -- (Q6.C |- VCC6);

% --------------------------------------------------
% Saída S1: emissor de Q5
% --------------------------------------------------

\coordinate (S1) at (12.8,3.0);

\draw (Q5.E) -- (S1);

\draw (S1)
    -- ++(1.2,0)
    node[ocirc] {}
    node[right] {$S_1$};

\node[circ] at (S1) {};

% Resistor R1
\draw (S1)
    to[R,l=$R_1$] ++(0,-2.4)
    node[ground] {};

% --------------------------------------------------
% Saída S2: emissor de Q6
% --------------------------------------------------

\coordinate (S2) at (15.8,3.0);

\draw (Q6.E) -- (S2);

\draw (S2)
    -- ++(1.2,0)
    node[ocirc] {}
    node[right] {$S_2$};

\node[circ] at (S2) {};

% Resistor R5
\draw (S2)
    to[R,l=$R_5$] ++(0,-2.4)
    node[ground] {};

% ==================================================
% REPRESENTAÇÕES LÓGICAS
% ==================================================

% Coordenada horizontal comum aos terminais
% de entrada das portas NOR e OR.
\def\logicInputX{18.7}

% --------------------------------------------------
% Porta NOR de três entradas — saída S1
% --------------------------------------------------

\node[
    nor gate US,
    draw,
    logic gate inputs=nnn,
    minimum width=1.5cm
] (NOR) at (20.0,5.0) {};

% Entradas a, b e c
\foreach \i/\nome in {1/a,2/b,3/c} {
    \draw (NOR.input \i)
        -- (\logicInputX,0 |- NOR.input \i)
        node[ocirc] {}
        node[left] {$\nome$};
}

% Saída S1
\draw (NOR.output)
    -- ++(0.85,0)
    node[ocirc] {}
    node[right] {$S_1$};

% --------------------------------------------------
% Porta OR de três entradas — saída S2
% --------------------------------------------------

\node[
    or gate US,
    draw,
    logic gate inputs=nnn,
    minimum width=1.5cm
] (OR) at (20.0,2.7) {};

% Entradas a, b e c
\foreach \i/\nome in {1/a,2/b,3/c} {
    \draw (OR.input \i)
        -- (\logicInputX,0 |- OR.input \i)
        node[ocirc] {}
        node[left] {$\nome$};
}

% Saída S2
\draw (OR.output)
    -- ++(0.85,0)
    node[ocirc] {}
    node[right] {$S_2$};

\end{circuitikz}
```

:::

<!-- prettier-ignore -->
::: figure Lógica de seguidores de emissor {#fig-sfl-sender-follower}

```circuitikz
\begin{circuitikz}[
    scale=1.5,
    transform shape,
    line width=0.7pt
]

% --------------------------------------------------
% Transistores NPN
% --------------------------------------------------

% Transistores de entrada
\node[npn] (Q1) at (3.0,4.0) {};
\node[npn] (Q2) at (5.5,4.0) {};
\node[npn] (Q3) at (8.0,4.0) {};

% Transistor de referência espelhado horizontalmente
\node[npn,xscale=-1] (Q4) at (10.5,4.0) {};

% Seguidor de emissor deslocado para cima
\node[npn] (Q5) at (14.0,5.3) {};

% --------------------------------------------------
% Identificação dos transistores
% --------------------------------------------------

\node[below left,xshift=-2pt,yshift=9pt]
    at (Q1.E) {$Q_1$};

\node[below left,xshift=-2pt,yshift=9pt]
    at (Q2.E) {$Q_2$};

\node[below left,xshift=-2pt,yshift=9pt]
    at (Q3.E) {$Q_3$};

\node[left] at (Q4) {$Q_4$};
\node[right] at (Q5) {$Q_5$};

% --------------------------------------------------
% Barramento positivo de alimentação
% --------------------------------------------------

\coordinate (VCC1) at (3.0,7.0);
\coordinate (VCC2) at (5.5,7.0);
\coordinate (VCC3) at (8.0,7.0);
\coordinate (VCC4) at (10.5,7.0);
\coordinate (VCC5) at (14.0,7.0);

\draw (VCC1) -- (VCC5);

\draw (VCC5)
    -- ++(0,0.6)
    node[vcc] {$+V_{CC}$};

% Junções no barramento
\node[circ] at (VCC2) {};
\node[circ] at (VCC3) {};
\node[circ] at (VCC4) {};
\node[circ] at (VCC5) {};

% --------------------------------------------------
% Entradas a, b e c
% --------------------------------------------------

\draw (Q1.B)
    -- ++(-0.9,0)
    node[ocirc] {}
    node[left] {$a$};

\draw (Q2.B)
    -- ++(-0.9,0)
    node[ocirc] {}
    node[left] {$b$};

\draw (Q3.B)
    -- ++(-0.9,0)
    node[ocirc] {}
    node[left] {$c$};

% --------------------------------------------------
% Coletores dos transistores de entrada
% --------------------------------------------------

\draw (Q1.C) -- (Q1.C |- VCC1);
\draw (Q2.C) -- (Q2.C |- VCC2);
\draw (Q3.C) -- (Q3.C |- VCC3);

% --------------------------------------------------
% Barramento comum dos emissores
% --------------------------------------------------

\coordinate (A1) at (Q1.E |- 3.0,2.5);
\coordinate (A2) at (Q2.E |- A1);
\coordinate (A3) at (Q3.E |- A1);
\coordinate (A4) at (Q4.E |- A1);

\draw (Q1.E) -- (A1);
\draw (Q2.E) -- (A2);
\draw (Q3.E) -- (A3);
\draw (Q4.E) -- (A4);

\draw (A1) -- (A4);

% Junções dos emissores
\node[circ] at (A2) {};
\node[circ] at (A3) {};

% --------------------------------------------------
% R1: resistor comum dos emissores
% --------------------------------------------------

\draw (A2)
    to[R,l=$R_1$] ++(0,-2.0)
    node[ground] {};

% --------------------------------------------------
% Base de Q4: tensão de referência Vbb
% Terminal e rótulo à direita
% --------------------------------------------------

\draw (Q4.B)
    -- ++(1.0,0)
    node[ocirc] {}
    node[right] {$V_{bb}$};

% --------------------------------------------------
% Coletor de Q4 e resistor R3
% --------------------------------------------------

\coordinate (C4) at (Q4.C |- 10.5,5.3);

\draw (Q4.C) -- (C4);

\draw (C4)
    to[R,l=$R_3$] (C4 |- VCC4);

\node[circ] at (C4) {};

% --------------------------------------------------
% Base de Q5 conectada ao coletor de Q4
% Conexão horizontal
% --------------------------------------------------

\draw (C4) -- (Q5.B);

% --------------------------------------------------
% Coletor de Q5 conectado ao barramento VCC
% --------------------------------------------------

\draw (Q5.C) -- (Q5.C |- VCC5);

% --------------------------------------------------
% Saída S: emissor de Q5
% --------------------------------------------------

\coordinate (S) at (14.0,2.5);

\draw (Q5.E) -- (S);

\draw (S)
    -- ++(1.5,0)
    node[ocirc] {}
    node[right] {$S$};

\node[circ] at (S) {};

% --------------------------------------------------
% R2: resistor de carga do seguidor de emissor
% --------------------------------------------------

\draw (S)
    to[R,l=$R_2$] ++(0,-2.0)
    node[ground] {};

\end{circuitikz}
```

:::

## 13.16. Perspectiva tecnológica: da integração bipolar ao CMOS contemporâneo {#sec-logic-families-historical-modern}

As descrições de 1976 frequentemente tratavam a integração CMOS como uma
promessa tecnológica e comparavam famílias usando velocidades, densidades e
potências características daquele período. Hoje, CMOS é a base predominante de
processadores, memórias e circuitos digitais de grande escala, enquanto TTL,
DTL e determinadas variantes bipolares são essenciais para compreender a
evolução das portas lógicas e continuam presentes em componentes específicos.

A evolução tecnológica não implica que “CMOS” determine, isoladamente, tensão
de alimentação ou compatibilidade de interface. Famílias comerciais como 4000,
74HC, 74HCT, 74AC, 74LVC e outras possuem faixas e limiares próprios; por
exemplo, uma entrada com limiar compatível com TTL pode coexistir com uma
implementação interna CMOS. A seleção correta exige verificar, na folha de
dados, $V_{IH,\min}$, $V_{IL,\max}$, $V_{OH,\min}$, $V_{OL,\max}$, correntes,
proteção de entrada, tolerância a sobretensão, condições de carga e atraso.

A miniaturização introduziu problemas que não ocupavam o mesmo lugar na análise
clássica: fuga sub-limiar, corrente de tunelamento em dielétricos,
variabilidade estatística, interconexões resistivas, efeitos térmicos e
limitações de densidade de potência. Assim, a comparação moderna deve abranger
não só velocidade e potência estática, mas também potência dinâmica, energia
por operação, confiabilidade e custo de integração.

## Síntese do capítulo {#sec-logic-families-summary}

As famílias lógicas transformam funções booleanas em interfaces elétricas
concretas. TTL e ECL exemplificam diferentes estratégias bipolares; NMOS e
pseudo-NMOS utilizam redes de transistores de canal n com cargas de elevação;
CMOS combina redes complementares para reduzir a dissipação estática ideal; e
BiCMOS integra características de tecnologias bipolares e MOS.

A compatibilidade entre circuitos não decorre de nomes de famílias ou da
igualdade de suas funções lógicas. Ela deve ser demonstrada por níveis
garantidos, correntes, cargas, atrasos e limites de operação. Saídas de três
estados e de coletor/dreno aberto ampliam as possibilidades de interligação,
mas exigem regras próprias de habilitação e dimensionamento. Esses conceitos
fundamentam o estudo de integridade de sinais e implementação física no
Capítulo 14.

## Exercícios propostos {#sec-logic-families-exercises}

1. Explique a diferença entre limite absoluto máximo e condição recomendada de
   operação de um circuito integrado.
2. Calcule $NM_L$ e $NM_H$ para $V_{OL,\max}=0{,}3\,\mathrm{V}$,
   $V_{IL,\max}=0{,}8\,\mathrm{V}$, $V_{IH,\min}=2{,}0\,\mathrm{V}$ e
   $V_{OH,\min}=2{,}7\,\mathrm{V}$.
3. Uma saída suporta $I_{OL}=12\,\mathrm{mA}$ e $|I_{OH}|=3\,\mathrm{mA}$. Cada
   entrada exige $|I_{IL}|=0{,}6\,\mathrm{mA}$ e $I_{IH}=0{,}15\,\mathrm{mA}$.
   Determine o fan-out estático estimado.
4. Por que a redução do armazenamento de carga pode melhorar a velocidade de
   uma porta TTL Schottky?
5. Compare o consumo estático ideal de um inversor CMOS complementar e de um
   inversor pseudo-NMOS quando a saída está baixa.
6. Descreva as redes de elevação e redução de uma porta NAND CMOS de duas
   entradas.
7. Qual é a função da condição de alta impedância em um barramento
   compartilhado? O que ocorre se duas saídas push-pull habilitadas impuserem
   níveis opostos?
8. Calcule o tempo de subida aproximado de uma saída de dreno aberto com
   $R_P=4{,}7\,\mathrm{k}\Omega$ e $C_L=100\,\mathrm{pF}$.
9. Verifique se uma saída com $V_{OH,\min}=2{,}6\,\mathrm{V}$ atende a uma
   entrada com $V_{IH,\min}=3{,}0\,\mathrm{V}$ e explique o resultado.
10. Estime $P_{\mathrm{din}}$ para $\alpha=0{,}1$, $C_L=20\,\mathrm{pF}$,
    $V_{DD}=5\,\mathrm{V}$ e $f=10\,\mathrm{MHz}$.

## Respostas e soluções selecionadas {#sec-logic-families-solutions}

1. Limites absolutos máximos definem condições que não devem ser excedidas; a
   operação funcional é especificada na faixa recomendada.
2. $NM_L=0{,}5\,\mathrm{V}$ e $NM_H=0{,}7\,\mathrm{V}$.
3. $FO_L=12/0{,}6=20$ e $FO_H=3/0{,}15=20$; portanto, $FO_{\mathrm{est}}=20$,
   sujeito à análise dinâmica.
4. A menor carga armazenada reduz o tempo necessário para desligar dispositivos
   anteriormente saturados.
5. No CMOS complementar ideal, um dos transistores está desligado em regime
   estável; no pseudo-NMOS, PMOS e NMOS podem conduzir simultaneamente,
   dissipando potência.
6. Dois PMOS em paralelo e dois NMOS em série.
7. A alta impedância permite compartilhar um condutor sem que a saída
   desabilitada imponha um nível. Saídas opostas simultaneamente habilitadas
   podem causar contenção e corrente excessiva.
8. $t_r\approx2{,}2(4{,}7\times10^3)(100\times10^{-12})\approx1{,}03\,\mu\mathrm{s}$.
9. Não. O nível alto mínimo garantido é inferior ao limiar alto mínimo exigido
   pelo receptor.
10. $P_{\mathrm{din}}=0{,}1\cdot20\,\mathrm{pF}\cdot(5\,\mathrm{V})^2\cdot10\,\mathrm{MHz}=0{,}5\,\mathrm{mW}$.

## Referências bibliográficas {#sec-logic-families-references}

1. WAKERLY, John F. **Digital Design: Principles and Practices**. 4. ed.
   Pearson, 2005.
2. RABAEY, Jan M.; CHANDRAKASAN, Anantha; NIKOLIĆ, Borivoje. **Digital
   Integrated Circuits: A Design Perspective**. 2. ed. Prentice Hall, 2003.
3. HARRIS, David Money; HARRIS, Sarah L. **Digital Design and Computer
   Architecture**. 2. ed. Morgan Kaufmann, 2012.
4. SEDRA, Adel S.; SMITH, Kenneth C. **Microelectronic Circuits**. 7. ed.
   Oxford University Press, 2014.
5. TEXAS INSTRUMENTS. **Logic Guide** e folhas de dados das famílias lógicas.
   Documentação técnica do fabricante.
6. NEXPERIA. **Logic handbook** e folhas de dados de circuitos lógicos.
   Documentação técnica do fabricante.

---

[Voltar ao sumário](../pt/README.md) ·
[Capítulo 12 — Dispositivos semicondutores e chaveamento digital](semiconductor-devices-and-digital-switching.md)
·
[Capítulo 14 — Integridade de sinais e implementação física](signal-integrity-and-physical-implementation.md)
