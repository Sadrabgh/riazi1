import type { ChapterData } from '../../types';

export const ch07: ChapterData = {
  id: 'polar-hyperbolic',
  number: 7,
  title: 'پیوست: قطبی و هایپربولیک',
  subtitle: 'مختصات قطبی، شیب مماس، مساحت و طول قوس قطبی، و توابع هایپربولیک و معکوس آن‌ها',
  pdfPages: 'ص ۷۷ تا ۸۳',
  accent: '#DB2777',
  accentSoft: 'rgba(219, 39, 119, 0.11)',
  estimatedMinutes: 45,
  cheatSheet: [
    { title: 'تبدیل دکارتی ↔ قطبی', latex: 'x = r\\cos\\theta, \\quad y = r\\sin\\theta, \\quad x^2+y^2 = r^2' },
    { title: 'شیب خط مماس در قطبی', latex: '\\frac{dy}{dx} = \\frac{r\'\\sin\\theta + r\\cos\\theta}{r\'\\cos\\theta - r\\sin\\theta}' },
    { title: 'مساحت و طول قوس در قطبی', latex: 'A = \\frac{1}{2}\\int_a^b r^2\\,d\\theta, \\qquad L = \\int_a^b \\sqrt{r^2 + (r\')^2}\\,d\\theta' },
    { title: 'توابع هایپربولیک و اتحاد پایه', latex: '\\sinh x = \\frac{e^x-e^{-x}}{2}, \\quad \\cosh x = \\frac{e^x+e^{-x}}{2}, \\quad \\cosh^2 x - \\sinh^2 x = 1' },
    { title: 'معکوس هایپربولیک به فرم لگاریتمی', latex: '\\sinh^{-1}x = \\ln(x+\\sqrt{x^2+1}), \\quad \\cosh^{-1}x = \\ln(x+\\sqrt{x^2-1}), \\quad \\tanh^{-1}x = \\frac{1}{2}\\ln\\frac{1+x}{1-x}' },
  ],
  steps: [
    {
      id: 'ch7-s1',
      title: 'مختصات قطبی، منحنی‌های معروف، مماس، مساحت و طول قوس',
      tag: 'مختصات قطبی',
      intuition:
        'هر وقت در معادله دکارتی عبارت $x^2+y^2$ دیدید، کد ورود به مختصات قطبی است! دایره‌های گذرنده از مبدأ ($r=2a\\cos\\theta$ و $r=2a\\sin\\theta$) در یک نیم‌دور (بازه به طول $\\pi$) کامل رسم می‌شوند، در حالی که دایره هم‌مرکز با مبدأ $r=c$ بازه $[0,2\\pi]$ دارد.',
      table: {
        headers: ['معادله قطبی', 'نام منحنی'],
        rows: [
          ['$\\theta = c$', 'خط مبدأگذر'],
          ['$r = c$', 'دایره به مرکز مبدأ'],
          ['$r = \\theta$', 'مارپیچ'],
          ['$r\\sin\\theta = b$', 'خط افقی ($y=b$)'],
          ['$r\\cos\\theta = a$', 'خط عمودی ($x=a$)'],
          ['$r = a + b\\cos\\theta$ یا $a + b\\sin\\theta$', 'دلگون / دلوار'],
          ['$r^2 = a\\cos 2\\theta$ یا $a\\sin 2\\theta$', 'پروانه (لمنیسکات)'],
        ],
      },
      examples: [
        {
          id: 'ch7-ex1',
          number: '۱',
          question: 'تبدیل دکارتی به قطبی و برعکس: الف) $(x^2+y^2)^2 = 4(x^2-y^2)$، ب) $r=\\cos 2\\theta$، ج) $r=1-\\cos\\theta$.',
          hint: 'طرفین را در صورت نیاز در $r$ یا $r^2$ ضرب کنید تا $r^2, r\\cos\\theta, r\\sin\\theta$ ظاهر شوند.',
          steps: [
            {
              label: 'یادآوری روابط تبدیل',
              text: 'از روابط پایه تبدیل بین مختصات دکارتی و قطبی به همراه اتحاد کسینوس زاویه دو برابر استفاده می‌کنیم.',
              latex: 'x = r\\cos\\theta, \\quad y = r\\sin\\theta, \\quad x^2+y^2 = r^2, \\quad \\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta',
            },
            {
              label: 'قسمت الف: تبدیل دکارتی به قطبی',
              text: 'عبارت‌های $x^2+y^2 = r^2$ و $x^2-y^2 = r^2(\\cos^2\\theta - \\sin^2\\theta) = r^2\\cos 2\\theta$ را جایگذاری کرده و طرفین را بر $r^2$ تقسیم می‌کنیم (قطب $r=0$ در $\\theta=\\frac{\\pi}{4}$ نیز در معادله نهایی صدق می‌کند).',
              latex: '(r^2)^2 = 4r^2(\\cos^2\\theta - \\sin^2\\theta) \\implies r^4 = 4r^2\\cos 2\\theta \\implies r^2 = 4\\cos 2\\theta',
            },
            {
              label: 'قسمت ب: تبدیل قطبی به دکارتی',
              text: 'ابتدا $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$ را باز می‌کنیم و طرفین را در $r^2$ ضرب می‌کنیم تا عبارات $r\\cos\\theta$ و $r\\sin\\theta$ ظاهر شوند؛ سپس $r = \\sqrt{x^2+y^2}$ را جایگذاری می‌کنیم.',
              latex: 'r^3 = r^2\\cos^2\\theta - r^2\\sin^2\\theta \\implies (\\sqrt{x^2+y^2})^3 = x^2 - y^2 \\implies (x^2+y^2)^{3/2} = x^2 - y^2',
            },
            {
              label: 'قسمت ج: تبدیل دلوار به دکارتی',
              text: 'طرفین معادله $r = 1 - \\cos\\theta$ را در $r$ ضرب می‌کنیم تا $r^2$ و $r\\cos\\theta$ تشکیل شود و سپس معادل دکارتی هر جمله را می‌نویسیم.',
              latex: 'r^2 = r - r\\cos\\theta \\implies x^2 + y^2 = \\sqrt{x^2+y^2} - x',
            },
          ],
          answerLatex: '\\text{الف) } r^2=4\\cos 2\\theta, \\; \\text{ب) } (x^2+y^2)^{3/2}=x^2-y^2, \\; \\text{ج) } x^2+y^2=\\sqrt{x^2+y^2}-x',
        },
        {
          id: 'ch7-ex2',
          number: '۲',
          question: 'معادله دکارتی و شکل دایره‌های الف) $r=7$، ب) $r=4\\cos\\theta$، ج) $r=-7\\sin\\theta$ را بیابید.',
          hint: 'طرفین را در $r$ ضرب کنید و مربع کامل بسازید.',
          steps: [
            {
              label: 'قسمت الف: دایره به مرکز مبدأ',
              text: 'طرفین معادله $r=7$ را به توان ۲ می‌رسانیم و $r^2 = x^2+y^2$ را جایگذاری می‌کنیم. این معادله دایره‌ای به مرکز $(0,0)$ و شعاع $R=7$ است.',
              latex: 'r^2 = 7^2 \\implies x^2 + y^2 = 49',
            },
            {
              label: 'قسمت ب: دایره روی محور افقی',
              text: 'طرفین $r=4\\cos\\theta$ را در $r$ ضرب کرده، به دکارتی می‌بریم و با اضافه کردن $4$ به طرفین، مربع کامل بر حسب $x$ می‌سازیم. این دایره‌ای به مرکز $(2,0)$ و شعاع $R=2$ است.',
              latex: 'r^2 = 4r\\cos\\theta \\implies x^2 + y^2 = 4x \\implies (x-2)^2 + y^2 = 4',
            },
            {
              label: 'قسمت ج: دایره روی محور عمودی',
              text: 'طرفین $r=-7\\sin\\theta$ را در $r$ ضرب می‌کنیم، به دکارتی تبدیل می‌کنیم و با اضافه کردن $3.5^2 = 12.25$ به طرفین، مربع کامل می‌سازیم. این دایره‌ای به مرکز $(0, -3.5)$ و شعاع $R=3.5$ است.',
              latex: 'r^2 = -7r\\sin\\theta \\implies x^2 + y^2 + 7y = 0 \\implies x^2 + (y + 3.5)^2 = 12.25',
            },
          ],
          answerLatex: 'x^2+y^2=49,\\; (x-2)^2+y^2=4,\\; x^2+(y+3.5)^2=12.25',
        },
        {
          id: 'ch7-ex3',
          number: '۳',
          examTag: 'خواجه نصیر — آذر ۹۷',
          question: 'شیب خط مماس بر $r=\\cos^2\\theta$ در نقطه $\\theta=\\frac{\\pi}{4}$ را بیابید.',
          hint: '$r(\\pi/4)=\\frac{1}{2}$ و $r\'(\\theta)=-\\sin 2\\theta \\Rightarrow r\'(\\pi/4)=-1$.',
          steps: [
            {
              label: 'محاسبه $r$ و $r\'$ بر حسب $\\theta$',
              text: 'از معادله قطبی $r = \\cos^2\\theta$ نسبت به $\\theta$ مشتق می‌گیریم و با اتحاد $\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$ آن را ساده می‌کنیم.',
              latex: 'r(\\theta) = \\cos^2\\theta, \\qquad r\'(\\theta) = -2\\cos\\theta\\sin\\theta = -\\sin 2\\theta',
            },
            {
              label: 'ارزیابی مقادیر در $\\theta = \\frac{\\pi}{4}$',
              text: 'مقادیر $r$، $r\'$، $\\sin\\theta$ و $\\cos\\theta$ را در نقطه $\\theta = \\frac{\\pi}{4}$ محاسبه می‌کنیم.',
              latex: 'r\\left(\\frac{\\pi}{4}\\right) = \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = \\frac{1}{2}, \\quad r\'\\left(\\frac{\\pi}{4}\\right) = -\\sin\\frac{\\pi}{2} = -1, \\quad \\sin\\frac{\\pi}{4} = \\cos\\frac{\\pi}{4} = \\frac{\\sqrt{2}}{2}',
            },
            {
              label: 'جایگذاری در فرمول شیب مماس قطبی',
              text: 'مقادیر به دست آمده را در فرمول شیب خط مماس $\\frac{dy}{dx} = \\frac{r\'\\sin\\theta + r\\cos\\theta}{r\'\\cos\\theta - r\\sin\\theta}$ قرار می‌دهیم.',
              latex: '\\left.\\frac{dy}{dx}\\right|_{\\theta=\\pi/4} = \\frac{(-1)\\left(\\frac{\\sqrt{2}}{2}\\right) + \\left(\\frac{1}{2}\\right)\\left(\\frac{\\sqrt{2}}{2}\\right)}{(-1)\\left(\\frac{\\sqrt{2}}{2}\\right) - \\left(\\frac{1}{2}\\right)\\left(\\frac{\\sqrt{2}}{2}\\right)}',
            },
            {
              label: 'ساده‌سازی و نتیجه نهایی',
              text: 'با فاکتورگیری و حذف عامل مشترک $\\frac{\\sqrt{2}}{2}$ از صورت و مخرج، شیب نهایی به دست می‌آید.',
              latex: '\\frac{-1 + \\frac{1}{2}}{-1 - \\frac{1}{2}} = \\frac{-\\frac{1}{2}}{-\\frac{3}{2}} = \\frac{1}{3}',
            },
          ],
          answerLatex: '\\frac{1}{3}',
        },
        {
          id: 'ch7-ex4',
          number: '۴',
          question: 'مساحت محدود به $r=\\cos\\theta$ و محور طول‌ها در ربع اول را بیابید.',
          hint: 'در ربع اول $\\theta$ از $0$ تا $\\frac{\\pi}{2}$ است: $\\frac{1}{2}\\int_0^{\\pi/2}\\cos^2\\theta\\,d\\theta$.',
          steps: [
            {
              label: 'تعیین کران‌های زاویه $\\theta$ در ربع اول',
              text: 'در ربع اول $\\theta$ از محور افقی مثبت ($\\theta=0$ که در آن $r=1$) تا ورود منحنی به قطب ($r=\\cos\\theta=0 \\implies \\theta=\\frac{\\pi}{2}$) تغییر می‌کند.',
              latex: '0 \\le \\theta \\le \\frac{\\pi}{2}',
            },
            {
              label: 'تشکیل انتگرال مساحت قطبی',
              text: 'با استفاده از فرمول مساحت در مختصات قطبی $A = \\frac{1}{2}\\int_a^b r^2\\,d\\theta$، انتگرال مورد نظر را می‌نویسیم.',
              latex: 'A = \\frac{1}{2}\\int_0^{\\pi/2} \\cos^2\\theta\\,d\\theta',
            },
            {
              label: 'ساده‌سازی مثلثاتی و انتگرال‌گیری',
              text: 'با کمک اتحاد کاهش توان $\\cos^2\\theta = \\frac{1+\\cos 2\\theta}{2}$ انتگرال را به فرم خطی تبدیل کرده و پادمشتق می‌گیریم.',
              latex: 'A = \\frac{1}{2}\\int_0^{\\pi/2} \\frac{1 + \\cos 2\\theta}{2}\\,d\\theta = \\frac{1}{4}\\left[\\theta + \\frac{1}{2}\\sin 2\\theta\\right]_0^{\\pi/2}',
            },
            {
              label: 'جایگذاری کران بالا منهای پایین',
              text: 'کران‌های $\\frac{\\pi}{2}$ و $0$ را جایگذاری می‌کنیم؛ این مقدار دقیقاً برابر مساحت نیم‌دایره‌ای به شعاع $\\frac{1}{2}$ است.',
              latex: 'A = \\frac{1}{4}\\left[\\left(\\frac{\\pi}{2} + \\frac{1}{2}\\sin\\pi\\right) - (0 + 0)\\right] = \\frac{\\pi}{8}',
            },
          ],
          answerLatex: '\\frac{\\pi}{8}',
        },
        {
          id: 'ch7-ex5',
          number: '۵',
          question: 'مساحت داخل دلوار $r=2(1+\\cos\\theta)$ و خارج از دایره $r=3$ را بیابید.',
          hint: 'تلاقی: $2+2\\cos\\theta=3 \\Rightarrow \\theta=\\pm\\frac{\\pi}{3}$؛ به دلیل تقارن ۲ برابر $[0,\\frac{\\pi}{3}]$ بگیرید.',
          steps: [
            {
              label: 'یافتن نقاط تقاطع و کران‌های $\\theta$',
              text: 'معادله دو منحنی را برابر هم قرار می‌دهیم تا زاویه‌های برخورد پیدا شوند. برای $-\\frac{\\pi}{3} \\le \\theta \\le \\frac{\\pi}{3}$ دلوار بیرون از دایره قرار می‌گیرد.',
              latex: '2(1+\\cos\\theta) = 3 \\implies \\cos\\theta = \\frac{1}{2} \\implies \\theta = \\pm\\frac{\\pi}{3}',
            },
            {
              label: 'تشکیل انتگرال مساحت با استفاده از تقارن',
              text: 'چون هر دو منحنی نسبت به محور افقی متقارن‌اند، مساحت را برابر ۲ برابر انتگرال روی بازه $[0, \\frac{\\pi}{3}]$ می‌گیریم که در آن $r_{\\text{بیرونی}} = 2+2\\cos\\theta$ و $r_{\\text{درونی}} = 3$ است.',
              latex: 'A = 2 \\cdot \\frac{1}{2}\\int_0^{\\pi/3} \\left[(2+2\\cos\\theta)^2 - 3^2\\right]d\\theta = \\int_0^{\\pi/3} (4 + 8\\cos\\theta + 4\\cos^2\\theta - 9)\\,d\\theta',
            },
            {
              label: 'ساده‌سازی مثلثاتی و پادمشتق‌گیری',
              text: 'با جایگذاری اتحاد $4\\cos^2\\theta = 2(1+\\cos 2\\theta)$، عبارت زیر انتگرال ساده شده و به راحتی انتگرال‌گیری می‌شود.',
              latex: 'A = \\int_0^{\\pi/3} (2\\cos 2\\theta + 8\\cos\\theta - 3)\\,d\\theta = \\left[\\sin 2\\theta + 8\\sin\\theta - 3\\theta\\right]_0^{\\pi/3}',
            },
            {
              label: 'محاسبه نهایی (کران بالا منهای پایین)',
              text: 'کران‌های $\\frac{\\pi}{3}$ و $0$ را جایگذاری می‌کنیم (در $\\theta=0$ مقدار کل عبارت صفر است).',
              latex: 'A = \\left(\\sin\\frac{2\\pi}{3} + 8\\sin\\frac{\\pi}{3} - 3\\cdot\\frac{\\pi}{3}\\right) - 0 = \\frac{\\sqrt{3}}{2} + 4\\sqrt{3} - \\pi = \\frac{9\\sqrt{3}}{2} - \\pi',
            },
          ],
          answerLatex: '\\frac{9\\sqrt{3}}{2} - \\pi',
        },
        {
          id: 'ch7-ex6',
          number: '۶',
          question: 'طول منحنی قطبی $r = e^{\\theta/2}$ از $\\theta=1$ تا $\\theta=2$ را بیابید.',
          hint: '$r\' = \\frac{1}{2}e^{\\theta/2} \\Rightarrow ds = \\frac{\\sqrt{5}}{2}e^{\\theta/2}d\\theta$.',
          steps: [
            {
              label: 'محاسبه $r\'$ و عبارت زیر رادیکال طول قوس',
              text: 'ابتدا از $r = e^{\\theta/2}$ مشتق می‌گیریم و مقدار $\\sqrt{r^2 + (r\')^2}$ را ساده می‌کنیم.',
              latex: 'r\' = \\frac{1}{2}e^{\\theta/2} \\implies \\sqrt{r^2 + (r\')^2} = \\sqrt{e^\\theta + \\frac{1}{4}e^\\theta} = \\sqrt{\\frac{5}{4}e^\\theta} = \\frac{\\sqrt{5}}{2}e^{\\theta/2}',
            },
            {
              label: 'تشکیل و حل انتگرال طول قوس',
              text: 'عبارت ساده شده را در فرمول طول قوس $L = \\int_1^2 \\sqrt{r^2+(r\')^2}\\,d\\theta$ قرار داده و پادمشتق می‌گیریم.',
              latex: 'L = \\int_1^2 \\frac{\\sqrt{5}}{2}e^{\\theta/2}\\,d\\theta = \\left[\\sqrt{5}\\,e^{\\theta/2}\\right]_1^2',
            },
            {
              label: 'جایگذاری کران بالا منهای پایین',
              text: 'مقادیر $\\theta=2$ و $\\theta=1$ را جایگذاری کرده و از $\\sqrt{5}$ فاکتور می‌گیریم.',
              latex: 'L = \\sqrt{5}\\,e^{2/2} - \\sqrt{5}\\,e^{1/2} = \\sqrt{5}(e - \\sqrt{e})',
            },
          ],
          answerLatex: '\\sqrt{5}(e - \\sqrt{e})',
        },
      ],
      exercises: [
        {
          id: 'ch7-pr1',
          number: '۱',
          difficulty: 'امتحانی',
          question: 'برای دلوار $r=1+\\sin\\theta$: الف) شیب مماس در $\\theta=\\frac{\\pi}{3}$ و ب) نقاطی که مماس افقی است را بیابید.',
          hint: '$dy/d\\theta = \\cos\\theta(1+2\\sin\\theta)$ و $dx/d\\theta = -\\sin\\theta - \\sin 2\\theta$.',
          steps: [
            {
              label: 'محاسبه $\\frac{dx}{d\\theta}$ و $\\frac{dy}{d\\theta}$',
              text: 'معادلات پارامتری $x = r\\cos\\theta = (1+\\sin\\theta)\\cos\\theta$ و $y = r\\sin\\theta = \\sin\\theta + \\sin^2\\theta$ را نسبت به $\\theta$ مشتق گرفته و تجزیه می‌کنیم.',
              latex: '\\frac{dy}{d\\theta} = \\cos\\theta(1 + 2\\sin\\theta), \\qquad \\frac{dx}{d\\theta} = \\cos^2\\theta - \\sin\\theta - \\sin^2\\theta = (1+\\sin\\theta)(1-2\\sin\\theta)',
            },
            {
              label: 'قسمت الف: محاسبه شیب در $\\theta = \\frac{\\pi}{3}$',
              text: 'مقادیر $\\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2}$ و $\\cos\\frac{\\pi}{3} = \\frac{1}{2}$ را در $\\frac{dy}{d\\theta}$ و $\\frac{dx}{d\\theta}$ جایگذاری می‌کنیم.',
              latex: '\\left.\\frac{dy}{d\\theta}\\right|_{\\pi/3} = \\frac{1}{2}(1+\\sqrt{3}), \\quad \\left.\\frac{dx}{d\\theta}\\right|_{\\pi/3} = \\frac{1}{4} - \\frac{\\sqrt{3}}{2} - \\frac{3}{4} = -\\frac{1+\\sqrt{3}}{2} \\implies \\frac{dy}{dx} = -1',
            },
            {
              label: 'قسمت ب: حل معادله مماس افقی ($\\frac{dy}{d\\theta}=0$)',
              text: 'برای یافتن مماس افقی باید صورت شیب یعنی $\\frac{dy}{d\\theta}$ صفر شود. ریشه‌های این معادله را در بازه $[0, 2\\pi)$ می‌یابیم.',
              latex: '\\cos\\theta(1 + 2\\sin\\theta) = 0 \\implies \\begin{cases} \\cos\\theta = 0 \\implies \\theta = \\frac{\\pi}{2},\\; \\frac{3\\pi}{2} \\\\ \\sin\\theta = -\\frac{1}{2} \\implies \\theta = \\frac{7\\pi}{6},\\; \\frac{11\\pi}{6} \\end{cases}',
            },
            {
              label: 'بررسی شرط غیرصفر بودن مخرج ($\\frac{dx}{d\\theta} \\ne 0$)',
              text: 'در $\\theta = \\frac{3\\pi}{2}$ داریم $\\sin\\theta = -1$ که باعث صفر شدن $\\frac{dx}{d\\theta}$ (نقطه تیز در مبدأ) می‌شود و حذف می‌گردد؛ اما سه زاویه دیگر شرط $\\frac{dx}{d\\theta} \\ne 0$ را برآورده می‌کنند.',
              latex: '\\theta = \\frac{\\pi}{2}, \\quad \\theta = \\frac{7\\pi}{6}, \\quad \\theta = \\frac{11\\pi}{6}',
            },
          ],
          answerLatex: '\\text{الف) } -1, \\qquad \\text{ب) } \\theta = \\frac{\\pi}{2},\\; \\frac{7\\pi}{6},\\; \\frac{11\\pi}{6}',
        },
        {
          id: 'ch7-pr2',
          number: '۲',
          difficulty: 'پایه',
          question: 'سطح داخل مارپیچ $r = e^{\\theta/(4\\pi)}$ از $\\theta=0$ تا $\\theta=2\\pi$ چقدر است؟',
          hint: '$A = \\frac{1}{2}\\int_0^{2\\pi} e^{\\theta/(2\\pi)}d\\theta$.',
          steps: [
            {
              label: 'تشکیل انتگرال مساحت و ساده‌سازی $r^2$',
              text: 'ابتدا مربع شعاع قطبی $r^2$ را محاسبه کرده و در فرمول مساحت قطبی روی بازه $[0, 2\\pi]$ قرار می‌دهیم.',
              latex: 'r^2 = \\left(e^{\\theta/(4\\pi)}\\right)^2 = e^{\\theta/(2\\pi)} \\implies A = \\frac{1}{2}\\int_0^{2\\pi} e^{\\theta/(2\\pi)}\\,d\\theta',
            },
            {
              label: 'پادمشتق‌گیری از تابع نمایی',
              text: 'با توجه به اینکه $\\int e^{k\\theta}\\,d\\theta = \\frac{1}{k}e^{k\\theta}$ برای $k = \\frac{1}{2\\pi}$ است، انتگرال را محاسبه می‌کنیم.',
              latex: 'A = \\frac{1}{2}\\left[2\\pi\\,e^{\\theta/(2\\pi)}\\right]_0^{2\\pi} = \\pi\\left[e^{\\theta/(2\\pi)}\\right]_0^{2\\pi}',
            },
            {
              label: 'جایگذاری کران بالا منهای پایین',
              text: 'کران‌های $\\theta=2\\pi$ و $\\theta=0$ را قرار می‌دهیم تا مساحت نهایی به دست آید.',
              latex: 'A = \\pi\\left(e^{2\\pi/(2\\pi)} - e^0\\right) = \\pi(e - 1)',
            },
          ],
          answerLatex: '\\pi(e - 1)',
        },
        {
          id: 'ch7-pr3',
          number: '۳',
          difficulty: 'پایه',
          question: 'مساحت منحنی بسته $r=2\\sin\\theta$ را بیابید.',
          hint: 'دایره‌ای به شعاع $1$ روی $[0,\\pi]$ است.',
          steps: [
            {
              label: 'تعیین بازه یک دور کامل منحنی',
              text: 'منحنی $r = 2\\sin\\theta$ دایره‌ای گذرنده از مبدأ به مرکز $(0,1)$ و شعاع $1$ است که در بازه $[0, \\pi]$ یک بار کامل رسم می‌شود ($r \\ge 0$).',
              latex: '0 \\le \\theta \\le \\pi',
            },
            {
              label: 'تشکیل انتگرال مساحت قطبی',
              text: 'تابع $r = 2\\sin\\theta$ را در فرمول مساحت قطبی جایگذاری می‌کنیم.',
              latex: 'A = \\frac{1}{2}\\int_0^{\\pi} (2\\sin\\theta)^2\\,d\\theta = 2\\int_0^{\\pi} \\sin^2\\theta\\,d\\theta',
            },
            {
              label: 'ساده‌سازی مثلثاتی و پادمشتق‌گیری',
              text: 'از اتحاد کاهش توان $\\sin^2\\theta = \\frac{1-\\cos 2\\theta}{2}$ استفاده کرده و انتگرال می‌گیریم.',
              latex: 'A = 2\\int_0^{\\pi} \\frac{1 - \\cos 2\\theta}{2}\\,d\\theta = \\left[\\theta - \\frac{1}{2}\\sin 2\\theta\\right]_0^{\\pi}',
            },
            {
              label: 'محاسبه نهایی (کران بالا منهای پایین)',
              text: 'با جایگذاری کران‌های $\\pi$ و $0$ مساحت دایره به دست می‌آید که با فرمول هندسی $\\pi R^2 = \\pi(1)^2 = \\pi$ مطابقت دارد.',
              latex: 'A = \\left(\\pi - \\frac{1}{2}\\sin 2\\pi\\right) - (0 - 0) = \\pi',
            },
          ],
          answerLatex: '\\pi',
        },
        {
          id: 'ch7-pr4',
          number: '۴',
          difficulty: 'امتحانی',
          question: 'مساحت ناحیه مشترک بین $r=2\\cos\\theta$ و $r=\\sqrt{2}$ را بیابید.',
          hint: 'تلاقی در $\\theta=\\pm\\frac{\\pi}{4}$؛ دو برابر $[0,\\frac{\\pi}{4}]$ برای دایره $r=\\sqrt{2}$ به علاوه $[\\frac{\\pi}{4},\\frac{\\pi}{2}]$ برای $r=2\\cos\\theta$.',
          steps: [
            {
              label: 'یافتن نقاط تقاطع و تفکیک بازه‌های $\\theta$',
              text: 'دو معادله را برابر هم می‌گذاریم تا زوایای تقاطع مشخص شوند. در ربع اول، روی $[0, \\frac{\\pi}{4}]$ دایره $r=\\sqrt{2}$ مرز درونی است و روی $[\\frac{\\pi}{4}, \\frac{\\pi}{2}]$ دایره $r=2\\cos\\theta$ مرز درونی ناحیه مشترک است.',
              latex: '2\\cos\\theta = \\sqrt{2} \\implies \\cos\\theta = \\frac{\\sqrt{2}}{2} \\implies \\theta = \\pm\\frac{\\pi}{4}',
            },
            {
              label: 'تشکیل مجموع دو انتگرال با تقارن',
              text: 'با توجه به تقارن هر دو دایره نسبت به محور افقی، مساحت کل برابر ۲ برابر جمع مساحت این دو قطاع در ربع اول است.',
              latex: 'A = 2\\left(\\frac{1}{2}\\int_0^{\\pi/4} (\\sqrt{2})^2\\,d\\theta + \\frac{1}{2}\\int_{\\pi/4}^{\\pi/2} (2\\cos\\theta)^2\\,d\\theta\\right) = \\int_0^{\\pi/4} 2\\,d\\theta + \\int_{\\pi/4}^{\\pi/2} 4\\cos^2\\theta\\,d\\theta',
            },
            {
              label: 'ساده‌سازی مثلثاتی و انتگرال‌گیری',
              text: 'انتگرال اول مستقیم محاسبه می‌شود و در انتگرال دوم از اتحاد $4\\cos^2\\theta = 2(1+\\cos 2\\theta)$ استفاده می‌کنیم.',
              latex: 'A = \\left[2\\theta\\right]_0^{\\pi/4} + \\int_{\\pi/4}^{\\pi/2} (2 + 2\\cos 2\\theta)\\,d\\theta = \\frac{\\pi}{2} + \\left[2\\theta + \\sin 2\\theta\\right]_{\\pi/4}^{\\pi/2}',
            },
            {
              label: 'جایگذاری کران بالا منهای پایین',
              text: 'مقادیر کران‌های $\\frac{\\pi}{2}$ و $\\frac{\\pi}{4}$ را جایگذاری و ساده می‌کنیم.',
              latex: 'A = \\frac{\\pi}{2} + \\left[(\\pi + \\sin\\pi) - \\left(\\frac{\\pi}{2} + \\sin\\frac{\\pi}{2}\\right)\\right] = \\frac{\\pi}{2} + \\left(\\frac{\\pi}{2} - 1\\right) = \\pi - 1',
            },
          ],
          answerLatex: '\\pi - 1',
        },
        {
          id: 'ch7-pr5',
          number: '۵',
          difficulty: 'امتحانی',
          question: 'محیط منحنی قطبی $r=1+\\cos\\theta$ را بیابید.',
          hint: '$r^2+r\'^2 = 2+2\\cos\\theta = 4\\cos^2(\\theta/2)$ و روی $[0,\\pi]$ دو برابر بگیرید.',
          steps: [
            {
              label: 'محاسبه $r\'$ و ساده‌سازی $r^2 + (r\')^2$',
              text: 'از معادله دلوار مشتق می‌گیریم و با استفاده از اتحاد $\\sin^2\\theta + \\cos^2\\theta = 1$ و اتحاد نیم‌زاویه $1+\\cos\\theta = 2\\cos^2\\frac{\\theta}{2}$ عبارت زیر رادیکال را مربع کامل می‌کنیم.',
              latex: 'r\' = -\\sin\\theta \\implies r^2 + (r\')^2 = (1+\\cos\\theta)^2 + \\sin^2\\theta = 2 + 2\\cos\\theta = 4\\cos^2\\frac{\\theta}{2}',
            },
            {
              label: 'استفاده از تقارن برای حذف قدر مطلق',
              text: 'دلوار نسبت به محور افقی متقارن است؛ روی نیمه بالایی $[0, \\pi]$ داریم $0 \\le \\frac{\\theta}{2} \\le \\frac{\\pi}{2}$، پس $\\cos\\frac{\\theta}{2} \\ge 0$ است و رادیکال بدون قدر مطلق خارج می‌شود.',
              latex: 'L = 2\\int_0^{\\pi} \\sqrt{4\\cos^2\\frac{\\theta}{2}}\\,d\\theta = 4\\int_0^{\\pi} \\cos\\frac{\\theta}{2}\\,d\\theta',
            },
            {
              label: 'پادمشتق‌گیری از انتگرال',
              text: 'پادمشتق $\\cos\\frac{\\theta}{2}$ برابر $2\\sin\\frac{\\theta}{2}$ است.',
              latex: 'L = 4\\left[2\\sin\\frac{\\theta}{2}\\right]_0^{\\pi} = 8\\left[\\sin\\frac{\\theta}{2}\\right]_0^{\\pi}',
            },
            {
              label: 'جایگذاری کران بالا منهای پایین',
              text: 'مقادیر کران‌های $\\pi$ و $0$ را قرار می‌دهیم تا محیط کل دلوار به دست آید.',
              latex: 'L = 8\\left(\\sin\\frac{\\pi}{2} - \\sin 0\\right) = 8(1 - 0) = 8',
            },
          ],
          answerLatex: '8',
        },
        {
          id: 'ch7-pr6',
          number: '۶',
          difficulty: 'امتحانی',
          question: 'حجم حاصل از دوران $r=\\cos\\theta$ ($0\\le\\theta\\le\\frac{\\pi}{2}$) حول محور $x$ را بیابید.',
          hint: 'در دکارتی این همان نیم‌دایره بالایی $(x-\\frac{1}{2})^2+y^2=\\frac{1}{4}$ است که از دورانش کره‌ای به شعاع $\\frac{1}{2}$ ساخته می‌شود!',
          steps: [
            {
              label: 'تبدیل معادله قطبی به دکارتی',
              text: 'طرفین $r = \\cos\\theta$ را در $r$ ضرب می‌کنیم، به مختصات دکارتی می‌بریم و با مربع کامل کردن، مرکز و شعاع دایره را مشخص می‌کنیم.',
              latex: 'r^2 = r\\cos\\theta \\implies x^2 + y^2 = x \\implies \\left(x - \\frac{1}{2}\\right)^2 + y^2 = \\left(\\frac{1}{2}\\right)^2',
            },
            {
              label: 'تحلیل هندسی بازه $0 \\le \\theta \\le \\frac{\\pi}{2}$',
              text: 'روی بازه $[0, \\frac{\\pi}{2}]$ داریم $x \\ge 0$ و $y \\ge 0$؛ بنابراین این منحنی دقیقاً نیم‌دایره بالایی به مرکز $(\\frac{1}{2}, 0)$ و شعاع $R = \\frac{1}{2}$ است که از دوران آن حول محور $x$ یک کره کامل ساخته می‌شود.',
              latex: 'y = \\sqrt{x - x^2}, \\qquad 0 \\le x \\le 1, \\qquad R = \\frac{1}{2}',
            },
            {
              label: 'محاسبه حجم با فرمول کره و تایید با روش دیسک',
              text: 'با استفاده از فرمول حجم کره $V = \\frac{4}{3}\\pi R^3$ (که معادل انتگرال دیسک $\\pi\\int_0^1 (x - x^2)\\,dx$ است) حجم نهایی را محاسبه می‌کنیم.',
              latex: 'V = \\frac{4}{3}\\pi\\left(\\frac{1}{2}\\right)^3 = \\pi\\left[\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^1 = \\frac{\\pi}{6}',
            },
          ],
          answerLatex: '\\frac{\\pi}{6}',
        },
      ],
    },
    {
      id: 'ch7-s2',
      title: 'توابع هایپربولیک، معکوس هایپربولیک و ۸ اتحاد کلیدی',
      tag: 'هایپربولیک',
      intuition:
        'توابع هایپربولیک (هذلولوی) چیزی جز ترکیب ساده $e^x$ و $e^{-x}$ نیستند. نکته مهم در امتحان‌ها: اتحادهای آن‌ها شبیه مثلثات است با این تفاوت کلیدی که در جاهایی که ضرب دو سینوس می‌آید علامت عوض می‌شود (مثلاً $\\cosh^2 x - \\sinh^2 x = 1$ و $1 - \\tanh^2 x = \\operatorname{sech}^2 x$).',
      formulas: [
        {
          title: '۸ اتحاد مهم هایپربولیک',
          latex: '\\cosh^2 x - \\sinh^2 x = 1, \\quad \\cosh x + \\sinh x = e^x, \\quad \\sinh 2x = 2\\sinh x\\cosh x, \\quad \\cosh 2x = \\cosh^2 x + \\sinh^2 x',
          plainExplain: 'همچنین $1-\\tanh^2 x = \\operatorname{sech}^2 x$ و فرمول‌های جمع و تفاضل $\\sinh(x\\pm y)$ و $\\cosh(x\\pm y)$ با همان علامت وسط.',
        },
      ],
      table: {
        headers: ['تابع', 'دامنه ($D_f$)', 'برد ($R_f$)', 'زوج / فرد'],
        rows: [
          ['$\\sinh x$', '$\\mathbb{R}$', '$\\mathbb{R}$', 'فرد'],
          ['$\\cosh x$', '$\\mathbb{R}$', '$[1,+\\infty)$', 'زوج'],
          ['$\\tanh x$', '$\\mathbb{R}$', '$(-1,1)$', 'فرد'],
          ['$\\coth x$', '$\\mathbb{R}-\\{0\\}$', '$(-\\infty,-1)\\cup(1,+\\infty)$', 'فرد'],
          ['$\\operatorname{sech} x$', '$\\mathbb{R}$', '$(0,1]$', 'زوج'],
          ['$\\operatorname{csch} x$', '$\\mathbb{R}-\\{0\\}$', '$\\mathbb{R}-\\{0\\}$', 'فرد'],
        ],
      },
      checkpoint: {
        id: 'ch7-cp1',
        prompt: 'حاصل $\\cosh(\\ln x) + \\sinh(\\ln x)$ برای $x>0$ برابر چیست؟',
        options: ['$x$', '$x^2$', '$1/x$', '$\\ln x$'],
        correctIndex: 0,
        feedback: 'طبق اتحاد $\\cosh u + \\sinh u = e^u$ داریم $e^{\\ln x} = x$.',
      },
      examples: [
        {
          id: 'ch7-ex7',
          number: '۷',
          examTag: 'خواجه نصیر — اردیبهشت ۹۷',
          question: 'الف) نشان دهید $\\tanh^{-1}x = \\frac{1}{2}\\ln\\frac{1+x}{1-x}$ و دامنه و بردش را بیابید. ب) حاصل $\\frac{\\cosh(\\ln x)+\\sinh(\\ln x)}{\\cosh(\\ln x)-\\sinh(\\ln x)}$ را بیابید.',
          hint: 'در الف $x=\\frac{e^y-e^{-y}}{e^y+e^{-y}}$ را بر حسب $e^{2y}$ حل کنید؛ در ب صورت $e^{\\ln x}=x$ و مخرج $e^{-\\ln x}=1/x$ است.',
          steps: [
            {
              label: 'قسمت الف: جایگذاری تعریف نمایی $\\tanh y$',
              text: 'فرض می‌کنیم $y = \\tanh^{-1}x$ که معادل $x = \\tanh y$ است. تعریف نمایی را جایگذاری کرده و صورت و مخرج را در $e^y$ ضرب می‌کنیم تا بر حسب $e^{2y}$ نوشته شود.',
              latex: 'x = \\tanh y = \\frac{e^y - e^{-y}}{e^y + e^{-y}} = \\frac{e^{2y} - 1}{e^{2y} + 1}',
            },
            {
              label: 'حل معادله بر حسب $e^{2y}$ و گرفتن لگاریتم',
              text: 'طرفین را در $e^{2y}+1$ ضرب می‌کنیم، جملات دارای $e^{2y}$ را یک طرف جمع می‌کنیم و با گرفتن $\\ln$ از طرفین، فرم لگاریتمی را اثبات می‌کنیم.',
              latex: 'x(e^{2y} + 1) = e^{2y} - 1 \\implies e^{2y}(1 - x) = 1 + x \\implies e^{2y} = \\frac{1+x}{1-x} \\implies y = \\frac{1}{2}\\ln\\frac{1+x}{1-x}',
            },
            {
              label: 'تعیین دامنه و برد $\\tanh^{-1}x$',
              text: 'برای تعریف بودن لگاریتم باید $\\frac{1+x}{1-x} > 0$ باشد که بازه $(-1,1)$ را می‌دهد؛ همچنین برد تابع معکوس برابر دامنه $\\tanh$ یعنی $\\mathbb{R}$ است.',
              latex: '\\frac{1+x}{1-x} > 0 \\implies D = (-1, 1), \\qquad R = \\mathbb{R}',
            },
            {
              label: 'قسمت ب: ساده‌سازی با اتحاد نمایی هایپربولیک',
              text: 'با استفاده از دو اتحاد $\\cosh u + \\sinh u = e^u$ و $\\cosh u - \\sinh u = e^{-u}$ برای $u = \\ln x$ ($x>0$) عبارت فوراً ساده می‌شود.',
              latex: '\\frac{\\cosh(\\ln x) + \\sinh(\\ln x)}{\\cosh(\\ln x) - \\sinh(\\ln x)} = \\frac{e^{\\ln x}}{e^{-\\ln x}} = \\frac{x}{1/x} = x^2',
            },
          ],
          answerLatex: '\\text{الف) } D=(-1,1),\\; R=\\mathbb{R}, \\qquad \\text{ب) } x^2',
        },
        {
          id: 'ch7-ex8',
          number: '۸',
          question: 'جواب معادله $3\\sinh x + \\frac{9}{5}\\cosh x = -\\frac{9}{5}$ را بیابید.',
          hint: 'تعریف نمایی را جایگذاری کنید و طرفین را در $e^x$ ضرب کنید تا معادله درجه ۲ بر حسب $e^x$ شود.',
          steps: [
            {
              label: 'جایگذاری تعریف نمایی $\\sinh x$ و $\\cosh x$',
              text: 'تعریف‌های نمایی را در معادله قرار می‌دهیم و برای حذف مخرج‌ها، طرفین را در $10$ ضرب می‌کنیم.',
              latex: '3\\left(\\frac{e^x - e^{-x}}{2}\\right) + \\frac{9}{5}\\left(\\frac{e^x + e^{-x}}{2}\\right) = -\\frac{9}{5} \\implies 15(e^x - e^{-x}) + 9(e^x + e^{-x}) = -18',
            },
            {
              label: 'ساده‌سازی و تبدیل به معادله درجه دو بر حسب $u = e^x > 0$',
              text: 'جملات هم‌نام را جمع می‌کنیم، طرفین را بر $6$ تقسیم کرده و با تغییر متغیر $u = e^x > 0$ و ضرب در $u$ به معادله درجه دو می‌رسیم.',
              latex: '24e^x - 6e^{-x} = -18 \\implies 4e^x + 3 - e^{-x} = 0 \\implies 4u^2 + 3u - 1 = 0',
            },
            {
              label: 'تجزیه و انتخاب ریشه مثبت',
              text: 'معادله درجه دو را تجزیه می‌کنیم. چون $u = e^x$ همواره مثبت است، ریشه منفی $u = -1$ غیرقابل قبول است.',
              latex: '(u + 1)(4u - 1) = 0 \\implies u = -1 \\;(\\text{غیرقابل قبول}), \\qquad u = \\frac{1}{4}',
            },
            {
              label: 'بازگشت به متغیر $x$ و جواب نهایی',
              text: 'مقدار $e^x = \\frac{1}{4}$ را با گرفتن لگاریتم طبیعی بر حسب $x$ حل می‌کنیم.',
              latex: 'e^x = \\frac{1}{4} \\implies x = \\ln\\left(\\frac{1}{4}\\right) = -\\ln 4',
            },
          ],
          answerLatex: 'x = \\ln\\left(\\frac{1}{4}\\right) = -\\ln 4',
        },
      ],
      exercises: [
        {
          id: 'ch7-pr7',
          number: '۷',
          examTag: 'خواجه نصیر — دی ۹۶',
          difficulty: 'امتحانی',
          question: 'نمایش لگاریتمی تابع $y = \\operatorname{sech}^{-1}x$ ($0<x\\le 1$) را بیابید.',
          hint: '$x = \\frac{2}{e^y+e^{-y}}$ را به معادله درجه ۲ بر حسب $e^y$ تبدیل کنید (با شرط $y\\ge 0 \\Rightarrow e^y\\ge 1$).',
          steps: [
            {
              label: 'جایگذاری تعریف نمایی $\\operatorname{sech} y$',
              text: 'از تعریف تابع معکوس، معادله $y = \\operatorname{sech}^{-1}x$ با شرط برد $y \\ge 0$ معادل $x = \\operatorname{sech} y = \\frac{1}{\\cosh y}$ است.',
              latex: 'x = \\frac{2}{e^y + e^{-y}}, \\qquad 0 < x \\le 1, \\quad y \\ge 0',
            },
            {
              label: 'تشکیل معادله درجه دو بر حسب $u = e^y$',
              text: 'تغییر متغیر $u = e^y$ را قرار می‌دهیم (با توجه به $y \\ge 0$ باید $u \\ge 1$ باشد) و طرفین را در $u$ ضرب می‌کنیم.',
              latex: 'x\\left(u + \\frac{1}{u}\\right) = 2 \\implies x u^2 - 2u + x = 0',
            },
            {
              label: 'حل معادله درجه دو و انتخاب علامت مناسب',
              text: 'با فرمول دلتا ریشه‌ها را می‌یابیم. چون حاصل‌ضرب دو ریشه برابر $1$ و ریشه با علامت مثبت بزرگ‌تر یا مساوی $1$ است، برای تحقق شرط $u = e^y \\ge 1$ علامت مثبت انتخاب می‌شود.',
              latex: 'u = \\frac{2 \\pm \\sqrt{4 - 4x^2}}{2x} = \\frac{1 \\pm \\sqrt{1-x^2}}{x} \\implies e^y = \\frac{1 + \\sqrt{1-x^2}}{x}',
            },
            {
              label: 'گرفتن لگاریتم طبیعی و جمع‌بندی نهایی',
              text: 'از طرفین لگاریتم طبیعی می‌گیریم تا نمایش لگاریتمی معکوس سکانت هایپربولیک به دست آید.',
              latex: '\\operatorname{sech}^{-1}x = \\ln\\left(\\frac{1 + \\sqrt{1-x^2}}{x}\\right), \\qquad 0 < x \\le 1',
            },
          ],
          answerLatex: '\\operatorname{sech}^{-1}x = \\ln\\left(\\frac{1+\\sqrt{1-x^2}}{x}\\right), \\quad 0 < x \\le 1',
        },
      ],
    },
  ],
};
