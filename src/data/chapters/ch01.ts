import type { ChapterData } from '../../types';

export const ch01: ChapterData = {
  id: 'complex-numbers',
  number: 1,
  title: 'اعداد مختلط',
  subtitle: 'جبر مختلط، مکان هندسی، نمایش قطبی، دموآور و ریشه‌های nام',
  pdfPages: 'ص ۱ تا ۱۰',
  accent: '#0F766E',
  accentSoft: 'rgba(15, 118, 110, 0.11)',
  estimatedMinutes: 55,
  cheatSheet: [
    {
      title: 'تعریف و مزدوج عدد مختلط',
      latex: 'z = x + iy, \\quad \\bar{z} = x - iy, \\quad z\\bar{z} = x^2 + y^2 = |z|^2',
      note: 'Re(z) = x و Im(z) = y هر دو عدد حقیقی هستند.',
    },
    {
      title: 'چرخه توان‌های i',
      latex: 'i = \\sqrt{-1}, \\quad i^2 = -1, \\quad i^3 = -i, \\quad i^4 = 1',
      note: 'مجموع هر ۴ توان متوالی i برابر صفر است.',
    },
    {
      title: 'تقسیم دو عدد مختلط',
      latex: '\\frac{z_1}{z_2} = \\frac{z_1 \\bar{z}_2}{|z_2|^2} = \\frac{(x_1 + iy_1)(x_2 - iy_2)}{x_2^2 + y_2^2}',
      note: 'برای حذف i از مخرج، صورت و مخرج را در مزدوج مخرج ضرب می‌کنیم.',
    },
    {
      title: 'نمایش قطبی و اویلر',
      latex: 'z = r e^{i\\theta} = r(\\cos\\theta + i\\sin\\theta), \\quad r = \\sqrt{x^2+y^2}, \\quad \\tan\\theta = \\frac{y}{x}',
      note: 'حتماً ربع مختصاتی نقطه (x, y) را برای تعیین θ چک کنید.',
    },
    {
      title: 'دستور دموآور (توان)',
      latex: 'z^n = r^n e^{in\\theta} = r^n(\\cos n\\theta + i\\sin n\\theta)',
      note: 'در توان رساندن، اندازه به توان n می‌رسد و زاویه در n ضرب می‌شود.',
    },
    {
      title: 'ریشه‌های nام عدد مختلط',
      latex: 'z_k = r^{1/n}\\left(\\cos\\frac{2k\\pi + \\theta}{n} + i\\sin\\frac{2k\\pi + \\theta}{n}\\right), \\quad k = 0,1,\\dots,n-1',
      note: 'مجموع همه ریشه‌های nام یک عدد مختلط همیشه برابر صفر است.',
    },
  ],
  steps: [
    {
      id: 'ch1-s1',
      title: 'تعریف عدد مختلط، مزدوج، توان‌های i و چهار عمل اصلی',
      tag: 'مبانی جبری',
      intuition:
        'عدد مختلط $z = x + iy$ یک نقطه در صفحه است که محور افقی قسمت حقیقی $\\operatorname{Re}(z)=x$ و محور عمودی قسمت موهومی $\\operatorname{Im}(z)=y$ آن است. مزدوج $\\bar{z}=x-iy$ قرینه $z$ نسبت به محور افقی است و ضرب هر عدد در مزدوجش ($z\\bar{z}=x^2+y^2$) همیشه یک عدد حقیقی نامنفی می‌دهد.',
      formulas: [
        {
          title: 'چهار عمل اصلی و توان‌های i',
          latex: 'z_1 \\pm z_2 = (x_1 \\pm x_2) + i(y_1 \\pm y_2), \\qquad \\frac{z_1}{z_2} = \\frac{(x_1+iy_1)(x_2-iy_2)}{x_2^2+y_2^2}',
          plainExplain: 'در جمع و تفریق، حقیقی با حقیقی و موهومی با موهومی عمل می‌کند؛ در ضرب از $i^2=-1$ و در تقسیم از ضرب در مزدوج مخرج استفاده می‌کنیم.',
        },
        {
          title: 'دوره‌تناوب توان‌های i',
          latex: 'i^{4k}=1, \\quad i^{4k+1}=i, \\quad i^{4k+2}=-1, \\quad i^{4k+3}=-i',
          plainExplain: 'باقی‌مانده تقسیم توان بر ۴ مقدار نهایی را مشخص می‌کند و جمع هر چهار توان پشت‌سرهم برابر صفر است.',
        },
      ],
      trap: {
        title: 'تله رایج در Im(z)',
        body: 'قسمت موهومی $z = 3 - 5i$ برابر $-5$ است نه $-5i$. هیچ‌وقت $i$ را داخل $\\operatorname{Im}(z)$ نگذارید.',
      },
      checkpoint: {
        id: 'ch1-cp1',
        prompt: 'حاصل $i^{2023} + i^{2024} + i^{2025} + i^{2026}$ کدام است؟',
        options: ['$0$', '$1$', '$-1$', '$2i$'],
        correctIndex: 0,
        feedback: 'مجموع هر ۴ توان متوالی از $i$ برابر $i^n(1+i-1-i) = 0$ است.',
      },
      examples: [
        {
          id: 'ch1-ex1',
          number: '۱',
          examTag: 'خواجه نصیر — آذر ۹۷',
          question: 'مقادیر $z \\in \\mathbb{C}$ صادق در معادله زیر را بیابید:',
          questionLatex: '\\operatorname{Re}(z^2) + i\\operatorname{Im}(\\bar{z}(1+2i)) = -3',
          hint: '$z=x+iy$ و $\\bar{z}=x-iy$ قرار دهید و دو طرف را به تفکیک حقیقی و موهومی مساوی بگیرید.',
          steps: [
            {
              label: 'جایگذاری z = x + iy و بسط عبارات',
              text: 'با قرار دادن $z = x + iy$ و $\\bar{z} = x - iy$، دو عبارت داخل $\\operatorname{Re}$ و $\\operatorname{Im}$ را بسط می‌دهیم:',
              latex: 'z^2 = (x+iy)^2 = (x^2-y^2)+2xyi, \\qquad \\bar{z}(1+2i) = (x-iy)(1+2i) = (x+2y) + (2x-y)i',
            },
            {
              label: 'استخراج بخش‌های حقیقی و موهومی و تشکیل دستگاه',
              text: 'چون سمت راست برابر $-3 + 0i$ است، قسمت حقیقی برابر $-3$ و قسمت موهومی برابر $0$ قرار می‌گیرد:',
              latex: '(x^2 - y^2) + i(2x - y) = -3 + 0i \\implies \\begin{cases} x^2 - y^2 = -3 \\\\ 2x - y = 0 \\implies y = 2x \\end{cases}',
            },
            {
              label: 'حل دستگاه و تعیین مقادیر z',
              text: 'با جایگذاری $y = 2x$ در معادله اول، مقادیر $x$ و $y$ و در نتیجه $z$ به دست می‌آیند:',
              latex: 'x^2 - (2x)^2 = -3 \\implies -3x^2 = -3 \\implies x = \\pm 1 \\implies y = \\pm 2 \\implies z = \\pm(1+2i)',
            },
          ],
          answerLatex: 'z = 1 + 2i \\quad \\text{یا} \\quad z = -1 - 2i',
        },
        {
          id: 'ch1-ex4',
          number: '۴',
          question: 'به ازای چه مقادیری از $\\theta$ عدد مختلط زیر فاقد قسمت حقیقی است؟',
          questionLatex: 'z = \\frac{3 + 2i\\sin\\theta}{1 - 2i\\sin\\theta}',
          hint: 'صورت و مخرج را در مزدوج مخرج ($1+2i\\sin\\theta$) ضرب کنید و سپس $\\operatorname{Re}(z)=0$ بگذارید.',
          steps: [
            {
              label: 'ضرب صورت و مخرج در مزدوج مخرج',
              text: 'برای حذف $i$ از مخرج، صورت و مخرج کسر را در مزدوج مخرج یعنی $1 + 2i\\sin\\theta$ ضرب می‌کنیم:',
              latex: 'z = \\frac{(3+2i\\sin\\theta)(1+2i\\sin\\theta)}{(1-2i\\sin\\theta)(1+2i\\sin\\theta)} = \\frac{3 + 6i\\sin\\theta + 2i\\sin\\theta + 4i^2\\sin^2\\theta}{1^2 + (2\\sin\\theta)^2}',
            },
            {
              label: 'تفکیک بخش حقیقی و موهومی',
              text: 'با قرار دادن $i^2 = -1$، بخش‌های حقیقی و موهومی عدد $z$ را از هم جدا می‌کنیم:',
              latex: 'z = \\frac{(3-4\\sin^2\\theta) + 8i\\sin\\theta}{1+4\\sin^2\\theta} = \\frac{3-4\\sin^2\\theta}{1+4\\sin^2\\theta} + i\\frac{8\\sin\\theta}{1+4\\sin^2\\theta}',
            },
            {
              label: 'اعمال شرط Re(z) = 0 و حل معادله مثلثاتی',
              text: 'چون مخرج $1 + 4\\sin^2\\theta$ همواره مثبت است، کافی است صورت قسمت حقیقی را برابر صفر قرار دهیم:',
              latex: '3 - 4\\sin^2\\theta = 0 \\implies \\sin^2\\theta = \\frac{3}{4} \\implies \\sin\\theta = \\pm\\frac{\\sqrt{3}}{2} \\implies \\theta = k\\pi \\pm \\frac{\\pi}{3}',
            },
          ],
          answerLatex: '\\theta = k\\pi \\pm \\frac{\\pi}{3} \\quad (k \\in \\mathbb{Z})',
        },
      ],
      exercises: [
        {
          id: 'ch1-pr2',
          number: '۲',
          difficulty: 'امتحانی',
          question: 'فرض کنید $z_1$ و $z_2$ دو عدد مختلط غیرصفر باشند به‌طوری‌که $\\left|\\frac{z_1 - \\bar{z}_2}{z_1 + \\bar{z}_2}\\right| = 1$. ثابت کنید $\\operatorname{Re}(z_1 z_2) = 0$.',
          hint: 'طرفین را به توان ۲ برسانید و از $|w|^2 = w\\bar{w}$ استفاده کنید.',
          steps: [
            {
              label: 'توان دوم دو طرف و تبدیل به ضرب مزدوج',
              text: 'از تساوی اندازه صورت و مخرج داریم $|z_1 - \\bar{z}_2|^2 = |z_1 + \\bar{z}_2|^2$؛ با استفاده از $|w|^2 = w\\bar{w}$ می‌نویسیم:',
              latex: '(z_1 - \\bar{z}_2)(\\bar{z}_1 - z_2) = (z_1 + \\bar{z}_2)(\\bar{z}_1 + z_2)',
            },
            {
              label: 'بسط پرانتزها و حذف جملات مشترک',
              text: 'پرانتزها را بسط می‌دهیم و جملات مشترک $|z_1|^2$ و $|z_2|^2$ را از دو طرف خط می‌زنیم:',
              latex: '|z_1|^2 - z_1 z_2 - \\bar{z}_1\\bar{z}_2 + |z_2|^2 = |z_1|^2 + z_1 z_2 + \\bar{z}_1\\bar{z}_2 + |z_2|^2 \\implies 2(z_1 z_2 + \\overline{z_1 z_2}) = 0',
            },
            {
              label: 'نتیجه‌گیری با اتحاد بخش حقیقی',
              text: 'با توجه به اینکه برای هر عدد مختلط $w$ داریم $w + \\bar{w} = 2\\operatorname{Re}(w)$، حکم ثابت می‌شود:',
              latex: '4\\operatorname{Re}(z_1 z_2) = 0 \\implies \\operatorname{Re}(z_1 z_2) = 0',
            },
          ],
          answerLatex: '\\operatorname{Re}(z_1 z_2) = 0',
        },
        {
          id: 'ch1-pr3',
          number: '۳',
          difficulty: 'پایه',
          question: 'اگر $z = \\frac{(1+2i)(1+3i)(1+4i)}{(2-3i)(2-4i)}$ باشد، مقدار $z\\bar{z}$ را بیابید.',
          hint: 'نیازی به ضرب کردن پرانتزها نیست؛ از خاصیت $z\\bar{z} = |z|^2$ و $|\\frac{a\\cdot b}{c}| = \\frac{|a|\\cdot|b|}{|c|}$ استفاده کنید.',
          steps: [
            {
              label: 'تبدیل به مجذور اندازه عوامل',
              text: 'با استفاده از اتحاد $z\\bar{z} = |z|^2$ و خاصیت توزیع‌پذیری اندازه در ضرب و تقسیم داریم:',
              latex: 'z\\bar{z} = |z|^2 = \\frac{|1+2i|^2\\,|1+3i|^2\\,|1+4i|^2}{|2-3i|^2\\,|2-4i|^2}',
            },
            {
              label: 'محاسبه مجذور اندازه هر پرانتز',
              text: 'برای هر عامل از فرمول $|a + bi|^2 = a^2 + b^2$ استفاده می‌کنیم:',
              latex: '|z|^2 = \\frac{(1^2+2^2)(1^2+3^2)(1^2+4^2)}{(2^2+(-3)^2)(2^2+(-4)^2)} = \\frac{5 \\times 10 \\times 17}{13 \\times 20}',
            },
            {
              label: 'ساده‌سازی عددی کسر',
              text: 'با ساده کردن عامل مشترک $10$ بین صورت و مخرج به جواب نهایی می‌رسیم:',
              latex: 'z\\bar{z} = \\frac{5 \\times 17}{13 \\times 2} = \\frac{85}{26}',
            },
          ],
          answerLatex: 'z\\bar{z} = \\frac{85}{26}',
        },
        {
          id: 'ch1-pr4',
          number: '۴',
          difficulty: 'پایه',
          question: 'حاصل عبارت زیر را بیابید:',
          questionLatex: '\\frac{1 + (i^{1391} + i^{1392} + i^{1393} + i^{1394} + i^{1395})}{1 - (i^{2013} + i^{2014} + i^{2015} + i^{2016} + i^{2017})}',
          hint: 'در هر پرانتز، ۴ توان متوالی با هم صفر می‌شوند و فقط یک توان باقی می‌ماند.',
          steps: [
            {
              label: 'ساده‌سازی پرانتز صورت',
              text: 'مجموع چهار توان متوالی اول صفر است و چون $1395 = 4 \\times 348 + 3$ است، تنها $i^3 = -i$ باقی می‌ماند:',
              latex: '(i^{1391}+i^{1392}+i^{1393}+i^{1394}) + i^{1395} = 0 + i^3 = -i',
            },
            {
              label: 'ساده‌سازی پرانتز مخرج',
              text: 'در مخرج نیز چهار توان متوالی اول حذف می‌شوند و چون $2017 = 4 \\times 504 + 1$ است، تنها $i^1 = i$ باقی می‌ماند:',
              latex: '(i^{2013}+i^{2014}+i^{2015}+i^{2016}) + i^{2017} = 0 + i^1 = i',
            },
            {
              label: 'جایگذاری در کسر و محاسبه نهایی',
              text: 'با قرار دادن مقادیر ساده شده در صورت و مخرج کسر داریم:',
              latex: '\\frac{1 + (-i)}{1 - i} = \\frac{1 - i}{1 - i} = 1',
            },
          ],
          answerLatex: '1',
        },
        {
          id: 'ch1-pr7',
          number: '۷',
          difficulty: 'امتحانی',
          question: 'مقادیر حقیقی $a$ و $b$ را چنان بیابید که $z = 1+i$ ریشه معادله $z^5 + az^3 + b = 0$ باشد.',
          hint: 'توان‌های $1+i$ را حساب کرده در معادله بگذارید و بخش حقیقی و موهومی را مساوی صفر قرار دهید.',
          steps: [
            {
              label: 'محاسبه توان‌های 1+i',
              text: 'ابتدا $(1+i)^2 = 1 + 2i + i^2 = 2i$ را حساب کرده و سپس توان‌های سوم و پنجم را به دست می‌آوریم:',
              latex: '(1+i)^3 = 2i(1+i) = -2+2i, \\qquad (1+i)^5 = (2i)^2(1+i) = -4(1+i) = -4 - 4i',
            },
            {
              label: 'جایگذاری در معادله و تفکیک حقیقی و موهومی',
              text: 'مقادیر به دست آمده را در $z^5 + az^3 + b = 0$ قرار داده و بخش‌های حقیقی و موهومی را جدا می‌کنیم:',
              latex: '(-4 - 4i) + a(-2 + 2i) + b = 0 \\implies (-4 - 2a + b) + (-4 + 2a)i = 0',
            },
            {
              label: 'حل دستگاه برای یافتن a و b',
              text: 'چون $a$ و $b$ حقیقی هستند، هر دو قسمت حقیقی و موهومی باید برابر صفر باشند:',
              latex: '\\begin{cases} -4 + 2a = 0 \\implies a = 2 \\\\ -4 - 2a + b = 0 \\implies b = 4 + 2(2) = 8 \\end{cases}',
            },
          ],
          answerLatex: 'a = 2, \\quad b = 8',
        },
      ],
    },
    {
      id: 'ch1-s2',
      title: 'مکان هندسی نقاط در صفحه مختلط',
      tag: 'هندسه مختلط',
      intuition:
        'برای پیدا کردن شکل هندسی یک معادله یا نامعادله مختلط، دو راه سریع دارید: یا مستقیم از تعبیر هندسی فاصله ($|z-z_0|$ یعنی فاصله نقطه $z$ تا $z_0$) استفاده کنید، یا $z=x+iy$ قرار دهید و معادله دکارتی (خط، دایره، سهمی یا لمنیسکات) را به دست آورید.',
      formulas: [
        {
          title: 'معادله دایره و عمودمنصف',
          latex: '|z - z_0| = R \\; (\\text{دایره}), \\qquad |z - z_1| = |z - z_2| \\; (\\text{عمودمنصف})',
          plainExplain: 'مجموعه نقاطی که فاصله‌شان تا $z_0$ ثابت و برابر $R$ است دایره، و نقاط هم‌فاصله از دو نقطه $z_1, z_2$ عمودمنصف پاره‌خط واصل است.',
        },
      ],
      examples: [
        {
          id: 'ch1-ex2',
          number: '۲',
          question: 'مکان هندسی نقاطی از صفحه را بیابید که در نامعادله زیر صدق کنند:',
          questionLatex: '\\operatorname{Re}\\left(\\frac{z}{1-z}\\right) \\ge -\\frac{1}{2}',
          hint: '$z=x+iy$ بگذارید، در مزدوج مخرج ضرب کنید و نامعادله را بر حسب $x, y$ ساده کنید.',
          steps: [
            {
              label: 'جایگذاری z = x + iy و ضرب در مزدوج مخرج',
              text: 'با شرط $z \\ne 1$، صورت و مخرج کسر را در مزدوج مخرج یعنی $(1-x)+iy$ ضرب می‌کنیم:',
              latex: '\\frac{x+iy}{(1-x)-iy} \\cdot \\frac{(1-x)+iy}{(1-x)+iy} = \\frac{(x - x^2 - y^2) + i(xy + y - xy)}{(1-x)^2 + y^2} = \\frac{(x - x^2 - y^2) + iy}{(1-x)^2 + y^2}',
            },
            {
              label: 'اعمال نامعادله بر قسمت حقیقی',
              text: 'چون مخرج $(1-x)^2 + y^2 > 0$ همواره مثبت است، طرفین نامعادله را در آن ضرب می‌کنیم:',
              latex: '\\frac{x - x^2 - y^2}{(1-x)^2 + y^2} \\ge -\\frac{1}{2} \\implies x - x^2 - y^2 \\ge -\\frac{1}{2} + x - \\frac{1}{2}x^2 - \\frac{1}{2}y^2',
            },
            {
              label: 'ساده‌سازی و تعیین مکان هندسی',
              text: 'با حذف $x$ از دو طرف و مرتب‌سازی، قرص واحد بدون نقطه $(1,0)$ به دست می‌آید:',
              latex: '\\frac{1}{2} \\ge \\frac{1}{2}x^2 + \\frac{1}{2}y^2 \\implies x^2 + y^2 \\le 1, \\quad (x,y) \\ne (1,0)',
            },
          ],
          answerLatex: 'x^2 + y^2 \\le 1, \\quad (x,y) \\ne (1,0)',
        },
        {
          id: 'ch1-ex3',
          number: '۳',
          question: 'مکان هندسی نقاطی را بیابید که در معادله $|z-a||z+a| = a^2$ ($a \\in \\mathbb{R}$) صدق می‌کنند.',
          hint: '$z=x+iy$ قرار دهید، دو طرف را به توان ۲ برسانید و به فرم قطبی ببرید.',
          steps: [
            {
              label: 'جایگذاری z = x + iy و توان دوم دو طرف',
              text: 'اندازه‌ها را بر حسب $x$ و $y$ نوشته و دو طرف را به توان دوم می‌رسانیم تا رادیکال‌ها حذف شوند:',
              latex: '\\bigl((x-a)^2 + y^2\\bigr)\\bigl((x+a)^2 + y^2\\bigr) = a^4',
            },
            {
              label: 'بسط با اتحاد مزدوج و ساده‌سازی',
              text: 'با استفاده از $(x-a)^2(x+a)^2 = (x^2-a^2)^2$ و $(x-a)^2+(x+a)^2 = 2x^2+2a^2$ بسط می‌دهیم:',
              latex: '(x^2-a^2)^2 + y^2(2x^2+2a^2) + y^4 = a^4 \\implies (x^2+y^2)^2 = 2a^2(x^2-y^2)',
            },
            {
              label: 'تبدیل به مختصات قطبی لمنیسکات',
              text: 'با جایگذاری $x^2+y^2 = r^2$ و $x^2-y^2 = r^2\\cos 2\\theta$ معادله قطبی به دست می‌آید:',
              latex: 'r^4 = 2a^2 r^2 \\cos 2\\theta \\implies r^2 = 2a^2\\cos 2\\theta \\quad (\\text{لمنیسکات})',
            },
          ],
          answerLatex: '(x^2+y^2)^2 = 2a^2(x^2-y^2) \\iff r^2 = 2a^2\\cos 2\\theta',
        },
      ],
      exercises: [
        {
          id: 'ch1-pr1-1',
          number: '۱-۱',
          difficulty: 'پایه',
          question: 'مکان هندسی نقاط صادق در $\\operatorname{Re}\\left(\\frac{1}{\\bar{z}} + 1\\right) > 2$ را بیابید.',
          hint: '$\\frac{1}{\\bar{z}} = \\frac{z}{|z|^2}$ است؛ قسمت حقیقی آن برابر $\\frac{x}{x^2+y^2}$ می‌شود.',
          steps: [
            {
              label: 'حقیقی کردن مخرج و تفکیک کسر',
              text: 'با قرار دادن $z = x+iy$ (با شرط $z \\ne 0$) صورت و مخرج $\\frac{1}{\\bar{z}}$ را در $z$ ضرب می‌کنیم:',
              latex: '\\frac{1}{\\bar{z}} + 1 = \\frac{z}{z\\bar{z}} + 1 = \\frac{x+iy}{x^2+y^2} + 1 = \\left(\\frac{x}{x^2+y^2} + 1\\right) + i\\frac{y}{x^2+y^2}',
            },
            {
              label: 'اعمال نامعادله و حذف مخرج مثبت',
              text: 'قسمت حقیقی را بزرگ‌تر از $2$ قرار داده و طرفین را در $x^2+y^2 > 0$ ضرب می‌کنیم:',
              latex: '\\frac{x}{x^2+y^2} + 1 > 2 \\implies \\frac{x}{x^2+y^2} > 1 \\implies x^2 - x + y^2 < 0',
            },
            {
              label: 'مربع کامل کردن برای x',
              text: 'با افزودن $\\frac{1}{4}$ به دو طرف، معادله استاندارد درون دایره به دست می‌آید:',
              latex: '\\left(x - \\frac{1}{2}\\right)^2 + y^2 < \\frac{1}{4}',
            },
          ],
          answerLatex: '\\left(x-\\frac{1}{2}\\right)^2 + y^2 < \\frac{1}{4} \\; (\\text{درون دایره به مرکز } (\\tfrac{1}{2},0) \\text{ و شعاع } \\tfrac{1}{2})',
        },
        {
          id: 'ch1-pr1-2',
          number: '۱-۲',
          difficulty: 'پایه',
          question: 'مکان هندسی نقاط صادق در $\\left|\\frac{z-i}{z+i}\\right| \\le 1$ را بیابید.',
          hint: 'فاصله نقطه تا $i$ کمتر یا مساوی فاصله آن تا $-i$ است.',
          steps: [
            {
              label: 'جایگذاری z = x + iy و حذف مخرج مثبت',
              text: 'با شرط $z \\ne -i$، طرفین را در $|z+i| > 0$ ضرب کرده و به توان دوم می‌رسانیم:',
              latex: '|z - i|^2 \\le |z + i|^2 \\implies x^2 + (y-1)^2 \\le x^2 + (y+1)^2',
            },
            {
              label: 'بسط اتحادهای مربع',
              text: 'پرانتزهای دو طرف را باز می‌کنیم:',
              latex: 'x^2 + y^2 - 2y + 1 \\le x^2 + y^2 + 2y + 1',
            },
            {
              label: 'ساده‌سازی و تعیین ناحیه',
              text: 'با حذف جملات مشترک از دو طرف، نیم‌صفحه بالایی به دست می‌آید (نقطه $(0,-1)$ خارج از این ناحیه است):',
              latex: '-2y \\le 2y \\implies 4y \\ge 0 \\implies y \\ge 0',
            },
          ],
          answerLatex: 'y \\ge 0 \\; (\\text{نیم‌صفحه بالایی شامل محور حقیقی})',
        },
        {
          id: 'ch1-pr1-3',
          number: '۱-۳',
          difficulty: 'امتحانی',
          question: 'مکان هندسی نقاط صادق در $\\left|\\frac{z-3}{z+3}\\right| < 2$ را بیابید.',
          hint: 'دو طرف را در $|z+3|$ ضرب کنید و به توان ۲ برسانید.',
          steps: [
            {
              label: 'جایگذاری z = x + iy و توان دوم',
              text: 'با شرط $z \\ne -3$، طرفین را در $|z+3|$ ضرب کرده و به توان دوم می‌رسانیم:',
              latex: '|z - 3|^2 < 4|z + 3|^2 \\implies (x-3)^2 + y^2 < 4\\bigl((x+3)^2 + y^2\\bigr)',
            },
            {
              label: 'بسط پرانتزها و انتقال به یک طرف',
              text: 'عبارت‌های دو طرف را باز کرده و همه جملات را به سمت راست منتقل می‌کنیم:',
              latex: 'x^2 - 6x + 9 + y^2 < 4x^2 + 24x + 36 + 4y^2 \\implies 3x^2 + 30x + 3y^2 + 27 > 0',
            },
            {
              label: 'تقسیم بر ۳ و مربع کامل کردن',
              text: 'طرفین را بر $3$ تقسیم کرده و با افزودن $16$ به دو طرف (نوشتن $x^2+10x+25$) مربع کامل می‌سازیم:',
              latex: 'x^2 + 10x + y^2 + 9 > 0 \\implies (x+5)^2 - 16 + y^2 > 0 \\implies (x+5)^2 + y^2 > 16',
            },
          ],
          answerLatex: '(x+5)^2 + y^2 > 16 \\; (\\text{بیرون دایره به مرکز } (-5,0) \\text{ و شعاع } 4)',
        },
        {
          id: 'ch1-pr1-4',
          number: '۱-۴',
          difficulty: 'امتحانی',
          question: 'مکان هندسی نقاط صادق در $|z-1| - |1 + \\operatorname{Re}(z)| = 0$ را بیابید.',
          hint: '$|z-1| = |1+x|$ یعنی فاصله نقطه تا $(1,0)$ برابر فاصله آن تا خط $x=-1$ است (تعریف سهمی).',
          steps: [
            {
              label: 'جایگذاری z = x + iy در معادله',
              text: 'با قرار دادن $\\operatorname{Re}(z) = x$ و انتقال جمله دوم به سمت راست داریم:',
              latex: '|z - 1| = |1 + x| \\implies \\sqrt{(x-1)^2 + y^2} = |x + 1|',
            },
            {
              label: 'توان دوم دو طرف و بسط دادن',
              text: 'چون هر دو طرف نامنفی هستند، با به توان دوم رساندن رادیکال و قدرمطلق حذف می‌شوند:',
              latex: '(x-1)^2 + y^2 = (x+1)^2 \\implies x^2 - 2x + 1 + y^2 = x^2 + 2x + 1',
            },
            {
              label: 'ساده‌سازی و شناسایی سهمی',
              text: 'جملات $x^2$ و $1$ از دو طرف خط می‌خورند و معادله استاندارد سهمی با کانون $(1,0)$ به دست می‌آید:',
              latex: '-2x + y^2 = 2x \\implies y^2 = 4x',
            },
          ],
          answerLatex: 'y^2 = 4x \\; (\\text{سهمی با کانون } (1,0))',
        },
        {
          id: 'ch1-pr1-5',
          number: '۱-۵',
          difficulty: 'امتحانی',
          question: 'مکان هندسی نقاط صادق در $\\operatorname{Re}\\left(\\frac{1}{z} + 2i\\right) \\le \\frac{\\operatorname{Im}(z-\\bar{z})}{|z|^2}$ را بیابید.',
          hint: 'توجه کنید $\\operatorname{Re}(2i)=0$ و $z-\\bar{z}=2iy$ پس $\\operatorname{Im}(z-\\bar{z})=2y$.',
          steps: [
            {
              label: 'محاسبه سمت چپ با ضرب در مزدوج',
              text: 'با فرض $z = x+iy \\ne 0$، قسمت حقیقی $2i$ صفر است و برای $\\frac{1}{z}$ داریم:',
              latex: '\\frac{1}{z} = \\frac{\\bar{z}}{|z|^2} = \\frac{x - iy}{x^2+y^2} \\implies \\operatorname{Re}\\left(\\frac{1}{z} + 2i\\right) = \\frac{x}{x^2+y^2}',
            },
            {
              label: 'محاسبه سمت راست نامعادله',
              text: 'چون $z - \\bar{z} = (x+iy) - (x-iy) = 2iy$ است، قسمت موهومی آن برابر $2y$ می‌شود:',
              latex: '\\frac{\\operatorname{Im}(z - \\bar{z})}{|z|^2} = \\frac{2y}{x^2 + y^2}',
            },
            {
              label: 'حذف مخرج مثبت و تعیین ناحیه',
              text: 'چون مخرج $x^2+y^2 > 0$ مثبت است، آن را از دو طرف حذف می‌کنیم (با حفظ شرط $z \\ne 0$):',
              latex: '\\frac{x}{x^2+y^2} \\le \\frac{2y}{x^2+y^2} \\implies x \\le 2y \\implies y \\ge \\frac{1}{2}x, \\quad (x,y) \\ne (0,0)',
            },
          ],
          answerLatex: 'y \\ge \\frac{1}{2}x, \\quad (x,y) \\ne (0,0)',
        },
        {
          id: 'ch1-pr1-6',
          number: '۱-۶',
          difficulty: 'چالشی',
          question: 'مکان هندسی نقاطی را بیابید که هم‌زمان $\\operatorname{Im}\\left(\\frac{z-i}{z+i}\\right) < \\frac{1}{2}$ و $\\operatorname{Re}\\left(\\frac{z-i}{z+i}\\right) = 0$ باشد.',
          hint: 'ابتدا کسر $\\frac{z-i}{z+i}$ را با ضرب در مزدوج مخرج به بخش حقیقی و موهومی تفکیک کنید.',
          steps: [
            {
              label: 'ضرب در مزدوج مخرج و تفکیک کسر',
              text: 'با $z = x+iy \\ne -i$، صورت و مخرج را در مزدوج مخرج یعنی $x - i(y+1)$ ضرب می‌کنیم:',
              latex: '\\frac{x+i(y-1)}{x+i(y+1)} \\cdot \\frac{x-i(y+1)}{x-i(y+1)} = \\frac{(x^2+y^2-1) + i\\bigl(x(y-1)-x(y+1)\\bigr)}{x^2+(y+1)^2} = \\frac{(x^2+y^2-1) - 2xi}{x^2+(y+1)^2}',
            },
            {
              label: 'اعمال شرط دوم (صفر بودن قسمت حقیقی)',
              text: 'صفر قرار دادن صورت قسمت حقیقی، معادله دایره واحد بدون نقطه $(0,-1)$ را می‌دهد:',
              latex: 'x^2 + y^2 - 1 = 0 \\implies x^2 + y^2 = 1, \\quad (x,y) \\ne (0,-1)',
            },
            {
              label: 'اعمال شرط اول روی دایره واحد',
              text: 'روی دایره واحد داریم $x^2+(y+1)^2 = (x^2+y^2)+2y+1 = 2+2y > 0$؛ پس شرط اول به یک نامعادله خطی ساده می‌شود:',
              latex: '\\frac{-2x}{2+2y} < \\frac{1}{2} \\implies -2x < 1 + y \\implies y + 2x + 1 > 0',
            },
          ],
          answerLatex: 'x^2+y^2=1 \\text{ به شرط } y+2x+1 > 0 \\text{ و } (x,y)\\ne(0,-1)',
        },
        {
          id: 'ch1-pr1-7',
          number: '۱-۷',
          difficulty: 'پایه',
          question: 'مکان هندسی نقاط صادق در $z\\bar{z} < 2\\operatorname{Re}(z)$ را بیابید.',
          hint: '$z\\bar{z}=x^2+y^2$ و $\\operatorname{Re}(z)=x$ قرار دهید.',
          steps: [
            {
              label: 'جایگذاری z = x + iy',
              text: 'با قرار دادن $z\\bar{z} = x^2+y^2$ و $\\operatorname{Re}(z) = x$ نامعادله را به فرم دکارتی می‌نویسیم:',
              latex: 'x^2 + y^2 < 2x',
            },
            {
              label: 'انتقال و مربع کامل کردن',
              text: 'جمله $2x$ را به سمت چپ آورده و با افزودن $1$ به دو طرف، مربع کامل می‌سازیم:',
              latex: 'x^2 - 2x + y^2 < 0 \\implies (x^2 - 2x + 1) + y^2 < 1',
            },
            {
              label: 'تعیین شکل هندسی نهایی',
              text: 'نامعادله نهایی بیانگر درون دایره به مرکز $(1,0)$ و شعاع $1$ است:',
              latex: '(x - 1)^2 + y^2 < 1',
            },
          ],
          answerLatex: '(x-1)^2 + y^2 < 1 \\; (\\text{درون دایره به مرکز } (1,0) \\text{ و شعاع } 1)',
        },
        {
          id: 'ch1-pr1-8',
          number: '۱-۸',
          difficulty: 'پایه',
          question: 'مکان هندسی نقاط صادق در $\\operatorname{Im}\\left(\\frac{1}{z-2i}\\right) = \\frac{1}{4}$ را بیابید.',
          hint: 'صورت و مخرج را در $x - i(y-2)$ ضرب کنید.',
          steps: [
            {
              label: 'جایگذاری z = x + iy و ضرب در مزدوج مخرج',
              text: 'با شرط $z \\ne 2i$، صورت و مخرج را در مزدوج مخرج یعنی $x - i(y-2)$ ضرب می‌کنیم:',
              latex: '\\frac{1}{x+i(y-2)} \\cdot \\frac{x-i(y-2)}{x-i(y-2)} = \\frac{x - i(y-2)}{x^2 + (y-2)^2}',
            },
            {
              label: 'اعمال شرط قسمت موهومی و بسط دادن',
              text: 'قسمت موهومی را برابر $\\frac{1}{4}$ قرار داده و طرفین وسطین می‌کنیم:',
              latex: '\\frac{-(y-2)}{x^2 + (y-2)^2} = \\frac{1}{4} \\implies x^2 + y^2 - 4y + 4 = -4y + 8',
            },
            {
              label: 'ساده‌سازی و تعیین دایره نهایی',
              text: 'با حذف $-4y$ از دو طرف، معادله دایره به مرکز مبدأ و شعاع $2$ (منهای نقطه $(0,2)$) به دست می‌آید:',
              latex: 'x^2 + y^2 = 4, \\quad (x,y) \\ne (0,2)',
            },
          ],
          answerLatex: 'x^2 + y^2 = 4, \\quad (x,y) \\ne (0,2)',
        },
      ],
    },
    {
      id: 'ch1-s3',
      title: 'نمایش قطبی، آرگومان و توان‌های بزرگ',
      tag: 'فرم قطبی',
      intuition:
        'وقتی قرار است یک عدد مختلط را به توان ۱۳۹۸ برسانید، بسط دوجمله‌ای غیرممکن است؛ اما در فرم قطبی $z = r e^{i\\theta}$، توان رساندن فقط اندازه را به توان می‌رساند و زاویه را در توان ضرب می‌کند: $z^n = r^n e^{in\\theta}$.',
      formulas: [
        {
          title: 'تبدیل دکارتی به قطبی',
          latex: 'r = \\sqrt{x^2+y^2}, \\qquad z = r e^{i\\theta} = r(\\cos\\theta + i\\sin\\theta)',
          plainExplain: 'زاویه $\\theta$ بر اساس ربع مختصاتی نقطه $(x,y)$ تعیین می‌شود: در ربع دوم $\\pi - \\alpha$ و در ربع سوم $\\pi + \\alpha$ یا $-\\pi+\\alpha$.',
        },
      ],
      examples: [
        {
          id: 'ch1-ex5',
          number: '۵',
          question: 'اگر $z = \\frac{1}{2} + \\frac{\\sqrt{3}}{2}i$ باشد، حاصل $z^{1398}$ را بیابید.',
          hint: 'اندازه $r=1$ و زاویه در ربع اول $\\theta = \\frac{\\pi}{3}$ است.',
          steps: [
            {
              label: 'محاسبه اندازه r و تعیین ربع مختصاتی',
              text: 'چون $x = \\frac{1}{2} > 0$ و $y = \\frac{\\sqrt{3}}{2} > 0$ است، نقطه در ربع اول قرار دارد و اندازه آن برابر است با:',
              latex: 'r = \\sqrt{\\left(\\frac{1}{2}\\right)^2 + \\left(\\frac{\\sqrt{3}}{2}\\right)^2} = \\sqrt{\\frac{1}{4} + \\frac{3}{4}} = 1',
            },
            {
              label: 'یافتن زاویه و نوشتن فرم قطبی',
              text: 'در ربع اول از $\\tan\\theta = \\frac{\\sqrt{3}/2}{1/2} = \\sqrt{3}$ نتیجه می‌گیریم $\\theta = \\frac{\\pi}{3}$:',
              latex: 'z = 1 \\cdot e^{i\\frac{\\pi}{3}} = \\cos\\frac{\\pi}{3} + i\\sin\\frac{\\pi}{3}',
            },
            {
              label: 'اعمال دستور دموآور و حذف مضارب 2π',
              text: 'زاویه را در $1398$ ضرب می‌کنیم؛ چون $466\\pi = 233 \\times 2\\pi$ مضرب زوج $\\pi$ است، داریم:',
              latex: 'z^{1398} = e^{i\\frac{1398\\pi}{3}} = e^{i(466\\pi)} = \\cos(466\\pi) + i\\sin(466\\pi) = 1',
            },
          ],
          answerLatex: 'z^{1398} = 1',
        },
        {
          id: 'ch1-ex6',
          number: '۶',
          question: 'حاصل عبارت $\\left(\\frac{1+\\sqrt{3}i}{1-\\sqrt{3}i}\\right)^{1372}$ را بیابید.',
          hint: 'صورت و مخرج را جداگانه قطبی کنید و زاویه‌ها را از هم کم کنید.',
          steps: [
            {
              label: 'تبدیل صورت و مخرج به فرم قطبی',
              text: 'هر دو عدد اندازه $r = \\sqrt{1 + 3} = 2$ دارند؛ صورت در ربع اول ($\\theta_1 = \\frac{\\pi}{3}$) و مخرج در ربع چهارم ($\\theta_2 = -\\frac{\\pi}{3}$) است:',
              latex: '1 + \\sqrt{3}i = 2e^{i\\frac{\\pi}{3}}, \\qquad 1 - \\sqrt{3}i = 2e^{-i\\frac{\\pi}{3}}',
            },
            {
              label: 'تقسیم قطبی دو عدد',
              text: 'اندازه‌ها بر هم تقسیم و زوایا از هم کم می‌شوند:',
              latex: '\\frac{1+\\sqrt{3}i}{1-\\sqrt{3}i} = \\frac{2e^{i\\pi/3}}{2e^{-i\\pi/3}} = e^{i\\left(\\frac{\\pi}{3} - (-\\frac{\\pi}{3})\\right)} = e^{i\\frac{2\\pi}{3}}',
            },
            {
              label: 'اعمال توان ۱۳۷۲ و حذف مضارب 2π',
              text: 'با ضرب زاویه در $1372$ و نوشتن $\\frac{2744\\pi}{3} = 914\\pi + \\frac{2\\pi}{3}$ (حذف مضرب زوج $914\\pi$) داریم:',
              latex: '\\left(e^{i\\frac{2\\pi}{3}}\\right)^{1372} = e^{i\\frac{2744\\pi}{3}} = e^{i\\frac{2\\pi}{3}} = \\cos\\frac{2\\pi}{3} + i\\sin\\frac{2\\pi}{3} = -\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i',
            },
          ],
          answerLatex: '-\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i',
        },
        {
          id: 'ch1-ex7',
          number: '۷',
          question: 'اگر $z = \\frac{-1+\\sqrt{3}i}{-\\sqrt{3}+i}$ باشد، به ازای چه مقادیری از $n$ عدد $z^n$ حقیقی محض است؟',
          hint: 'صورت و مخرج هر دو در ربع دوم هستند؛ پس زاویه هر دو را به شکل $\\pi - \\alpha$ بنویسید.',
          steps: [
            {
              label: 'تبدیل صورت و مخرج به فرم قطبی در ربع دوم',
              text: 'هر دو عدد اندازه $r = \\sqrt{1+3} = 2$ دارند و هر دو در ربع دوم ($x<0, y>0$) هستند؛ پس از $\\theta = \\pi - \\alpha$ استفاده می‌کنیم:',
              latex: '-1+\\sqrt{3}i = 2e^{i\\left(\\pi - \\frac{\\pi}{3}\\right)} = 2e^{i\\frac{2\\pi}{3}}, \\qquad -\\sqrt{3}+i = 2e^{i\\left(\\pi - \\frac{\\pi}{6}\\right)} = 2e^{i\\frac{5\\pi}{6}}',
            },
            {
              label: 'تقسیم قطبی و اعمال دستور دموآور',
              text: 'زوایا را از هم کم کرده و سپس حاصل را به توان $n$ می‌رسانیم:',
              latex: 'z = \\frac{2e^{i2\\pi/3}}{2e^{i5\\pi/6}} = e^{-i\\frac{\\pi}{6}} \\implies z^n = e^{-i\\frac{n\\pi}{6}} = \\cos\\left(\\frac{n\\pi}{6}\\right) - i\\sin\\left(\\frac{n\\pi}{6}\\right)',
            },
            {
              label: 'اعمال شرط حقیقی محض بودن',
              text: 'برای آنکه $z^n$ حقیقی محض باشد، قسمت موهومی آن باید برابر صفر قرار گیرد:',
              latex: '-\\sin\\left(\\frac{n\\pi}{6}\\right) = 0 \\implies \\frac{n\\pi}{6} = k\\pi \\implies n = 6k \\quad (k \\in \\mathbb{Z})',
            },
          ],
          answerLatex: 'n = 6k \\quad (k \\in \\mathbb{Z})',
        },
      ],
      exercises: [
        {
          id: 'ch1-pr5',
          number: '۵',
          difficulty: 'پایه',
          question: 'حاصل عبارت $\\left(\\frac{\\sqrt{3}+i}{\\sqrt{3}-i}\\right)^{10}$ را بیابید.',
          hint: 'صورت زاویه $\\frac{\\pi}{6}$ و مخرج زاویه $-\\frac{\\pi}{6}$ دارد.',
          steps: [
            {
              label: 'تبدیل صورت و مخرج به فرم قطبی',
              text: 'اندازه هر دو عدد $r = \\sqrt{3+1} = 2$ است؛ صورت در ربع اول ($\\theta_1 = \\frac{\\pi}{6}$) و مخرج در ربع چهارم ($\\theta_2 = -\\frac{\\pi}{6}$) قرار دارد:',
              latex: '\\sqrt{3}+i = 2e^{i\\frac{\\pi}{6}}, \\qquad \\sqrt{3}-i = 2e^{-i\\frac{\\pi}{6}}',
            },
            {
              label: 'تقسیم قطبی و اعمال توان ۱۰',
              text: 'پس از تقسیم دو عدد، دستور دموآور را برای توان $10$ به کار می‌بریم:',
              latex: '\\left(\\frac{2e^{i\\pi/6}}{2e^{-i\\pi/6}}\\right)^{10} = \\left(e^{i\\frac{\\pi}{3}}\\right)^{10} = e^{i\\frac{10\\pi}{3}}',
            },
            {
              label: 'حذف مضرب 2π و تبدیل به فرم جبری',
              text: 'با نوشتن $\\frac{10\\pi}{3} = 2\\pi + \\frac{4\\pi}{3}$ زاویه نهایی در ربع سوم قرار می‌گیرد:',
              latex: 'e^{i\\left(2\\pi + \\frac{4\\pi}{3}\\right)} = \\cos\\frac{4\\pi}{3} + i\\sin\\frac{4\\pi}{3} = -\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i',
            },
          ],
          answerLatex: '-\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i',
        },
        {
          id: 'ch1-pr11',
          number: '۱۱',
          difficulty: 'پایه',
          question: 'اگر $z = 1 + \\sqrt{3}i$ باشد، حاصل $\\frac{z^7}{\\bar{z}}$ را بیابید.',
          hint: '$z = 2e^{i\\pi/3}$ و $\\bar{z} = 2e^{-i\\pi/3}$ است.',
          steps: [
            {
              label: 'تبدیل z و مزدوج آن به فرم قطبی',
              text: 'نقطه $z = 1 + \\sqrt{3}i$ در ربع اول با اندازه $r = \\sqrt{1+3} = 2$ و زاویه $\\theta = \\frac{\\pi}{3}$ است و مزدوج آن زاویه قرینه دارد:',
              latex: 'z = 2e^{i\\frac{\\pi}{3}}, \\qquad \\bar{z} = 2e^{-i\\frac{\\pi}{3}}',
            },
            {
              label: 'اعمال دموآور و انجام تقسیم قطبی',
              text: 'ابتدا $z^7$ را محاسبه کرده و سپس بر $\\bar{z}$ تقسیم می‌کنیم:',
              latex: '\\frac{z^7}{\\bar{z}} = \\frac{2^7 e^{i\\frac{7\\pi}{3}}}{2 e^{-i\\frac{\\pi}{3}}} = 2^6 e^{i\\left(\\frac{7\\pi}{3} + \\frac{\\pi}{3}\\right)} = 64 e^{i\\frac{8\\pi}{3}}',
            },
            {
              label: 'حذف مضرب 2π و تبدیل به فرم دکارتی',
              text: 'با نوشتن $\\frac{8\\pi}{3} = 2\\pi + \\frac{2\\pi}{3}$ زاویه در ربع دوم ساده می‌شود:',
              latex: '64 e^{i\\frac{2\\pi}{3}} = 64\\left(-\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i\\right) = -32 + 32\\sqrt{3}i',
            },
          ],
          answerLatex: '-32 + 32\\sqrt{3}i',
        },
        {
          id: 'ch1-pr12',
          number: '۱۲',
          difficulty: 'امتحانی',
          question: 'اگر $z = \\frac{\\sqrt{3}}{2} + \\frac{1}{2}i$ باشد، حاصل $e^{\\pi z^3}$ را بیابید.',
          hint: 'ابتدا $z^3$ را با دموآور پیدا کنید؛ نتیجه عدد بسیار ساده‌ای است.',
          steps: [
            {
              label: 'تبدیل z به فرم قطبی',
              text: 'نقطه در ربع اول قرار دارد؛ اندازه $r$ و زاویه $\\theta$ آن را محاسبه می‌کنیم:',
              latex: 'r = \\sqrt{\\frac{3}{4} + \\frac{1}{4}} = 1, \\qquad \\tan\\theta = \\frac{1/2}{\\sqrt{3}/2} = \\frac{1}{\\sqrt{3}} \\implies \\theta = \\frac{\\pi}{6} \\implies z = e^{i\\frac{\\pi}{6}}',
            },
            {
              label: 'محاسبه z^3 با دستور دموآور',
              text: 'با به توان ۳ رساندن، زاویه در ۳ ضرب می‌شود و عدد موهومی خالص به دست می‌آید:',
              latex: 'z^3 = e^{i\\frac{3\\pi}{6}} = e^{i\\frac{\\pi}{2}} = \\cos\\frac{\\pi}{2} + i\\sin\\frac{\\pi}{2} = i',
            },
            {
              label: 'جایگذاری در تابع نمایی و اعمال اتحاد اویلر',
              text: 'با قرار دادن $z^3 = i$ در توان و استفاده از $e^{i\\pi} = \\cos\\pi + i\\sin\\pi = -1$ داریم:',
              latex: 'e^{\\pi z^3} = e^{i\\pi} = -1',
            },
          ],
          answerLatex: '-1',
        },
      ],
    },
    {
      id: 'ch1-s4',
      title: 'دستور دموآور و اثبات اتحادهای مثلثاتی و جبری',
      tag: 'دموآور و اثبات',
      intuition:
        'هر وقت در صورت سوال $z^n + \\bar{z}^n$ یا $x^n + \\frac{1}{x^n}$ دیدید، فوراً سراغ فرم قطبی بروید: چون $e^{in\\theta} + e^{-in\\theta} = 2\\cos(n\\theta)$، قسمت‌های موهومی دقیقاً یکدیگر را خنثی می‌کنند.',
      formulas: [
        {
          title: 'اتحادهای طلایی اویلر',
          latex: 'e^{i\\alpha} + e^{-i\\alpha} = 2\\cos\\alpha, \\qquad e^{i\\alpha} - e^{-i\\alpha} = 2i\\sin\\alpha',
          plainExplain: 'این دو رابطه سریع‌ترین راه برای جمع یک عدد مختلط با مزدوج یا معکوس آن روی دایره واحد است.',
        },
      ],
      examples: [
        {
          id: 'ch1-ex8',
          number: '۸',
          examTag: 'خواجه نصیر — آبان ۹۶',
          question: 'اگر $z = -1 + \\sqrt{3}i$ باشد، مقدار $z^n + \\bar{z}^n$ را محاسبه کنید.',
          hint: '$z = 2e^{i2\\pi/3}$ و $\\bar{z} = 2e^{-i2\\pi/3}$ بنویسید.',
          steps: [
            {
              label: 'تبدیل z و مزدوج آن به فرم قطبی',
              text: 'برای $z = -1 + \\sqrt{3}i$ داریم $r = \\sqrt{(-1)^2 + (\\sqrt{3})^2} = 2$ و چون در ربع دوم است $\\theta = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$:',
              latex: 'z = 2e^{i\\frac{2\\pi}{3}}, \\qquad \\bar{z} = 2e^{-i\\frac{2\\pi}{3}}',
            },
            {
              label: 'اعمال دستور دموآور برای توان n',
              text: 'هر دو عدد را به توان $n$ می‌رسانیم:',
              latex: 'z^n = 2^n e^{i\\frac{2n\\pi}{3}}, \\qquad \\bar{z}^n = 2^n e^{-i\\frac{2n\\pi}{3}}',
            },
            {
              label: 'جمع دو عبارت با اتحاد اویلر',
              text: 'با فاکتورگیری از $2^n$ و استفاده از $e^{i\\alpha} + e^{-i\\alpha} = 2\\cos\\alpha$ بخش‌های سینوسی حذف می‌شوند:',
              latex: 'z^n + \\bar{z}^n = 2^n\\left(e^{i\\frac{2n\\pi}{3}} + e^{-i\\frac{2n\\pi}{3}}\\right) = 2^n\\left(2\\cos\\frac{2n\\pi}{3}\\right) = 2^{n+1}\\cos\\left(\\frac{2n\\pi}{3}\\right)',
            },
          ],
          answerLatex: '2^{n+1}\\cos\\left(\\frac{2n\\pi}{3}\\right)',
        },
        {
          id: 'ch1-ex9',
          number: '۹',
          examTag: 'خواجه نصیر',
          question: 'اگر $x + \\frac{1}{x} = 2\\cos\\theta$ ($0 \\le \\theta \\le \\frac{\\pi}{2}$) باشد، ثابت کنید $x^n + \\frac{1}{x^n} = 2\\cos(n\\theta)$.',
          hint: 'طرفین را در $x$ ضرب کنید و معادله درجه دوم را بر حسب $x$ حل کنید.',
          steps: [
            {
              label: 'تبدیل به معادله درجه دوم',
              text: 'دو طرف رابطه را در $x$ ($x \\ne 0$) ضرب کرده و همه جملات را به یک سمت می‌آوریم:',
              latex: 'x^2 - 2x\\cos\\theta + 1 = 0',
            },
            {
              label: 'حل معادله و نوشتن x به فرم اویلر',
              text: 'با فرمول دلتا ($\\Delta = 4\\cos^2\\theta - 4 = -4\\sin^2\\theta$) مقدار $x$ و معکوس آن را می‌یابیم:',
              latex: 'x = \\frac{2\\cos\\theta \\pm \\sqrt{-4\\sin^2\\theta}}{2} = \\cos\\theta \\pm i\\sin\\theta = e^{\\pm i\\theta} \\implies \\frac{1}{x} = e^{\\mp i\\theta}',
            },
            {
              label: 'اعمال دموآور و اثبات تساوی',
              text: 'هر دو عبارت را به توان $n$ رسانده و جمع می‌زنیم:',
              latex: 'x^n + \\frac{1}{x^n} = e^{\\pm in\\theta} + e^{\\mp in\\theta} = 2\\cos(n\\theta)',
            },
          ],
          answerLatex: 'x^n + \\frac{1}{x^n} = 2\\cos(n\\theta)',
        },
      ],
      exercises: [
        {
          id: 'ch1-pr6',
          number: '۶',
          examTag: 'خواجه نصیر',
          difficulty: 'امتحانی',
          question: 'اگر $\\alpha$ و $\\beta$ ریشه‌های معادله $x^2 - x + 1 = 0$ باشند، ثابت کنید $\\alpha^n + \\beta^n = 2\\cos\\left(\\frac{n\\pi}{3}\\right)$.',
          hint: 'ریشه‌های معادله $\\frac{1 \\pm \\sqrt{3}i}{2} = e^{\\pm i\\pi/3}$ هستند.',
          steps: [
            {
              label: 'حل معادله درجه دوم با دلتا',
              text: 'با $\\Delta = (-1)^2 - 4(1)(1) = -3$، دو ریشه مختلط مزدوج معادله را می‌یابیم:',
              latex: '\\alpha, \\beta = \\frac{1 \\pm \\sqrt{-3}}{2} = \\frac{1}{2} \\pm \\frac{\\sqrt{3}}{2}i',
            },
            {
              label: 'تبدیل ریشه‌ها به فرم قطبی',
              text: 'اندازه هر دو ریشه $r = \\sqrt{\\frac{1}{4}+\\frac{3}{4}} = 1$ و زوایای آن‌ها $\\frac{\\pi}{3}$ (ربع اول) و $-\\frac{\\pi}{3}$ (ربع چهارم) است:',
              latex: '\\alpha = e^{i\\frac{\\pi}{3}}, \\qquad \\beta = e^{-i\\frac{\\pi}{3}}',
            },
            {
              label: 'اعمال دموآور و جمع با اتحاد اویلر',
              text: 'توان $n$ام هر دو ریشه را حساب کرده و جمع می‌زنیم:',
              latex: '\\alpha^n + \\beta^n = e^{i\\frac{n\\pi}{3}} + e^{-i\\frac{n\\pi}{3}} = 2\\cos\\left(\\frac{n\\pi}{3}\\right)',
            },
          ],
          answerLatex: '\\alpha^n + \\beta^n = 2\\cos\\left(\\frac{n\\pi}{3}\\right)',
        },
        {
          id: 'ch1-pr8',
          number: '۸',
          difficulty: 'پایه',
          question: 'درستی تساوی $(1+\\sqrt{3}i)^n + (1-\\sqrt{3}i)^n = 2^{n+1}\\cos\\left(\\frac{n\\pi}{3}\\right)$ را اثبات کنید.',
          hint: '$1 \\pm \\sqrt{3}i = 2e^{\\pm i\\pi/3}$.',
          steps: [
            {
              label: 'تبدیل دو پایه به فرم قطبی',
              text: 'اندازه هر دو عدد $r = \\sqrt{1+3} = 2$ است؛ عدد اول در ربع اول ($\\theta = \\frac{\\pi}{3}$) و عدد دوم در ربع چهارم ($\\theta = -\\frac{\\pi}{3}$) قرار دارد:',
              latex: '1 + \\sqrt{3}i = 2e^{i\\frac{\\pi}{3}}, \\qquad 1 - \\sqrt{3}i = 2e^{-i\\frac{\\pi}{3}}',
            },
            {
              label: 'اعمال دستور دموآور',
              text: 'هر دو پایه را به توان $n$ می‌رسانیم:',
              latex: '(1+\\sqrt{3}i)^n = 2^n e^{i\\frac{n\\pi}{3}}, \\qquad (1-\\sqrt{3}i)^n = 2^n e^{-i\\frac{n\\pi}{3}}',
            },
            {
              label: 'جمع دو عبارت و ساده‌سازی',
              text: 'با فاکتورگیری از $2^n$ و استفاده از $e^{i\\phi} + e^{-i\\phi} = 2\\cos\\phi$ تساوی ثابت می‌شود:',
              latex: '2^n\\left(e^{i\\frac{n\\pi}{3}} + e^{-i\\frac{n\\pi}{3}}\\right) = 2^n\\left(2\\cos\\frac{n\\pi}{3}\\right) = 2^{n+1}\\cos\\left(\\frac{n\\pi}{3}\\right)',
            },
          ],
          answerLatex: '2^{n+1}\\cos\\left(\\frac{n\\pi}{3}\\right)',
        },
        {
          id: 'ch1-pr9',
          number: '۹',
          difficulty: 'چالشی',
          question: 'اگر $\\alpha, \\beta, \\gamma$ زوایای یک مثلث باشند، حاصل $(\\sin\\alpha+i\\cos\\alpha)^{1389}(\\sin\\beta+i\\cos\\beta)^{1389}(\\sin\\gamma+i\\cos\\gamma)^{1389}$ را بیابید.',
          hint: '$\\sin\\theta + i\\cos\\theta = i(\\cos\\theta - i\\sin\\theta) = i e^{-i\\theta}$ است و $\\alpha+\\beta+\\gamma=\\pi$.',
          steps: [
            {
              label: 'تبدیل هر پرانتز به فرم نمایی',
              text: 'با فاکتورگیری از $i$ (و توجه به $\\frac{1}{i} = -i$) هر پرانتز را به فرم اویلر می‌نویسیم:',
              latex: '\\sin\\theta + i\\cos\\theta = i(\\cos\\theta - i\\sin\\theta) = i e^{-i\\theta}',
            },
            {
              label: 'ضرب سه عامل و جمع توان‌ها',
              text: 'هر سه عامل را به توان $1389$ رسانده و در هم ضرب می‌کنیم تا زوایای مثلث در توان $e$ جمع شوند:',
              latex: '(i e^{-i\\alpha})^{1389}(i e^{-i\\beta})^{1389}(i e^{-i\\gamma})^{1389} = i^{3\\times 1389}\\, e^{-i\\cdot 1389(\\alpha+\\beta+\\gamma)}',
            },
            {
              label: 'جایگذاری جمع زوایای مثلث و محاسبه نهایی',
              text: 'داریم $\\alpha+\\beta+\\gamma = \\pi$ و $4167 \\equiv 3 \\pmod 4$ پس $i^{4167} = -i$ و چون $1389$ فرد است $e^{-i 1389\\pi} = -1$:',
              latex: 'i^{4167}\\, e^{-i\\cdot 1389\\pi} = (-i)(-1) = i',
            },
          ],
          answerLatex: 'i',
        },
        {
          id: 'ch1-pr10',
          number: '۱۰',
          difficulty: 'چالشی',
          question: 'مقادیر اصلی $A = i^{i^3}$ و $B = i^i$ را بیابید.',
          hint: 'از تعریف $w^z = e^{z\\ln w}$ و $i = e^{i\\pi/2}$ استفاده کنید.',
          steps: [
            {
              label: 'نمایش قطبی اصلی عدد i',
              text: 'عدد $i$ روی نیم‌محور مثبت موهومی قرار دارد؛ پس $r = 1$ و زاویه اصلی آن $\\theta = \\frac{\\pi}{2}$ است:',
              latex: 'i = e^{i\\frac{\\pi}{2}} \\implies \\operatorname{Ln}(i) = i\\frac{\\pi}{2}',
            },
            {
              label: 'محاسبه مقدار اصلی B',
              text: 'با استفاده از تعریف توان مختلط $w^z = e^{z\\operatorname{Ln}(w)}$ و رابطه $i^2 = -1$ داریم:',
              latex: 'B = i^i = e^{i\\operatorname{Ln}(i)} = e^{i\\left(i\\frac{\\pi}{2}\\right)} = e^{-\\frac{\\pi}{2}}',
            },
            {
              label: 'محاسبه مقدار اصلی A',
              text: 'ابتدا توان بالایی را ساده می‌کنیم ($i^3 = -i$) و سپس مقدار اصلی را به دست می‌آوریم:',
              latex: 'A = i^{i^3} = i^{-i} = e^{-i\\left(i\\frac{\\pi}{2}\\right)} = e^{-i^2\\frac{\\pi}{2}} = e^{\\frac{\\pi}{2}}',
            },
          ],
          answerLatex: 'A = e^{\\pi/2}, \\quad B = e^{-\\pi/2}',
        },
        {
          id: 'ch1-pr13',
          number: '۱۳',
          difficulty: 'پایه',
          question: 'اگر $z + \\frac{1}{z} = 2\\cos\\left(\\frac{\\pi}{12}\\right)$ باشد، حاصل $z^6 + \\frac{1}{z^6}$ را بیابید.',
          hint: 'دقیقاً مطابق مثال ۹ داریم $z^n + z^{-n} = 2\\cos(n\\theta)$.',
          steps: [
            {
              label: 'یافتن z و معکوس آن به فرم قطبی',
              text: 'با ضرب طرفین در $z$ داریم $z^2 - 2z\\cos\\frac{\\pi}{12} + 1 = 0$ که ریشه‌های آن برابرند با:',
              latex: 'z = \\cos\\frac{\\pi}{12} \\pm i\\sin\\frac{\\pi}{12} = e^{\\pm i\\frac{\\pi}{12}}, \\qquad \\frac{1}{z} = e^{\\mp i\\frac{\\pi}{12}}',
            },
            {
              label: 'اعمال دستور دموآور برای توان ۶',
              text: 'هر دو عبارت $z$ و $\\frac{1}{z}$ را به توان ۶ می‌رسانیم:',
              latex: 'z^6 = e^{\\pm i\\frac{6\\pi}{12}} = e^{\\pm i\\frac{\\pi}{2}}, \\qquad \\frac{1}{z^6} = e^{\\mp i\\frac{\\pi}{2}}',
            },
            {
              label: 'جمع دو عبارت و محاسبه نهایی',
              text: 'با استفاده از اتحاد اویلر $e^{i\\alpha} + e^{-i\\alpha} = 2\\cos\\alpha$ حاصل برابر صفر می‌شود:',
              latex: 'z^6 + \\frac{1}{z^6} = e^{\\pm i\\frac{\\pi}{2}} + e^{\\mp i\\frac{\\pi}{2}} = 2\\cos\\left(\\frac{\\pi}{2}\\right) = 0',
            },
          ],
          answerLatex: '0',
        },
        {
          id: 'ch1-pr14',
          number: '۱۴',
          examTag: 'خواجه نصیر',
          difficulty: 'امتحانی',
          question: 'ثابت کنید $\\left(\\frac{1+i\\tan\\theta}{1-i\\tan\\theta}\\right)^n = \\frac{1+i\\tan(n\\theta)}{1-i\\tan(n\\theta)}$.',
          hint: '$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ بگذارید و صورت و مخرج را در $\\cos\\theta$ ضرب کنید.',
          steps: [
            {
              label: 'تبدیل کسر به فرم اویلر',
              text: 'با جایگذاری $\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}$ و ضرب صورت و مخرج در $\\cos\\theta$ داریم:',
              latex: '\\frac{1+i\\tan\\theta}{1-i\\tan\\theta} = \\frac{\\cos\\theta + i\\sin\\theta}{\\cos\\theta - i\\sin\\theta} = \\frac{e^{i\\theta}}{e^{-i\\theta}} = e^{2i\\theta}',
            },
            {
              label: 'اعمال توان n با دموآور',
              text: 'کسر را به توان $n$ رسانده و دوباره به نسبت دو عدد مختلط مزدوج می‌شکنیم:',
              latex: '(e^{2i\\theta})^n = e^{2in\\theta} = \\frac{e^{in\\theta}}{e^{-in\\theta}} = \\frac{\\cos(n\\theta) + i\\sin(n\\theta)}{\\cos(n\\theta) - i\\sin(n\\theta)}',
            },
            {
              label: 'تقسیم بر cos(nθ) و بازگشت به تانژانت',
              text: 'صورت و مخرج را بر $\\cos(n\\theta)$ تقسیم می‌کنیم تا سمت راست تساوی حاصل شود:',
              latex: '\\frac{\\frac{\\cos(n\\theta)}{\\cos(n\\theta)} + i\\frac{\\sin(n\\theta)}{\\cos(n\\theta)}}{\\frac{\\cos(n\\theta)}{\\cos(n\\theta)} - i\\frac{\\sin(n\\theta)}{\\cos(n\\theta)}} = \\frac{1 + i\\tan(n\\theta)}{1 - i\\tan(n\\theta)}',
            },
          ],
          answerLatex: '\\left(\\frac{1+i\\tan\\theta}{1-i\\tan\\theta}\\right)^n = \\frac{1+i\\tan(n\\theta)}{1-i\\tan(n\\theta)}',
        },
        {
          id: 'ch1-pr15',
          number: '۱۵',
          difficulty: 'امتحانی',
          question: 'ثابت کنید $(1+\\cos\\alpha+i\\sin\\alpha)^n = 2^n\\cos^n\\left(\\frac{\\alpha}{2}\\right)\\left(\\cos\\frac{n\\alpha}{2}+i\\sin\\frac{n\\alpha}{2}\\right)$.',
          hint: 'از اتحادهای نصف کمان $1+\\cos\\alpha = 2\\cos^2\\frac{\\alpha}{2}$ و $\\sin\\alpha = 2\\sin\\frac{\\alpha}{2}\\cos\\frac{\\alpha}{2}$ استفاده کنید.',
          steps: [
            {
              label: 'جایگذاری اتحادهای نصف کمان',
              text: 'با استفاده از $1+\\cos\\alpha = 2\\cos^2\\frac{\\alpha}{2}$ و $\\sin\\alpha = 2\\sin\\frac{\\alpha}{2}\\cos\\frac{\\alpha}{2}$ داخل پرانتز را بازنویسی می‌کنیم:',
              latex: '1 + \\cos\\alpha + i\\sin\\alpha = 2\\cos^2\\left(\\frac{\\alpha}{2}\\right) + 2i\\sin\\left(\\frac{\\alpha}{2}\\right)\\cos\\left(\\frac{\\alpha}{2}\\right)',
            },
            {
              label: 'فاکتورگیری و تبدیل به فرم نمایی',
              text: 'از $2\\cos\\frac{\\alpha}{2}$ فاکتور می‌گیریم تا فرم قطبی داخل پرانتز ظاهر شود:',
              latex: '1 + \\cos\\alpha + i\\sin\\alpha = 2\\cos\\left(\\frac{\\alpha}{2}\\right)\\left(\\cos\\frac{\\alpha}{2} + i\\sin\\frac{\\alpha}{2}\\right) = 2\\cos\\left(\\frac{\\alpha}{2}\\right) e^{i\\frac{\\alpha}{2}}',
            },
            {
              label: 'اعمال دستور دموآور برای توان n',
              text: 'هر دو عامل را به توان $n$ می‌رسانیم و نتیجه را به شکل مثلثاتی می‌نویسیم:',
              latex: '(1+\\cos\\alpha+i\\sin\\alpha)^n = 2^n\\cos^n\\left(\\frac{\\alpha}{2}\\right) e^{i\\frac{n\\alpha}{2}} = 2^n\\cos^n\\left(\\frac{\\alpha}{2}\\right)\\left(\\cos\\frac{n\\alpha}{2}+i\\sin\\frac{n\\alpha}{2}\\right)',
            },
          ],
          answerLatex: '2^n\\cos^n\\left(\\frac{\\alpha}{2}\\right)\\left(\\cos\\frac{n\\alpha}{2}+i\\sin\\frac{n\\alpha}{2}\\right)',
        },
        {
          id: 'ch1-pr16',
          number: '۱۶',
          examTag: 'خواجه نصیر',
          difficulty: 'چالشی',
          question: 'ثابت کنید $\\frac{1+\\sin\\theta+i\\cos\\theta}{1+\\sin\\theta-i\\cos\\theta} = \\sin\\theta+i\\cos\\theta$ و از آن نتیجه بگیرید $(1+\\sin\\frac{\\pi}{5}+i\\cos\\frac{\\pi}{5})^{10} + (1+\\sin\\frac{\\pi}{5}-i\\cos\\frac{\\pi}{5})^{10} = 0$.',
          hint: '$z = \\sin\\theta+i\\cos\\theta$ روی دایره واحد است پس $\\bar{z} = 1/z$ و $\\frac{1+z}{1+1/z} = z$.',
          steps: [
            {
              label: 'اثبات قسمت اول با تعریف z روی دایره واحد',
              text: 'با تعریف $z = \\sin\\theta + i\\cos\\theta$ داریم $|z|^2 = \\sin^2\\theta + \\cos^2\\theta = 1$، پس $\\bar{z} = \\frac{1}{z}$:',
              latex: '\\frac{1+\\sin\\theta+i\\cos\\theta}{1+\\sin\\theta-i\\cos\\theta} = \\frac{1+z}{1+\\bar{z}} = \\frac{1+z}{1+\\frac{1}{z}} = \\frac{z(1+z)}{z+1} = z = \\sin\\theta + i\\cos\\theta',
            },
            {
              label: 'تبدیل z به فرم قطبی برای θ = π/5',
              text: 'با $\\sin\\theta = \\cos(\\frac{\\pi}{2}-\\theta)$ و $\\cos\\theta = \\sin(\\frac{\\pi}{2}-\\theta)$ برای $\\theta = \\frac{\\pi}{5}$ زاویه برابر $\\frac{3\\pi}{10}$ می‌شود:',
              latex: 'z = \\cos\\frac{3\\pi}{10} + i\\sin\\frac{3\\pi}{10} = e^{i\\frac{3\\pi}{10}} \\implies z^{10} = e^{i\\frac{30\\pi}{10}} = e^{i3\\pi} = -1',
            },
            {
              label: 'نتیجه‌گیری برای مجموع توان‌های ۱۰',
              text: 'دو طرف اتحاد قسمت اول را به توان ۱۰ رسانده و $z^{10} = -1$ را جایگذاری می‌کنیم:',
              latex: '\\left(\\frac{1+z}{1+\\bar{z}}\\right)^{10} = z^{10} = -1 \\implies (1+z)^{10} = -(1+\\bar{z})^{10} \\implies (1+z)^{10} + (1+\\bar{z})^{10} = 0',
            },
          ],
          answerLatex: '\\left(1+\\sin\\frac{\\pi}{5}+i\\cos\\frac{\\pi}{5}\\right)^{10} + \\left(1+\\sin\\frac{\\pi}{5}-i\\cos\\frac{\\pi}{5}\\right)^{10} = 0',
        },
      ],
    },
    {
      id: 'ch1-s5',
      title: 'ریشه‌های nام عدد مختلط',
      tag: 'ریشه‌گیری مختلط',
      intuition:
        'هر عدد مختلط غیرصفر دقیقاً $n$ ریشه $n$ام متمایز دارد که روی دایره‌ای به شعاع $r^{1/n}$ و با فاصله زاویه‌ای مساوی $\\frac{2\\pi}{n}$ چیده شده‌اند (رئوس یک $n$-ضلعی منتظم). یک چک سریع و طلایی سر جلسه امتحان: مجموع همه ریشه‌ها باید دقیقاً صفر شود.',
      formulas: [
        {
          title: 'فرمول ریشه‌های nام',
          latex: 'z_k = r^{\\frac{1}{n}} e^{i\\frac{2k\\pi + \\theta}{n}}, \\qquad k = 0, 1, \\dots, n-1',
          plainExplain: 'اولین ریشه با $k=0$ در زاویه $\\theta/n$ است و برای هر ریشه بعدی کافی است $\\frac{2\\pi}{n}$ به زاویه اضافه کنید.',
        },
      ],
      tip: {
        title: 'آزمون صحت فوری',
        body: 'پس از محاسبه همه ریشه‌های $n$ام، آن‌ها را با هم جمع کنید؛ اگر مجموعشان برابر $0$ نشد، حتماً در زاویه یکی از ریشه‌ها اشتباه کرده‌اید.',
      },
      checkpoint: {
        id: 'ch1-cp2',
        prompt: 'ریشه‌های چهارم عدد $-1$ روی صفحه مختلط چه شکلی می‌سازند؟',
        options: [
          'مربعی با رئوس در زوایای ۴۵، ۱۳۵، ۲۲۵ و ۳۱۵ درجه',
          'مربعی روی محورهای حقیقی و موهومی',
          'مثلث متساوی‌الاضلاع',
          'دو نقطه روی محور موهومی',
        ],
        correctIndex: 0,
        feedback: 'چون $-1 = e^{i\\pi}$ است، اولین ریشه چهارم در $\\pi/4$ (۴۵ درجه) قرار می‌گیرد و بقیه با گام ۹۰ درجه می‌چرخند.',
      },
      examples: [
        {
          id: 'ch1-ex10',
          number: '۱۰',
          examTag: 'خواجه نصیر — اردیبهشت ۹۸',
          question: 'عدد مختلط $z = (1+i)^6 + 8i - 8$ را در نظر بگیرید. الف) نمایش قطبی $z$ و ب) ریشه‌های سوم $z$ را بیابید.',
          hint: 'ابتدا $(1+i)^6$ را با دموآور ساده کنید تا خود $z$ به یک عدد ساده تبدیل شود.',
          steps: [
            {
              label: 'محاسبه (1+i)^6 با دستور دموآور',
              text: 'برای $1+i$ در ربع اول داریم $r = \\sqrt{2}$ و $\\theta = \\frac{\\pi}{4}$؛ با به توان ۶ رساندن داریم:',
              latex: '1 + i = \\sqrt{2}e^{i\\frac{\\pi}{4}} \\implies (1+i)^6 = (\\sqrt{2})^6 e^{i\\frac{6\\pi}{4}} = 8 e^{i\\frac{3\\pi}{2}} = -8i',
            },
            {
              label: 'ساده‌سازی z و نمایش قطبی (بخش الف)',
              text: 'با جایگذاری $(1+i)^6 = -8i$، عدد $z$ روی نیم‌محور منفی حقیقی ($\\theta = \\pi$) قرار می‌گیرد:',
              latex: 'z = -8i + 8i - 8 = -8 \\implies r = 8,\\; \\theta = \\pi \\implies z = 8e^{i\\pi}',
            },
            {
              label: 'نوشتن فرم کلی ریشه‌های سوم',
              text: 'با شعاع $8^{1/3} = 2$ و $\\theta = \\pi$، فرمول کلی ریشه‌های سوم برای $k = 0, 1, 2$ برابر است با:',
              latex: 'z_k = 2\\left(\\cos\\frac{2k\\pi + \\pi}{3} + i\\sin\\frac{2k\\pi + \\pi}{3}\\right) = 2e^{i\\frac{(2k+1)\\pi}{3}}, \\quad k = 0, 1, 2',
            },
            {
              label: 'محاسبه تک‌تک ریشه‌های سوم (بخش ب)',
              text: 'با قرار دادن $k = 0, 1, 2$ هر سه ریشه به دست می‌آیند (مجموع آن‌ها برابر $0$ است):',
              latex: 'z_0 = 2e^{i\\frac{\\pi}{3}} = 1+\\sqrt{3}i, \\quad z_1 = 2e^{i\\pi} = -2, \\quad z_2 = 2e^{i\\frac{5\\pi}{3}} = 1-\\sqrt{3}i',
            },
          ],
          answerLatex: 'z = 8e^{i\\pi}, \\quad \\text{ریشه‌ها: } 1+\\sqrt{3}i,\\; -2,\\; 1-\\sqrt{3}i',
        },
        {
          id: 'ch1-ex11',
          number: '۱۱',
          question: 'معادله $z^4 = \\left(\\frac{1-\\sqrt{3}i}{1+\\sqrt{3}i}\\right)^3$ را حل کنید.',
          hint: 'سمت راست را قطبی کنید؛ متوجه می‌شوید برابر $e^{-2\\pi i} = 1$ است.',
          steps: [
            {
              label: 'تبدیل کسر سمت راست به فرم قطبی',
              text: 'اندازه صورت و مخرج برابر $2$ و زوایای آن‌ها $-\\frac{\\pi}{3}$ (ربع چهارم) و $\\frac{\\pi}{3}$ (ربع اول) است:',
              latex: '\\frac{1-\\sqrt{3}i}{1+\\sqrt{3}i} = \\frac{2e^{-i\\frac{\\pi}{3}}}{2e^{i\\frac{\\pi}{3}}} = e^{-i\\frac{2\\pi}{3}}',
            },
            {
              label: 'اعمال توان ۳ و ساده‌سازی معادله',
              text: 'با به توان ۳ رساندن سمت راست، معادله به ریشه‌های چهارم واحد تبدیل می‌شود:',
              latex: 'z^4 = \\left(e^{-i\\frac{2\\pi}{3}}\\right)^3 = e^{-2\\pi i} = 1 = 1 \\cdot e^{i\\cdot 0}',
            },
            {
              label: 'نوشتن فرم کلی ریشه‌های چهارم',
              text: 'با $r = 1$ و $\\theta = 0$، فرم کلی ریشه‌ها برای $k = 0, 1, 2, 3$ برابر است با:',
              latex: 'z_k = e^{i\\frac{2k\\pi + 0}{4}} = e^{i\\frac{k\\pi}{2}}, \\quad k = 0, 1, 2, 3',
            },
            {
              label: 'نمایش تک‌تک چهار ریشه',
              text: 'با مقداردهی $k = 0, 1, 2, 3$ هر چهار ریشه معادله به دست می‌آیند:',
              latex: 'z_0 = e^{0} = 1, \\quad z_1 = e^{i\\frac{\\pi}{2}} = i, \\quad z_2 = e^{i\\pi} = -1, \\quad z_3 = e^{i\\frac{3\\pi}{2}} = -i',
            },
          ],
          answerLatex: 'z \\in \\{1,\\; i,\\; -1,\\; -i\\}',
        },
        {
          id: 'ch1-ex12',
          number: '۱۲',
          question: 'اگر $z_1$ و $z_2$ ریشه‌های غیرحقیقی $z^3 = 1$ باشند، حاصل $(z_1+1)^n + (z_2+1)^n$ را بیابید.',
          hint: 'ریشه‌های غیرحقیقی $-\\frac{1}{2} \\pm \\frac{\\sqrt{3}}{2}i$ هستند؛ با افزودن ۱ به فرم $e^{\\pm i\\pi/3}$ در می‌آیند.',
          steps: [
            {
              label: 'یافتن ریشه‌های غیرحقیقی z^3 = 1',
              text: 'برای $z^3 = 1 = e^{i\\cdot 0}$ داریم $z_k = e^{i\\frac{2k\\pi}{3}}$ ($k=0,1,2$)؛ پس از حذف ریشه حقیقی $z_0 = 1$، دو ریشه دیگر عبارتند از:',
              latex: 'z_1 = e^{i\\frac{2\\pi}{3}} = -\\frac{1}{2} + \\frac{\\sqrt{3}}{2}i, \\qquad z_2 = e^{i\\frac{4\\pi}{3}} = -\\frac{1}{2} - \\frac{\\sqrt{3}}{2}i',
            },
            {
              label: 'محاسبه z1 + 1 و z2 + 1 به فرم قطبی',
              text: 'با افزودن $1$ به هر دو ریشه، به نقاطی با اندازه $1$ در ربع‌های اول و چهارم می‌رسیم:',
              latex: 'z_1 + 1 = \\frac{1}{2} + \\frac{\\sqrt{3}}{2}i = e^{i\\frac{\\pi}{3}}, \\qquad z_2 + 1 = \\frac{1}{2} - \\frac{\\sqrt{3}}{2}i = e^{-i\\frac{\\pi}{3}}',
            },
            {
              label: 'توان nام و جمع با دستور دموآور',
              text: 'هر دو عبارت را به توان $n$ رسانده و با اتحاد اویلر جمع می‌کنیم:',
              latex: '(z_1+1)^n + (z_2+1)^n = e^{i\\frac{n\\pi}{3}} + e^{-i\\frac{n\\pi}{3}} = 2\\cos\\left(\\frac{n\\pi}{3}\\right)',
            },
          ],
          answerLatex: '2\\cos\\left(\\frac{n\\pi}{3}\\right)',
        },
        {
          id: 'ch1-ex13',
          number: '۱۳',
          question: 'ریشه‌های سوم عدد $-i$ را بیابید.',
          hint: '$-i = e^{i3\\pi/2}$ است.',
          steps: [
            {
              label: 'تبدیل عدد -i به فرم قطبی',
              text: 'عدد $-i$ روی نیم‌محور منفی موهومی قرار دارد؛ پس اندازه $r = 1$ و زاویه $\\theta = \\frac{3\\pi}{2}$ است:',
              latex: '-i = 1 \\cdot e^{i\\frac{3\\pi}{2}}',
            },
            {
              label: 'نوشتن فرم کلی ریشه‌های سوم',
              text: 'با قرار دادن $n = 3$ در فرمول ریشه‌های $n$ام برای $k = 0, 1, 2$ داریم:',
              latex: 'z_k = e^{i\\frac{2k\\pi + \\frac{3\\pi}{2}}{3}} = e^{i\\left(\\frac{\\pi}{2} + \\frac{2k\\pi}{3}\\right)}, \\quad k = 0, 1, 2',
            },
            {
              label: 'محاسبه تک‌تک ریشه‌ها برای k = 0, 1, 2',
              text: 'با قرار دادن $k = 0, 1, 2$ زوایای $\\frac{\\pi}{2}$، $\\frac{7\\pi}{6}$ و $\\frac{11\\pi}{6}$ سه ریشه زیر را می‌دهند:',
              latex: 'z_0 = e^{i\\frac{\\pi}{2}} = i, \\quad z_1 = e^{i\\frac{7\\pi}{6}} = -\\frac{\\sqrt{3}}{2}-\\frac{1}{2}i, \\quad z_2 = e^{i\\frac{11\\pi}{6}} = \\frac{\\sqrt{3}}{2}-\\frac{1}{2}i',
            },
          ],
          answerLatex: 'i, \\quad -\\frac{\\sqrt{3}}{2}-\\frac{1}{2}i, \\quad \\frac{\\sqrt{3}}{2}-\\frac{1}{2}i',
        },
        {
          id: 'ch1-ex14',
          number: '۱۴',
          question: 'ریشه‌های دوم، سوم و چهارم عدد $-1$ را بیابید.',
          hint: '$-1 = e^{i\\pi}$ است؛ برای هر فرجه $n$ زاویه اول $\\frac{\\pi}{n}$ و گام چرخش $\\frac{2\\pi}{n}$ خواهد بود.',
          steps: [
            {
              label: 'نمایش قطبی -1 و فرم کلی ریشه‌ها',
              text: 'عدد $-1$ دارای اندازه $r = 1$ و زاویه $\\theta = \\pi$ است؛ بنابراین فرم کلی ریشه‌های $n$ام برابر است با:',
              latex: '-1 = e^{i\\pi} \\implies z_k = e^{i\\frac{2k\\pi + \\pi}{n}}, \\quad k = 0, 1, \\dots, n-1',
            },
            {
              label: 'ریشه‌های دوم (n = 2)',
              text: 'با قرار دادن $k = 0, 1$ زوایای $\\frac{\\pi}{2}$ و $\\frac{3\\pi}{2}$ حاصل می‌شوند:',
              latex: 'z_0 = e^{i\\frac{\\pi}{2}} = i, \\qquad z_1 = e^{i\\frac{3\\pi}{2}} = -i',
            },
            {
              label: 'ریشه‌های سوم (n = 3)',
              text: 'با قرار دادن $k = 0, 1, 2$ زوایای $\\frac{\\pi}{3}$، $\\pi$ و $\\frac{5\\pi}{3}$ به دست می‌آیند:',
              latex: 'z_0 = e^{i\\frac{\\pi}{3}} = \\frac{1}{2}+\\frac{\\sqrt{3}}{2}i, \\qquad z_1 = e^{i\\pi} = -1, \\qquad z_2 = e^{i\\frac{5\\pi}{3}} = \\frac{1}{2}-\\frac{\\sqrt{3}}{2}i',
            },
            {
              label: 'ریشه‌های چهارم (n = 4)',
              text: 'با قرار دادن $k = 0, 1, 2, 3$ زوایای $\\frac{\\pi}{4}, \\frac{3\\pi}{4}, \\frac{5\\pi}{4}, \\frac{7\\pi}{4}$ چهار ریشه زیر را می‌دهند:',
              latex: 'z_0 = \\frac{\\sqrt{2}}{2}+\\frac{\\sqrt{2}}{2}i, \\; z_1 = -\\frac{\\sqrt{2}}{2}+\\frac{\\sqrt{2}}{2}i, \\; z_2 = -\\frac{\\sqrt{2}}{2}-\\frac{\\sqrt{2}}{2}i, \\; z_3 = \\frac{\\sqrt{2}}{2}-\\frac{\\sqrt{2}}{2}i',
            },
          ],
          answerLatex: 'n=2:\\{\\pm i\\},\\; n=3:\\{-1,\\tfrac{1\\pm\\sqrt{3}i}{2}\\},\\; n=4:\\{\\tfrac{\\pm\\sqrt{2}\\pm\\sqrt{2}i}{2}\\}',
        },
      ],
      exercises: [
        {
          id: 'ch1-pr17',
          number: '۱۷',
          difficulty: 'پایه',
          question: 'ریشه‌های سوم و چهارم عدد $i$ را بیابید.',
          hint: '$i = e^{i\\pi/2}$ است.',
          steps: [
            {
              label: 'تبدیل عدد i به فرم قطبی',
              text: 'عدد $i$ روی نیم‌محور مثبت موهومی قرار دارد؛ پس $r = 1$ و $\\theta = \\frac{\\pi}{2}$ است:',
              latex: 'i = 1 \\cdot e^{i\\frac{\\pi}{2}}',
            },
            {
              label: 'فرم کلی و محاسبه ریشه‌های سوم (n = 3)',
              text: 'با $z_k = e^{i\\left(\\frac{\\pi}{6} + \\frac{2k\\pi}{3}\\right)}$ برای $k = 0, 1, 2$ (زوایای $\\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\frac{3\\pi}{2}$) داریم:',
              latex: 'z_0 = \\frac{\\sqrt{3}}{2}+\\frac{1}{2}i, \\quad z_1 = -\\frac{\\sqrt{3}}{2}+\\frac{1}{2}i, \\quad z_2 = -i',
            },
            {
              label: 'نوشتن فرم کلی ریشه‌های چهارم (n = 4)',
              text: 'با قرار دادن $n = 4$ در فرمول ریشه‌ها برای $k = 0, 1, 2, 3$ داریم:',
              latex: 'w_k = e^{i\\frac{2k\\pi + \\pi/2}{4}} = e^{i\\left(\\frac{\\pi}{8}+\\frac{k\\pi}{2}\\right)}, \\quad k=0,1,2,3',
            },
            {
              label: 'نمایش تک‌تک ریشه‌های چهارم',
              text: 'با مقداردهی $k = 0, 1, 2, 3$ هر چهار ریشه روی دایره واحد مشخص می‌شوند:',
              latex: 'w_0 = e^{i\\frac{\\pi}{8}}, \\quad w_1 = e^{i\\frac{5\\pi}{8}}, \\quad w_2 = e^{i\\frac{9\\pi}{8}}, \\quad w_3 = e^{i\\frac{13\\pi}{8}}',
            },
          ],
          answerLatex: 'n=3:\\{\\pm\\tfrac{\\sqrt{3}}{2}+\\tfrac{1}{2}i, -i\\},\\; n=4:\\{e^{i(\\frac{\\pi}{8}+\\frac{k\\pi}{2})}\\}',
        },
        {
          id: 'ch1-pr18',
          number: '۱۸',
          difficulty: 'پایه',
          question: 'ریشه‌های چهارم عدد مختلط $-8 + 8\\sqrt{3}i$ را بیابید.',
          hint: 'اندازه $r=16$ و زاویه در ربع دوم $\\theta = \\frac{2\\pi}{3}$ است.',
          steps: [
            {
              label: 'محاسبه اندازه r و تعیین ربع مختصاتی',
              text: 'چون $x = -8 < 0$ و $y = 8\\sqrt{3} > 0$ است، نقطه در ربع دوم قرار دارد:',
              latex: 'r = \\sqrt{(-8)^2 + (8\\sqrt{3})^2} = \\sqrt{64 + 192} = \\sqrt{256} = 16',
            },
            {
              label: 'یافتن زاویه و فرم قطبی',
              text: 'در ربع دوم داریم $\\tan\\alpha = \\left|\\frac{8\\sqrt{3}}{-8}\\right| = \\sqrt{3} \\implies \\alpha = \\frac{\\pi}{3}$، پس $\\theta = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}$:',
              latex: '-8 + 8\\sqrt{3}i = 16 e^{i\\frac{2\\pi}{3}}',
            },
            {
              label: 'نوشتن فرم کلی ریشه‌های چهارم',
              text: 'با شعاع $16^{1/4} = 2$ و تقسیم زاویه بر ۴، فرمول کلی برای $k = 0, 1, 2, 3$ برابر است با:',
              latex: 'z_k = 2 e^{i\\frac{2k\\pi + 2\\pi/3}{4}} = 2 e^{i\\left(\\frac{\\pi}{6} + \\frac{k\\pi}{2}\\right)}, \\quad k = 0, 1, 2, 3',
            },
            {
              label: 'محاسبه تک‌تک چهار ریشه',
              text: 'با قرار دادن $k = 0, 1, 2, 3$ (زوایای $\\frac{\\pi}{6}, \\frac{2\\pi}{3}, \\frac{7\\pi}{6}, \\frac{5\\pi}{3}$) هر چهار ریشه به دست می‌آیند:',
              latex: 'z_0 = \\sqrt{3}+i, \\quad z_1 = -1+\\sqrt{3}i, \\quad z_2 = -\\sqrt{3}-i, \\quad z_3 = 1-\\sqrt{3}i',
            },
          ],
          answerLatex: '\\pm(\\sqrt{3}+i), \\quad \\pm(-1+\\sqrt{3}i)',
        },
        {
          id: 'ch1-pr20',
          number: '۲۰',
          difficulty: 'امتحانی',
          question: 'فرض کنید $z_1, z_2, z_3, z_4$ ریشه‌های چهارم $4e^{i\\frac{4\\pi}{3}}$ باشند به‌طوری‌که هر $z_i$ در ربع $i$ام قرار دارد. مقدار $\\frac{z_3+z_4}{z_1+z_2}$ را بیابید.',
          hint: 'ریشه‌های چهارم روی دو قطر عمود بر هم قرار دارند؛ پس $z_3 = -z_1$ و $z_4 = -z_2$!',
          steps: [
            {
              label: 'نوشتن فرم کلی ریشه‌های چهارم',
              text: 'با شعاع $4^{1/4} = \\sqrt{2}$ و $\\theta = \\frac{4\\pi}{3}$، فرم کلی ریشه‌ها برای $k = 0, 1, 2, 3$ برابر است با:',
              latex: 'w_k = \\sqrt{2}\\, e^{i\\frac{2k\\pi + 4\\pi/3}{4}} = \\sqrt{2}\\, e^{i\\left(\\frac{\\pi}{3} + \\frac{k\\pi}{2}\\right)}, \\quad k = 0, 1, 2, 3',
            },
            {
              label: 'تعیین ربع هر ریشه و نام‌گذاری z1 تا z4',
              text: 'با جایگذاری $k = 0, 1, 2, 3$ دقیقاً یک ریشه در هر ربع قرار می‌گیرد:',
              latex: 'z_1 = \\sqrt{2}e^{i\\frac{\\pi}{3}}\\;(\\text{ربع ۱}), \\; z_2 = \\sqrt{2}e^{i\\frac{5\\pi}{6}}\\;(\\text{ربع ۲}), \\; z_3 = \\sqrt{2}e^{i\\frac{4\\pi}{3}}\\;(\\text{ربع ۳}), \\; z_4 = \\sqrt{2}e^{i\\frac{11\\pi}{6}}\\;(\\text{ربع ۴})',
            },
            {
              label: 'استفاده از تقارن مرکزی و محاسبه کسر',
              text: 'چون اختلاف زاویه $z_3$ با $z_1$ و نیز $z_4$ با $z_2$ دقیقاً $\\pi$ است، داریم $z_3 = -z_1$ و $z_4 = -z_2$:',
              latex: '\\frac{z_3+z_4}{z_1+z_2} = \\frac{-z_1 - z_2}{z_1+z_2} = \\frac{-(z_1+z_2)}{z_1+z_2} = -1',
            },
          ],
          answerLatex: '-1',
        },
      ],
    },
    {
      id: 'ch1-s6',
      title: 'حل معادلات چندجمله‌ای و کسری مختلط',
      tag: 'معادلات مختلط',
      intuition:
        'برای حل معادلات درجه‌بالا در اعداد مختلط، معمولاً یا با دسته‌بندی و فاکتورگیری معادله را به عوامل ساده‌تر می‌شکنیم، یا از مجموع تصاعد هندسی $1+z+\\dots+z^{n-1}=\\frac{z^n-1}{z-1}$ و تغییر متغیر $w = \\frac{1+z}{1-z}$ استفاده می‌کنیم.',
      examples: [
        {
          id: 'ch1-ex15',
          number: '۱۵',
          question: 'معادله $1 + iz + z^2 - iz^3 + z^4 + iz^5 = 0$ را حل کنید.',
          hint: 'جملات زوج و فرد را جداگانه دسته‌بندی کنید تا از $(1 - z^2 + z^4)$ فاکتور بگیرید.',
          steps: [
            {
              label: 'دسته‌بندی و فاکتورگیری معادله',
              text: 'با اصلاح علامت‌ها مطابق جزوه و دسته‌بندی جملات زوج و فرد، معادله به حاصل‌ضرب دو عامل تجزیه می‌شود:',
              latex: '(1 - z^2 + z^4) + iz(1 - z^2 + z^4) = 0 \\implies (1 - z^2 + z^4)(1 + iz) = 0',
            },
            {
              label: 'یافتن ریشه عامل خطی',
              text: 'از صفر قرار دادن عامل اول، نخستین ریشه به دست می‌آید:',
              latex: '1 + iz = 0 \\implies z = -\\frac{1}{i} = i',
            },
            {
              label: 'حل معادله درجه ۴ با تغییر متغیر',
              text: 'با قرار دادن $w = z^2$ معادله $w^2 - w + 1 = 0$ را حل کرده و ریشه‌ها را به فرم قطبی می‌نویسیم:',
              latex: 'w = \\frac{1 \\pm \\sqrt{-3}}{2} = \\frac{1}{2} \\pm \\frac{\\sqrt{3}}{2}i = e^{\\pm i\\frac{\\pi}{3}}',
            },
            {
              label: 'ریشه‌گیری دوم و نمایش تمام ریشه‌ها',
              text: 'برای هر دو مقدار $w = e^{\\pm i\\pi/3}$ ریشه‌های دوم را با $k = 0, 1$ محاسبه می‌کنیم:',
              latex: 'z = \\pm e^{i\\frac{\\pi}{6}} = \\pm\\left(\\frac{\\sqrt{3}}{2}+\\frac{1}{2}i\\right), \\qquad z = \\pm e^{-i\\frac{\\pi}{6}} = \\pm\\left(\\frac{\\sqrt{3}}{2}-\\frac{1}{2}i\\right)',
            },
          ],
          answerLatex: 'z = i, \\quad z = \\pm\\frac{\\sqrt{3}}{2} \\pm \\frac{1}{2}i',
        },
        {
          id: 'ch1-ex16',
          number: '۱۶',
          examTag: 'خواجه نصیر',
          question: 'نشان دهید جواب معادله $(1+z)^5 = (1-z)^5$ برابر است با $z_k = i\\tan\\left(\\frac{k\\pi}{5}\\right)$.',
          hint: 'طرفین را بر $(1-z)^5$ تقسیم کنید و $w = \\frac{1+z}{1-z}$ بگذارید.',
          steps: [
            {
              label: 'تقسیم دو طرف و تغییر متغیر w',
              text: 'واضح است $z = 1$ ریشه نیست ($2^5 \\ne 0$)؛ پس دو طرف را بر $(1-z)^5$ تقسیم کرده و $w = \\frac{1+z}{1-z}$ می‌گذاریم:',
              latex: '\\left(\\frac{1+z}{1-z}\\right)^5 = 1 \\implies w^5 = 1',
            },
            {
              label: 'یافتن ریشه‌های پنجم واحد',
              text: 'با نوشتن $1 = e^{i\\cdot 0}$، پنج ریشه پنجم واحد برای $k = 0, 1, 2, 3, 4$ عبارتند از:',
              latex: 'w_k = e^{i\\frac{2k\\pi}{5}}, \\qquad k = 0, 1, 2, 3, 4',
            },
            {
              label: 'بازگشت به متغیر z',
              text: 'از رابطه $w = \\frac{1+z}{1-z}$ متغیر $z$ را بر حسب $w_k$ حل می‌کنیم:',
              latex: 'w(1-z) = 1+z \\implies z_k = \\frac{w_k - 1}{w_k + 1} = \\frac{e^{i\\frac{2k\\pi}{5}} - 1}{e^{i\\frac{2k\\pi}{5}} + 1}',
            },
            {
              label: 'فاکتورگیری از نصف زاویه و تبدیل به تانژانت',
              text: 'از $e^{i\\frac{k\\pi}{5}}$ در صورت و مخرج فاکتور گرفته و از اتحادهای اویلر استفاده می‌کنیم:',
              latex: 'z_k = \\frac{e^{i\\frac{k\\pi}{5}} - e^{-i\\frac{k\\pi}{5}}}{e^{i\\frac{k\\pi}{5}} + e^{-i\\frac{k\\pi}{5}}} = \\frac{2i\\sin(k\\pi/5)}{2\\cos(k\\pi/5)} = i\\tan\\left(\\frac{k\\pi}{5}\\right)',
            },
          ],
          answerLatex: 'z_k = i\\tan\\left(\\frac{k\\pi}{5}\\right), \\quad k = 0,1,2,3,4',
        },
      ],
      exercises: [
        {
          id: 'ch1-pr19',
          number: '۱۹',
          difficulty: 'امتحانی',
          question: 'معادله $z^5 + z^4 + z^3 + z^2 + z = 0$ را حل کنید.',
          hint: 'ابتدا از $z$ فاکتور بگیرید و سپس طرفین را در $(z-1)$ ضرب کنید تا $z^5 - 1 = 0$ شود.',
          steps: [
            {
              label: 'فاکتورگیری از z و یافتن ریشه اول',
              text: 'ابتدا از $z$ فاکتور می‌گیریم؛ یک ریشه $z = 0$ است و برای بقیه ریشه‌ها داریم:',
              latex: 'z(z^4 + z^3 + z^2 + z + 1) = 0 \\implies z = 0 \\quad \\text{یا} \\quad z^4 + z^3 + z^2 + z + 1 = 0',
            },
            {
              label: 'ضرب در (z - 1) برای تشکیل معادله دوجمله‌ای',
              text: 'چون $z = 1$ در معادله $z^4+z^3+z^2+z+1 = 0$ صدق نمی‌کند ($5 \\ne 0$)، طرفین را در $(z-1)$ ضرب می‌کنیم:',
              latex: '(z-1)(z^4+z^3+z^2+z+1) = 0 \\implies z^5 - 1 = 0 \\quad (z \\ne 1)',
            },
            {
              label: 'نوشتن فرم کلی ریشه‌های پنجم واحد',
              text: 'ریشه‌های معادله $z^5 = 1 = e^{i\\cdot 0}$ برای $k = 0, 1, 2, 3, 4$ عبارتند از:',
              latex: 'z_k = e^{i\\frac{2k\\pi}{5}}, \\quad k = 0, 1, 2, 3, 4',
            },
            {
              label: 'حذف ریشه اضافی z = 1 و نمایش تمام ریشه‌ها',
              text: 'ریشه $k = 0$ همان $z = 1$ است که باید حذف شود؛ بنابراین هر ۵ ریشه اصلی عبارتند از:',
              latex: 'z = 0, \\quad z_1 = e^{i\\frac{2\\pi}{5}}, \\quad z_2 = e^{i\\frac{4\\pi}{5}}, \\quad z_3 = e^{i\\frac{6\\pi}{5}}, \\quad z_4 = e^{i\\frac{8\\pi}{5}}',
            },
          ],
          answerLatex: 'z = 0, \\quad z_k = e^{i\\frac{2k\\pi}{5}} \\; (k=1,2,3,4)',
        },
        {
          id: 'ch1-pr21',
          number: '۲۱',
          difficulty: 'چالشی',
          question: 'اگر $z = e^{i\\theta}$ (روی دایره واحد، با $r=1$) باشد، ثابت کنید $\\operatorname{Re}\\left(\\sqrt{\\frac{1+z}{1-z}}\\right) = \\pm\\sqrt{\\frac{1}{2}\\cot\\frac{\\theta}{2}}$.',
          hint: 'عبارت $\\frac{1+e^{i\\theta}}{1-e^{i\\theta}}$ را با فاکتورگیری $e^{i\\theta/2}$ ساده کنید تا به $i\\cot\\frac{\\theta}{2}$ برسید.',
          steps: [
            {
              label: 'ساده‌سازی کسر زیر رادیکال با نصف زاویه',
              text: 'با قرار دادن $z = e^{i\\theta}$ و فاکتور گرفتن از $e^{i\\theta/2}$ در صورت و مخرج داریم:',
              latex: '\\frac{1+e^{i\\theta}}{1-e^{i\\theta}} = \\frac{e^{i\\theta/2}(e^{-i\\theta/2}+e^{i\\theta/2})}{e^{i\\theta/2}(e^{-i\\theta/2}-e^{i\\theta/2})} = \\frac{2\\cos(\\theta/2)}{-2i\\sin(\\theta/2)} = i\\cot\\frac{\\theta}{2}',
            },
            {
              label: 'محاسبه ریشه دوم عدد i به فرم قطبی',
              text: 'چون $i = e^{i\\frac{\\pi}{2}}$ است، دو ریشه دوم آن برای $k = 0, 1$ برابرند با:',
              latex: '\\sqrt{i} = e^{i\\left(\\frac{\\pi}{4} + k\\pi\\right)} = \\pm\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right) = \\pm\\frac{1+i}{\\sqrt{2}}',
            },
            {
              label: 'ریشه‌گیری و استخراج قسمت حقیقی',
              text: 'برای $\\cot(\\theta/2) \\ge 0$ از عبارت زیر رادیکال جذر گرفته و بخش حقیقی آن را جدا می‌کنیم:',
              latex: '\\sqrt{i\\cot\\frac{\\theta}{2}} = \\pm\\frac{1+i}{\\sqrt{2}}\\sqrt{\\cot\\frac{\\theta}{2}} \\implies \\operatorname{Re}\\left(\\sqrt{\\frac{1+z}{1-z}}\\right) = \\pm\\sqrt{\\frac{1}{2}\\cot\\frac{\\theta}{2}}',
            },
          ],
          answerLatex: '\\operatorname{Re}\\left(\\sqrt{\\frac{1+z}{1-z}}\\right) = \\pm\\sqrt{\\frac{1}{2}\\cot\\frac{\\theta}{2}}',
        },
      ],
    },
  ],
};
