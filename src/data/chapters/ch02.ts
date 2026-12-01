import type { ChapterData } from '../../types';

export const ch02: ChapterData = {
  id: 'limits-continuity',
  number: 2,
  title: 'حد و پیوستگی',
  subtitle: 'هوپیتال، رفع ابهام‌های نمایی، هم‌ارزی با مک‌لورن و قضیه فشردگی',
  pdfPages: 'ص ۱۱ تا ۱۷',
  accent: '#2563EB',
  accentSoft: 'rgba(37, 99, 235, 0.11)',
  estimatedMinutes: 45,
  cheatSheet: [
    {
      title: 'قاعده هوپیتال',
      latex: '\\lim_{x\\to a}\\frac{f(x)}{g(x)} = \\lim_{x\\to a}\\frac{f\'(x)}{g\'(x)} \\quad \\left(\\text{فقط برای } \\frac{0}{0},\\; \\frac{\\infty}{\\infty}\\right)',
      note: 'مشتق صورت و مخرج را جداگانه بگیرید (نه مشتق کسر!).',
    },
    {
      title: 'ابهام‌های نمایی (1^∞, 0^0, ∞^0)',
      latex: 'y = f(x)^{g(x)} \\implies \\ln y = g(x)\\ln f(x) = \\frac{\\ln f(x)}{1/g(x)}',
      note: 'در پایان حتماً جواب را به شکل y = e^L برگردانید.',
    },
    {
      title: 'بسط مک‌لورن‌های پرکاربرد',
      latex: 'e^x = 1 + x + \\frac{x^2}{2!} + \\frac{x^3}{3!} + \\dots \\\\ \\sin x = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots, \\quad \\cos x = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots',
      note: 'بسط را تا اولین توانی ادامه دهید که در صورت و مخرج حذف نشود.',
    },
    {
      title: 'بسط مک‌لورن لگاریتم و تانژانت',
      latex: '\\ln(1+x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots, \\qquad \\tan x = x + \\frac{x^3}{3} + \\dots',
      note: 'برای حدهای $x\\to 0$ سرعت حل را چند برابر می‌کنند.',
    },
    {
      title: 'قضیه فشردگی (ساندویچ) و جزء صحیح',
      latex: 'x - 1 < [x] \\le x, \\qquad g(x) \\le f(x) \\le h(x) \\;\\&\\; \\lim g = \\lim h = L \\implies \\lim f = L',
      note: 'ابزار اصلی حدهای شامل $[x]$ و مجموع‌های $n$جمله‌ای.',
    },
  ],
  steps: [
    {
      id: 'ch2-s1',
      title: 'رفع ابهام‌های نمایی با لگاریتم و قاعده هوپیتال',
      tag: 'ابهام‌های نمایی',
      intuition:
        'وقتی پایه و توان هر دو به $x$ وابسته‌اند و با ابهام $1^\\infty$، $0^0$ یا $\\infty^0$ روبه‌رو می‌شوید، اول از دو طرف $\\ln$ بگیرید تا توان بیاید پایین. بعد حاصل‌ضرب را به کسر $\\frac{0}{0}$ یا $\\frac{\\infty}{\\infty}$ تبدیل کنید و هوپیتال بزنید.',
      formulas: [
        {
          title: 'دستورالعمل استاندارد ابهام نمایی',
          latex: 'L = \\lim_{x\\to a} f(x)^{g(x)} \\implies \\ln L = \\lim_{x\\to a} \\frac{\\ln f(x)}{1/g(x)} \\implies L = e^{\\ln L}',
          plainExplain: 'در پیوستگی نیز شرط اساسی برابری حد چپ، حد راست و مقدار تابع در نقطه است.',
        },
      ],
      trap: {
        title: 'فراموش کردن e به توان جواب',
        body: 'وقتی $\\ln y = -1$ به دست آمد، جواب نهایی حد برابر $y = e^{-1}$ است نه $-1$.',
      },
      checkpoint: {
        id: 'ch2-cp1',
        prompt: 'حاصل $\\lim_{x\\to +\\infty} \\left(1 + \\frac{3}{x}\\right)^{2x}$ کدام است؟',
        options: ['$e^6$', '$e^5$', '$1$', '$e^{3/2}$'],
        correctIndex: 0,
        feedback: 'طبق فرمول $\\lim_{x\\to\\infty}(1+\\frac{a}{x})^{bx} = e^{ab}$ داریم $e^{3\\times 2} = e^6$.',
      },
      examples: [
        {
          id: 'ch2-ex1-1',
          number: '۱-۱',
          question: 'حاصل حد $\\lim_{x\\to+\\infty}\\left(1+\\frac{a}{x}\\right)^{bx}$ را بیابید.',
          hint: 'ابهام $1^\\infty$ است؛ $\\ln$ بگیرید و $bx$ را به صورت $\\frac{1}{bx}$ به مخرج ببرید.',
          steps: [
            {
              label: 'تشخیص نوع ابهام و لگاریتم‌گیری',
              text: 'در $x\\to +\\infty$ پایه به $1$ و توان به $\\infty$ میل می‌کند (ابهام $1^\\infty$)؛ با گرفتن $\\ln$ و بردن $bx$ به مخرج، فرم $\\frac{0}{0}$ می‌سازیم:',
              latex: '\\ln y = \\lim_{x\\to+\\infty} bx\\ln\\left(1+\\frac{a}{x}\\right) = \\lim_{x\\to+\\infty}\\frac{\\ln\\left(1+\\frac{a}{x}\\right)}{\\frac{1}{bx}} \\quad \\left(\\frac{0}{0}\\right)',
            },
            {
              label: 'اعمال قاعده هوپیتال و ساده‌سازی',
              text: 'از صورت و مخرج به طور جداگانه نسبت به $x$ مشتق می‌گیریم و ساده می‌کنیم:',
              latex: '\\ln y = \\lim_{x\\to+\\infty}\\frac{\\frac{-a/x^2}{1+a/x}}{-1/(bx^2)} = \\lim_{x\\to+\\infty}\\frac{ab}{1+\\frac{a}{x}} = ab',
            },
            {
              label: 'بازگشت به فرم نمایی',
              text: 'چون $\\ln y = ab$ به دست آمد، با گرفتن $e$ به توان طرفین حد نهایی حاصل می‌شود:',
              latex: 'y = e^{\\ln y} = e^{ab}',
            },
          ],
          answerLatex: 'y = e^{ab}',
        },
        {
          id: 'ch2-ex1-2',
          number: '۱-۲',
          question: 'حاصل حد $\\lim_{x\\to+\\infty}\\left(1-\\frac{1}{x}\\right)^x$ را بیابید.',
          hint: 'با $\\ln$ گرفتن به فرم $\\frac{\\ln(1-1/x)}{1/x}$ می‌رسد.',
          steps: [
            {
              label: 'تشخیص ابهام و تبدیل به کسر 0/0',
              text: 'با میل دادن $x\\to +\\infty$ با ابهام $1^\\infty$ روبه‌رو هستیم؛ از دو طرف $\\ln$ گرفته و $x$ را به صورت $\\frac{1}{x}$ به مخرج می‌بریم:',
              latex: '\\ln y = \\lim_{x\\to+\\infty} x\\ln\\left(1-\\frac{1}{x}\\right) = \\lim_{x\\to+\\infty}\\frac{\\ln\\left(1-\\frac{1}{x}\\right)}{\\frac{1}{x}} \\quad \\left(\\frac{0}{0}\\right)',
            },
            {
              label: 'اعمال قاعده هوپیتال',
              text: 'مشتق صورت برابر $\\frac{1/x^2}{1-1/x}$ و مشتق مخرج برابر $-\\frac{1}{x^2}$ است؛ با ساده‌سازی:',
              latex: '\\ln y = \\lim_{x\\to+\\infty}\\frac{\\frac{1/x^2}{1-1/x}}{-1/x^2} = \\lim_{x\\to+\\infty}\\frac{-1}{1-\\frac{1}{x}} = -1',
            },
            {
              label: 'محاسبه حد نهایی',
              text: 'با بازگشت از لگاریتم به پایه $e$ مقدار حد را می‌یابیم:',
              latex: 'y = e^{-1}',
            },
          ],
          answerLatex: 'y = e^{-1}',
        },
        {
          id: 'ch2-ex1-3',
          number: '۱-۳',
          question: 'حاصل حد $\\lim_{x\\to 1}(1+\\sin(\\pi x))^{\\cot(\\pi x)}$ را بیابید.',
          hint: '$\\cot(\\pi x) = \\frac{1}{\\tan(\\pi x)}$ را به مخرج ببرید و هوپیتال بزنید.',
          steps: [
            {
              label: 'تشخیص ابهام و لگاریتم‌گیری',
              text: 'در $x\\to 1$ داریم $\\sin(\\pi x)\\to 0$ و $\\cot(\\pi x)\\to\\infty$ (ابهام $1^\\infty$)؛ با $\\ln$ گرفتن و تبدیل $\\cot(\\pi x) = \\frac{1}{\\tan(\\pi x)}$ به فرم $\\frac{0}{0}$ می‌رسیم:',
              latex: '\\ln y = \\lim_{x\\to 1}\\cot(\\pi x)\\ln(1+\\sin\\pi x) = \\lim_{x\\to 1}\\frac{\\ln(1+\\sin\\pi x)}{\\tan(\\pi x)} \\quad \\left(\\frac{0}{0}\\right)',
            },
            {
              label: 'اعمال هوپیتال و جایگذاری',
              text: 'از صورت و مخرج نسبت به $x$ مشتق می‌گیریم و $x=1$ را جایگذاری می‌کنیم ($\\cos\\pi = -1$ و $\\tan\\pi = 0$):',
              latex: '\\ln y \\stackrel{\\text{HOP}}{=} \\lim_{x\\to 1}\\frac{\\frac{\\pi\\cos(\\pi x)}{1+\\sin(\\pi x)}}{\\pi\\left(1+\\tan^2(\\pi x)\\right)} = \\frac{\\frac{-\\pi}{1+0}}{\\pi(1+0)} = -1',
            },
            {
              label: 'بازگشت به فرم نمایی',
              text: 'از $\\ln y = -1$ نتیجه می‌گیریم:',
              latex: 'y = e^{-1}',
            },
          ],
          answerLatex: 'y = e^{-1}',
        },
        {
          id: 'ch2-ex1-4',
          number: '۱-۴',
          examTag: 'خواجه نصیر — آبان ۹۶',
          question: 'حاصل حد $\\lim_{x\\to\\frac{\\pi}{4}}(\\sin 2x)^{\\tan 2x}$ را بیابید.',
          hint: '$\\tan 2x = \\frac{1}{\\cot 2x}$ بنویسید.',
          steps: [
            {
              label: 'تشخیص ابهام و تبدیل به کسر 0/0',
              text: 'در $x\\to\\frac{\\pi}{4}$ داریم $\\sin 2x\\to 1$ و $\\tan 2x\\to\\infty$ (ابهام $1^\\infty$)؛ با $\\ln$ و نوشتن $\\tan 2x = \\frac{1}{\\cot 2x}$ فرم $\\frac{0}{0}$ ایجاد می‌شود:',
              latex: '\\ln y = \\lim_{x\\to\\frac{\\pi}{4}}\\tan 2x\\ln(\\sin 2x) = \\lim_{x\\to\\frac{\\pi}{4}}\\frac{\\ln(\\sin 2x)}{\\cot 2x} \\quad \\left(\\frac{0}{0}\\right)',
            },
            {
              label: 'اعمال قاعده هوپیتال',
              text: 'از صورت و مخرج مشتق می‌گیریم و در $2x\\to\\frac{\\pi}{2}$ مقادیر $\\cos\\frac{\\pi}{2}=0$، $\\sin\\frac{\\pi}{2}=1$ و $\\cot\\frac{\\pi}{2}=0$ را می‌گذاریم:',
              latex: '\\ln y \\stackrel{\\text{HOP}}{=} \\lim_{x\\to\\frac{\\pi}{4}}\\frac{\\frac{2\\cos 2x}{\\sin 2x}}{-2(1+\\cot^2 2x)} = \\frac{0/1}{-2(1+0)} = 0',
            },
            {
              label: 'بازگشت به فرم نمایی',
              text: 'چون $\\ln y = 0$ است، مقدار حد برابر $e^0$ می‌شود:',
              latex: 'y = e^0 = 1',
            },
          ],
          answerLatex: 'y = e^0 = 1',
        },
        {
          id: 'ch2-ex2',
          number: '۲',
          question: 'به ازای چه مقداری از $n$ حاصل $\\lim_{x\\to\\infty}\\left(\\frac{nx+1}{nx-1}\\right)^x$ برابر $\\sqrt{e}$ می‌شود؟',
          hint: 'حد را بر حسب $n$ با $\\ln$ و هوپیتال حساب کنید و برابر $e^{1/2}$ قرار دهید.',
          steps: [
            {
              label: 'تشخیص ابهام و لگاریتم‌گیری',
              text: 'در $x\\to\\infty$ پایه به $1$ و توان به $\\infty$ میل می‌کند (ابهام $1^\\infty$)؛ با $\\ln$ گرفتن به کسر $\\frac{0}{0}$ می‌رسیم:',
              latex: '\\ln y = \\lim_{x\\to\\infty}\\frac{\\ln(nx+1) - \\ln(nx-1)}{\\frac{1}{x}} \\quad \\left(\\frac{0}{0}\\right)',
            },
            {
              label: 'اعمال هوپیتال و ساده‌سازی کسر',
              text: 'مشتق صورت برابر $\\frac{n}{nx+1}-\\frac{n}{nx-1}=\\frac{-2n}{n^2x^2-1}$ و مشتق مخرج $-\\frac{1}{x^2}$ است:',
              latex: '\\ln y \\stackrel{\\text{HOP}}{=} \\lim_{x\\to\\infty}\\frac{\\frac{-2n}{n^2x^2-1}}{-\\frac{1}{x^2}} = \\lim_{x\\to\\infty}\\frac{2nx^2}{n^2x^2-1}',
            },
            {
              label: 'محاسبه حد و بازگشت به فرم نمایی',
              text: 'نسبت ضرایب بزرگ‌ترین توان $x^2$ برابر $\\frac{2n}{n^2}=\\frac{2}{n}$ است؛ پس:',
              latex: '\\ln y = \\frac{2}{n} \\implies y = e^{2/n}',
            },
            {
              label: 'مساوی قرار دادن با ریشه e',
              text: 'مقدار حد را برابر $\\sqrt{e}=e^{1/2}$ قرار داده و $n$ را می‌یابیم:',
              latex: 'e^{2/n} = e^{1/2} \\implies \\frac{2}{n} = \\frac{1}{2} \\implies n = 4',
            },
          ],
          answerLatex: 'n = 4',
        },
      ],
      exercises: [
        {
          id: 'ch2-pr1-1',
          number: '۱-۱',
          difficulty: 'پایه',
          question: 'حاصل $\\lim_{x\\to 0^+}(\\cot x)^{\\sin x}$ را بیابید.',
          hint: 'ابهام $\\infty^0$ است؛ $\\ln y = \\frac{\\ln(\\cot x)}{\\csc x}$ بنویسید.',
          steps: [
            {
              label: 'تشخیص ابهام و تبدیل به کسر ∞/∞',
              text: 'در $x\\to 0^+$ داریم $\\cot x\\to +\\infty$ و $\\sin x\\to 0^+$ (ابهام $\\infty^0$)؛ با $\\ln$ و انتقال $\\sin x$ به مخرج به فرم $\\frac{\\infty}{\\infty}$ می‌رسیم:',
              latex: '\\ln y = \\lim_{x\\to 0^+} \\sin x\\ln(\\cot x) = \\lim_{x\\to 0^+}\\frac{\\ln(\\cot x)}{\\csc x} \\quad \\left(\\frac{\\infty}{\\infty}\\right)',
            },
            {
              label: 'اعمال هوپیتال و ساده‌سازی مثلثاتی',
              text: 'از صورت و مخرج مشتق می‌گیریم و بر حسب $\\sin x$ و $\\cos x$ ساده می‌کنیم:',
              latex: '\\ln y \\stackrel{\\text{HOP}}{=} \\lim_{x\\to 0^+}\\frac{-\\csc^2 x / \\cot x}{-\\csc x\\cot x} = \\lim_{x\\to 0^+}\\frac{\\csc x}{\\cot^2 x} = \\lim_{x\\to 0^+}\\frac{\\sin x}{\\cos^2 x} = 0',
            },
            {
              label: 'بازگشت به فرم نمایی',
              text: 'از $\\ln y = 0$ مقدار نهایی حد به دست می‌آید:',
              latex: 'y = e^0 = 1',
            },
          ],
          answerLatex: 'y = e^0 = 1',
        },
        {
          id: 'ch2-pr1-2',
          number: '۱-۲',
          difficulty: 'امتحانی',
          question: 'حاصل $\\lim_{x\\to+\\infty}\\left(\\sin\\frac{1}{x} + \\cos\\frac{1}{\\sqrt{x}}\\right)^x$ را بیابید.',
          hint: 'تغییر متغیر $t = 1/x \\to 0^+$ بدهید و از بسط $\\sin t \\approx t$ و $\\cos\\sqrt{t} \\approx 1 - \\frac{t}{2}$ استفاده کنید.',
          steps: [
            {
              label: 'تشخیص ابهام، تغییر متغیر و لگاریتم‌گیری',
              text: 'در $x\\to +\\infty$ پایه به $0+1=1$ و توان به $+\\infty$ میل می‌کند (ابهام $1^\\infty$)؛ با تغییر متغیر $t=\\frac{1}{x}\\to 0^+$ و گرفتن $\\ln$:',
              latex: '\\ln y = \\lim_{t\\to 0^+}\\frac{\\ln\\left(\\sin t + \\cos\\sqrt{t}\\right)}{t} \\quad \\left(\\frac{0}{0}\\right)',
            },
            {
              label: 'بسط مک‌لورن پایه تا مرتبه t',
              text: 'بسط $\\sin t$ و $\\cos\\sqrt{t}$ را تا جمله درجه اول $t$ می‌نویسیم:',
              latex: '\\sin t + \\cos\\sqrt{t} = \\left(t + O(t^3)\\right) + \\left(1 - \\frac{t}{2} + O(t^2)\\right) = 1 + \\frac{t}{2} + O(t^2)',
            },
            {
              label: 'محاسبه حد با هم‌ارزی لگاریتم',
              text: 'چون برای $u\\to 0$ داریم $\\ln(1+u) = u + O(u^2)$، در کسر جایگذاری می‌کنیم:',
              latex: '\\ln y = \\lim_{t\\to 0^+}\\frac{\\ln\\left(1 + \\frac{t}{2} + O(t^2)\\right)}{t} = \\lim_{t\\to 0^+}\\frac{\\frac{t}{2} + O(t^2)}{t} = \\frac{1}{2}',
            },
            {
              label: 'بازگشت به فرم نمایی',
              text: 'از $\\ln y = \\frac{1}{2}$ مقدار نهایی حد برابر ریشه دوم $e$ است:',
              latex: 'y = e^{1/2} = \\sqrt{e}',
            },
          ],
          answerLatex: '\\sqrt{e}',
        },
        {
          id: 'ch2-pr1-3',
          number: '۱-۳',
          difficulty: 'پایه',
          question: 'حاصل $\\lim_{x\\to 0^+}(\\sin x + \\cos x)^{\\frac{1}{x}}$ را بیابید.',
          hint: 'در $\\ln y = \\frac{\\ln(\\sin x + \\cos x)}{x}$ هوپیتال بزنید.',
          steps: [
            {
              label: 'تشخیص ابهام و لگاریتم‌گیری',
              text: 'در $x\\to 0^+$ پایه به $0+1=1$ و توان به $+\\infty$ میل می‌کند (ابهام $1^\\infty$)؛ با گرفتن $\\ln$ به فرم $\\frac{0}{0}$ می‌رسیم:',
              latex: '\\ln y = \\lim_{x\\to 0^+}\\frac{\\ln(\\sin x + \\cos x)}{x} \\quad \\left(\\frac{0}{0}\\right)',
            },
            {
              label: 'اعمال قاعده هوپیتال',
              text: 'مشتق صورت برابر $\\frac{\\cos x - \\sin x}{\\sin x + \\cos x}$ و مشتق مخرج $1$ است؛ با جایگذاری $x=0$:',
              latex: '\\ln y \\stackrel{\\text{HOP}}{=} \\lim_{x\\to 0^+}\\frac{\\cos x - \\sin x}{\\sin x + \\cos x} = \\frac{1 - 0}{0 + 1} = 1',
            },
            {
              label: 'بازگشت به فرم نمایی',
              text: 'با توجه به $\\ln y = 1$ مقدار نهایی حد به دست می‌آید:',
              latex: 'y = e^1 = e',
            },
          ],
          answerLatex: 'e',
        },
        {
          id: 'ch2-pr1-4',
          number: '۱-۴',
          difficulty: 'پایه',
          question: 'حاصل $\\lim_{x\\to 0^-}(1+x)^{\\cot x}$ را بیابید.',
          hint: '$\\ln y = \\frac{\\ln(1+x)}{\\tan x}$ و در $x\\to 0$ داریم $\\ln(1+x)\\sim x$ و $\\tan x\\sim x$.',
          steps: [
            {
              label: 'تشخیص ابهام و تبدیل به کسر 0/0',
              text: 'در $x\\to 0^-$ پایه به $1$ و توان به $-\\infty$ میل می‌کند (ابهام $1^\\infty$)؛ با $\\ln$ و تبدیل $\\cot x = \\frac{1}{\\tan x}$:',
              latex: '\\ln y = \\lim_{x\\to 0^-}\\frac{\\ln(1+x)}{\\tan x} \\quad \\left(\\frac{0}{0}\\right)',
            },
            {
              label: 'بسط مک‌لورن و ساده‌سازی',
              text: 'در $x\\to 0$ داریم $\\ln(1+x) = x + O(x^2)$ و $\\tan x = x + O(x^3)$؛ پس:',
              latex: '\\ln y = \\lim_{x\\to 0^-}\\frac{x + O(x^2)}{x + O(x^3)} = 1',
            },
            {
              label: 'بازگشت به فرم نمایی',
              text: 'از $\\ln y = 1$ مقدار حد نهایی حاصل می‌شود:',
              latex: 'y = e^1 = e',
            },
          ],
          answerLatex: 'e',
        },
        {
          id: 'ch2-pr1-5',
          number: '۱-۵',
          difficulty: 'چالشی',
          question: 'حاصل $\\lim_{x\\to 0^+}\\left(\\frac{1+\\tan x}{1+\\sin x}\\right)^{\\frac{1}{\\sin^3 x}}$ را بیابید.',
          hint: 'چون پایه به ۱ میل می‌کند، $\\ln y \\sim \\frac{1}{x^3}\\left(\\frac{1+\\tan x}{1+\\sin x} - 1\\right) = \\frac{\\tan x - \\sin x}{x^3(1+\\sin x)}$.',
          steps: [
            {
              label: 'تشخیص ابهام و لگاریتم‌گیری',
              text: 'در $x\\to 0^+$ پایه به $1$ و توان به $+\\infty$ میل می‌کند (ابهام $1^\\infty$)؛ پایه را به صورت $1+u$ می‌نویسیم:',
              latex: '\\frac{1+\\tan x}{1+\\sin x} = 1 + \\frac{\\tan x - \\sin x}{1+\\sin x}, \\qquad \\ln y = \\lim_{x\\to 0^+}\\frac{\\ln\\left(1 + \\frac{\\tan x - \\sin x}{1+\\sin x}\\right)}{\\sin^3 x}',
            },
            {
              label: 'هم‌ارزی لگاریتم و فاکتورگیری مثلثاتی',
              text: 'چون $u = \\frac{\\tan x - \\sin x}{1+\\sin x}\\to 0$، از $\\ln(1+u)\\sim u$ و $\\tan x - \\sin x = \\tan x(1-\\cos x)$ استفاده می‌کنیم:',
              latex: '\\ln y = \\lim_{x\\to 0^+}\\frac{\\tan x(1-\\cos x)}{\\sin^3 x\\,(1+\\sin x)}',
            },
            {
              label: 'جایگذاری بسط مک‌لورن تا مرتبه x^3',
              text: 'با $\\tan x \\sim x$، $1-\\cos x \\sim \\frac{x^2}{2}$ و $\\sin^3 x \\sim x^3$ حد $\\ln y$ را حساب می‌کنیم:',
              latex: '\\ln y = \\lim_{x\\to 0^+}\\frac{x \\cdot \\frac{x^2}{2}}{x^3 \\cdot (1 + 0)} = \\frac{1}{2}',
            },
            {
              label: 'بازگشت به فرم نمایی',
              text: 'چون $\\ln y = \\frac{1}{2}$ است، حد نهایی برابر $\\sqrt{e}$ می‌شود:',
              latex: 'y = e^{1/2} = \\sqrt{e}',
            },
          ],
          answerLatex: '\\sqrt{e}',
        },
        {
          id: 'ch2-pr1-6',
          number: '۱-۶',
          examTag: 'خواجه نصیر — اردیبهشت ۹۸',
          difficulty: 'امتحانی',
          question: 'حاصل $\\lim_{x\\to 0}\\left(\\frac{\\sin x}{x}\\right)^{\\frac{1}{x^2}}$ را بیابید.',
          hint: 'بسط $\\frac{\\sin x}{x} = 1 - \\frac{x^2}{6} + \\dots$ را جایگذاری کنید.',
          steps: [
            {
              label: 'تشخیص ابهام و لگاریتم‌گیری',
              text: 'در $x\\to 0$ داریم $\\frac{\\sin x}{x}\\to 1$ و $\\frac{1}{x^2}\\to +\\infty$ (ابهام $1^\\infty$)؛ از دو طرف $\\ln$ می‌گیریم:',
              latex: '\\ln y = \\lim_{x\\to 0}\\frac{\\ln\\left(\\frac{\\sin x}{x}\\right)}{x^2} \\quad \\left(\\frac{0}{0}\\right)',
            },
            {
              label: 'بسط مک‌لورن و هم‌ارزی لگاریتم',
              text: 'بسط $\\sin x = x - \\frac{x^3}{6} + O(x^5)$ را تقسیم بر $x$ می‌کنیم و از $\\ln(1+u)=u+O(u^2)$ بهره می‌بریم:',
              latex: '\\ln y = \\lim_{x\\to 0}\\frac{\\ln\\left(1 - \\frac{x^2}{6} + O(x^4)\\right)}{x^2} = \\lim_{x\\to 0}\\frac{-\\frac{x^2}{6} + O(x^4)}{x^2} = -\\frac{1}{6}',
            },
            {
              label: 'بازگشت به فرم نمایی',
              text: 'با قرار دادن $L = -\\frac{1}{6}$ در $y = e^L$:',
              latex: 'y = e^{-1/6}',
            },
          ],
          answerLatex: 'e^{-1/6}',
        },
        {
          id: 'ch2-pr1-7',
          number: '۱-۷',
          examTag: 'خواجه نصیر — آذر ۹۷',
          difficulty: 'امتحانی',
          question: 'حاصل $\\lim_{x\\to 0^+}\\left(\\left(\\frac{1}{x}\\right)^{\\sin x} + (\\sin x)^{\\frac{1}{x}}\\right)$ را بیابید.',
          hint: 'دو جمله را جداگانه حساب کنید: جمله اول $1$ و جمله دوم از نوع $0^{+\\infty} = 0$ است (اصلاً مبهم نیست!).',
          steps: [
            {
              label: 'تفکیک دو جمله و تشخیص نوع ابهام',
              text: 'حد را به دو بخش $y_1 = (\\frac{1}{x})^{\\sin x}$ (ابهام $\\infty^0$) و $y_2 = (\\sin x)^{\\frac{1}{x}}$ (فرم غیرمبهم $0^{+\\infty}$) تقسیم می‌کنیم:',
              latex: 'L_1 = \\lim_{x\\to 0^+}\\left(\\frac{1}{x}\\right)^{\\sin x} \\;(\\infty^0), \\qquad L_2 = \\lim_{x\\to 0^+}(\\sin x)^{\\frac{1}{x}} \\;(0^{+\\infty})',
            },
            {
              label: 'لگاریتم‌گیری و هوپیتال برای جمله اول',
              text: 'برای $y_1$ داریم $\\ln y_1 = -\\sin x\\ln x = \\frac{-\\ln x}{\\csc x}$ (فرم $\\frac{\\infty}{\\infty}$)؛ هوپیتال می‌زنیم:',
              latex: '\\ln L_1 = \\lim_{x\\to 0^+}\\frac{-1/x}{-\\csc x\\cot x} = \\lim_{x\\to 0^+}\\frac{\\sin^2 x}{x\\cos x} = \\lim_{x\\to 0^+}\\left(\\frac{\\sin x}{x}\\cdot\\tan x\\right) = 1\\cdot 0 = 0',
            },
            {
              label: 'محاسبه مقدار نهایی جمله اول و دوم',
              text: 'برای جمله اول $L_1 = e^0 = 1$ و برای جمله دوم چون پایه در $(0,1)$ به $0^+$ و توان به $+\\infty$ میل می‌کند، $L_2 = 0$ است:',
              latex: 'L_1 = e^0 = 1, \\qquad L_2 = 0',
            },
            {
              label: 'جمع دو حد',
              text: 'چون هر دو حد متناهی و موجودند، مجموع آن‌ها برابر است با:',
              latex: 'L = L_1 + L_2 = 1 + 0 = 1',
            },
          ],
          answerLatex: '1',
        },
        {
          id: 'ch2-pr1-8',
          number: '۱-۸',
          examTag: 'خواجه نصیر — اردیبهشت ۹۷',
          difficulty: 'پایه',
          question: 'حاصل $\\lim_{x\\to+\\infty}\\left(\\frac{x+1}{x+2}\\right)^x$ را بیابید.',
          hint: 'کسر را به صورت $1 - \\frac{1}{x+2}$ بنویسید.',
          steps: [
            {
              label: 'تشخیص ابهام و بازنویسی پایه',
              text: 'در $x\\to +\\infty$ پایه به $1$ و توان به $+\\infty$ میل می‌کند (ابهام $1^\\infty$)؛ پایه را به صورت $1+u$ نوشته و $\\ln$ می‌گیریم:',
              latex: '\\frac{x+1}{x+2} = 1 - \\frac{1}{x+2} \\implies \\ln y = \\lim_{x\\to+\\infty} x\\ln\\left(1 - \\frac{1}{x+2}\\right)',
            },
            {
              label: 'هم‌ارزی لگاریتم و محاسبه حد',
              text: 'چون $-\\frac{1}{x+2}\\to 0$، از هم‌ارزی $\\ln(1+u)\\sim u$ استفاده می‌کنیم:',
              latex: '\\ln y = \\lim_{x\\to+\\infty} x\\cdot\\left(\\frac{-1}{x+2}\\right) = \\lim_{x\\to+\\infty}\\frac{-x}{x+2} = -1',
            },
            {
              label: 'بازگشت به فرم نمایی',
              text: 'از $\\ln y = -1$ مقدار نهایی حد به دست می‌آید:',
              latex: 'y = e^{-1}',
            },
          ],
          answerLatex: 'e^{-1}',
        },
        {
          id: 'ch2-pr2',
          number: '۲',
          difficulty: 'امتحانی',
          question: 'به ازای چه مقداری از $\\alpha \\ne 0$ رابطه $\\lim_{x\\to\\infty}\\left(\\frac{-4x+2\\alpha}{-4x-8}\\right)^{\\alpha x - 6} = 1$ برقرار است؟',
          hint: 'کسر برابر $1 + \\frac{2\\alpha+8}{-4x-8}$ است؛ لگاریتم حد را برابر $0$ بگذارید.',
          steps: [
            {
              label: 'تشخیص ابهام و نوشتن پایه به شکل 1+u',
              text: 'در $x\\to\\infty$ پایه به $\\frac{-4}{-4}=1$ و توان به $\\infty$ میل می‌کند (ابهام $1^\\infty$)؛ کسر را تفکیک می‌کنیم:',
              latex: '\\frac{-4x+2\\alpha}{-4x-8} = \\frac{(-4x-8)+(2\\alpha+8)}{-4x-8} = 1 + \\frac{2\\alpha+8}{-4x-8}',
            },
            {
              label: 'لگاریتم‌گیری و هم‌ارزی',
              text: 'با گرفتن $\\ln$ و استفاده از $\\ln(1+u)\\sim u$ برای $u=\\frac{2\\alpha+8}{-4x-8}\\to 0$:',
              latex: '\\ln y = \\lim_{x\\to\\infty}(\\alpha x - 6)\\ln\\left(1 + \\frac{2\\alpha+8}{-4x-8}\\right) = \\lim_{x\\to\\infty}\\frac{(\\alpha x - 6)(2\\alpha+8)}{-4x-8}',
            },
            {
              label: 'محاسبه حد و بازگشت به فرم نمایی',
              text: 'نسبت ضرایب $x$ در صورت و مخرج برابر $\\frac{\\alpha(2\\alpha+8)}{-4}$ است؛ پس:',
              latex: '\\ln y = \\frac{\\alpha(2\\alpha+8)}{-4} \\implies y = e^{\\frac{\\alpha(2\\alpha+8)}{-4}}',
            },
            {
              label: 'حل معادله با شرط α ≠ 0',
              text: 'شرط $y=1$ معادل $\\ln y = 0$ است؛ چون $\\alpha\\ne 0$، باید عامل دوم صفر شود:',
              latex: '\\frac{\\alpha(2\\alpha+8)}{-4} = 0 \\xrightarrow{\\alpha \\ne 0} 2\\alpha + 8 = 0 \\implies \\alpha = -4',
            },
          ],
          answerLatex: '\\alpha = -4',
        },
      ],
    },
    {
      id: 'ch2-s2',
      title: 'هم‌ارزی و بسط مک‌لورن در حدهای سنگین',
      tag: 'بسط مک‌لورن',
      intuition:
        'وقتی در حدهای $x\\to 0$ توان مخرج بالاست (مثل $x^4$ یا $x^6$ یا $x^{16}$)، زدن ۶ بار هوپیتال هم وقت‌گیر است هم پرخطا. با جایگذاری چند جمله اول بسط مک‌لورن توابع، صورت و مخرج در دو خط ساده می‌شوند.',
      formulas: [
        {
          title: 'فرمول عمومی مک‌لورن',
          latex: 'f(x) = \\sum_{n=0}^{\\infty} f^{(n)}(0)\\frac{x^n}{n!}',
          plainExplain: 'اگر به جای $x$ عبارتی مثل $x^2$ یا $2x$ باشد، دقیقاً همان عبارت را جایگزین $x$ در بسط استاندارد می‌کنیم.',
        },
      ],
      examples: [
        {
          id: 'ch2-ex3-1',
          number: '۳-۱',
          examTag: 'خواجه نصیر — اردیبهشت ۹۸',
          question: 'حاصل $\\lim_{x\\to 0}\\frac{\\cos(x^2) - e^{x^4}}{\\sin(x^4)}$ را بیابید.',
          hint: 'مخرج از مرتبه $x^4$ است؛ پس بسط صورت را هم تا جمله $x^4$ بنویسید.',
          steps: [
            {
              label: 'تشخیص ابهام و تعیین مرتبه لازم',
              text: 'در $x\\to 0$ صورت به $1-1=0$ و مخرج به $0$ میل می‌کند (ابهام $\\frac{0}{0}$). چون $\\sin(x^4)\\sim x^4$، بسط‌ها را تا مرتبه $x^4$ می‌نویسیم:',
              latex: '\\lim_{x\\to 0}\\frac{\\cos(x^2) - e^{x^4}}{\\sin(x^4)} \\quad \\left(\\frac{0}{0}\\right), \\qquad \\sin(x^4) = x^4 + O(x^{12})',
            },
            {
              label: 'نوشتن بسط مک‌لورن صورت تا مرتبه x^4',
              text: 'در بسط $\\cos u = 1 - \\frac{u^2}{2!} + O(u^4)$ قرار می‌دهیم $u=x^2$ و در $e^v = 1 + v + O(v^2)$ قرار می‌دهیم $v=x^4$:',
              latex: '\\cos(x^2) = 1 - \\frac{x^4}{2} + O(x^8), \\qquad e^{x^4} = 1 + x^4 + O(x^8)',
            },
            {
              label: 'جایگذاری، ساده‌سازی و محاسبه حد',
              text: 'بسط‌ها را در کسر جایگذاری کرده و صورت و مخرج را بر $x^4$ تقسیم می‌کنیم:',
              latex: '\\lim_{x\\to 0}\\frac{\\left(1 - \\frac{1}{2}x^4\\right) - (1 + x^4) + O(x^8)}{x^4 + O(x^{12})} = \\lim_{x\\to 0}\\frac{-\\frac{3}{2}x^4 + O(x^8)}{x^4 + O(x^{12})} = -\\frac{3}{2}',
            },
          ],
          answerLatex: '-\\frac{3}{2}',
        },
        {
          id: 'ch2-ex3-2',
          number: '۳-۲',
          examTag: 'خواجه نصیر — آبان ۹۶',
          question: 'حاصل $\\lim_{x\\to 0}\\frac{\\sin(2x) - 2x + \\frac{4}{3}x^3}{x\\cos x - x + \\frac{1}{2}x^3}$ را بیابید.',
          hint: 'جملات درجه ۱ و ۳ در صورت و مخرج حذف می‌شوند؛ پس بسط را تا درجه ۵ ادامه دهید.',
          steps: [
            {
              label: 'تشخیص ابهام و تعیین مرتبه لازم',
              text: 'در $x\\to 0$ کسر ابهام $\\frac{0}{0}$ دارد. چون جملات $x$ و $x^3$ در صورت و مخرج خنثی می‌شوند، بسط مک‌لورن را تا مرتبه $x^5$ می‌نویسیم:',
              latex: '\\lim_{x\\to 0}\\frac{\\sin(2x) - 2x + \\frac{4}{3}x^3}{x\\cos x - x + \\frac{1}{2}x^3} \\quad \\left(\\frac{0}{0}\\right)',
            },
            {
              label: 'بسط مک‌لورن صورت تا مرتبه x^5',
              text: 'در بسط $\\sin u = u - \\frac{u^3}{6} + \\frac{u^5}{120} + O(u^7)$ مقدار $u=2x$ می‌گذاریم:',
              latex: '\\sin(2x) = 2x - \\frac{8x^3}{6} + \\frac{32x^5}{120} + O(x^7) = 2x - \\frac{4}{3}x^3 + \\frac{4}{15}x^5 + O(x^7)',
            },
            {
              label: 'بسط مک‌لورن مخرج تا مرتبه x^5',
              text: 'بسط $\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + O(x^6)$ را در $x$ ضرب می‌کنیم:',
              latex: 'x\\cos x = x - \\frac{1}{2}x^3 + \\frac{1}{24}x^5 + O(x^7)',
            },
            {
              label: 'جایگذاری و محاسبه نسبت ضرایب x^5',
              text: 'پس از حذف جملات درجه ۱ و ۳ در صورت و مخرج، بر $x^5$ تقسیم می‌کنیم:',
              latex: '\\lim_{x\\to 0}\\frac{\\frac{4}{15}x^5 + O(x^7)}{\\frac{1}{24}x^5 + O(x^7)} = \\frac{4/15}{1/24} = \\frac{96}{15} = \\frac{32}{5}',
            },
          ],
          answerLatex: '\\frac{32}{5}',
        },
        {
          id: 'ch2-ex3-3',
          number: '۳-۳',
          examTag: 'خواجه نصیر — آذر ۹۷',
          question: 'حاصل $\\lim_{x\\to 0}\\frac{\\sin^2 x - x^2 + \\frac{1}{3}x^4}{x^6}$ را بیابید.',
          hint: 'به جای به توان ۲ رساندن بسط $\\sin x$، از اتحاد $\\sin^2 x = \\frac{1-\\cos 2x}{2}$ استفاده کنید.',
          steps: [
            {
              label: 'تشخیص ابهام و تبدیل مثلثاتی',
              text: 'در $x\\to 0$ ابهام $\\frac{0}{0}$ داریم و مخرج $x^6$ است؛ برای سادگی از اتحاد نصف زاویه استفاده می‌کنیم:',
              latex: '\\sin^2 x = \\frac{1 - \\cos(2x)}{2}',
            },
            {
              label: 'بسط مک‌لورن cos(2x) تا مرتبه x^6',
              text: 'در بسط $\\cos u = 1 - \\frac{u^2}{2!} + \\frac{u^4}{4!} - \\frac{u^6}{6!} + O(u^8)$ قرار می‌دهیم $u=2x$:',
              latex: '\\cos(2x) = 1 - \\frac{4x^2}{2} + \\frac{16x^4}{24} - \\frac{64x^6}{720} + O(x^8) = 1 - 2x^2 + \\frac{2}{3}x^4 - \\frac{4}{45}x^6 + O(x^8)',
            },
            {
              label: 'بسط sin^2 x تا مرتبه x^6',
              text: 'با جایگذاری در $\\frac{1-\\cos(2x)}{2}$ بسط دقیق $\\sin^2 x$ به دست می‌آید:',
              latex: '\\sin^2 x = x^2 - \\frac{1}{3}x^4 + \\frac{2}{45}x^6 + O(x^8)',
            },
            {
              label: 'جایگذاری در کسر و محاسبه حد',
              text: 'جملات $x^2$ و $x^4$ حذف می‌شوند و نسبت ضرایب $x^6$ باقی می‌ماند:',
              latex: '\\lim_{x\\to 0}\\frac{\\left(x^2 - \\frac{1}{3}x^4 + \\frac{2}{45}x^6 + O(x^8)\\right) - x^2 + \\frac{1}{3}x^4}{x^6} = \\lim_{x\\to 0}\\frac{\\frac{2}{45}x^6 + O(x^8)}{x^6} = \\frac{2}{45}',
            },
          ],
          answerLatex: '\\frac{2}{45}',
        },
      ],
      exercises: [
        {
          id: 'ch2-pr4-1',
          number: '۴-۱',
          difficulty: 'پایه',
          question: 'حاصل $\\lim_{x\\to 0}\\frac{\\sin^2 x - x^2}{x^4}$ را بیابید.',
          hint: 'از بسط $\\sin^2 x \\approx x^2 - \\frac{1}{3}x^4$ استفاده کنید.',
          steps: [
            {
              label: 'تشخیص ابهام و تعیین مرتبه بسط',
              text: 'در $x\\to 0$ کسر ابهام $\\frac{0}{0}$ دارد و مخرج از مرتبه $x^4$ است؛ پس بسط $\\sin^2 x$ را تا $x^4$ می‌نویسیم:',
              latex: '\\lim_{x\\to 0}\\frac{\\sin^2 x - x^2}{x^4} \\quad \\left(\\frac{0}{0}\\right)',
            },
            {
              label: 'نوشتن بسط مک‌لورن sin^2 x تا مرتبه x^4',
              text: 'با به توان ۲ رساندن $\\sin x = x - \\frac{x^3}{6} + O(x^5)$ داریم:',
              latex: '\\sin^2 x = \\left(x - \\frac{x^3}{6} + O(x^5)\\right)^2 = x^2 - \\frac{1}{3}x^4 + O(x^6)',
            },
            {
              label: 'جایگذاری و محاسبه حد',
              text: 'پس از حذف $x^2$ و تقسیم صورت و مخرج بر $x^4$:',
              latex: '\\lim_{x\\to 0}\\frac{\\left(x^2 - \\frac{1}{3}x^4 + O(x^6)\\right) - x^2}{x^4} = \\lim_{x\\to 0}\\left(-\\frac{1}{3} + O(x^2)\\right) = -\\frac{1}{3}',
            },
          ],
          answerLatex: '-\\frac{1}{3}',
        },
        {
          id: 'ch2-pr4-2',
          number: '۴-۲',
          difficulty: 'امتحانی',
          question: 'حاصل $\\lim_{x\\to 0}\\frac{x - \\sin(\\sin x)}{x^3}$ را بیابید.',
          hint: 'دو بار بسط $\\sin u \\approx u - \\frac{u^3}{6}$ را تو در تو به کار ببرید.',
          steps: [
            {
              label: 'تشخیص ابهام و تعیین مرتبه لازم',
              text: 'در $x\\to 0$ ابهام $\\frac{0}{0}$ داریم و مخرج $x^3$ است؛ پس باید $\\sin(\\sin x)$ را تا مرتبه $x^3$ بسط دهیم:',
              latex: '\\sin x = x - \\frac{x^3}{6} + O(x^5)',
            },
            {
              label: 'بسط تو در توی sin(sin x) تا مرتبه x^3',
              text: 'بسط $u = \\sin x$ را در $\\sin u = u - \\frac{u^3}{6} + O(u^5)$ جایگذاری کرده و جملات با توان بالاتر از $3$ را در $O(x^5)$ می‌بریم:',
              latex: '\\sin(\\sin x) = \\left(x - \\frac{x^3}{6} + O(x^5)\\right) - \\frac{1}{6}\\left(x - \\frac{x^3}{6} + O(x^5)\\right)^3 + O(x^5) = x - \\frac{x^3}{6} - \\frac{x^3}{6} + O(x^5) = x - \\frac{1}{3}x^3 + O(x^5)',
            },
            {
              label: 'ساده‌سازی و محاسبه حد نهایی',
              text: 'عبارت به دست آمده را در صورت قرار داده و بر $x^3$ تقسیم می‌کنیم:',
              latex: '\\lim_{x\\to 0}\\frac{x - \\left(x - \\frac{1}{3}x^3 + O(x^5)\\right)}{x^3} = \\lim_{x\\to 0}\\frac{\\frac{1}{3}x^3 + O(x^5)}{x^3} = \\frac{1}{3}',
            },
          ],
          answerLatex: '\\frac{1}{3}',
        },
        {
          id: 'ch2-pr4-3',
          number: '۴-۳',
          difficulty: 'امتحانی',
          question: 'حاصل $\\lim_{x\\to 0}\\frac{(e^x - 1 - x)^2\\cos x}{x(\\sin x - x)}$ را بیابید.',
          hint: '$e^x - 1 - x \\sim \\frac{x^2}{2}$ و $\\sin x - x \\sim -\\frac{x^3}{6}$.',
          steps: [
            {
              label: 'تشخیص ابهام و نوشتن بسط‌های لازم',
              text: 'در $x\\to 0$ ابهام $\\frac{0}{0}$ داریم؛ بسط مک‌لورن $e^x$ تا مرتبه $x^2$ و $\\sin x$ تا مرتبه $x^3$ را می‌نویسیم:',
              latex: 'e^x - 1 - x = \\frac{x^2}{2} + O(x^3), \\qquad \\sin x - x = -\\frac{x^3}{6} + O(x^5), \\qquad \\cos x = 1 + O(x^2)',
            },
            {
              label: 'تشکیل جملات غالب صورت و مخرج',
              text: 'صورت از مرتبه $(x^2)^2 = x^4$ و مخرج نیز از مرتبه $x\\cdot x^3 = x^4$ است:',
              latex: '\\frac{\\left(\\frac{x^2}{2} + O(x^3)\\right)^2(1 + O(x^2))}{x\\left(-\\frac{x^3}{6} + O(x^5)\\right)} = \\frac{\\frac{1}{4}x^4 + O(x^5)}{-\\frac{1}{6}x^4 + O(x^6)}',
            },
            {
              label: 'ساده‌سازی و محاسبه حد',
              text: 'با تقسیم صورت و مخرج بر $x^4$ و میل دادن $x\\to 0$:',
              latex: '\\lim_{x\\to 0}\\frac{\\frac{1}{4} + O(x)}{-\\frac{1}{6} + O(x^2)} = \\frac{1/4}{-1/6} = -\\frac{3}{2}',
            },
          ],
          answerLatex: '-\\frac{3}{2}',
        },
        {
          id: 'ch2-pr4-4',
          number: '۴-۴',
          difficulty: 'امتحانی',
          question: 'حاصل $\\lim_{x\\to 0}\\frac{\\cos(x^4) - 1 + \\frac{1}{2}x^8}{x^{16}}$ را بیابید.',
          hint: 'در بسط $\\cos u = 1 - \\frac{u^2}{2!} + \\frac{u^4}{4!} - \\dots$، مقدار $u = x^4$ بگذارید.',
          steps: [
            {
              label: 'تشخیص ابهام و تعیین مرتبه بسط',
              text: 'در $x\\to 0$ ابهام $\\frac{0}{0}$ داریم و مخرج $x^{16}$ است؛ با $u=x^4$ باید بسط $\\cos u$ را تا $u^4 = x^{16}$ بنویسیم:',
              latex: '\\cos u = 1 - \\frac{u^2}{2!} + \\frac{u^4}{4!} + O(u^6)',
            },
            {
              label: 'جایگذاری u = x^4 در بسط مک‌لورن',
              text: 'با قرار دادن $u=x^4$ دو جمله اول دقیقاً قرینه جملات صورت می‌شوند:',
              latex: '\\cos(x^4) = 1 - \\frac{x^8}{2} + \\frac{x^{16}}{24} + O(x^{24})',
            },
            {
              label: 'ساده‌سازی صورت و محاسبه حد',
              text: 'پس از حذف $1$ و $-\\frac{1}{2}x^8$، صورت و مخرج را بر $x^{16}$ تقسیم می‌کنیم:',
              latex: '\\lim_{x\\to 0}\\frac{\\left(1 - \\frac{1}{2}x^8 + \\frac{1}{24}x^{16} + O(x^{24})\\right) - 1 + \\frac{1}{2}x^8}{x^{16}} = \\lim_{x\\to 0}\\left(\\frac{1}{24} + O(x^8)\\right) = \\frac{1}{24}',
            },
          ],
          answerLatex: '\\frac{1}{24}',
        },
        {
          id: 'ch2-pr4-5',
          number: '۴-۵',
          difficulty: 'چالشی',
          question: 'حاصل $\\lim_{x\\to 0}\\frac{\\cos x - 1 + \\frac{1}{2}x\\sin x}{[\\ln(1+x)]^4}$ را بیابید.',
          hint: 'مخرج هم‌ارز $x^4$ است؛ بسط صورت را تا $x^4$ بنویسید.',
          steps: [
            {
              label: 'تشخیص ابهام و تعیین مرتبه مخرج',
              text: 'در $x\\to 0$ ابهام $\\frac{0}{0}$ داریم. چون $\\ln(1+x) = x + O(x^2)$، مخرج از مرتبه $x^4$ است:',
              latex: '[\\ln(1+x)]^4 = \\left(x + O(x^2)\\right)^4 = x^4 + O(x^5)',
            },
            {
              label: 'بسط مک‌لورن جملات صورت تا مرتبه x^4',
              text: 'بسط $\\cos x$ تا $x^4$ و بسط $\\sin x$ تا $x^3$ (که پس از ضرب در $\\frac{1}{2}x$ به $x^4$ می‌رسد) را می‌نویسیم:',
              latex: '\\cos x = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + O(x^6), \\qquad \\frac{1}{2}x\\sin x = \\frac{1}{2}x\\left(x - \\frac{x^3}{6} + O(x^5)\\right) = \\frac{x^2}{2} - \\frac{x^4}{12} + O(x^6)',
            },
            {
              label: 'جمع و ساده‌سازی صورت',
              text: 'جملات ثابت و $x^2$ در صورت کاملاً حذف می‌شوند و فقط جمله $x^4$ باقی می‌ماند:',
              latex: '\\cos x - 1 + \\frac{1}{2}x\\sin x = \\left(\\frac{1}{24} - \\frac{1}{12}\\right)x^4 + O(x^6) = -\\frac{1}{24}x^4 + O(x^6)',
            },
            {
              label: 'تقسیم بر مخرج و محاسبه حد',
              text: 'صورت و مخرج را بر $x^4$ تقسیم کرده و $x\\to 0$ را می‌گیریم:',
              latex: '\\lim_{x\\to 0}\\frac{-\\frac{1}{24}x^4 + O(x^6)}{x^4 + O(x^5)} = -\\frac{1}{24}',
            },
          ],
          answerLatex: '-\\frac{1}{24}',
        },
        {
          id: 'ch2-pr4-6',
          number: '۴-۶',
          difficulty: 'امتحانی',
          question: 'حاصل $\\lim_{x\\to 0}\\left(\\frac{a^{x+1}+b^{x+1}}{a+b}\\right)^{\\frac{1}{x}}$ را بیابید ($a,b>0$).',
          hint: 'ابهام $1^\\infty$ است؛ $\\ln$ بگیرید و یک بار هوپیتال بزنید.',
          steps: [
            {
              label: 'تشخیص ابهام و لگاریتم‌گیری',
              text: 'در $x\\to 0$ پایه به $\\frac{a+b}{a+b}=1$ و توان به $\\infty$ میل می‌کند (ابهام $1^\\infty$)؛ با گرفتن $\\ln$ به کسر $\\frac{0}{0}$ می‌رسیم:',
              latex: '\\ln y = \\lim_{x\\to 0}\\frac{\\ln\\left(a^{x+1}+b^{x+1}\\right) - \\ln(a+b)}{x} \\quad \\left(\\frac{0}{0}\\right)',
            },
            {
              label: 'اعمال قاعده هوپیتال',
              text: 'مشتق $a^{x+1}$ برابر $a^{x+1}\\ln a$ و مشتق مخرج $1$ است؛ با جایگذاری $x=0$:',
              latex: '\\ln y \\stackrel{\\text{HOP}}{=} \\lim_{x\\to 0}\\frac{a^{x+1}\\ln a + b^{x+1}\\ln b}{a^{x+1}+b^{x+1}} = \\frac{a\\ln a + b\\ln b}{a+b} = \\ln\\left(a^a b^b\\right)^{\\frac{1}{a+b}}',
            },
            {
              label: 'بازگشت به فرم نمایی',
              text: 'با نوشتن $y = e^{\\ln y}$ حاصل نهایی حد به دست می‌آید:',
              latex: 'y = e^{\\ln\\left(a^a b^b\\right)^{\\frac{1}{a+b}}} = \\left(a^a b^b\\right)^{\\frac{1}{a+b}}',
            },
          ],
          answerLatex: '\\left(a^a b^b\\right)^{\\frac{1}{a+b}}',
        },
      ],
    },
    {
      id: 'ch2-s3',
      title: 'قضیه فشردگی (ساندویچ) برای جزء صحیح و مجموع‌ها',
      tag: 'قضیه فشردگی',
      intuition:
        'هر وقت در حد $n\\to\\infty$ با جزء صحیح $[u]$ یا جمع $n$ جمله روبه‌رو شدید که فرمول بسته ندارند، عبارت را بین دو کران پایین و بالا محصور کنید؛ برای جزء صحیح همیشه نامساوی $u - 1 < [u] \\le u$ کلید حل است.',
      formulas: [
        {
          title: 'نامساوی پایه جزء صحیح',
          latex: 'u - 1 < [u] \\le u',
          plainExplain: 'این نامساوی را برای هر جمله بنویسید، با هم جمع کنید و از طرفین حد بگیرید.',
        },
      ],
      examples: [
        {
          id: 'ch2-ex4',
          number: '۴',
          question: 'ثابت کنید به ازای $x>1$ مقدار $\\lim_{n\\to\\infty}\\frac{[x]+[x^2]+\\dots+[x^n]}{x^n}$ برابر $\\frac{x}{x-1}$ است.',
          hint: 'برای هر $k$ بنویسید $x^k - 1 < [x^k] \\le x^k$ و از مجموع تصاعد هندسی استفاده کنید.',
          steps: [
            {
              label: 'ساخت نامساوی جزء صحیح برای هر جمله',
              text: 'برای هر $k = 1, 2, \\dots, n$ نامساوی پایه جزء صحیح را می‌نویسیم:',
              latex: 'x^k - 1 < [x^k] \\le x^k',
            },
            {
              label: 'جمع‌زدن نامساوی‌ها با تصاعد هندسی',
              text: 'با جمع از $k=1$ تا $n$ و استفاده از فرمول مجموع تصاعد هندسی $\\sum_{k=1}^n x^k = \\frac{x(x^n-1)}{x-1}$:',
              latex: '\\frac{x(x^n-1)}{x-1} - n < \\sum_{k=1}^n [x^k] \\le \\frac{x(x^n-1)}{x-1}',
            },
            {
              label: 'تقسیم بر x^n و اعمال قضیه فشردگی',
              text: 'چون $x>1$، با تقسیم بر $x^n>0$ داریم $\\lim_{n\\to\\infty}\\frac{n}{x^n}=0$ و $\\lim_{n\\to\\infty}\\frac{x^n-1}{x^n}=1$؛ پس هر دو کران به $\\frac{x}{x-1}$ میل می‌کنند:',
              latex: '\\frac{x}{x-1}\\left(1-\\frac{1}{x^n}\\right) - \\frac{n}{x^n} < \\frac{\\sum_{k=1}^n [x^k]}{x^n} \\le \\frac{x}{x-1}\\left(1-\\frac{1}{x^n}\\right) \\implies \\lim_{n\\to\\infty}\\frac{\\sum_{k=1}^n [x^k]}{x^n} = \\frac{x}{x-1}',
            },
          ],
          answerLatex: '\\frac{x}{x-1}',
        },
        {
          id: 'ch2-ex5',
          number: '۵',
          question: 'مقدار حد $\\lim_{n\\to+\\infty}\\left[\\left(\\frac{1}{n}\\right)^1 + \\left(\\frac{2}{n}\\right)^2 + \\dots + \\left(\\frac{n}{n}\\right)^n\\right]^{\\frac{1}{n}}$ را بیابید.',
          hint: 'جمله آخر برابر ۱ است و هر $n$ جمله حداکثر ۱ هستند؛ پس کل مجموع بین $1$ و $n$ است.',
          steps: [
            {
              label: 'ساخت نامساوی فشردگی برای مجموع',
              text: 'همه جملات مثبت و کوچک‌تر یا مساوی $1$ هستند و جمله آخر برابر $(\\frac{n}{n})^n = 1$ است؛ پس مجموع بین $1$ و $n$ قرار دارد:',
              latex: '1 \\le \\sum_{k=1}^n \\left(\\frac{k}{n}\\right)^k \\le \\underbrace{1 + 1 + \\dots + 1}_{n \\text{ بار}} = n',
            },
            {
              label: 'گرفتن ریشه n-ام از طرفین نامساوی',
              text: 'چون تابع $t \\mapsto t^{1/n}$ صعودی است، توان $\\frac{1}{n}$ جهت نامساوی را حفظ می‌کند:',
              latex: '1^{1/n} \\le \\left[\\sum_{k=1}^n \\left(\\frac{k}{n}\\right)^k\\right]^{\\frac{1}{n}} \\le n^{\\frac{1}{n}}',
            },
            {
              label: 'محاسبه حد کران‌ها و نتیجه‌گیری',
              text: 'کران پایین برابر $1$ است و برای کران بالا داریم $\\lim_{n\\to\\infty} n^{1/n} = e^{\\lim \\frac{\\ln n}{n}} = e^0 = 1$؛ پس طبق قضیه فشردگی:',
              latex: '\\lim_{n\\to+\\infty}\\left[\\sum_{k=1}^n \\left(\\frac{k}{n}\\right)^k\\right]^{\\frac{1}{n}} = 1',
            },
          ],
          answerLatex: '1',
        },
      ],
      exercises: [
        {
          id: 'ch2-pr3',
          number: '۳',
          difficulty: 'امتحانی',
          question: 'اگر $A = \\lim_{n\\to+\\infty}\\frac{\\sum_{m=1}^n [mx]}{n^2}$ باشد، نشان دهید $A = \\frac{x}{2}$.',
          hint: 'برای هر $m$ بنویسید $mx - 1 < [mx] \\le mx$ و از $\\sum_{m=1}^n m = \\frac{n(n+1)}{2}$ استفاده کنید.',
          steps: [
            {
              label: 'نوشتن نامساوی جزء صحیح برای هر جمله',
              text: 'برای هر $m = 1, 2, \\dots, n$ نامساوی پایه جزء صحیح را اعمال می‌کنیم:',
              latex: 'mx - 1 < [mx] \\le mx',
            },
            {
              label: 'جمع‌زدن از m=1 تا n',
              text: 'با جمع‌زدن نامساوی‌ها و جایگذاری $\\sum_{m=1}^n m = \\frac{n(n+1)}{2}$ کران پایین و بالا تشکیل می‌شود:',
              latex: 'x\\frac{n(n+1)}{2} - n < \\sum_{m=1}^n [mx] \\le x\\frac{n(n+1)}{2}',
            },
            {
              label: 'تقسیم بر n^2 و اعمال قضیه فشردگی',
              text: 'طرفین را بر $n^2 > 0$ تقسیم می‌کنیم؛ در $n\\to +\\infty$ هر دو کران به $\\frac{x}{2}$ میل می‌کنند، پس طبق قضیه فشردگی:',
              latex: '\\frac{x(n+1)}{2n} - \\frac{1}{n} < \\frac{\\sum_{m=1}^n [mx]}{n^2} \\le \\frac{x(n+1)}{2n} \\implies A = \\frac{x}{2}',
            },
          ],
          answerLatex: 'A = \\frac{x}{2}',
        },
      ],
    },
  ],
};
