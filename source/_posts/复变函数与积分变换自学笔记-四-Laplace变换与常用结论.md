---
layout: blog
title: 复变函数与积分变换自学笔记（四）：Laplace 变换与常用结论
date: 2022-10-09 09:31:04
categories:
  - 数学
plugins:
  - indent
  - mathjax
---

复变函数与积分变换系列（四）：涵盖 Laplace 变换概念、性质、逆变换、例题、常用结论及参考资料。

<!-- more -->

> [系列目录](/2022/10/09/复变函数与积分变换自学笔记/) · [上一篇：Fourier 变换](/2022/10/09/复变函数与积分变换自学笔记-三-Fourier变换/)

## Laplace 变换

### Laplace 变换的概念

实际工程问题中，许多以时间$t$为自变量的函数在$t<0$时为$0$或者没有定义，因此对这些函数进行 Fourier 变换时，不能或者没有必要在整个实轴上进行，因此考虑对 Fourier 变换进行改造，具体方法如下：

- 将$f(t)$与$u(t)$相乘，使得函数在$t < 0$时恒被定义为$0$；
- 再乘以指数衰减函数$e^{-\beta t}(\beta > 0)$，使得函数在$t > 0$时尽快衰减下来，以满足 Fourier 变换的的条件。

于是得到：

$$\mathcal{F}[f(t)u(t)e^{-\beta t}] = \int_{0}^{+\infty}f(t)e^{-(\beta + j \omega)t}dt$$
将$\beta + j\omega$记作$s$，那么得到一种新的变换：

$$F(s)=\mathcal{L}[f(t)]=\displaystyle \int_{0}^{+\infty}f(t)e^{-st}dt$$
值得注意的是，上述广义积分结果存在的关键是变量$s$的实部$\beta$足够大。这时可以给出 Laplace 变换的严格定义。设函数$f(t)$是定义在$(0,+\infty)$的实变函数，若对于**复参数**$s =\beta +j\omega$，上式积分在复平面某一区域收敛，那么称$F(s)$是$f(t)$的 **Laplace 变换或象函数**，记作$F(s) = \mathcal{L}[f(t)]$，相应地称$f(t)$是$F(s)$的 **Laplace 逆变换或象原函数**。

**在进行积分时，要确定$s$的范围以保证积分存在**，下面给出象函数的存在定理。设函数$f(t)$在$t\geq 0$时满足以下两个条件，则象函数$F(s)$一定在半平面$\text{Re}(s) > c$上存在且解析。

- 在任何的有限区间上分段连续；
- 具有有限的增长性，即存在常数$c$及$M > 0$使得$|f(t)| \leq Me^{ct}$（其中$c$被称为$f(t)$的增长指数）。

根据存在定理，可以知道：

- 象函数的存在域一般是一个右半平面，即只需复数$s$的实部足够大即可，因此**在进行 Laplace 变换时，通常略去存在域，只在非常必要时才会特别注明**；
- 在 Laplace 变换中的函数通常约定在$t<0$时恒为$0$，即函数$f(t)$等价于$f(t)u(t)$。


### Laplace 变换的性质

#### 线性性质

由积分的线性显而易见。

#### 相似性质

设$a$为正实数，则$\mathcal{L}[f(at)] = \displaystyle\frac{1}{a}F(\frac{s}{a})$。

#### 延迟性质和位移性质

##### 延迟性质

对任何一负实数有$\tau$有：

$$\mathcal{L}[f(t-\tau)u(t-\tau)]=e^{-s\tau}F(s)\Leftrightarrow \mathcal{L}^{-1}[e^{-s\tau}F(s)]=f(t-\tau)u(t-\tau)$$

##### 位移性质

设$a$为一复常数，则$\mathcal{L}[e^{at}f(t)] = F(s- a)$。

#### 微分性质

$\mathcal{L}[f'(t)]=s\mathcal{L}[f(t)] - f(0) = sF(s) - f(0)$，证明如下：

$$\mathcal{L}[f'(t)] = [f(t)e^{-st}]^{+\infty}_0+s\int_{0}^{+\infty}f(t)e^{-st}dt$$
由于$|f(t)| \leq Me^{ct}$，故$|f(t)e^{-st}| \leq e^{-[\text{Re}(s) - c]t}$，因此当$\text{Re}(s)=\beta > c$时，有：

$$\lim_\limits{t \to +\infty}f(t)e^{-st} = 0\Rightarrow \mathcal{L}[f'(t)] sF(s) - f(0)$$
一般地有：

$$\mathcal{L}[f^{(n)}(t)] =s^nF(s)- \sum_{k=0}^{n-1}s^{n-k-1}f^{(k)}(0)$$
其中，$f^{(k)}(0)$应当理解为$\lim_\limits{t \to 0^+}f^{(k)}(t)$。**这一性质常用于微分方程的初值问题**。

类似地，可以得到象函数导数的表达式，下式经常用于求解$\mathcal{F}[tf(t)]$。

$$\displaystyle \frac{d}{d s}L(s)=\frac{d}{ds}\int_{-\infty}^{+\infty}f(t)e^{-s t}dt=\int_{-\infty}^{+\infty}\frac{\partial}{\partial s}[f(t)e^{-s t}]dt=- \mathcal{L}[tf(t)]$$
一般地有：

$$\displaystyle \frac{d^n}{ds^n}F(\omega)=(-1)^n\mathcal{L}[t^nf(t)]$$

#### 积分性质

$\displaystyle\mathcal{L}[\int_{0}^tf(u)du]=\frac{F(s)}{s}$，证明如下：

$$\displaystyle\mathcal{L}[\int_{0}^tf(u)du]=\int_{0}^{+\infty}[\int_{0}^{t}f(u)du]e^{-st}dt=\int_{0}^{+\infty}[\int^{+\infty}_{u}f(u)dt]e^{-st}du$$

$$=\int_{0}^{+\infty}[\int^{+\infty}_{u}e^{-st}dt]f(u)du = \frac{1}{s}\int_{0}^{+\infty}[-e^{-st}]_{u}^{+\infty}f(u)du=\frac{F(s)}{s}$$
或者还可以利用微分性质进行证明，一般地有：

$$\displaystyle\mathcal{L}[\int_0^{t}dt_1\cdots\int_{0}^{t}f(t_n)dt_n]=\frac{F(s)}{s^n}$$

对于象函数$F(s)$，则$\displaystyle \int_{s}^{+\infty}F(u)du = \mathcal{L}[\frac{f(t)}{t}]$，一般地有：

$$\displaystyle \int_{s}^{+\infty}d u_1\cdots\int_{s}^{+\infty}F(u_n)du_n = \mathcal{L}[\frac{f(t)}{t^n}]$$

利用积分性质，可以求解广义积分。

#### 卷积性质

若$t<0$时，$f_1(t)=f_2(t)=0$，则$f_1(t)*f_2(t) = \displaystyle \int_{0}^{t}f_1(\tau)f_2(t-\tau)dt(t\geq 0)$，这样的卷积依然满足交换律、分配律和结合律等性质。设$\mathcal{L}[f_i(t)] = F_i(s), i =1,2$，那么：

$$\mathcal{L}[f_1(t) * f_2(t)] = F_1(s)F_2(s) \Leftrightarrow \mathcal{L}^{-1}[F_1(s)F_2(s)] = f_1(t)*f_2(t)$$

### Laplace 逆变换

#### 反演公式

根据 Laplace 变换与 Fourier 变换的关系可知，函数$f(t)$的 Laplace 变换$F(s)$就是函数$f(t)u(t)e^{-\beta t}$的 Fourier 变换，即：

$$F(s) = F(\beta + j\omega) = \int_{-\infty}^{+\infty}[f(t)u(t)e^{-\beta t}]e^{-j\omega t}dt$$

根据 Fourier 逆变换，在$f(t)$的连续点有：

$$f(t)u(t)e^{-\beta t} = \frac{1}{2\pi}\int_{-\infty}^{+\infty}F(\beta + j\omega)e^{j\omega t}d\omega \Rightarrow f(t) = \frac{1}{2\pi j}\int_{\beta-j\infty}^{\beta+j\infty}F(s)e^{st}ds(t>0)$$

#### 计算方法

对于 Laplace 逆变换，一般采用留数法和查表法进行计算。

##### 留数法

设函数$F(s)$除在半平面$\text{Re}(s) \leq c$内有有限个孤立奇点$s_1,s_2,\cdots,s_n$外都是解析的，且当$s\to \infty$时，$F(s)\to 0$，则：

$$f(t) = \frac{1}{2\pi j}\int_{\beta-j\infty}^{\beta+j\infty}F(s)e^{st}ds = \sum_{k=1}^{n}\text{Res}[F(s)e^{st},s_k](t>0)$$

<img src="/static/images/Laplace反演公式留数法推导图示.png">

如图，作闭曲线$C = L + C_R$，当$R$充分大时，可以使得$F(s)e^{st}$的所有奇点都被包含在$C$包含的区域内，由留数定理有：

$$\oint_{C}F(s)e^{st}ds = 2\pi j \sum_{k=1}^{n}\text{Res}[F(s)e^{st}, s_k] = \int_{L}F(s)e^{st}ds + \int_{C_R}F(s)e^{st}ds$$

当$t > 0$时，$\displaystyle \lim_\limits{R \to +\infty}\int_{C_R}F(s)e^{st}ds = 0$，因此有：

$$f(t) = \frac{1}{2\pi j}\int_{\beta-j\infty}^{\beta+j\infty}F(s)e^{st}ds = \sum_{k=1}^{n}\text{Res}[F(s)e^{st},s_k](t>0)$$

##### 查表法

大多数情况下，象函数常常为真分式形式$\displaystyle F(s) = \frac{P(s)}{Q(s)}$，其中$P(s)$和$Q(s)$都是实系数多项式。由于真分式总能进行部分分式分解，因此利用查表法很容易得到象原函数。

### Laplace 变换的例题

**例1** 求函数$f(t)=t\sin \omega t(t > 0)$的 Laplace 变换。

易得$\mathcal{L}[\sin \omega t] = \displaystyle \frac{\omega}{\omega^2 + s^2}$，利用象原函数的微分性质有：

$$\mathcal{L}[t\sin \omega t] = -\frac{d}{ds}[\displaystyle \frac{\omega}{\omega^2 + s^2}] = \frac{2\omega s}{(s^2+\omega^2)^2}$$

**例2** 求函数$f(t) = te^{-3t}\sin 2t$的 Laplace 变换。

易得$\mathcal{L}[\sin 2 t] = \displaystyle \frac{2}{4 + s^2}$，利用象原函数的微分性质有：

$$\mathcal{L}[t\sin 2t] = -\frac{d}{ds}[\displaystyle \frac{2}{4 + s^2}] = \frac{4 s}{(s^2+4)^2}$$
再利用位移性质有：

$$\mathcal{L}[te^{-3t}\sin 2t]  = \frac{4 (s+3)}{[(s+3)^2+4]^2}$$

**例3** 求$I = \displaystyle \int_{0}^{+\infty}e^{-3t}\cos 2t dt$。

$$\mathcal{L}[\cos 2t] =\int_{0}^{+\infty} e^{-st}\cos 2t dt = \frac{s}{s^2+4}\Rightarrow I = \frac{3}{13}$$

**例4** 求$I = \displaystyle \int_{0}^{+\infty}\frac{1-\cos t}{t}e^{-t}dt$。

$$\mathcal{L}[1-\cos t] =\frac{1}{s} - \frac{s}{s^2 + 1}\Rightarrow \mathcal{L}[\frac{1-\cos t}{t}] = \frac{1}{2}\ln\frac{s^2+1}{s^2}$$
那么：

$$\int_{0}^{+\infty}\frac{1-\cos t}{t}e^{-t}dt = \frac{1}{2}\ln 2$$

**例5** 已知$F(s) = \displaystyle \frac{s^2}{(s^2+1)^2}$，求$f(t)=\mathcal{L}^{-1}[F(s)]$。

$$F(s) = \displaystyle \frac{s^2}{(s^2+1)^2} = \frac{s}{s^2+1}\cdot \frac{s}{s^2+1}\Rightarrow f(t) = \cos t * \cos t = \frac{1}{2}(t\cos t + \sin t)$$

**例6** 已知$F(s) = \displaystyle \frac{5s-1}{(s+1)(s-2)}$，用留数法求$f(t) = \mathcal{L}^{-1}[F(s)]$。

易得$s_-1=1$和$s_2 = 2$是$F(s)$的两个一阶极点，且：

$$\text{Res}[f(s)e^{st}, s_1] = \frac{5s-1}{s-2}e^{st}|_{s=-1} = 2e^{-t}$$

$$\text{Res}[f(s)e^{st}, s_2] = \frac{5s-1}{s+1}e^{st}|_{s=2} = 3e^{2t}$$
故$f(t) = 2e^{-t}+3e^{2t}$。

**例7** 利用 Laplace 变换求解如下二阶微分方程：

$$y''(t)+\omega^2y(t) = 0,y(0) = 0, y'(0) = \omega$$

令$Y(s) = \mathcal{L}[y(t)]$，原方程两边同取 Laplace 变换有：

$$s^2Y(s)-sy(0)-y'(0)+\omega^2Y(s) = 0 \Rightarrow F(s) = \frac{\omega}{s^2+\omega^2}$$
易得$y(t) = \sin \omega t$。

## 常用结论

### 反常积分

$$\displaystyle \int_{0}^{+\infty}x^ne^{-\lambda x}dx=\frac{n!}{\lambda^{n+1}}(\lambda > 0, n \in \text{N}^+)$$

$$\displaystyle \int_{0}^{+\infty}e^{-\lambda x} \cos ax dx = \frac{\lambda}{\lambda^2 + a^2}(\lambda > 0)$$

$$\displaystyle \int_{0}^{+\infty}e^{-\lambda x} \sin ax dx = \frac{a}{\lambda^2+a^2}(\lambda > 0)$$

### $\delta(t)$的性质

$$\displaystyle \int_{-\infty}^{+\infty}\delta(t)dt=1$$

$$\displaystyle \delta(t) := \lim_\limits{\epsilon \to 0} \delta_{\epsilon}(t)$$

$$\displaystyle \int_{-\infty}^{+\infty}f(t)\delta(t)dt = f(0)$$

$$\displaystyle \int_{-\infty}^{+\infty}\delta^{(n)}(t)f(t)dt=(-1)^nf^{(n)}(0)$$

### 常用的 Fourier 变换

$$\displaystyle \mathcal{F}[u(t)]=\frac{1}{j \omega} + \pi \delta(\omega)$$

$$\displaystyle \mathcal{F}[\delta(t)] = 1$$

$$\mathcal{F}[e^{j\omega_0t}]=2\pi\delta(\omega - \omega_0) \Rightarrow \mathcal{F}(1)=2\pi\delta(\omega)$$

$$\mathcal{F}[\sin \omega_0 t]=\pi j[\delta(\omega+\omega_0)-\delta(\omega-\omega_0)]$$

$$\mathcal{F}[\cos \omega_0t]=\pi[\delta(\omega+\omega_0)+\delta(\omega-\omega_0)]$$

$$\mathcal{F}[e^{j\omega_0 t}]=\mathcal{F}(\cos \omega_0 t) + j \mathcal{F}(\sin \omega_o t)$$

### 常用的 Laplace 变换

$$\mathcal{L}[1] = \displaystyle \frac{1}{s}$$

$$\mathcal{L}[t^m] = \displaystyle \frac{\Gamma(m + 1)}{s^{m+1}}$$

$$\mathcal{L}[e^at] = \displaystyle \frac{1}{s - a}$$

$$\mathcal{L}[\cos at] = \displaystyle \frac{s}{s^2+a^2}$$

$$\mathcal{L}[\sin at] = \displaystyle \frac{a}{s^2+a^2}$$

### 常用的 Laplace 逆变换

**注意以下等式中右侧的函数定义域默认为$t > 0$**。

$$\mathcal{L}^{-1}[\frac{1}{s}] = 1$$

$$\mathcal{L}^{-1}[\frac{\Gamma(m+1)}{s^{m+1}}] = t^m$$

$$\mathcal{L}^{-1}[\frac{s}{s^2+b^2}] = \cos bt$$

$$\mathcal{L}^{-1}[\frac{b}{s^2+b^2}] = \sin bt$$

$$\mathcal{L}^{-1}[1] = \delta(t)$$

$$\mathcal{L}^{-1}[\frac{1}{s-a}] = e^{at}$$

$$\mathcal{L}^{-1}[\frac{\Gamma(m+1)}{(s-a)^{m+1}}] = t^me^{at}$$

$$\mathcal{L}^{-1}[\frac{s-a}{(s-a)^2 + b^2}] = e^{at}\cos bt$$

$$\mathcal{L}^{-1}[\frac{b}{(s-a)^2 + b^2}] = e^{at}\sin bt$$

### 其他常用的恒等式

$$\sin3t=3\sin t - 4\sin^3t$$

$$\omega^4+4=[(\omega+1)^2+1][(\omega-1)^2+1]$$

### 解题技巧

- 对形如$e^{j \omega t}$函数的积分时，当积分下限为$-\infty$考虑$\delta(\omega - \omega_0)$；
- 广义函数在证明相同的时候考虑使用$\text{R}$上的积分；

$\delta_1(x)=\delta_2(x) \Leftrightarrow \displaystyle \int_{R}\delta_1(x)dx=\int_{R}\delta_2(x)dx$

- 在证明$\delta(t)$的相关性质时，要注意$f(t)$需要是无穷次可微函数。

## 参考资料

- <a href = "https://www.bilibili.com/video/BV1Nu411y7Mq" style = "text-decoration: none" target = "_blank">【上海交通大学】姚卫红《复变函数与概率》</a>；
- <a href = "https://www.bilibili.com/video/BV1Ns411H7tZ" style = "text-decoration: none" target = "_blank">复变函数与积分变换（华中科技大学）</a>；
- 《复变函数（第四版）》，西安交通大学高等数学教研室；
- 《积分变换（第五版）》，东南大学数学系；
- <a href = "/static/files/复变函数与积分变换.pdf" style = "text-decoration: none" target = "_blank">《复变函数与积分变换》</a>，南开大学出版社。

---

> [系列目录](/2022/10/09/复变函数与积分变换自学笔记/) · [上一篇：Fourier 变换](/2022/10/09/复变函数与积分变换自学笔记-三-Fourier变换/)
