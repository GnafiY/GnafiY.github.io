---
layout: blog
title: 复变函数与积分变换自学笔记（三）：Fourier 变换
date: 2022-10-09 09:31:03
categories:
  - 数学
plugins:
  - indent
  - mathjax
---

复变函数与积分变换系列（三）：涵盖周期函数的 Fourier 级数与非周期函数的 Fourier 变换。

<!-- more -->

> [系列目录](/2022/10/09/复变函数与积分变换自学笔记/) · [上一篇：幂级数、留数与共形映射](/2022/10/09/复变函数与积分变换自学笔记-二-幂级数、留数与共形映射/) · [下一篇：Laplace 变换与常用结论](/2022/10/09/复变函数与积分变换自学笔记-四-Laplace变换与常用结论/)

## Fourier 变换

### 周期函数的 Fourier 级数

#### 三角函数系的正交性

不妨记：

$$S_{\omega_0}=\{1, \sin \omega_0 t, \cdots, \sin n \omega_0 t,\cdots, \cos \omega_0 t , \cdots, \cos n \omega_0 t, \cdots\},n\in \text{N}$$

那么$\forall f(t), g(t) \in S_{\omega_0}, f(t) \neq g(t) \Leftrightarrow \displaystyle \int_{t_0}^{t_0+T}f(t)g(t)dt=0$，其中$T = \displaystyle\frac{2\pi}{\omega_0}$，这一性质被称为**三角函数系的正交性**，这一性质在求解 Fourier 级数被使用。

#### Fourier 级数的三角形式

记$f_{T}(t)$是以$T$为周期的函数，若函数在$[\displaystyle -\frac{T}{2},\frac{T}{2}]$满足 Dirichlet 条件：

- 连续或只有有限个第一类间断点；
- 只有有限个极值点，

令$\omega_0 = \displaystyle \frac{2\pi}{T}$（称为基频），则在$f_T(t)$的**连续点**处，有；

$$f_{T}(t)=\displaystyle \frac{a_0}{2}+\sum_{n=1}^{\infty}(a_n \cos n\omega_0 t+b_n \sin n \omega_0 t)$$
在间断点处，上式左端为$\displaystyle \frac{1}{2}[f_T(t+0)+f_T(t-0)]$，这就是 **Fourier 级数的三角形式**，式中的各项系数可由如下公式求出：

$$a_n=\displaystyle \frac{2}{T} \int_{-\frac{T}{2}}^{\frac{T}{2}}f_T(t) \cos n\omega_0 tdt,n=0,1,2,\cdots$$
$$b_n=\displaystyle\frac{2}{T} \int_{-\frac{T}{2}}^{\frac{T}{2}}f_T(t) \sin n\omega_0 tdt,n=1,2,\cdots$$
注意$b_{-n}=-b_n$，这一点会在求解傅里叶级数的复指数形式中出现。

事实上，还可以对 Fourier 级数的三角形式进行改写：

$$A_0 = \displaystyle \frac{a_0}{2},$A_n = \sqrt{a_n^2 + b_n^2},\cos \theta_n = \frac{a_n}{A_n}, \sin \theta = \frac{-b_n}{A_n}$$
$$\Rightarrow f_T(t) = A_0 + \sum_{n = 1}^{\infty}A_n\cos(n \omega_0 t + \theta_n)$$
其中，振幅$A_n$反映了在信号$f_T(t)$中频率为$n\omega_0$的简谐波所占有的份额，相位$\theta_n$反映了信号$f_T(t)$中频率为$n\omega_0$的简谐波沿着时间轴移动的大小，这两个指标完全定量地刻画了信号的频率特征。这说明了周期信号重要的两个特点：

- 周期信号可以分解为一些列固定频率的简谐波之和，这些简谐波的角频率分别为基频$\omega_0$的倍数；
- 任何一个周期为$T$的周期信号$f_T(t)$并不包含所有的频率成分，其频率是以基频$\omega_0$为间隔离散地取值的。


#### Fourier 级数的指数形式

利用复指数的性质可知：

$$\forall \theta \in \text{R}, e^{j\theta}=\cos\theta + j\sin\theta \Rightarrow \sin \theta =\displaystyle \frac{e^{j\theta}-e^{-j\theta}}{2j},\cos \theta = \displaystyle \frac{e^{j\theta}+e^{-j\theta}}{2}$$

对 Fourire 级数的三角形式中使用欧拉公式可得：

$$f_{T}(t)=\frac{a_0}{2}+\sum_{n=1}^{\infty}(\frac{a_n-jb_n}{2}e^{jn\omega_0 t} + \frac{a_n+jb_n}{2}e^{-jn \omega_0 t})$$

若令$c_0=\displaystyle\frac{a_0}{2}=\frac{1}{T}\int_{-\frac{T}{2}}^{\frac{T}{2}}f_{T}(t)dt$及$c_n\displaystyle=\frac{a_n-jb_n}{2}=\frac{1}{T}\int_{-\frac{T}{2}}^{\frac{T}{2}}f_{T}(t)e^{-jn \omega t}dt$，可得到傅里叶级数得**复指数形式**：

$$f_{T}(t)=\sum_{n=-\infty}^{+\infty}c_ne^{jn\omega_0 t}$$

对于 Fourier 级数的指数形式有三点说明：

- 对于给定的函数，其 Fourier 级数的展开式是唯一的；
- 在计算展开系数$c_n$时，可以在任意一个长度为$T$的区间上计算其中的积分；
- 利用**解析延拓**，可以将结论运用在只定义在某个有限区间上的函数，换言之，**定义在有限区间上的函数，同样可以展开为 Fourier 级数**。

类似三角形式，复指数形式也可以考虑其几何意义，不难得出$|c_n|$是振幅、$\text{arg}c_n$是相位的结论。

#### Fourier 级数的物理含义

对于复指数形式的级数而言，称$|c_n|$为振幅谱，$\text{arg}c_n$为**相位谱**，称$c_n$为**频谱**。**频谱图**将$|c_n|$、$\text{arg}c_n$与角频率$n\omega_0$的关系画成图形。

<img src = "/static/images/频谱图示例.png"/>

### 非周期函数的 Fourier 变换

#### Fourier 积分公式与 Fourier 变换的定义

借助 Fourier 级数的展开，人们能够利用频谱分析的手段对周期信号进行分析，然而频谱分析的手段对实际问题中存在着的大量的非周期函数却是无效的。因此引入 **Fourier 积分**，考虑对非周期函数进行频谱分析。设$f(t)$满足如下条件：

- 在$(-\infty, +\infty)$上的任何一个有限区间都满足 Dirichlet 条件；
- 绝对可积，

则在$f(t)$的**连续点**处有：

$$f(t) = \frac{1}{2\pi}\int_{-\infty}^{+\infty}\bigg[\int_{-\infty}^{+\infty} f(t) e^{-j\omega t} dt \bigg]e^{j\omega t}d\omega$$
在间断点处，上式左端为$\displaystyle \frac{1}{2}[f(t+0)+f(t-0)]$，这就是 **Fourier 级数的三角形式**。


以下推导从形式上得到了函数的 Fourier 积分。

$$f_{T}(t)=\displaystyle \sum_{n=-\infty}^{+\infty}c_ne^{j n \omega t}=\frac{1}{T}\sum_{n=-\infty}^{+\infty}e^{jn\omega t}\int_{-\frac{T}{2}}^{\frac{T}{2}}f_{T}(t)e^{-jn\omega t}dt,\omega_n=n\omega_0$$

令$\Delta \omega_n=\omega_{n+1}-\omega_{n}$，那么$\Delta \omega_n=\displaystyle\frac{2\pi}{T}\to0 \Rightarrow T\to +\infty$，记$f(t)=\lim_\limits{T\to+\infty}f_T(t)$，即可得到 Fourier 积分：

$$f(t)=\lim_\limits{\Delta \omega_n \to 0} \displaystyle\frac{1}{2\pi} \sum_{n=-\infty}^{+\infty}e^{j \omega_n t} \Delta \omega_n \int_{-\frac{T}{2}}^{\frac{T}{2}}f(t)e^{-j n \omega t}d t=\frac{1}{2\pi}\int_{-\infty}^{+\infty}\bigg[\int_{-\infty}^{+\infty} f(t) e^{-j\omega t} dt \bigg]e^{j\omega t}d\omega$$

事实上，函数$f(t)$的 Fourier 积分实际上是对函数先后进行了 Fourier 变换和 Fourier 逆变换，即：

$$F(\omega) = \mathcal{F}[f(t)]=\displaystyle \int_{-\infty}^{+\infty}f(t)e^{-j\omega t}dt$$

$$f(t)=\mathcal{F}^{-1}[F(\omega)] = \displaystyle \frac{1}{2\pi} \int_{-\infty}^{+\infty}F(\omega)e^{j\omega t}d \omega$$
其中$F(\omega)$被称为**象函数**，$f(t)$被称为**象原函数**，称$f(t) \leftrightarrow F(\omega)$为 Fourier 变换对。注意上述变换中的广义积分都取 **Cauchy 主值，因此进行相关计算时要利用好 Euler 公式和奇偶性**。

#### Fourier 变换的物理含义

与周期函数的 Fourier 级数的物理意义一样，非周期函数的 Fourier 变换同样刻画了频谱特性，不同之处在于**非周期函数的频谱是连续取值的**。象函数$F(\omega)$反映的是函数$f(t)$中各频率分量的分布密度，它是复值函数，故可以表示为$F(\omega) = |F(\omega)|e^{j \text{arg}F(\omega)}$。称$F(\omega)$为**频谱密度函数**（简称为**连续频谱或者频谱**）；称$|F(\omega)|$为振幅谱；称$\text{arg}F(\omega)$为相位谱。

#### 单位冲激函数

##### 基本概念

在如数学、物理学以及实际工程技术中，一些常用的函数都不能进行 Fourier 变换；并且有很多瞬时物理量无法用通常的函数进行描述，例如质点等等。为此引入**单位冲激函数（也称 Dirac 函数或$\delta$函数）**$\delta(t)$：

- 当$t \neq 0$时，$\delta = 0$；
- $\displaystyle \int_{-\infty}^{+\infty}\delta(t)dt = 1$。

关于 Dirac 函数，应当注意以下两点：

- 该函数并非是经典意义下的函数，因此通常称之为广义函数或者奇异函数；
- 它不能用通常意义下的映射来理解设使用，而总是**通过它的性质来使用它**。

##### 性质

Dirac 函数具有如下性质：

- **筛选性质** 设函数$f(t)$定义在$\text{R}$上的有界函数，且在$t=t_0$处连续，则：
$$\displaystyle\int_{-\infty}^{+\infty}\delta(t-t_0)f(t)dt = f(t_0)$$
- **对称性质** Dirac 函数是偶函数；
- **积分性质** Heaviside 函数被定义为$u(t) = \left\{\begin{matrix}
1, t > 0 \\ 0, t < 0
\end{matrix}\right.$，那么$\displaystyle \int_{-\infty}^t\delta(t)dt = u(t)$，反过来，等式两端对$t$求导有$u'(t) = \delta(t)$。

##### 图形表示

通常用一条**从原点出发的、长度为$1$的有向线段**来表示，有向线段的长度被称为冲激强度。

<img src = "/static/images/冲激函数图示.png" />

##### Dirac 函数的 Fourier 变换

易得 Fourier 变换对$\delta(t) \leftrightarrow 1$，可知单位冲激函数包含所有的频率成分，且它们具有相同的幅度，故称此频谱图为**均匀频谱或白色频谱**。

<img src = "/static/images/Fourier-Transform-of-Dirac-Function.png" />

并且可以得到重要公式：

$$\int_{-\infty}^{+\infty}e^{j\omega t}d\omega = 2\pi \delta(t)$$

在$\delta$函数的 Fourier 变换中，其广义积分是根据$\delta$函数的筛选性质直接给出的，而不是按照通常的积分方式得到的，这样的变换被称为**广义 Fourier 变换**。在使用$\delta$函数时，应当牢记三个性质和一个上述重要公式。

#### Fourier 变换的性质

##### 线性性质

由积分的线性显而易见。

##### 位移性质

设$t_0$和$\omega_0$都是常数，则：

- **时移性质** $\mathcal{F}[f(t\pm t_0)]=e^{\pm j\omega t_0}\mathcal{F}[f(t)]$；
- **频移性质** $\mathcal{F}^{-1}[f(\omega \pm \omega_0)]=f(t)e^{\mp j\omega_0 t}$。

##### 相似性质

设$a$为非零常数，则$\mathcal{F}[f(at)] = \displaystyle\frac{1}{|a|}F(\frac{\omega}{a})$。

##### 微分性质

若$\lim\limits_{|t|\to \infty}f(t)=0$，那么$\mathcal{F}[f'(t)]=j\omega \mathcal{F}[f(t)]=j\omega F(\omega)$。

$$\mathcal{F}[f'(t)]=\displaystyle \int_{-\infty}^{+\infty}f'(t)e^{-j\omega t}dt=\int_{-\infty}^{+\infty}e^{-j\omega t}d[f(t)]=j\omega\int_{-\infty}^{+\infty}f(t)e^{-j\omega t}dt=j\omega\mathcal{F}[f(t)]$$

还可以得到象函数导数的表达式，下式经常用于求解$\mathcal{F}[tf(t)]$。

$$\displaystyle \frac{d}{d \omega}F(\omega)=\frac{d}{d\omega}\int_{-\infty}^{+\infty}f(t)e^{-j\omega t}dt=-j\int_{-\infty}^{+\infty}tf(t)e^{-j\omega t}dt=-j \mathcal{F}[tf(t)]$$
以下是两个常用结论。

$$\mathcal{F}[f^{(n)}(t)]=(j\omega)^n\mathcal{F}[f(t)]$$

$$\displaystyle \frac{d^n}{d\omega^n}F(\omega)=(-j)^n\mathcal{F}[t^nf(t)] \Leftrightarrow \mathcal{F}[t^nf(t)]=j^n\frac{d^n}{d\omega^n}F(\omega)$$

##### 积分性质

若$\displaystyle\lim_\limits{t\to +\infty}\int_{-\infty}^tf(u)du=0$，那么：

$$\mathcal{F}[\displaystyle \int_{-\infty}^t f(u)du]=\frac{1}{j\omega}\mathcal{F}[f(t)]$$

##### Parseval 等式

\***本节中所有上划线均代表复数共轭**。

记$F(\omega)=\mathcal{F}[f(t)]$，那么有：

$$\displaystyle\int_{-\infty}^{+\infty}f^2(t)dt=\frac{1}{2\pi}\int_{-\infty}^{+\infty}|F(\omega)|^2d\omega$$
该性质也被称为**能量积分性质**。

为了证明上式，首先需要证明傅里叶变换的**乘法性质**。记$F_i(\omega)=\mathcal{F}[f_i(t)], i=1,2$，那么：

$$\displaystyle \int_{-\infty}^{+\infty}f_1(t)\overline{f_2(t)}dt=\int_{-\infty}^{+\infty}[\frac{1}{2\pi}\int_{-\infty}^{+\infty}F_1(\omega)e^{j\omega t}d\omega ]\overline{f_2(t)}dt=\frac{1}{2\pi}\int_{-\infty}^{+\infty}F_1(\omega)[\int_{-\infty}^{+\infty}\overline{f_2(t)}e^{j \omega t}dt]d\omega$$

$=\displaystyle \frac{1}{2\pi}\int_{-\infty}^{+\infty}F_{1}(\omega)[\int _{-\infty}^{+\infty}\overline{f_2(t)e^{-j\omega t}} dt]d\omega=\frac{1}{2\pi}\int_{-\infty}^{+\infty}F_1(\omega)\overline{F_2(\omega)}d\omega$
上式就是是傅里叶变换的**乘法性质**。令$f_1(t)=f_2(t)=f(t)$，那么有能量积分：

$$\displaystyle \int_{-\infty}^{+\infty}[f(t)]^2dt=\frac{1}{2\pi}\int_{-\infty}^{+\infty} |F(\omega)|^2 d\omega$$

例如，可以利用能量积分求解$\displaystyle \int_{-\infty}^{+\infty}(\frac{\sin t}{t})^2dt$。

$$\displaystyle \int_{-\infty}^{+\infty}(\frac{\sin t}{t})^2dt=\frac{1}{2\pi}\int_{-\infty}^{+\infty}|\mathcal{F}(\frac{\sin t}{t})|^2dt$$

$$\displaystyle\mathcal{F}(\frac{\sin t}{t})=\int_{-\infty}^{+\infty} \frac{\sin t}{t} e^{-j\omega t} dt=\int_{-\infty}^{+\infty}\frac{\sin t \cos \omega t}{t}dt$$

又 $\displaystyle \int_{-\infty}^{+\infty}\frac{\sin t \cos \omega t}{t}dt=\left\{\begin{aligned}\pi,|\omega|<1\\0,\text{else}\end{aligned}\right.$，因此$\displaystyle \int_{-\infty}^{+\infty}(\frac{\sin t}{t})^2dt=\pi$。

##### 卷积性质

设$\mathcal{F}[f_i(t)] = F_i(\omega), i =1,2$，那么：

- $\mathcal{F}[f_1(t) * f_2(t)] = F_1(\omega) * F_2(\omega)$；
- $\mathcal{F}^{-1}[f_1(t) * f_2(t)] = 2\pi f_1(\omega) * f_2(\omega)$。

下面证明$\mathcal{F}[f_1(t) * f_2(t)] = F_1(\omega) * F_2(\omega)$：

$$\mathcal{F}[f_1(t) * f_2(t)] = \int_{-\infty}^{+\infty}[\int_{-\infty}^{+\infty} f_1(\tau)f_2(t - \tau) d\tau]e^{-j\omega t}dt $$

$$= \int_{-\infty}^{+\infty}[\int_{-\infty}^{+\infty} f_1(\tau)f_2(t - \tau) dt]e^{-j\omega t}d\tau$$

$$= \int_{-\infty}^{+\infty}f_1(\tau)e^{-j\omega \tau}[\int_{-\infty}^{+\infty} f_2(t - \tau) e^{-j\omega(t-\tau)} dt]d\tau = F_1(\omega) * F_2(\omega)$$
另外一个性质同理可证。


#### Fourier 变换的例题

**例1** 求矩形密度函数$f(t) = \left\{\begin{matrix}1, |t| \leq a \\ 0, |t| > a \end{matrix}\right.(a > 0)$的 Fourier 变换以及其 Fourier 积分表达式。

$$F(\omega) = \mathcal{F}[f(t)] = \int_{-a}^{a}e^{-j\omega t}dt = \frac{e^{j\omega a} - e^{-j\omega a}}{j\omega} = \frac{2}{\omega}\sin a \omega =2a \frac{\sin a\omega}{a\omega}$$
振幅谱为$\displaystyle |F(\omega)| = 2a|\frac{\sin a\omega}{a\omega}|$，相位谱为$\text{arg}F(\omega )=\left\{\begin{matrix}\displaystyle 0, \frac{2n\pi}{a} \leq |\omega| \leq \frac{(2n+1)\pi}{a} \\ \pi, \text{else}\end{matrix}\right.$，函数的 Fourier 积分表达式为：

$$f(t) =\mathcal{F}^{-1}[f(\omega)]= \frac{1}{2\pi}\int_{-\infty}^{+\infty}F(\omega)e^{j\omega t}d\omega =\frac{1}{\pi}\int_{-\infty}^{+\infty}\frac{\sin a\omega \cos \omega t}{\omega}d\omega = \left\{\begin{matrix}1,|t|<a \\ \displaystyle \frac{1}{2}, |t| = a \\ 0, |t| > a\end{matrix}\right.$$
在上式中令$t = 0$，可得 Dirichlet 积分的结果：

$$\int_{-\infty}^{+\infty}\frac{\sin ax}{x}dx = \pi(a > 0)$$

**例2** 已知函数$f(t)$的频谱为$F(\omega) = \displaystyle \frac{2}{j\omega}$，求$f(t)$。

$$f(t) = \mathcal{F}^{-1}[F(\omega)] = \frac{1}{2\pi}\int_{-\infty}^{+\infty}F(\omega)e^{j\omega t}d \omega = \frac{1}{\pi}\int_{-\infty}^{+\infty}\frac{\sin \omega t}{\omega}d\omega = \left\{\begin{matrix}
1, t> 0 \\
0, t = 0
\\ -1, t < 0
\end{matrix}\right.$$
由这个例子可得 Fourier 变换对$\text{sgn}t \leftrightarrow \displaystyle\frac{2}{j\omega}$，这也是一个常用的结果，需要记住。

**例3** 已知函数$f(t)$的频谱为$F(\omega) = \left\{\begin{matrix}
1, |\omega| \leq a\\
0, |\omega| > a
\end{matrix}\right.(a>0)$，求$f(t)$。

$$f(t) = \mathcal{F}[F(\omega)] = \frac{1}{2\pi}\int_{-\infty}^{+\infty}F(\omega)e^{j\omega t}d\omega = \frac{\sin  at}{\pi t}$$

**例4** 分别求$f_1(t) =1$与$f_2(t) = t$的 Fourier 变换。

$$F_1(\omega) = \int_{-\infty}^{+\infty}f_1(t)e^{-j\omega t}dt = 2\pi \delta(\omega)$$
事实上，在上式两端对$\omega$求导有：

$$-j\int_{-\infty}^{+\infty}te^{-j\omega t}dt = 2\pi \delta'(t)\Rightarrow F_2(\omega) = 2j\omega\delta'(\omega)$$

**例5** 求 Heaviside 的 Fourier 变换。

事实上，$u(t) = \displaystyle \frac{1}{2}(\text{sgn}t + 1)$，由 Fourier 变换的性质易得：

$$F(\omega) = \mathcal{F}[u(t)] = \frac{1}{j\omega} + \pi \delta(t)$$

**例6** 分别求$f_1(t) =e^{j\omega_0 t}$与$f_2(t) = \cos \omega_0 t$的 Fourier 变换。

$$F_1(\omega) = \int_{-\infty}^{+\infty}e^{j(\omega_0 - \omega)t}dt =2\pi \delta(\omega_0 - \omega) =  2\pi \delta(\omega - \omega_0)$$
由欧拉公式及 Fourier 变换的性质易得：

$$F_2(\omega) = \frac{1}{2}[\mathcal{F}(e^{j\omega_0t})+\mathcal{F}(-j\omega_0t)] = \pi[\delta(\omega - \omega_0)+\delta(\omega + \omega_0)]$$
又得到一个常用的变换对$e^{j\omega_0 t}\leftrightarrow 2\pi \delta(\omega - \omega_0)$。

**例7** 求函数$h(t)$与$\delta(t)$的卷积。

$$h(t)*\delta(t) = \int_{-\infty}^{+\infty}h(\tau)\delta(t-\tau)d\tau = h(t)$$
这说明了卷积运算的单位元是$\delta(t)$。一般地，有$h(t)*\delta(t-t_0) =h(t-t_0)$。

---

> [系列目录](/2022/10/09/复变函数与积分变换自学笔记/) · [上一篇：幂级数、留数与共形映射](/2022/10/09/复变函数与积分变换自学笔记-二-幂级数、留数与共形映射/) · [下一篇：Laplace 变换与常用结论](/2022/10/09/复变函数与积分变换自学笔记-四-Laplace变换与常用结论/)
