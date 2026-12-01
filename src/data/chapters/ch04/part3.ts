import type { LessonStep } from '../../../types';

/**
 * فصل چهارم (انتگرال) — بخش سوم:
 * گام ۶: تکنیک ۶ — جزبه‌جز و لوچمن (مثال ۶ب-۱ تا ۶ب-۱۲ + تمرین ۵-۱ تا ۵-۱۰)
 * گام ۷: تکنیک ۷ — انتگرال‌های مثلثاتی (مثال ۷-۱ تا ۷-۲۱ + تمرین ۶-۱ تا ۶-۱۴)
 */
export const ch04Part3Steps: LessonStep[] = [
  {
    id: 'ch4-s6',
    title: 'تکنیک ۶: انتگرال‌گیری جزبه‌جز و قاعده لوچمن',
    tag: 'جزبه‌جز (لوچمن)',
    intuition:
      'برای حاصل‌ضرب دو تابع از جنس متفاوت (مثل $x e^x$ یا $x\\ln x$) یا توابع تک مثل $\\ln x$ و $\\arctan x$ از جزبه‌جز استفاده می‌کنیم. برای انتخاب $u$ کافی است کلمه **ل‌وچ‌م‌ن** را از راست به چپ دنبال کنید: **ل**گاریتمی ← **و**ارون مثلثاتی ← **چ**ندجمله‌ای ← **م**ثلثاتی ← **ن**مایی.',
    formulas: [
      {
        title: 'فرمول جزبه‌جز',
        latex: '\\int u\\,dv = uv - \\int v\\,du',
        plainExplain: 'در انتگرال‌های چرخه‌ای (مثل $e^{-\\theta}\\cos 2\\theta$) پس از دو بار جزبه‌جز خود انتگرال اصلی $I$ ظاهر می‌شود و معادله را بر حسب $I$ حل می‌کنیم.',
      },
    ],
    checkpoint: {
      id: 'ch4-cp2',
      prompt: 'طبق اولویت لوچمن در انتگرال $\\int x^2 \\ln x\\,dx$ کدام عبارت باید به عنوان $u$ انتخاب شود؟',
      options: ['$\\ln x$', '$x^2$', '$x^2 dx$', '$x\\ln x$'],
      correctIndex: 0,
      feedback: 'لگاریتمی (ل) بالاترین اولویت را در لوچمن دارد؛ پس $u=\\ln x$ و $dv=x^2dx$.',
    },
    examples: [
      {
        id: 'ch4-ex6b-1',
        number: '۶ب-۱',
        question: 'حاصل $\\int x e^x\\,dx$ را بیابید.',
        hint: '$u=x, dv=e^xdx$.',
        steps: [
          {
            label: 'انتخاب u و dv',
            text: 'طبق قاعده لوچمن، چندجمله‌ای بر نمایی اولویت دارد؛ پس $u$ و $dv$ را مشخص کرده و $du$ و $v$ را می‌یابیم.',
            latex: 'u = x \\Rightarrow du = dx, \\qquad dv = e^x\\,dx \\Rightarrow v = e^x',
          },
          {
            label: 'اعمال فرمول جزبه‌جز',
            text: 'عبارت‌های به‌دست‌آمده را در فرمول $\\int u\\,dv = uv - \\int v\\,du$ جایگذاری می‌کنیم.',
            latex: '\\int x e^x\\,dx = x e^x - \\int e^x\\,dx',
          },
          {
            label: 'محاسبه انتگرال باقیمانده',
            text: 'انتگرال نمایی ساده را محاسبه کرده و ثابت انتگرال‌گیری را اضافه می‌کنیم.',
            latex: 'x e^x - e^x + C',
          },
        ],
        answerLatex: 'xe^x - e^x + C',
      },
      {
        id: 'ch4-ex6b-2',
        number: '۶ب-۲',
        question: 'حاصل $\\int x\\ln x\\,dx$ را بیابید.',
        hint: '$u=\\ln x, dv=xdx$.',
        steps: [
          {
            label: 'انتخاب u و dv',
            text: 'طبق لوچمن، لگاریتمی بر چندجمله‌ای اولویت دارد؛ پس $u=\\ln x$ و $dv=x\\,dx$ انتخاب می‌شود.',
            latex: 'u = \\ln x \\Rightarrow du = \\frac{1}{x}\\,dx, \\qquad dv = x\\,dx \\Rightarrow v = \\frac{1}{2}x^2',
          },
          {
            label: 'اعمال فرمول جزبه‌جز',
            text: 'با جایگذاری در $uv - \\int v\\,du$، عامل $x$ در صورت و مخرج ساده می‌شود.',
            latex: '\\int x\\ln x\\,dx = \\frac{1}{2}x^2\\ln x - \\int \\frac{1}{2}x^2 \\cdot \\frac{1}{x}\\,dx = \\frac{1}{2}x^2\\ln x - \\frac{1}{2}\\int x\\,dx',
          },
          {
            label: 'محاسبه انتگرال باقیمانده',
            text: 'انتگرال چندجمله‌ای باقیمانده را محاسبه می‌کنیم.',
            latex: '\\frac{1}{2}x^2\\ln x - \\frac{1}{4}x^2 + C',
          },
        ],
        answerLatex: '\\frac{1}{2}x^2\\ln x - \\frac{1}{4}x^2 + C',
      },
      {
        id: 'ch4-ex6b-3',
        number: '۶ب-۳',
        question: 'حاصل $\\int x\\cos 5x\\,dx$ را بیابید.',
        hint: '$u=x, dv=\\cos 5x\\,dx$.',
        steps: [
          {
            label: 'انتخاب u و dv',
            text: 'چندجمله‌ای بر مثلثاتی اولویت دارد؛ پس $u=x$ و $dv=\\cos 5x\\,dx$ می‌گیریم.',
            latex: 'u = x \\Rightarrow du = dx, \\qquad dv = \\cos 5x\\,dx \\Rightarrow v = \\frac{1}{5}\\sin 5x',
          },
          {
            label: 'اعمال فرمول جزبه‌جز',
            text: 'فرمول $uv - \\int v\\,du$ را روی انتگرال اعمال می‌کنیم.',
            latex: '\\int x\\cos 5x\\,dx = \\frac{1}{5}x\\sin 5x - \\frac{1}{5}\\int \\sin 5x\\,dx',
          },
          {
            label: 'محاسبه انتگرال باقیمانده',
            text: 'با توجه به $\\int \\sin 5x\\,dx = -\\frac{1}{5}\\cos 5x$ حاصل نهایی را می‌نویسیم.',
            latex: '\\frac{1}{5}x\\sin 5x + \\frac{1}{25}\\cos 5x + C',
          },
        ],
        answerLatex: '\\frac{1}{5}x\\sin 5x + \\frac{1}{25}\\cos 5x + C',
      },
      {
        id: 'ch4-ex6b-4',
        number: '۶ب-۴',
        question: 'حاصل $\\int(x-1)\\sin(\\pi x)\\,dx$ را بیابید.',
        hint: '$u=x-1, dv=\\sin(\\pi x)dx$.',
        steps: [
          {
            label: 'انتخاب u و dv',
            text: 'عبارت خطی $x-1$ را به عنوان $u$ و بخش مثلثاتی را $dv$ انتخاب می‌کنیم.',
            latex: 'u = x - 1 \\Rightarrow du = dx, \\qquad dv = \\sin(\\pi x)\\,dx \\Rightarrow v = -\\frac{1}{\\pi}\\cos(\\pi x)',
          },
          {
            label: 'اعمال فرمول جزبه‌جز',
            text: 'مقادیر را در فرمول جزبه‌جز قرار می‌دهیم و دو علامت منفی را به مثبت تبدیل می‌کنیم.',
            latex: '\\int (x-1)\\sin(\\pi x)\\,dx = -\\frac{x-1}{\\pi}\\cos(\\pi x) + \\frac{1}{\\pi}\\int \\cos(\\pi x)\\,dx',
          },
          {
            label: 'محاسبه انتگرال باقیمانده',
            text: 'انتگرال $\\cos(\\pi x)$ برابر $\\frac{1}{\\pi}\\sin(\\pi x)$ است؛ پس جواب نهایی به دست می‌آید.',
            latex: '-\\frac{x-1}{\\pi}\\cos(\\pi x) + \\frac{1}{\\pi^2}\\sin(\\pi x) + C',
          },
        ],
        answerLatex: '-\\frac{x-1}{\\pi}\\cos(\\pi x) + \\frac{1}{\\pi^2}\\sin(\\pi x) + C',
      },
      {
        id: 'ch4-ex6b-5',
        number: '۶ب-۵',
        question: 'حاصل $\\int\\ln\\sqrt{x}\\,dx$ را بیابید.',
        hint: '$\\ln\\sqrt{x} = \\frac{1}{2}\\ln x$.',
        steps: [
          {
            label: 'ساده‌سازی لگاریتم',
            text: 'ابتدا توان $\\frac{1}{2}$ را با خاصیت لگاریتم بیرون می‌آوریم.',
            latex: '\\int \\ln\\sqrt{x}\\,dx = \\frac{1}{2}\\int \\ln x\\,dx',
          },
          {
            label: 'انتخاب u و dv',
            text: 'برای انتگرال $\\int \\ln x\\,dx$، تابع لگاریتمی را $u$ و دیفرانسیل $dx$ را $dv$ می‌گیریم.',
            latex: 'u = \\ln x \\Rightarrow du = \\frac{1}{x}\\,dx, \\qquad dv = dx \\Rightarrow v = x',
          },
          {
            label: 'اعمال جزبه‌جز و ساده‌سازی',
            text: 'فرمول جزبه‌جز را اعمال کرده و ضریب $\\frac{1}{2}$ را مجدداً به شکل $\\ln\\sqrt{x}$ برمی‌گردانیم.',
            latex: '\\frac{1}{2}\\left(x\\ln x - \\int dx\\right) = \\frac{1}{2}(x\\ln x - x) + C = x\\ln\\sqrt{x} - \\frac{1}{2}x + C',
          },
        ],
        answerLatex: 'x\\ln\\sqrt{x} - \\frac{1}{2}x + C',
      },
      {
        id: 'ch4-ex6b-6',
        number: '۶ب-۶',
        question: 'حاصل $\\int(\\ln x)^2\\,dx$ را بیابید.',
        hint: '$u=(\\ln x)^2, dv=dx$ و سپس یک بار دیگر روی $\\int\\ln x\\,dx$.',
        steps: [
          {
            label: 'انتخاب u و dv در مرحله اول',
            text: 'کل عبارت $(\\ln x)^2$ را به عنوان $u$ و $dx$ را به عنوان $dv$ انتخاب می‌کنیم.',
            latex: 'u = (\\ln x)^2 \\Rightarrow du = \\frac{2\\ln x}{x}\\,dx, \\qquad dv = dx \\Rightarrow v = x',
          },
          {
            label: 'اعمال جزبه‌جز اول',
            text: 'پس از جایگذاری در $uv - \\int v\\,du$ و ساده‌سازی $x$، به انتگرال $\\int \\ln x\\,dx$ می‌رسیم.',
            latex: '\\int (\\ln x)^2\\,dx = x(\\ln x)^2 - 2\\int \\ln x\\,dx',
          },
          {
            label: 'اعمال جزبه‌جز دوم و نتیجه نهایی',
            text: 'با استفاده از نتیجه استاندارد $\\int \\ln x\\,dx = x\\ln x - x$، جواب نهایی را ساده می‌کنیم.',
            latex: 'x(\\ln x)^2 - 2(x\\ln x - x) + C = x(\\ln x)^2 - 2x\\ln x + 2x + C',
          },
        ],
        answerLatex: 'x(\\ln x)^2 - 2x\\ln x + 2x + C',
      },
      {
        id: 'ch4-ex6b-7',
        number: '۶ب-۷',
        question: 'حاصل $\\int t^2\\sin(\\beta t)\\,dt$ را بیابید.',
        hint: 'دو بار جزبه‌جز با $u=t^2$ و سپس $u=t$.',
        steps: [
          {
            label: 'جزبه‌جز اول (کاهش درجه t^2)',
            text: 'چندجمله‌ای $t^2$ را $u$ و $\\sin(\\beta t)\\,dt$ را $dv$ می‌گیریم تا درجه $t$ یکی کم شود.',
            latex: 'u = t^2,\\; dv = \\sin(\\beta t)\\,dt \\implies du = 2t\\,dt,\\; v = -\\frac{1}{\\beta}\\cos(\\beta t)',
          },
          {
            label: 'اعمال فرمول در مرحله اول',
            text: 'با جایگذاری در فرمول جزبه‌جز، انتگرال $\\int t\\cos(\\beta t)\\,dt$ باقی می‌ماند.',
            latex: '\\int t^2\\sin(\\beta t)\\,dt = -\\frac{t^2}{\\beta}\\cos(\\beta t) + \\frac{2}{\\beta}\\int t\\cos(\\beta t)\\,dt',
          },
          {
            label: 'جزبه‌جز دوم روی انتگرال باقیمانده',
            text: 'این بار $u_2 = t$ و $dv_2 = \\cos(\\beta t)\\,dt$ انتخاب می‌کنیم تا $v_2 = \\frac{1}{\\beta}\\sin(\\beta t)$ شود.',
            latex: '\\int t\\cos(\\beta t)\\,dt = \\frac{t}{\\beta}\\sin(\\beta t) - \\frac{1}{\\beta}\\int \\sin(\\beta t)\\,dt = \\frac{t}{\\beta}\\sin(\\beta t) + \\frac{1}{\\beta^2}\\cos(\\beta t)',
          },
          {
            label: 'تجمیع جملات و جواب نهایی',
            text: 'حاصل مرحله قبل را در $\\frac{2}{\\beta}$ ضرب کرده و در عبارت اول جایگذاری می‌کنیم.',
            latex: '-\\frac{t^2}{\\beta}\\cos\\beta t + \\frac{2t}{\\beta^2}\\sin\\beta t + \\frac{2}{\\beta^3}\\cos\\beta t + C',
          },
        ],
        answerLatex: '-\\frac{t^2}{\\beta}\\cos\\beta t + \\frac{2t}{\\beta^2}\\sin\\beta t + \\frac{2}{\\beta^3}\\cos\\beta t + C',
      },
      {
        id: 'ch4-ex6b-8',
        number: '۶ب-۸',
        question: 'حاصل $I = \\int e^{-\\theta}\\cos(2\\theta)\\,d\\theta$ را بیابید.',
        hint: 'دو بار جزبه‌جز تا معادله $\\frac{5}{4}I = \\frac{1}{2}e^{-\\theta}\\sin 2\\theta - \\frac{1}{4}e^{-\\theta}\\cos 2\\theta$ به دست آید.',
        steps: [
          {
            label: 'انتخاب u و dv در مرحله اول',
            text: 'تابع نمایی را $u$ و بخش مثلثاتی را $dv$ می‌گیریم و در هر دو مرحله همین الگو را حفظ می‌کنیم.',
            latex: 'u = e^{-\\theta} \\Rightarrow du = -e^{-\\theta}\\,d\\theta, \\qquad dv = \\cos(2\\theta)\\,d\\theta \\Rightarrow v = \\frac{1}{2}\\sin(2\\theta)',
          },
          {
            label: 'اعمال جزبه‌جز اول',
            text: 'با جایگذاری در $uv - \\int v\\,du$ به یک انتگرال مشابه با $\\sin(2\\theta)$ می‌رسیم.',
            latex: 'I = \\frac{1}{2}e^{-\\theta}\\sin(2\\theta) + \\frac{1}{2}\\int e^{-\\theta}\\sin(2\\theta)\\,d\\theta',
          },
          {
            label: 'اعمال جزبه‌جز دوم و بازگشت به I',
            text: 'روی انتگرال جدید با $u_2 = e^{-\\theta}$ و $dv_2 = \\sin(2\\theta)\\,d\\theta$ (پس $v_2 = -\\frac{1}{2}\\cos 2\\theta$) جزبه‌جز می‌زنیم.',
            latex: 'I = \\frac{1}{2}e^{-\\theta}\\sin(2\\theta) + \\frac{1}{2}\\left(-\\frac{1}{2}e^{-\\theta}\\cos(2\\theta) - \\frac{1}{2}I\\right) = \\frac{1}{2}e^{-\\theta}\\sin(2\\theta) - \\frac{1}{4}e^{-\\theta}\\cos(2\\theta) - \\frac{1}{4}I',
          },
          {
            label: 'حل معادله بر حسب I',
            text: 'جمله $-\\frac{1}{4}I$ را به سمت چپ برده و طرفین را در $\\frac{4}{5}$ ضرب می‌کنیم.',
            latex: '\\frac{5}{4}I = \\frac{1}{4}e^{-\\theta}(2\\sin 2\\theta - \\cos 2\\theta) \\implies I = \\frac{1}{5}e^{-\\theta}(2\\sin 2\\theta - \\cos 2\\theta) + C',
          },
        ],
        answerLatex: '\\frac{1}{5}e^{-\\theta}(2\\sin 2\\theta - \\cos 2\\theta) + C',
      },
      {
        id: 'ch4-ex6b-9',
        number: '۶ب-۹',
        question: 'حاصل $\\int x e^{\\arcsin x}\\,dx$ را بیابید.',
        hint: '$t=\\arcsin x \\Rightarrow x=\\sin t, dx=\\cos t\\,dt$ و تبدیل به $\\frac{1}{2}\\int e^t\\sin 2t\\,dt$.',
        steps: [
          {
            label: 'تغییر متغیر و تبدیل به انتگرال چرخه‌ای',
            text: 'با $t=\\arcsin x$ داریم $x=\\sin t$ و $dx=\\cos t\\,dt$؛ سپس از اتحاد $\\sin t\\cos t = \\frac{1}{2}\\sin 2t$ استفاده می‌کنیم.',
            latex: 'I = \\int e^t \\sin t \\cos t\\,dt = \\frac{1}{2}\\int e^t\\sin(2t)\\,dt',
          },
          {
            label: 'دو بار جزبه‌جز روی J',
            text: 'برای $J = \\int e^t\\sin(2t)\\,dt$ دو بار با انتخاب $u=e^t$ جزبه‌جز می‌زنیم.',
            latex: 'J = -\\frac{1}{2}e^t\\cos 2t + \\frac{1}{2}\\int e^t\\cos 2t\\,dt = -\\frac{1}{2}e^t\\cos 2t + \\frac{1}{4}e^t\\sin 2t - \\frac{1}{4}J',
          },
          {
            label: 'حل معادله بر حسب J و محاسبه I',
            text: 'معادله $\\frac{5}{4}J = \\frac{1}{4}e^t(\\sin 2t - 2\\cos 2t)$ را حل کرده و $I = \\frac{1}{2}J$ را می‌یابیم.',
            latex: 'I = \\frac{1}{10}e^t(\\sin 2t - 2\\cos 2t) + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'از مثلث قائم‌الزاویه $\\sin t = x$ داریم $\\sin 2t = 2x\\sqrt{1-x^2}$ و $\\cos 2t = 1-2x^2$ که جایگذاری می‌کنیم.',
            latex: '\\frac{1}{10}e^{\\arcsin x}\\left(2x\\sqrt{1-x^2} - 2(1-2x^2)\\right) + C = \\frac{1}{5}e^{\\arcsin x}\\left(x\\sqrt{1-x^2} + 2x^2 - 1\\right) + C',
          },
        ],
        answerLatex: '\\frac{1}{5}e^{\\arcsin x}\\left(x\\sqrt{1-x^2} + 2x^2 - 1\\right) + C',
      },
      {
        id: 'ch4-ex6b-10',
        number: '۶ب-۱۰',
        question: 'حاصل $\\int x^3 e^{-x^2}\\,dx$ را بیابید.',
        hint: '$t=-x^2 \\Rightarrow \\frac{1}{2}\\int t e^t dt$.',
        steps: [
          {
            label: 'تغییر متغیر اولیه',
            text: 'عبارت را به صورت $x^2 e^{-x^2}(x\\,dx)$ نوشته و $t=-x^2$ می‌گیریم تا $x^2=-t$ و $x\\,dx = -\\frac{1}{2}dt$ شود.',
            latex: '\\int x^3 e^{-x^2}\\,dx = \\int (-t)e^t\\left(-\\frac{1}{2}\\,dt\\right) = \\frac{1}{2}\\int t e^t\\,dt',
          },
          {
            label: 'انتخاب u و dv و اعمال جزبه‌جز',
            text: 'با $u=t$ و $dv=e^t\\,dt$ (پس $du=dt$ و $v=e^t$) فرمول جزبه‌جز را به کار می‌بریم.',
            latex: '\\frac{1}{2}\\left(t e^t - \\int e^t\\,dt\\right) = \\frac{1}{2}e^t(t - 1) + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $t=-x^2$ را جایگذاری کرده و علامت منفی را فاکتور می‌گیریم.',
            latex: '\\frac{1}{2}e^{-x^2}(-x^2 - 1) + C = -\\frac{1}{2}e^{-x^2}(x^2 + 1) + C',
          },
        ],
        answerLatex: '-\\frac{1}{2}e^{-x^2}(x^2+1) + C',
      },
      {
        id: 'ch4-ex6b-11',
        number: '۶ب-۱۱',
        examTag: 'خواجه نصیر — دی ۹۳',
        question: 'رابطه بازگشتی $I_n = \\int_0^{\\pi/2}\\sin^n x\\,dx$ را بیابید و $I_2, I_3, I_4$ را محاسبه کنید.',
        hint: '$u=\\sin^{n-1}x$ و $dv=\\sin x\\,dx$؛ از $\\cos^2 x = 1-\\sin^2 x$ استفاده کنید.',
        steps: [
          {
            label: 'تفکیک و انتخاب u و dv',
            text: 'یک عامل $\\sin x$ جدا کرده و $u=\\sin^{n-1}x$ و $dv=\\sin x\\,dx$ را انتخاب می‌کنیم.',
            latex: 'u = \\sin^{n-1}x \\Rightarrow du = (n-1)\\sin^{n-2}x\\cos x\\,dx, \\qquad dv = \\sin x\\,dx \\Rightarrow v = -\\cos x',
          },
          {
            label: 'اعمال جزبه‌جز در بازه معین',
            text: 'جمله مرزی در $0$ و $\\frac{\\pi}{2}$ صفر می‌شود و در انتگرال باقیمانده $\\cos^2 x = 1-\\sin^2 x$ می‌گذاریم.',
            latex: 'I_n = \\Big[-\\sin^{n-1}x\\cos x\\Big]_0^{\\pi/2} + (n-1)\\int_0^{\\pi/2}\\sin^{n-2}x(1-\\sin^2 x)\\,dx = (n-1)(I_{n-2} - I_n)',
          },
          {
            label: 'استخراج رابطه بازگشتی والیس',
            text: 'جمله $-(n-1)I_n$ را به سمت چپ منتقل کرده و بر $n$ تقسیم می‌کنیم.',
            latex: 'n I_n = (n-1)I_{n-2} \\implies I_n = \\frac{n-1}{n}I_{n-2}',
          },
          {
            label: 'محاسبه I_2 و I_3 و I_4',
            text: 'از مقادیر پایه $I_0 = \\frac{\\pi}{2}$ و $I_1 = \\int_0^{\\pi/2}\\sin x\\,dx = 1$ مقادیر خواسته‌شده را می‌یابیم.',
            latex: 'I_2 = \\frac{1}{2}I_0 = \\frac{\\pi}{4}, \\qquad I_3 = \\frac{2}{3}I_1 = \\frac{2}{3}, \\qquad I_4 = \\frac{3}{4}I_2 = \\frac{3\\pi}{16}',
          },
        ],
        answerLatex: 'I_n = \\frac{n-1}{n}I_{n-2}, \\quad I_2=\\frac{\\pi}{4},\\; I_3=\\frac{2}{3},\\; I_4=\\frac{3\\pi}{16}',
      },
      {
        id: 'ch4-ex6b-12',
        number: '۶ب-۱۲',
        question: 'رابطه بازگشتی $I_n = \\int\\tan^n x\\,dx$ را بیابید.',
        hint: '$\\tan^2 x = \\sec^2 x - 1$ را جدا کنید.',
        steps: [
          {
            label: 'تفکیک توان ۲ تانژانت',
            text: 'یک عامل $\\tan^2 x$ را از $\\tan^n x$ جدا کرده و با اتحاد $\\tan^2 x = \\sec^2 x - 1$ جایگزین می‌کنیم.',
            latex: 'I_n = \\int \\tan^{n-2}x\\tan^2 x\\,dx = \\int \\tan^{n-2}x(\\sec^2 x - 1)\\,dx',
          },
          {
            label: 'تفکیک به دو انتگرال',
            text: 'عبارت را به دو انتگرال می‌شکنیم که انتگرال دوم دقیقاً برابر $I_{n-2}$ است.',
            latex: 'I_n = \\int \\tan^{n-2}x\\sec^2 x\\,dx - \\int \\tan^{n-2}x\\,dx = \\int \\tan^{n-2}x\\sec^2 x\\,dx - I_{n-2}',
          },
          {
            label: 'انتگرال‌گیری از جمله اول',
            text: 'با تغییر متغیر $u = \\tan x$ و $du = \\sec^2 x\\,dx$، انتگرال اول محاسبه و رابطه بازگشتی کامل می‌شود.',
            latex: 'I_n = \\frac{\\tan^{n-1}x}{n-1} - I_{n-2}',
          },
        ],
        answerLatex: 'I_n = \\frac{\\tan^{n-1}x}{n-1} - I_{n-2}',
      },
    ],
    exercises: [
      {
        id: 'ch4-pr5-1',
        number: '۵-۱',
        examTag: 'خواجه نصیر — دی ۸۹',
        difficulty: 'امتحانی',
        question: 'رابطه بازگشتی $I_n = \\int\\sec^n x\\,dx$ ($n\\ne 1$) را بیابید.',
        hint: '$u=\\sec^{n-2}x$ و $dv=\\sec^2 x\\,dx$.',
        steps: [
          {
            label: 'انتخاب u و dv',
            text: 'عامل $\\sec^2 x\\,dx$ را جدا کرده و به عنوان $dv$ در نظر می‌گیریم تا انتگرال آن ساده باشد.',
            latex: 'u = \\sec^{n-2}x \\Rightarrow du = (n-2)\\sec^{n-2}x\\tan x\\,dx, \\qquad dv = \\sec^2 x\\,dx \\Rightarrow v = \\tan x',
          },
          {
            label: 'اعمال جزبه‌جز و اتحاد فیثاغورثی',
            text: 'پس از جایگذاری در $uv - \\int v\\,du$، عبارت $\\tan^2 x = \\sec^2 x - 1$ را جایگزین می‌کنیم.',
            latex: 'I_n = \\sec^{n-2}x\\tan x - (n-2)\\int \\sec^{n-2}x(\\sec^2 x - 1)\\,dx',
          },
          {
            label: 'بازنویسی بر حسب I_n و I_{n-2}',
            text: 'انتگرال سمت راست را به دو جمله بر حسب $I_n$ و $I_{n-2}$ تفکیک می‌کنیم.',
            latex: 'I_n = \\sec^{n-2}x\\tan x - (n-2)I_n + (n-2)I_{n-2}',
          },
          {
            label: 'حل معادله بر حسب I_n',
            text: 'جمله $-(n-2)I_n$ را به سمت چپ برده و طرفین را بر $n-1$ تقسیم می‌کنیم.',
            latex: '(n-1)I_n = \\sec^{n-2}x\\tan x + (n-2)I_{n-2} \\implies I_n = \\frac{\\sec^{n-2}x\\tan x}{n-1} + \\frac{n-2}{n-1}I_{n-2}',
          },
        ],
        answerLatex: 'I_n = \\frac{\\sec^{n-2}x\\tan x}{n-1} + \\frac{n-2}{n-1}I_{n-2}',
      },
      {
        id: 'ch4-pr5-2',
        number: '۵-۲',
        examTag: 'خواجه نصیر — دی ۸۸',
        difficulty: 'امتحانی',
        question: 'برای $I_n = \\int\\frac{x^n}{\\sqrt{x^2+\\pi}}\\,dx$ مقدار $I_3$ را بیابید.',
        hint: 'تغییر متغیر $u=x^2+\\pi$ خیلی سریع‌تر است ($x^2=u-\\pi$).',
        steps: [
          {
            label: 'تغییر متغیر زیر رادیکال',
            text: 'برای $I_3 = \\int \\frac{x^2 \\cdot x}{\\sqrt{x^2+\\pi}}\\,dx$ تغییر متغیر $u = x^2 + \\pi$ را تعریف می‌کنیم.',
            latex: 'u = x^2 + \\pi \\implies x^2 = u - \\pi, \\qquad x\\,dx = \\frac{1}{2}\\,du',
          },
          {
            label: 'تبدیل انتگرال به متغیر u',
            text: 'با جایگذاری و تفکیک کسر به توان‌های کسری $u$ می‌رسیم.',
            latex: 'I_3 = \\frac{1}{2}\\int \\frac{u - \\pi}{\\sqrt{u}}\\,du = \\frac{1}{2}\\int \\left(u^{1/2} - \\pi u^{-1/2}\\right)du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'انتگرال توان‌ها را گرفته و $u = x^2 + \\pi$ را جایگزین می‌کنیم.',
            latex: '\\frac{1}{2}\\left(\\frac{2}{3}u^{3/2} - 2\\pi u^{1/2}\\right) + C = \\frac{1}{3}(x^2+\\pi)^{3/2} - \\pi\\sqrt{x^2+\\pi} + C',
          },
        ],
        answerLatex: 'I_3 = \\frac{1}{3}(x^2+\\pi)^{3/2} - \\pi\\sqrt{x^2+\\pi} + C',
      },
      {
        id: 'ch4-pr5-3',
        number: '۵-۳',
        examTag: 'خواجه نصیر — دی ۹۳',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\frac{1}{x^2-1}\\ln\\left(\\frac{1+x}{1-x}\\right)dx$ را بیابید.',
        hint: 'توجه کنید مشتق $\\ln\\left(\\frac{1+x}{1-x}\\right)$ دقیقاً برابر $\\frac{2}{1-x^2}$ است!',
        steps: [
          {
            label: 'تغییر متغیر لگاریتمی',
            text: 'عبارت لگاریتمی را $u$ می‌گیریم و با خاصیت $\\ln\\frac{a}{b} = \\ln a - \\ln b$ مشتق آن را محاسبه می‌کنیم.',
            latex: 'u = \\ln\\left|\\frac{1+x}{1-x}\\right| = \\ln|1+x| - \\ln|1-x| \\implies du = \\left(\\frac{1}{1+x} + \\frac{1}{1-x}\\right)dx = \\frac{2}{1-x^2}\\,dx',
          },
          {
            label: 'بازنویسی انتگرال بر حسب u',
            text: 'از رابطه بالا داریم $\\frac{dx}{x^2-1} = -\\frac{1}{2}\\,du$؛ پس انتگرال بسیار ساده می‌شود.',
            latex: '\\int \\frac{1}{x^2-1}\\ln\\left(\\frac{1+x}{1-x}\\right)dx = -\\frac{1}{2}\\int u\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'انتگرال $u$ را محاسبه کرده و عبارت اصلی $u$ را جایگذاری می‌کنیم.',
            latex: '-\\frac{1}{4}u^2 + C = -\\frac{1}{4}\\left[\\ln\\left|\\frac{1+x}{1-x}\\right|\\right]^2 + C',
          },
        ],
        answerLatex: '-\\frac{1}{4}\\left[\\ln\\left|\\frac{1+x}{1-x}\\right|\\right]^2 + C',
      },
      {
        id: 'ch4-pr5-4',
        number: '۵-۴',
        examTag: 'خواجه نصیر — دی ۹۱',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\tan^{-1}(\\sqrt{1+x})\\,dx$ را بیابید.',
        hint: '$t=\\sqrt{1+x} \\Rightarrow 2\\int t\\tan^{-1}t\\,dt$ و سپس جزبه‌جز.',
        steps: [
          {
            label: 'تغییر متغیر برای حذف رادیکال',
            text: 'تغییر متغیر $t=\\sqrt{1+x}$ را می‌گذاریم تا $x=t^2-1$ و $dx=2t\\,dt$ به دست آید.',
            latex: '\\int \\tan^{-1}(\\sqrt{1+x})\\,dx = 2\\int t\\tan^{-1}t\\,dt',
          },
          {
            label: 'انتخاب u و dv هوشمندانه',
            text: 'برای سادگی تقسیم بعدی، در محاسبه $v$ ثابت $\\frac{1}{2}$ را اضافه می‌کنیم تا $v = \\frac{t^2+1}{2}$ شود.',
            latex: 'u = \\tan^{-1}t \\Rightarrow du = \\frac{dt}{1+t^2}, \\qquad dv = t\\,dt \\Rightarrow v = \\frac{t^2+1}{2}',
          },
          {
            label: 'اعمال جزبه‌جز و محاسبه انتگرال',
            text: 'عامل $t^2+1$ در انتگرال دوم ساده شده و انتگرال به سادگی محاسبه می‌شود.',
            latex: '2\\left(\\frac{t^2+1}{2}\\tan^{-1}t - \\int \\frac{t^2+1}{2}\\cdot\\frac{dt}{1+t^2}\\right) = (t^2+1)\\tan^{-1}t - t + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'با توجه به $t = \\sqrt{1+x}$ و $t^2 + 1 = x + 2$ جواب نهایی را می‌نویسیم.',
            latex: '(x+2)\\tan^{-1}\\sqrt{1+x} - \\sqrt{1+x} + C',
          },
        ],
        answerLatex: '(x+2)\\tan^{-1}\\sqrt{1+x} - \\sqrt{1+x} + C',
      },
      {
        id: 'ch4-pr5-5',
        number: '۵-۵',
        examTag: 'خواجه نصیر — دی ۹۰',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\ln(x+\\sqrt{1+x^2})\\,dx$ را بیابید.',
        hint: '$u=\\ln(x+\\sqrt{1+x^2}) \\Rightarrow du = \\frac{dx}{\\sqrt{1+x^2}}$ و $dv=dx$.',
        steps: [
          {
            label: 'انتخاب u و dv',
            text: 'لگاریتم را $u$ و $dx$ را $dv$ می‌گیریم؛ مشتق $u$ پس از مخرج مشترک ساده می‌شود.',
            latex: 'u = \\ln(x+\\sqrt{1+x^2}) \\Rightarrow du = \\frac{1 + \\frac{x}{\\sqrt{1+x^2}}}{x+\\sqrt{1+x^2}}\\,dx = \\frac{dx}{\\sqrt{1+x^2}}, \\qquad dv = dx \\Rightarrow v = x',
          },
          {
            label: 'اعمال فرمول جزبه‌جز',
            text: 'عبارت‌ها را در $uv - \\int v\\,du$ جایگذاری می‌کنیم.',
            latex: '\\int \\ln(x+\\sqrt{1+x^2})\\,dx = x\\ln(x+\\sqrt{1+x^2}) - \\int \\frac{x}{\\sqrt{1+x^2}}\\,dx',
          },
          {
            label: 'محاسبه انتگرال باقیمانده',
            text: 'برای انتگرال دوم تغییر متغیر $w = 1+x^2$ ($dw = 2x\\,dx$) می‌زنیم تا حاصل $\\sqrt{1+x^2}$ شود.',
            latex: 'x\\ln(x+\\sqrt{1+x^2}) - \\frac{1}{2}\\int w^{-1/2}\\,dw = x\\ln(x+\\sqrt{1+x^2}) - \\sqrt{1+x^2} + C',
          },
        ],
        answerLatex: 'x\\ln(x+\\sqrt{1+x^2}) - \\sqrt{1+x^2} + C',
      },
      {
        id: 'ch4-pr5-6',
        number: '۵-۶',
        examTag: 'خواجه نصیر — دی ۸۹',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int x\\ln^2(1+x^2)\\,dx$ را بیابید.',
        hint: '$t=1+x^2 \\Rightarrow \\frac{1}{2}\\int\\ln^2 t\\,dt$.',
        steps: [
          {
            label: 'تغییر متغیر اولیه',
            text: 'مشتق داخل لگاریتم یعنی $2x\\,dx$ موجود است؛ پس $t = 1+x^2$ می‌گیریم.',
            latex: 't = 1+x^2 \\implies x\\,dx = \\frac{1}{2}\\,dt \\implies \\int x\\ln^2(1+x^2)\\,dx = \\frac{1}{2}\\int (\\ln t)^2\\,dt',
          },
          {
            label: 'اعمال دو بار جزبه‌جز (مشابه مثال ۶ب-۶)',
            text: 'ابتدا با $u=(\\ln t)^2, dv=dt$ و سپس روی $\\int \\ln t\\,dt$ جزبه‌جز می‌زنیم.',
            latex: '\\frac{1}{2}\\left(t\\ln^2 t - 2\\int \\ln t\\,dt\\right) = \\frac{1}{2}\\left(t\\ln^2 t - 2t\\ln t + 2t\\right) + C',
          },
          {
            label: 'فاکتورگیری و بازگشت به x',
            text: 'از $t$ فاکتور گرفته و $t = 1+x^2$ را جایگذاری می‌کنیم.',
            latex: '\\frac{1+x^2}{2}\\left[\\ln^2(1+x^2) - 2\\ln(1+x^2) + 2\\right] + C',
          },
        ],
        answerLatex: '\\frac{1+x^2}{2}\\left[\\ln^2(1+x^2) - 2\\ln(1+x^2) + 2\\right] + C',
      },
      {
        id: 'ch4-pr5-7',
        number: '۵-۷',
        examTag: 'خواجه نصیر — دی ۸۴',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\left(\\frac{\\ln x}{x}\\right)^2 dx$ را بیابید.',
        hint: '$u=\\ln x \\Rightarrow \\int u^2 e^{-u}du$ و دو بار جزبه‌جز.',
        steps: [
          {
            label: 'تغییر متغیر لگاریتمی',
            text: 'با انتخاب $t = \\ln x$ داریم $x = e^t$ و $\\frac{dx}{x} = dt$؛ بنابراین یک عامل $\\frac{1}{x} = e^{-t}$ باقی می‌ماند.',
            latex: '\\int \\frac{(\\ln x)^2}{x} \\cdot \\frac{dx}{x} = \\int t^2 e^{-t}\\,dt',
          },
          {
            label: 'جزبه‌جز اول',
            text: 'با انتخاب $u = t^2$ و $dv = e^{-t}\\,dt$ (پس $du = 2t\\,dt$ و $v = -e^{-t}$) فرمول را اعمال می‌کنیم.',
            latex: '\\int t^2 e^{-t}\\,dt = -t^2 e^{-t} + 2\\int t e^{-t}\\,dt',
          },
          {
            label: 'جزبه‌جز دوم',
            text: 'روی $\\int t e^{-t}\\,dt$ مجدداً با $u_2 = t$ و $dv_2 = e^{-t}\\,dt$ جزبه‌جز می‌زنیم.',
            latex: '-t^2 e^{-t} + 2\\left(-t e^{-t} - e^{-t}\\right) + C = -e^{-t}(t^2 + 2t + 2) + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'با جایگذاری $t = \\ln x$ و $e^{-t} = \\frac{1}{x}$ حاصل نهایی به دست می‌آید.',
            latex: '-\\frac{(\\ln x)^2 + 2\\ln x + 2}{x} + C',
          },
        ],
        answerLatex: '-\\frac{(\\ln x)^2 + 2\\ln x + 2}{x} + C',
      },
      {
        id: 'ch4-pr5-8',
        number: '۵-۸',
        examTag: 'خواجه نصیر — خرداد ۹۸',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\sin(\\ln x)\\,dx$ را بیابید.',
        hint: '$u=\\ln x \\Rightarrow \\int e^u\\sin u\\,du$.',
        steps: [
          {
            label: 'تغییر متغیر اولیه',
            text: 'با $t = \\ln x$ داریم $x = e^t$ و $dx = e^t\\,dt$ تا انتگرال به شکل چرخه‌ای درآید.',
            latex: 'I = \\int \\sin(\\ln x)\\,dx = \\int e^t\\sin t\\,dt',
          },
          {
            label: 'اعمال جزبه‌جز اول',
            text: 'با انتخاب $u = e^t$ و $dv = \\sin t\\,dt$ (پس $v = -\\cos t$) مرحله اول را انجام می‌دهیم.',
            latex: 'I = -e^t\\cos t + \\int e^t\\cos t\\,dt',
          },
          {
            label: 'اعمال جزبه‌جز دوم و حل برای I',
            text: 'روی $\\int e^t\\cos t\\,dt$ با $u_2 = e^t$ و $dv_2 = \\cos t\\,dt$ جزبه‌جز زده و معادله را بر حسب $I$ حل می‌کنیم.',
            latex: 'I = -e^t\\cos t + e^t\\sin t - I \\implies 2I = e^t(\\sin t - \\cos t) \\implies I = \\frac{1}{2}e^t(\\sin t - \\cos t) + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقادیر $t = \\ln x$ و $e^t = x$ را جایگذاری می‌کنیم.',
            latex: '\\frac{x}{2}(\\sin(\\ln x) - \\cos(\\ln x)) + C',
          },
        ],
        answerLatex: '\\frac{x}{2}(\\sin(\\ln x) - \\cos(\\ln x)) + C',
      },
      {
        id: 'ch4-pr5-9',
        number: '۵-۹',
        examTag: 'خواجه نصیر — دی ۹۷',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\ln(x^2-x+2)\\,dx$ را بیابید.',
        hint: '$u=\\ln(x^2-x+2), dv=dx$ و سپس تقسیم کسری $\\frac{2x^2-x}{x^2-x+2}$.',
        steps: [
          {
            label: 'انتخاب u و dv و اعمال جزبه‌جز',
            text: 'تابع لگاریتمی را $u$ و $dx$ را $dv$ می‌گیریم تا یک انتگرال گویا باقی بماند.',
            latex: 'u = \\ln(x^2-x+2) \\Rightarrow du = \\frac{2x-1}{x^2-x+2}\\,dx, \\quad v = x \\implies I = x\\ln(x^2-x+2) - \\int \\frac{2x^2-x}{x^2-x+2}\\,dx',
          },
          {
            label: 'تقسیم چندجمله‌ای',
            text: 'چون درجه صورت و مخرج برابر است، تقسیم انجام می‌دهیم: $2x^2-x = 2(x^2-x+2) + (x-4)$.',
            latex: '\\int \\frac{2x^2-x}{x^2-x+2}\\,dx = \\int \\left(2 + \\frac{x-4}{x^2-x+2}\\right)dx',
          },
          {
            label: 'ایجاد مشتق مخرج و مربع کامل',
            text: 'صورت $x-4$ را بر حسب مشتق مخرج ($2x-1$) می‌نویسیم و مخرج را مربع کامل می‌کنیم.',
            latex: '\\frac{x-4}{x^2-x+2} = \\frac{1}{2}\\cdot\\frac{2x-1}{x^2-x+2} - \\frac{7}{2}\\cdot\\frac{1}{\\left(x-\\frac{1}{2}\\right)^2 + \\frac{7}{4}}',
          },
          {
            label: 'انتگرال‌گیری و تجمیع جواب نهایی',
            text: 'از هر سه جمله انتگرال گرفته و در عبارت اصلی با علامت منفی جایگذاری می‌کنیم.',
            latex: 'x\\ln(x^2-x+2) - 2x - \\frac{1}{2}\\ln(x^2-x+2) + \\frac{7}{\\sqrt{7}}\\tan^{-1}\\frac{2x-1}{\\sqrt{7}} + C',
          },
        ],
        answerLatex: 'x\\ln(x^2-x+2) - 2x - \\frac{1}{2}\\ln(x^2-x+2) + \\frac{7}{\\sqrt{7}}\\tan^{-1}\\frac{2x-1}{\\sqrt{7}} + C',
      },
      {
        id: 'ch4-pr5-10',
        number: '۵-۱۰',
        difficulty: 'پایه',
        question: 'حاصل $\\int 3x^2\\arctan(x^3)\\,dx$ را بیابید.',
        hint: '$t=x^3 \\Rightarrow \\int\\arctan t\\,dt = t\\arctan t - \\frac{1}{2}\\ln(1+t^2)+C$.',
        steps: [
          {
            label: 'تغییر متغیر اولیه',
            text: 'مشتق $x^3$ دقیقاً $3x^2\\,dx$ است؛ پس تغییر متغیر $t=x^3$ را اعمال می‌کنیم.',
            latex: 't = x^3 \\implies dt = 3x^2\\,dx \\implies \\int 3x^2\\arctan(x^3)\\,dx = \\int \\arctan t\\,dt',
          },
          {
            label: 'انتخاب u و dv و اعمال جزبه‌جز',
            text: 'طبق لوچمن، وارون مثلثاتی را $u = \\arctan t$ و $dv = dt$ انتخاب می‌کنیم.',
            latex: 'u = \\arctan t \\Rightarrow du = \\frac{dt}{1+t^2}, \\quad v = t \\implies \\int \\arctan t\\,dt = t\\arctan t - \\int \\frac{t}{1+t^2}\\,dt',
          },
          {
            label: 'محاسبه انتگرال باقیمانده و بازگشت به x',
            text: 'انتگرال دوم برابر $\\frac{1}{2}\\ln(1+t^2)$ است؛ در پایان $t=x^3$ را جایگذاری می‌کنیم.',
            latex: 't\\arctan t - \\frac{1}{2}\\ln(1+t^2) + C = x^3\\arctan(x^3) - \\frac{1}{2}\\ln(1+x^6) + C',
          },
        ],
        answerLatex: 'x^3\\arctan(x^3) - \\frac{1}{2}\\ln(1+x^6) + C',
      },
    ],
  },
  {
    id: 'ch4-s7',
    title: 'تکنیک ۷: انتگرال‌های مثلثاتی (۵ الگوی کامل جزوه)',
    tag: 'انتگرال مثلثاتی',
    intuition:
      'همه انتگرال‌های مثلثاتی جزوه در ۵ الگو جمع می‌شوند: (۱) $\\sin^m x\\cos^n x$ (توان فرد جدا کن؛ جفت زوج با نصف کمان؛ جفت منفی جای ۱ بگذار $\\sin^2+\\cos^2$)، (۲) $\\sec^m x\\tan^n x$ (توان زوج sec یعنی $u=\\tan x$؛ هر دو فرد یعنی $u=\\sec x$)، (۳) کسر خطی $\\frac{a}{b\\sin x+c\\cos x+d}$ با $z=\\tan(x/2)$، (۴) مخرج درجه دوم مثلثاتی با تقسیم بر $\\cos^2 x$، (۵) $\\frac{a\\sin x+b\\cos x}{c\\sin x+d\\cos x}$ با ایجاد مخرج و مشتق مخرج.',
    formulas: [
      {
        title: 'تغییر متغیر وایرشتراس (حالت ۳)',
        latex: 'z = \\tan\\left(\\frac{x}{2}\\right) \\implies \\sin x = \\frac{2z}{1+z^2}, \\quad \\cos x = \\frac{1-z^2}{1+z^2}, \\quad dx = \\frac{2dz}{1+z^2}',
        plainExplain: 'این تغییر متغیر هر کسر مثلثاتی خطی را به یک کسر گویای ساده بر حسب $z$ تبدیل می‌کند.',
      },
    ],
    examples: [
      {
        id: 'ch4-ex7-1',
        number: '۷-۱',
        question: 'حاصل $\\int\\sin^2 x\\cos^3 x\\,dx$ را بیابید.',
        hint: 'توان cos فرد است: $u=\\sin x$.',
        steps: [
          {
            label: 'تشخیص توان فرد و جداسازی عامل du',
            text: 'توان $\\cos x$ فرد است؛ پس یک عامل $\\cos x\\,dx$ جدا کرده و $\\cos^2 x$ باقیمانده را به سینوس تبدیل می‌کنیم.',
            latex: '\\int \\sin^2 x\\cos^2 x(\\cos x\\,dx) = \\int \\sin^2 x(1-\\sin^2 x)\\cos x\\,dx',
          },
          {
            label: 'تبدیل به متغیر u',
            text: 'تغییر متغیر $u = \\sin x$ با $du = \\cos x\\,dx$ را اعمال کرده و پرانتز را باز می‌کنیم.',
            latex: '\\int u^2(1-u^2)\\,du = \\int (u^2 - u^4)\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'از چندجمله‌ای بر حسب $u$ انتگرال گرفته و $u = \\sin x$ را جایگذاری می‌کنیم.',
            latex: '\\frac{1}{3}u^3 - \\frac{1}{5}u^5 + C = \\frac{1}{3}\\sin^3 x - \\frac{1}{5}\\sin^5 x + C',
          },
        ],
        answerLatex: '\\frac{1}{3}\\sin^3 x - \\frac{1}{5}\\sin^5 x + C',
      },
      {
        id: 'ch4-ex7-2',
        number: '۷-۲',
        question: 'حاصل $\\int\\sin^3\\theta\\cos^4\\theta\\,d\\theta$ را بیابید.',
        hint: '$u=\\cos\\theta$.',
        steps: [
          {
            label: 'تشخیص توان فرد و جداسازی عامل du',
            text: 'توان $\\sin\\theta$ فرد است؛ یک عامل $\\sin\\theta\\,d\\theta$ جدا کرده و $\\sin^2\\theta = 1-\\cos^2\\theta$ می‌گذاریم.',
            latex: '\\int (1-\\cos^2\\theta)\\cos^4\\theta(\\sin\\theta\\,d\\theta)',
          },
          {
            label: 'تبدیل به متغیر u',
            text: 'با $u = \\cos\\theta$ داریم $du = -\\sin\\theta\\,d\\theta$؛ علامت منفی داخل پرانتز ضرب می‌شود.',
            latex: '-\\int (1-u^2)u^4\\,du = \\int (u^6 - u^4)\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به θ',
            text: 'انتگرال چندجمله‌ای را محاسبه کرده و $u = \\cos\\theta$ را جایگزین می‌کنیم.',
            latex: '\\frac{1}{7}u^7 - \\frac{1}{5}u^5 + C = \\frac{1}{7}\\cos^7\\theta - \\frac{1}{5}\\cos^5\\theta + C',
          },
        ],
        answerLatex: '\\frac{1}{7}\\cos^7\\theta - \\frac{1}{5}\\cos^5\\theta + C',
      },
      {
        id: 'ch4-ex7-3',
        number: '۷-۳',
        question: 'حاصل $\\int_0^{\\pi/2}\\sin^7\\theta\\cos^5\\theta\\,d\\theta$ را بیابید.',
        hint: '$u=\\sin\\theta$ از $0$ تا $1$.',
        steps: [
          {
            label: 'جداسازی عامل از توان فرد کوچک‌تر',
            text: 'هر دو توان فردند؛ از توان کوچک‌تر یعنی $\\cos^5\\theta$ یک عامل $\\cos\\theta\\,d\\theta$ جدا می‌کنیم.',
            latex: '\\int_0^{\\pi/2} \\sin^7\\theta(1-\\sin^2\\theta)^2\\cos\\theta\\,d\\theta',
          },
          {
            label: 'تغییر متغیر و تبدیل کران‌ها',
            text: 'با $u = \\sin\\theta$ و $du = \\cos\\theta\\,d\\theta$، کران‌های $0$ تا $\\frac{\\pi}{2}$ به $0$ تا $1$ تبدیل می‌شوند.',
            latex: '\\int_0^1 u^7(1-2u^2+u^4)\\,du = \\int_0^1 (u^7 - 2u^9 + u^{11})\\,du',
          },
          {
            label: 'انتگرال‌گیری و محاسبه عددی',
            text: 'انتگرال را در کران‌های $0$ و $1$ ارزیابی کرده و مخرج مشترک می‌گیریم.',
            latex: '\\left[\\frac{u^8}{8} - \\frac{u^{10}}{5} + \\frac{u^{12}}{12}\\right]_0^1 = \\frac{1}{8} - \\frac{1}{5} + \\frac{1}{12} = \\frac{15 - 24 + 10}{120} = \\frac{1}{120}',
          },
        ],
        answerLatex: '\\frac{1}{120}',
      },
      {
        id: 'ch4-ex7-4',
        number: '۷-۴',
        question: 'حاصل $\\int_0^{\\pi/2}\\sin^5 x\\,dx$ را بیابید.',
        hint: '$u=\\cos x$.',
        steps: [
          {
            label: 'جداسازی عامل sin x',
            text: 'چون توان $\\sin x$ فرد است، یک عامل $\\sin x\\,dx$ جدا کرده و $\\sin^4 x = (1-\\cos^2 x)^2$ می‌نویسیم.',
            latex: '\\int_0^{\\pi/2} (1-\\cos^2 x)^2\\sin x\\,dx',
          },
          {
            label: 'تبدیل به متغیر u و تغییر کران‌ها',
            text: 'با $u = \\cos x$ ($du = -\\sin x\\,dx$) کران‌ها از $1$ تا $0$ می‌شوند که با علامت منفی جابه‌جا می‌گردند.',
            latex: '-\\int_1^0 (1-u^2)^2\\,du = \\int_0^1 (1 - 2u^2 + u^4)\\,du',
          },
          {
            label: 'انتگرال‌گیری و محاسبه عددی',
            text: 'انتگرال چندجمله‌ای را در بازه $[0, 1]$ محاسبه می‌کنیم.',
            latex: '\\left[u - \\frac{2}{3}u^3 + \\frac{1}{5}u^5\\right]_0^1 = 1 - \\frac{2}{3} + \\frac{1}{5} = \\frac{8}{15}',
          },
        ],
        answerLatex: '\\frac{8}{15}',
      },
      {
        id: 'ch4-ex7-5',
        number: '۷-۵',
        question: 'حاصل $\\int\\sin^5(2t)\\cos^2(2t)\\,dt$ را بیابید.',
        hint: '$u=\\cos(2t) \\Rightarrow du=-2\\sin(2t)dt$.',
        steps: [
          {
            label: 'جداسازی عامل sin(2t)',
            text: 'توان سینوس فرد است؛ پس $\\sin(2t)\\,dt$ را جدا کرده و $\\sin^4(2t) = (1-\\cos^2 2t)^2$ می‌نویسیم.',
            latex: '\\int (1-\\cos^2 2t)^2\\cos^2(2t)\\sin(2t)\\,dt',
          },
          {
            label: 'تبدیل به متغیر u',
            text: 'تغییر متغیر $u = \\cos(2t)$ با $\\sin(2t)\\,dt = -\\frac{1}{2}\\,du$ را جایگذاری و بسط می‌دهیم.',
            latex: '-\\frac{1}{2}\\int (1-u^2)^2 u^2\\,du = -\\frac{1}{2}\\int (u^6 - 2u^4 + u^2)\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به t',
            text: 'جمله‌به‌جمله انتگرال گرفته و $u = \\cos(2t)$ را جایگزین می‌کنیم.',
            latex: '-\\frac{1}{2}\\left(\\frac{u^7}{7} - \\frac{2u^5}{5} + \\frac{u^3}{3}\\right) + C = -\\frac{1}{14}\\cos^7(2t)+\\frac{1}{5}\\cos^5(2t)-\\frac{1}{6}\\cos^3(2t)+C',
          },
        ],
        answerLatex: '-\\frac{1}{14}\\cos^7(2t)+\\frac{1}{5}\\cos^5(2t)-\\frac{1}{6}\\cos^3(2t)+C',
      },
      {
        id: 'ch4-ex7-6',
        number: '۷-۶',
        question: 'حاصل $\\int_0^\\pi\\cos^4(2t)\\,dt$ را بیابید.',
        hint: 'دو بار اتحاد نصف کمان $\\cos^2 u = \\frac{1+\\cos 2u}{2}$.',
        steps: [
          {
            label: 'اعمال اول اتحاد نصف کمان',
            text: 'توان کسینوس زوج است؛ پس با اتحاد $\\cos^2(2t) = \\frac{1+\\cos 4t}{2}$ توان را کاهش می‌دهیم.',
            latex: '\\int_0^\\pi \\left(\\frac{1+\\cos 4t}{2}\\right)^2 dt = \\frac{1}{4}\\int_0^\\pi (1 + 2\\cos 4t + \\cos^2 4t)\\,dt',
          },
          {
            label: 'اعمال دوم اتحاد نصف کمان',
            text: 'برای جمله $\\cos^2 4t$ مجدداً از اتحاد $\\cos^2 4t = \\frac{1+\\cos 8t}{2}$ استفاده می‌کنیم.',
            latex: '\\frac{1}{4}\\int_0^\\pi \\left(\\frac{3}{2} + 2\\cos 4t + \\frac{1}{2}\\cos 8t\\right)dt',
          },
          {
            label: 'انتگرال‌گیری در بازه [0, π]',
            text: 'انتگرال $\\cos 4t$ و $\\cos 8t$ در بازه $[0,\\pi]$ صفر است و فقط جمله ثابت باقی می‌ماند.',
            latex: '\\frac{1}{4}\\left[\\frac{3}{2}t + \\frac{1}{2}\\sin 4t + \\frac{1}{16}\\sin 8t\\right]_0^\\pi = \\frac{1}{4}\\cdot\\frac{3\\pi}{2} = \\frac{3\\pi}{8}',
          },
        ],
        answerLatex: '\\frac{3\\pi}{8}',
      },
      {
        id: 'ch4-ex7-7',
        number: '۷-۷',
        question: 'حاصل $\\int_0^\\pi\\sin^2 t\\cos^4 t\\,dt$ را بیابید.',
        hint: '$\\frac{1}{8}\\int_0^\\pi\\sin^2(2t)(1+\\cos 2t)dt$.',
        steps: [
          {
            label: 'کاهش توان با اتحادهای مثلثاتی',
            text: 'هر دو توان زوجند؛ عبارت را به صورت $(\\sin t\\cos t)^2\\cos^2 t$ نوشته و اتحاد دو برابر و نصف کمان را اعمال می‌کنیم.',
            latex: '\\int_0^\\pi \\left(\\frac{\\sin 2t}{2}\\right)^2\\left(\\frac{1+\\cos 2t}{2}\\right)dt = \\frac{1}{8}\\int_0^\\pi \\sin^2(2t)(1+\\cos 2t)\\,dt',
          },
          {
            label: 'تفکیک به دو انتگرال و کاهش توان مجدد',
            text: 'جمله اول را با $\\sin^2(2t) = \\frac{1-\\cos 4t}{2}$ ساده کرده و در جمله دوم $u = \\sin 2t$ می‌گیریم.',
            latex: '\\frac{1}{16}\\int_0^\\pi (1 - \\cos 4t)\\,dt + \\frac{1}{8}\\int_0^\\pi \\sin^2(2t)\\cos(2t)\\,dt',
          },
          {
            label: 'ارزیابی در کران‌های [0, π]',
            text: 'جمله دوم برابر $\\left[\\frac{1}{48}\\sin^3(2t)\\right]_0^\\pi = 0$ است و جمله اول مقدار نهایی را می‌دهد.',
            latex: '\\frac{1}{16}\\left[t - \\frac{1}{4}\\sin 4t\\right]_0^\\pi + 0 = \\frac{\\pi}{16}',
          },
        ],
        answerLatex: '\\frac{\\pi}{16}',
      },
      {
        id: 'ch4-ex7-8',
        number: '۷-۸',
        question: 'حاصل $\\int\\cot x\\cos^2 x\\,dx$ را بیابید.',
        hint: '$\\frac{\\cos x}{\\sin x}(1-\\sin^2 x)$ و $u=\\sin x$.',
        steps: [
          {
            label: 'تبدیل به سینوس و کسینوس و جداسازی عامل du',
            text: 'کتانژانت را بر حسب سینوس و کسینوس نوشته و $\\cos^2 x = 1-\\sin^2 x$ را جایگزین می‌کنیم.',
            latex: '\\int \\frac{\\cos x}{\\sin x}\\cos^2 x\\,dx = \\int \\frac{1-\\sin^2 x}{\\sin x}\\cos x\\,dx',
          },
          {
            label: 'تبدیل به متغیر u',
            text: 'تغییر متغیر $u = \\sin x$ با $du = \\cos x\\,dx$ را اعمال کرده و کسر را تفکیک می‌کنیم.',
            latex: '\\int \\frac{1-u^2}{u}\\,du = \\int \\left(\\frac{1}{u} - u\\right)du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'انتگرال هر دو جمله را محاسبه کرده و $u = \\sin x$ را جایگذاری می‌کنیم.',
            latex: '\\ln|u| - \\frac{1}{2}u^2 + C = \\ln|\\sin x| - \\frac{1}{2}\\sin^2 x + C',
          },
        ],
        answerLatex: '\\ln|\\sin x| - \\frac{1}{2}\\sin^2 x + C',
      },
      {
        id: 'ch4-ex7-9',
        number: '۷-۹',
        question: 'حاصل $\\int\\tan^2 x\\cos^3 x\\,dx$ را بیابید.',
        hint: 'ساده‌سازی به $\\int\\sin^2 x\\cos x\\,dx$.',
        steps: [
          {
            label: 'بازنویسی بر حسب سینوس و کسینوس',
            text: 'تانژانت را به صورت $\\frac{\\sin^2 x}{\\cos^2 x}$ نوشته و با $\\cos^3 x$ ساده می‌کنیم.',
            latex: '\\int \\frac{\\sin^2 x}{\\cos^2 x}\\cos^3 x\\,dx = \\int \\sin^2 x\\cos x\\,dx',
          },
          {
            label: 'تغییر متغیر u = sin x',
            text: 'عامل $\\cos x\\,dx$ دقیقاً مشتق $\\sin x$ است؛ پس $u = \\sin x$ و $du = \\cos x\\,dx$ می‌گیریم.',
            latex: '\\int u^2\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'انتگرال توانی را حساب کرده و $u = \\sin x$ را جایگزین می‌کنیم.',
            latex: '\\frac{1}{3}u^3 + C = \\frac{1}{3}\\sin^3 x + C',
          },
        ],
        answerLatex: '\\frac{1}{3}\\sin^3 x + C',
      },
      {
        id: 'ch4-ex7-10',
        number: '۷-۱۰',
        question: 'حاصل $\\int t\\sin^2 t\\,dt$ را بیابید.',
        hint: '$\\frac{1}{2}\\int t(1-\\cos 2t)dt$ و جزبه‌جز روی جمله دوم.',
        steps: [
          {
            label: 'اعمال اتحاد نصف کمان',
            text: 'برای حذف توان زوج سینوس، از اتحاد $\\sin^2 t = \\frac{1-\\cos 2t}{2}$ استفاده کرده و انتگرال را تفکیک می‌کنیم.',
            latex: '\\frac{1}{2}\\int t(1-\\cos 2t)\\,dt = \\frac{1}{2}\\int t\\,dt - \\frac{1}{2}\\int t\\cos 2t\\,dt',
          },
          {
            label: 'جزبه‌جز روی جمله دوم',
            text: 'برای $\\int t\\cos 2t\\,dt$ انتخاب $u=t$ و $dv=\\cos 2t\\,dt$ ($v = \\frac{1}{2}\\sin 2t$) را به کار می‌بریم.',
            latex: '\\int t\\cos 2t\\,dt = \\frac{1}{2}t\\sin 2t - \\frac{1}{2}\\int \\sin 2t\\,dt = \\frac{1}{2}t\\sin 2t + \\frac{1}{4}\\cos 2t',
          },
          {
            label: 'تجمیع جملات و جواب نهایی',
            text: 'حاصل هر دو انتگرال را در عبارت اول جایگذاری و ساده می‌کنیم.',
            latex: '\\frac{1}{4}t^2 - \\frac{1}{2}\\left(\\frac{1}{2}t\\sin 2t + \\frac{1}{4}\\cos 2t\\right) + C = \\frac{1}{4}t^2 - \\frac{1}{4}t\\sin 2t - \\frac{1}{8}\\cos 2t + C',
          },
        ],
        answerLatex: '\\frac{1}{4}t^2 - \\frac{1}{4}t\\sin 2t - \\frac{1}{8}\\cos 2t + C',
      },
      {
        id: 'ch4-ex7-11',
        number: '۷-۱۱',
        question: 'حاصل $\\int x\\sin^3 x\\,dx$ را بیابید.',
        hint: '$u=x, dv=\\sin^3 x\\,dx$ با $v = \\frac{1}{3}\\cos^3 x - \\cos x$.',
        steps: [
          {
            label: 'انتخاب u و محاسبه v با الگوی توان فرد',
            text: 'با $u=x$ و $dv=\\sin^3 x\\,dx$، برای یافتن $v$ یک عامل $\\sin x$ جدا می‌کنیم و با $w=\\cos x$ انتگرال می‌گیریم.',
            latex: 'v = \\int (1-\\cos^2 x)\\sin x\\,dx = \\frac{1}{3}\\cos^3 x - \\cos x',
          },
          {
            label: 'اعمال فرمول جزبه‌جز',
            text: 'مقادیر $u, v, du$ را در $uv - \\int v\\,du$ جایگذاری می‌کنیم.',
            latex: '\\int x\\sin^3 x\\,dx = x\\left(\\frac{1}{3}\\cos^3 x - \\cos x\\right) - \\int \\left(\\frac{1}{3}\\cos^3 x - \\cos x\\right)dx',
          },
          {
            label: 'محاسبه انتگرال مثلثاتی باقیمانده',
            text: 'با الگوی توان فرد داریم $\\int \\cos^3 x\\,dx = \\int(1-\\sin^2 x)\\cos x\\,dx = \\sin x - \\frac{1}{3}\\sin^3 x$.',
            latex: '\\int \\left(\\frac{1}{3}\\cos^3 x - \\cos x\\right)dx = \\frac{1}{3}\\left(\\sin x - \\frac{1}{3}\\sin^3 x\\right) - \\sin x = -\\frac{2}{3}\\sin x - \\frac{1}{9}\\sin^3 x',
          },
          {
            label: 'ساده‌سازی جواب نهایی',
            text: 'جواب مرحله قبل را با علامت منفی در عبارت اصلی قرار می‌دهیم.',
            latex: '\\frac{1}{3}x\\cos^3 x - x\\cos x + \\frac{2}{3}\\sin x + \\frac{1}{9}\\sin^3 x + C',
          },
        ],
        answerLatex: '\\frac{1}{3}x\\cos^3 x - x\\cos x + \\frac{2}{3}\\sin x + \\frac{1}{9}\\sin^3 x + C',
      },
      {
        id: 'ch4-ex7-12',
        number: '۷-۱۲',
        question: 'حاصل $\\int\\tan^3 x\\sec^6 x\\,dx$ را بیابید.',
        hint: 'توان sec زوج است: $u=\\tan x$.',
        steps: [
          {
            label: 'تشخیص توان زوج sec و جداسازی عامل du',
            text: 'توان $\\sec x$ زوج است؛ یک عامل $\\sec^2 x\\,dx$ جدا کرده و $\\sec^4 x = (1+\\tan^2 x)^2$ می‌نویسیم.',
            latex: '\\int \\tan^3 x(1+\\tan^2 x)^2(\\sec^2 x\\,dx)',
          },
          {
            label: 'تبدیل به متغیر u',
            text: 'با تغییر متغیر $u = \\tan x$ و $du = \\sec^2 x\\,dx$، عبارت را به چندجمله‌ای بسط می‌دهیم.',
            latex: '\\int u^3(1+u^2)^2\\,du = \\int (u^7 + 2u^5 + u^3)\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'از هر جمله انتگرال گرفته و $u = \\tan x$ را جایگذاری می‌کنیم.',
            latex: '\\frac{1}{8}u^8 + \\frac{1}{3}u^6 + \\frac{1}{4}u^4 + C = \\frac{1}{8}\\tan^8 x + \\frac{1}{3}\\tan^6 x + \\frac{1}{4}\\tan^4 x + C',
          },
        ],
        answerLatex: '\\frac{1}{8}\\tan^8 x + \\frac{1}{3}\\tan^6 x + \\frac{1}{4}\\tan^4 x + C',
      },
      {
        id: 'ch4-ex7-13',
        number: '۷-۱۳',
        question: 'حاصل $\\int\\tan^2\\theta\\sec^4\\theta\\,d\\theta$ را بیابید.',
        hint: '$u=\\tan\\theta$.',
        steps: [
          {
            label: 'جداسازی عامل sec^2 θ',
            text: 'چون توان $\\sec\\theta$ زوج است، عامل $\\sec^2\\theta\\,d\\theta$ را جدا کرده و $\\sec^2\\theta = 1+\\tan^2\\theta$ می‌گذاریم.',
            latex: '\\int \\tan^2\\theta(1+\\tan^2\\theta)(\\sec^2\\theta\\,d\\theta)',
          },
          {
            label: 'تبدیل به متغیر u',
            text: 'تغییر متغیر $u = \\tan\\theta$ با $du = \\sec^2\\theta\\,d\\theta$ را اعمال می‌کنیم.',
            latex: '\\int u^2(1+u^2)\\,du = \\int (u^4 + u^2)\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به θ',
            text: 'انتگرال چندجمله‌ای را محاسبه کرده و $u = \\tan\\theta$ را جایگزین می‌کنیم.',
            latex: '\\frac{1}{5}u^5 + \\frac{1}{3}u^3 + C = \\frac{1}{5}\\tan^5\\theta + \\frac{1}{3}\\tan^3\\theta + C',
          },
        ],
        answerLatex: '\\frac{1}{5}\\tan^5\\theta + \\frac{1}{3}\\tan^3\\theta + C',
      },
      {
        id: 'ch4-ex7-14',
        number: '۷-۱۴',
        question: 'حاصل $\\int_{\\pi/4}^{\\pi/2}\\csc^4\\theta\\cot^4\\theta\\,d\\theta$ را بیابید.',
        hint: '$u=\\cot\\theta$ از $1$ تا $0$.',
        steps: [
          {
            label: 'جداسازی عامل csc^2 θ',
            text: 'توان $\\csc\\theta$ زوج است؛ عامل $\\csc^2\\theta\\,d\\theta$ را جدا کرده و $\\csc^2\\theta = 1+\\cot^2\\theta$ می‌گذاریم.',
            latex: '\\int_{\\pi/4}^{\\pi/2} (1+\\cot^2\\theta)\\cot^4\\theta(\\csc^2\\theta\\,d\\theta)',
          },
          {
            label: 'تغییر متغیر u = cot θ و تبدیل کران‌ها',
            text: 'با $u = \\cot\\theta$ داریم $du = -\\csc^2\\theta\\,d\\theta$؛ کران‌های $\\frac{\\pi}{4}$ تا $\\frac{\\pi}{2}$ به $1$ تا $0$ تبدیل می‌شوند.',
            latex: '-\\int_1^0 (1+u^2)u^4\\,du = \\int_0^1 (u^6 + u^4)\\,du',
          },
          {
            label: 'انتگرال‌گیری و محاسبه عددی',
            text: 'مقدار انتگرال را در کران‌های $0$ و $1$ حساب می‌کنیم.',
            latex: '\\left[\\frac{u^7}{7} + \\frac{u^5}{5}\\right]_0^1 = \\frac{1}{7} + \\frac{1}{5} = \\frac{12}{35}',
          },
        ],
        answerLatex: '\\frac{12}{35}',
      },
      {
        id: 'ch4-ex7-15',
        number: '۷-۱۵',
        question: 'حاصل $\\int\\tan^3 x\\sec x\\,dx$ را بیابید.',
        hint: 'هر دو فردند: $u=\\sec x$.',
        steps: [
          {
            label: 'تشخیص الگوی توان فرد و جداسازی عامل sec x tan x',
            text: 'توان $\\tan x$ فرد است؛ عامل $\\sec x\\tan x\\,dx$ را جدا کرده و $\\tan^2 x = \\sec^2 x - 1$ می‌نویسیم.',
            latex: '\\int (\\sec^2 x - 1)(\\sec x\\tan x\\,dx)',
          },
          {
            label: 'تبدیل به متغیر u',
            text: 'تغییر متغیر $u = \\sec x$ با $du = \\sec x\\tan x\\,dx$ را جایگذاری می‌کنیم.',
            latex: '\\int (u^2 - 1)\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'انتگرال را محاسبه کرده و $u = \\sec x$ را جایگزین می‌کنیم.',
            latex: '\\frac{1}{3}u^3 - u + C = \\frac{1}{3}\\sec^3 x - \\sec x + C',
          },
        ],
        answerLatex: '\\frac{1}{3}\\sec^3 x - \\sec x + C',
      },
      {
        id: 'ch4-ex7-16',
        number: '۷-۱۶',
        question: 'حاصل $\\int\\tan x\\sec^3 x\\,dx$ را بیابید.',
        hint: '$u=\\sec x$.',
        steps: [
          {
            label: 'جداسازی عامل sec x tan x',
            text: 'هر دو توان فردند؛ یک عامل $\\sec x\\tan x\\,dx$ به عنوان دیفرانسیل $u = \\sec x$ جدا می‌کنیم.',
            latex: '\\int \\sec^2 x(\\sec x\\tan x\\,dx)',
          },
          {
            label: 'تبدیل به متغیر u',
            text: 'با جایگذاری $u = \\sec x$ و $du = \\sec x\\tan x\\,dx$ به یک انتگرال توانی ساده می‌رسیم.',
            latex: '\\int u^2\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'انتگرال را گرفته و $u = \\sec x$ را برمی‌گردانیم.',
            latex: '\\frac{1}{3}u^3 + C = \\frac{1}{3}\\sec^3 x + C',
          },
        ],
        answerLatex: '\\frac{1}{3}\\sec^3 x + C',
      },
      {
        id: 'ch4-ex7-17',
        number: '۷-۱۷',
        question: 'حاصل $\\int\\csc^3 x\\,dx$ را بیابید.',
        hint: 'جزبه‌جز با $u=\\csc x, dv=\\csc^2 x\\,dx$.',
        steps: [
          {
            label: 'انتخاب u و dv برای جزبه‌جز',
            text: 'توان $\\csc x$ فرد و بدون $\\cot x$ است؛ پس از جزبه‌جز با $u=\\csc x$ و $dv=\\csc^2 x\\,dx$ استفاده می‌کنیم.',
            latex: 'u = \\csc x \\Rightarrow du = -\\csc x\\cot x\\,dx, \\qquad dv = \\csc^2 x\\,dx \\Rightarrow v = -\\cot x',
          },
          {
            label: 'اعمال فرمول جزبه‌جز و اتحاد فیثاغورثی',
            text: 'با جایگذاری در $uv - \\int v\\,du$ و تبدیل $\\cot^2 x = \\csc^2 x - 1$، خود $I$ ظاهر می‌شود.',
            latex: 'I = -\\csc x\\cot x - \\int \\csc x(\\csc^2 x - 1)\\,dx = -\\csc x\\cot x - I + \\int \\csc x\\,dx',
          },
          {
            label: 'حل معادله بر حسب I',
            text: 'جمله $-I$ را به سمت چپ برده و از انتگرال استاندارد $\\int \\csc x\\,dx = \\ln|\\csc x - \\cot x|$ استفاده می‌کنیم.',
            latex: '2I = -\\csc x\\cot x + \\ln|\\csc x - \\cot x| + C \\implies I = -\\frac{1}{2}\\csc x\\cot x + \\frac{1}{2}\\ln|\\csc x - \\cot x| + C',
          },
        ],
        answerLatex: '-\\frac{1}{2}\\csc x\\cot x + \\frac{1}{2}\\ln|\\csc x - \\cot x| + C',
      },
      {
        id: 'ch4-ex7-18',
        number: '۷-۱۸',
        question: 'حاصل $\\int\\frac{\\sin x\\cos x}{\\sin^4 x+\\cos^4 x}\\,dx$ را بیابید.',
        hint: 'تقسیم صورت و مخرج بر $\\cos^4 x$ و سپس $u=\\tan^2 x$.',
        steps: [
          {
            label: 'تقسیم صورت و مخرج بر cos^4 x',
            text: 'برای تبدیل کسر همگن درجه ۴ مثلثاتی به تانژانت، صورت و مخرج را بر $\\cos^4 x$ تقسیم می‌کنیم.',
            latex: '\\int \\frac{\\frac{\\sin x}{\\cos x}\\cdot\\frac{1}{\\cos^2 x}}{\\tan^4 x + 1}\\,dx = \\int \\frac{\\tan x\\sec^2 x}{(\\tan^2 x)^2 + 1}\\,dx',
          },
          {
            label: 'تغییر متغیر u = tan^2 x',
            text: 'مشتق $\\tan^2 x$ برابر $2\\tan x\\sec^2 x\\,dx$ است؛ پس $u = \\tan^2 x$ را جایگذاری می‌کنیم.',
            latex: 'u = \\tan^2 x \\implies \\tan x\\sec^2 x\\,dx = \\frac{1}{2}\\,du \\implies \\frac{1}{2}\\int \\frac{du}{u^2 + 1}',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'انتگرال استاندارد آرک‌تانژانت را نوشته و $u = \\tan^2 x$ را جایگزین می‌کنیم.',
            latex: '\\frac{1}{2}\\tan^{-1}u + C = \\frac{1}{2}\\tan^{-1}(\\tan^2 x) + C',
          },
        ],
        answerLatex: '\\frac{1}{2}\\tan^{-1}(\\tan^2 x) + C',
      },
      {
        id: 'ch4-ex7-19',
        number: '۷-۱۹',
        question: 'حاصل $\\int\\frac{\\sin x}{3\\sin x+2\\cos x}\\,dx$ را بیابید.',
        hint: 'ایجاد مخرج و مشتق مخرج در صورت: $A=\\frac{3}{13}, B=-\\frac{2}{13}$.',
        steps: [
          {
            label: 'نوشتن صورت بر حسب مخرج و مشتق آن',
            text: 'مطابق الگوی ۵، صورت را ترکیبی خطی از مخرج $D = 3\\sin x+2\\cos x$ و مشتقش $D\' = 3\\cos x - 2\\sin x$ می‌نویسیم.',
            latex: '\\sin x = A(3\\sin x + 2\\cos x) + B(3\\cos x - 2\\sin x)',
          },
          {
            label: 'تشکیل و حل دستگاه برای A و B',
            text: 'با برابر قرار دادن ضرایب $\\sin x$ و $\\cos x$ در دو طرف، مقادیر $A$ و $B$ را می‌یابیم.',
            latex: '\\begin{cases} 3A - 2B = 1 \\\\ 2A + 3B = 0 \\end{cases} \\implies A = \\frac{3}{13}, \\quad B = -\\frac{2}{13}',
          },
          {
            label: 'تفکیک کسر و انتگرال‌گیری',
            text: 'کسر را به دو انتگرال ساده تفکیک کرده و حاصل نهایی را می‌نویسیم.',
            latex: '\\frac{3}{13}\\int dx - \\frac{2}{13}\\int \\frac{3\\cos x - 2\\sin x}{3\\sin x + 2\\cos x}\\,dx = \\frac{3}{13}x - \\frac{2}{13}\\ln|3\\sin x + 2\\cos x| + C',
          },
        ],
        answerLatex: '\\frac{3}{13}x - \\frac{2}{13}\\ln|3\\sin x + 2\\cos x| + C',
      },
      {
        id: 'ch4-ex7-20',
        number: '۷-۲۰',
        question: 'حاصل $\\int\\frac{dx}{\\sin^2 x\\cos^2 x}$ را بیابید.',
        hint: 'جای ۱ در صورت بگذارید $\\sin^2 x+\\cos^2 x$.',
        steps: [
          {
            label: 'جایگذاری اتحاد فیثاغورثی در صورت',
            text: 'چون هر دو توان در مخرج زوج منفی‌اند، عدد $1$ در صورت را با $\\sin^2 x + \\cos^2 x$ جایگزین می‌کنیم.',
            latex: '\\int \\frac{\\sin^2 x + \\cos^2 x}{\\sin^2 x\\cos^2 x}\\,dx',
          },
          {
            label: 'تفکیک کسر به دو جمله پایه',
            text: 'کسر را به مجموع دو کسر ساده تفکیک می‌کنیم.',
            latex: '\\int \\left(\\frac{1}{\\cos^2 x} + \\frac{1}{\\sin^2 x}\\right)dx = \\int (\\sec^2 x + \\csc^2 x)\\,dx',
          },
          {
            label: 'انتگرال‌گیری مستقیم',
            text: 'انتگرال استاندارد $\\sec^2 x$ و $\\csc^2 x$ را می‌نویسیم.',
            latex: '\\tan x - \\cot x + C',
          },
        ],
        answerLatex: '\\tan x - \\cot x + C',
      },
      {
        id: 'ch4-ex7-21',
        number: '۷-۲۱',
        examTag: 'خواجه نصیر — دی ۹۲',
        question: 'حاصل $\\int\\frac{dx}{1+\\sin x-\\cos x}$ را بیابید.',
        hint: 'تغییر متغیر وایرشتراس $t=\\tan(x/2)$ می‌دهد $\\int\\frac{dt}{t(t+1)}$.',
        steps: [
          {
            label: 'اعمال تغییر متغیر وایرشتراس',
            text: 'برای کسر خطی مثلثاتی، $t = \\tan(x/2)$ را با رابطه‌های $\\sin x = \\frac{2t}{1+t^2}$، $\\cos x = \\frac{1-t^2}{1+t^2}$ و $dx = \\frac{2\\,dt}{1+t^2}$ جایگذاری می‌کنیم.',
            latex: '\\int \\frac{\\frac{2\\,dt}{1+t^2}}{1 + \\frac{2t}{1+t^2} - \\frac{1-t^2}{1+t^2}} = \\int \\frac{2\\,dt}{2t^2 + 2t} = \\int \\frac{dt}{t(t+1)}',
          },
          {
            label: 'تفکیک کسر گویا',
            text: 'کسر $\\frac{1}{t(t+1)}$ را به کسرهای جزئی ساده تجزیه می‌کنیم.',
            latex: '\\int \\left(\\frac{1}{t} - \\frac{1}{t+1}\\right)dt = \\ln|t| - \\ln|t+1| + C = \\ln\\left|\\frac{t}{t+1}\\right| + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $t = \\tan(x/2)$ را در جواب نهایی جایگذاری می‌کنیم.',
            latex: '\\ln\\left|\\frac{\\tan(x/2)}{1+\\tan(x/2)}\\right| + C',
          },
        ],
        answerLatex: '\\ln\\left|\\frac{\\tan(x/2)}{1+\\tan(x/2)}\\right| + C',
      },
    ],
    exercises: [
      {
        id: 'ch4-pr6-1',
        number: '۶-۱',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\cos^2\\theta\\,d\\theta$ را بیابید.',
        hint: '$\\frac{1+\\cos 2\\theta}{2}$.',
        steps: [
          {
            label: 'تشخیص توان زوج و اعمال اتحاد نصف کمان',
            text: 'چون توان کسینوس زوج است، از اتحاد کاهش توان $\\cos^2\\theta = \\frac{1+\\cos 2\\theta}{2}$ استفاده می‌کنیم.',
            latex: '\\int \\cos^2\\theta\\,d\\theta = \\frac{1}{2}\\int (1 + \\cos 2\\theta)\\,d\\theta',
          },
          {
            label: 'تفکیک و انتگرال‌گیری از هر جمله',
            text: 'از ثابت $1$ و تابع $\\cos 2\\theta$ (با ضریب $\\frac{1}{2}$) جداگانه انتگرال می‌گیریم.',
            latex: '\\frac{1}{2}\\left(\\theta + \\frac{1}{2}\\sin 2\\theta\\right) + C',
          },
          {
            label: 'ساده‌سازی جواب نهایی',
            text: 'ضریب $\\frac{1}{2}$ را در پرانتز ضرب می‌کنیم.',
            latex: '\\frac{\\theta}{2} + \\frac{1}{4}\\sin 2\\theta + C',
          },
        ],
        answerLatex: '\\frac{\\theta}{2} + \\frac{1}{4}\\sin 2\\theta + C',
      },
      {
        id: 'ch4-pr6-2',
        number: '۶-۲',
        examTag: 'خواجه نصیر — دی ۹۶',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\frac{\\cot x}{\\cos x+1}\\,dx$ را بیابید.',
        hint: '$\\frac{\\cos x}{\\sin x(\\cos x+1)}$؛ صورت و مخرج را در $\\sin x$ ضرب کرده و $u=\\cos x$ بگیرید.',
        steps: [
          {
            label: 'بازنویسی و ایجاد عامل sin x dx',
            text: 'کتانژانت را $\\frac{\\cos x}{\\sin x}$ نوشته و صورت و مخرج را در $\\sin x$ ضرب می‌کنیم تا $\\sin^2 x = 1-\\cos^2 x$ شود.',
            latex: '\\int \\frac{\\cos x\\sin x}{(1-\\cos^2 x)(\\cos x+1)}\\,dx',
          },
          {
            label: 'تبدیل به متغیر u = cos x',
            text: 'با $u = \\cos x$ ($du = -\\sin x\\,dx$) و تجزیه $1-u^2 = (1-u)(1+u)$ یک کسر گویا به دست می‌آید.',
            latex: '-\\int \\frac{u}{(1-u)(1+u)^2}\\,du',
          },
          {
            label: 'تجزیه به کسرهای جزئی',
            text: 'کسر گویا را به صورت $\\frac{A}{1-u} + \\frac{B}{1+u} + \\frac{C}{(1+u)^2}$ تجزیه می‌کنیم.',
            latex: '\\int \\left(\\frac{-1/4}{1-u} - \\frac{1/4}{1+u} + \\frac{1/2}{(1+u)^2}\\right)du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'از هر کسر جزئی انتگرال گرفته و $u = \\cos x$ را جایگذاری می‌کنیم.',
            latex: '\\frac{1}{4}\\ln\\left|\\frac{1-\\cos x}{1+\\cos x}\\right| - \\frac{1}{2(1+\\cos x)} + C',
          },
        ],
        answerLatex: '\\frac{1}{4}\\ln\\left|\\frac{1+\\cos x}{1-\\cos x}\\right| - \\frac{1}{2(1+\\cos x)} + C',
      },
      {
        id: 'ch4-pr6-3',
        number: '۶-۳',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\sin^2 x\\cos^2 x\\,dx$ را بیابید.',
        hint: '$\\frac{1}{4}\\sin^2(2x) = \\frac{1}{8}(1-\\cos 4x)$.',
        steps: [
          {
            label: 'اعمال اتحاد دو برابر کمان',
            text: 'هر دو توان زوجند؛ ابتدا با $\\sin x\\cos x = \\frac{1}{2}\\sin 2x$ دو تابع را در یک سینوس ترکیب می‌کنیم.',
            latex: '\\int (\\sin x\\cos x)^2\\,dx = \\frac{1}{4}\\int \\sin^2(2x)\\,dx',
          },
          {
            label: 'اعمال اتحاد نصف کمان',
            text: 'توان زوج $\\sin^2(2x)$ را با اتحاد $\\sin^2(2x) = \\frac{1-\\cos 4x}{2}$ به توان اول کاهش می‌دهیم.',
            latex: '\\frac{1}{8}\\int (1 - \\cos 4x)\\,dx',
          },
          {
            label: 'انتگرال‌گیری و ساده‌سازی',
            text: 'از هر دو جمله انتگرال گرفته و ضریب $\\frac{1}{8}$ را پخش می‌کنیم.',
            latex: '\\frac{1}{8}\\left(x - \\frac{1}{4}\\sin 4x\\right) + C = \\frac{x}{8} - \\frac{1}{32}\\sin 4x + C',
          },
        ],
        answerLatex: '\\frac{x}{8} - \\frac{1}{32}\\sin 4x + C',
      },
      {
        id: 'ch4-pr6-4',
        number: '۶-۴',
        difficulty: 'پایه',
        question: 'حاصل $\\int(2-\\sin\\theta)^2\\,d\\theta$ را بیابید.',
        hint: 'بسط مربع: $4 - 4\\sin\\theta + \\frac{1-\\cos 2\\theta}{2}$.',
        steps: [
          {
            label: 'بسط اتحاد مربع',
            text: 'ابتدا عبارت داخل انتگرال را به صورت سه جمله بسط می‌دهیم.',
            latex: '\\int (4 - 4\\sin\\theta + \\sin^2\\theta)\\,d\\theta',
          },
          {
            label: 'کاهش توان sin^2 θ و تجمیع ثابت‌ها',
            text: 'جمله $\\sin^2\\theta = \\frac{1-\\cos 2\\theta}{2}$ را جایگزین کرده و ثابت‌ها ($4 + \\frac{1}{2} = \\frac{9}{2}$) را جمع می‌بندیم.',
            latex: '\\int \\left(\\frac{9}{2} - 4\\sin\\theta - \\frac{1}{2}\\cos 2\\theta\\right)d\\theta',
          },
          {
            label: 'انتگرال‌گیری از هر جمله',
            text: 'جمله‌به‌جمله انتگرال می‌گیریم و ثابت انتگرال‌گیری را اضافه می‌کنیم.',
            latex: '\\frac{9}{2}\\theta + 4\\cos\\theta - \\frac{1}{4}\\sin 2\\theta + C',
          },
        ],
        answerLatex: '\\frac{9}{2}\\theta + 4\\cos\\theta - \\frac{1}{4}\\sin 2\\theta + C',
      },
      {
        id: 'ch4-pr6-5',
        number: '۶-۵',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\sqrt{\\cos\\theta}\\sin^3\\theta\\,d\\theta$ را بیابید.',
        hint: '$u=\\cos\\theta$.',
        steps: [
          {
            label: 'تشخیص توان فرد sin و جداسازی عامل du',
            text: 'توان $\\sin\\theta$ فرد است؛ یک عامل $\\sin\\theta\\,d\\theta$ جدا کرده و $\\sin^2\\theta = 1-\\cos^2\\theta$ می‌نویسیم.',
            latex: '\\int (\\cos\\theta)^{1/2}(1-\\cos^2\\theta)\\sin\\theta\\,d\\theta',
          },
          {
            label: 'تبدیل به متغیر u',
            text: 'با $u = \\cos\\theta$ ($du = -\\sin\\theta\\,d\\theta$) انتگرال را به توان‌های کسری $u$ تبدیل می‌کنیم.',
            latex: '-\\int u^{1/2}(1-u^2)\\,du = \\int (u^{5/2} - u^{1/2})\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به θ',
            text: 'انتگرال توان‌های کسری را محاسبه کرده و $u = \\cos\\theta$ را جایگزین می‌کنیم.',
            latex: '\\frac{2}{7}u^{7/2} - \\frac{2}{3}u^{3/2} + C = \\frac{2}{7}\\cos^{7/2}\\theta - \\frac{2}{3}\\cos^{3/2}\\theta + C',
          },
        ],
        answerLatex: '\\frac{2}{7}\\cos^{7/2}\\theta - \\frac{2}{3}\\cos^{3/2}\\theta + C',
      },
      {
        id: 'ch4-pr6-6',
        number: '۶-۶',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\frac{1}{t^2}\\sin^2\\left(\\frac{1}{t}\\right)dt$ را بیابید.',
        hint: '$u=1/t \\Rightarrow -\\int\\sin^2 u\\,du$.',
        steps: [
          {
            label: 'تغییر متغیر برای ساده‌سازی زاویه',
            text: 'مشتق $\\frac{1}{t}$ برابر $-\\frac{1}{t^2}$ است؛ پس $u = \\frac{1}{t}$ و $du = -\\frac{1}{t^2}\\,dt$ می‌گیریم.',
            latex: '\\int \\frac{1}{t^2}\\sin^2\\left(\\frac{1}{t}\\right)dt = -\\int \\sin^2 u\\,du',
          },
          {
            label: 'اعمال اتحاد نصف کمان',
            text: 'توان زوج سینوس را با اتحاد $\\sin^2 u = \\frac{1-\\cos 2u}{2}$ کاهش داده و انتگرال می‌گیریم.',
            latex: '-\\frac{1}{2}\\int (1 - \\cos 2u)\\,du = -\\frac{1}{2}u + \\frac{1}{4}\\sin 2u + C',
          },
          {
            label: 'بازگشت به متغیر t',
            text: 'مقدار $u = \\frac{1}{t}$ را در جواب جایگذاری می‌کنیم.',
            latex: '-\\frac{1}{2t} + \\frac{1}{4}\\sin\\left(\\frac{2}{t}\\right) + C',
          },
        ],
        answerLatex: '-\\frac{1}{2t} + \\frac{1}{4}\\sin\\left(\\frac{2}{t}\\right) + C',
      },
      {
        id: 'ch4-pr6-7',
        number: '۶-۷',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\tan^2 x\\,dx$ را بیابید.',
        hint: '$\\tan^2 x = \\sec^2 x - 1$.',
        steps: [
          {
            label: 'اعمال اتحاد مثلثاتی پایه',
            text: 'از آنجا که مشتق $\\tan x$ برابر $\\sec^2 x$ است، از اتحاد $\\tan^2 x = \\sec^2 x - 1$ استفاده می‌کنیم.',
            latex: '\\int \\tan^2 x\\,dx = \\int (\\sec^2 x - 1)\\,dx',
          },
          {
            label: 'تفکیک به دو انتگرال استاندارد',
            text: 'انتگرال را به تفاضل دو انتگرال پایه می‌شکنیم.',
            latex: '\\int \\sec^2 x\\,dx - \\int 1\\,dx',
          },
          {
            label: 'انتگرال‌گیری مستقیم',
            text: 'حاصل هر دو انتگرال پایه را می‌نویسیم.',
            latex: '\\tan x - x + C',
          },
        ],
        answerLatex: '\\tan x - x + C',
      },
      {
        id: 'ch4-pr6-8',
        number: '۶-۸',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\tan^4 x\\sec^6 x\\,dx$ را بیابید.',
        hint: '$u=\\tan x \\Rightarrow \\int u^4(1+u^2)^2 du$.',
        steps: [
          {
            label: 'تشخیص توان زوج sec و جداسازی عامل du',
            text: 'توان $\\sec x$ زوج است؛ یک عامل $\\sec^2 x\\,dx$ جدا کرده و $\\sec^4 x = (1+\\tan^2 x)^2$ می‌نویسیم.',
            latex: '\\int \\tan^4 x(1+\\tan^2 x)^2(\\sec^2 x\\,dx)',
          },
          {
            label: 'تبدیل به متغیر u و بسط چندجمله‌ای',
            text: 'با $u = \\tan x$ و $du = \\sec^2 x\\,dx$ عبارت را بسط می‌دهیم.',
            latex: '\\int u^4(1+u^2)^2\\,du = \\int (u^8 + 2u^6 + u^4)\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'از چندجمله‌ای انتگرال گرفته و $u = \\tan x$ را جایگذاری می‌کنیم.',
            latex: '\\frac{1}{9}u^9 + \\frac{2}{7}u^7 + \\frac{1}{5}u^5 + C = \\frac{1}{9}\\tan^9 x + \\frac{2}{7}\\tan^7 x + \\frac{1}{5}\\tan^5 x + C',
          },
        ],
        answerLatex: '\\frac{1}{9}\\tan^9 x + \\frac{2}{7}\\tan^7 x + \\frac{1}{5}\\tan^5 x + C',
      },
      {
        id: 'ch4-pr6-9',
        number: '۶-۹',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\tan^5 x\\,dx$ را بیابید.',
        hint: 'از رابطه بازگشتی مثال ۶ب-۱۲ یا $u=\\sec x$ استفاده کنید.',
        steps: [
          {
            label: 'جداسازی اولین عامل tan^2 x',
            text: 'یک عامل $\\tan^2 x = \\sec^2 x - 1$ جدا می‌کنیم تا یک انتگرال با $u=\\tan x$ و یک $\\int\\tan^3 x\\,dx$ بماند.',
            latex: '\\int \\tan^3 x(\\sec^2 x - 1)\\,dx = \\frac{1}{4}\\tan^4 x - \\int \\tan^3 x\\,dx',
          },
          {
            label: 'تکرار تفکیک روی tan^3 x',
            text: 'برای $\\int \\tan^3 x\\,dx$ مجدداً $\\tan^2 x = \\sec^2 x - 1$ را جایگزین می‌کنیم.',
            latex: '\\int \\tan x(\\sec^2 x - 1)\\,dx = \\frac{1}{2}\\tan^2 x - \\int \\tan x\\,dx = \\frac{1}{2}\\tan^2 x - \\ln|\\sec x|',
          },
          {
            label: 'تجمیع جملات و جواب نهایی',
            text: 'حاصل مرحله دوم را با علامت منفی در نتیجه مرحله اول قرار می‌دهیم.',
            latex: '\\frac{1}{4}\\tan^4 x - \\frac{1}{2}\\tan^2 x + \\ln|\\sec x| + C',
          },
        ],
        answerLatex: '\\frac{1}{4}\\tan^4 x - \\frac{1}{2}\\tan^2 x + \\ln|\\sec x| + C',
      },
      {
        id: 'ch4-pr6-10',
        number: '۶-۱۰',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\sin x\\sec^5 x\\,dx$ را بیابید.',
        hint: '$\\frac{\\sin x}{\\cos^5 x}$ و $u=\\cos x$.',
        steps: [
          {
            label: 'بازنویسی بر حسب سینوس و کسینوس',
            text: 'سِکانت را به صورت معکوس کسینوس می‌نویسیم تا عامل $\\sin x\\,dx$ آشکار شود.',
            latex: '\\int \\sin x\\sec^5 x\\,dx = \\int \\frac{\\sin x}{\\cos^5 x}\\,dx',
          },
          {
            label: 'تبدیل به متغیر u = cos x',
            text: 'با $u = \\cos x$ و $du = -\\sin x\\,dx$ به یک انتگرال توانی منفی می‌رسیم.',
            latex: '-\\int u^{-5}\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'انتگرال توانی را محاسبه کرده و $u^{-4} = \\sec^4 x$ را جایگذاری می‌کنیم.',
            latex: '-\\frac{u^{-4}}{-4} + C = \\frac{1}{4u^4} + C = \\frac{1}{4}\\sec^4 x + C',
          },
        ],
        answerLatex: '\\frac{1}{4}\\sec^4 x + C',
      },
      {
        id: 'ch4-pr6-11',
        number: '۶-۱۱',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int x\\tan^2 x\\,dx$ را بیابید.',
        hint: '$\\int x(\\sec^2 x - 1)dx$ و جزبه‌جز روی $x\\sec^2 x$.',
        steps: [
          {
            label: 'اعمال اتحاد tan^2 x = sec^2 x - 1',
            text: 'ابتدا $\\tan^2 x$ را به $\\sec^2 x - 1$ تبدیل کرده و انتگرال را به دو بخش می‌شکنیم.',
            latex: '\\int x(\\sec^2 x - 1)\\,dx = \\int x\\sec^2 x\\,dx - \\int x\\,dx',
          },
          {
            label: 'اعمال جزبه‌جز روی جمله اول',
            text: 'برای $\\int x\\sec^2 x\\,dx$ انتخاب $u=x$ و $dv=\\sec^2 x\\,dx$ ($v = \\tan x$) را به کار می‌بریم.',
            latex: '\\int x\\sec^2 x\\,dx = x\\tan x - \\int \\tan x\\,dx = x\\tan x + \\ln|\\cos x|',
          },
          {
            label: 'تجمیع با جمله دوم',
            text: 'انتگرال $-\\int x\\,dx = -\\frac{1}{2}x^2$ را اضافه کرده و جواب نهایی را می‌نویسیم.',
            latex: 'x\\tan x + \\ln|\\cos x| - \\frac{1}{2}x^2 + C',
          },
        ],
        answerLatex: 'x\\tan x + \\ln|\\cos x| - \\frac{1}{2}x^2 + C',
      },
      {
        id: 'ch4-pr6-12',
        number: '۶-۱۲',
        difficulty: 'چالشی',
        question: 'حاصل $\\int\\tan^8 x\\sec x\\,dx$ را بیابید.',
        hint: '$\\tan^8 x = (\\sec^2 x - 1)^4$ و استفاده از رابطه بازگشتی $\\int\\sec^n x\\,dx$ (تمرین ۵-۱).',
        steps: [
          {
            label: 'استخراج رابطه بازگشتی برای J_m',
            text: 'برای $J_m = \\int \\tan^m x\\sec x\\,dx$ با جزبه‌جز $u=\\tan^{m-1}x$ و $dv=\\sec x\\tan x\\,dx$ ($v=\\sec x$) رابطه بازگشتی می‌سازیم.',
            latex: 'J_m = \\tan^{m-1}x\\sec x - (m-1)\\int \\tan^{m-2}x(1+\\tan^2 x)\\sec x\\,dx \\implies J_m = \\frac{1}{m}\\tan^{m-1}x\\sec x - \\frac{m-1}{m}J_{m-2}',
          },
          {
            label: 'کاهش مرحله‌به‌مرحله از J_8 تا J_2',
            text: 'رابطه بازگشتی را به ترتیب برای $m=8, 6, 4, 2$ اعمال می‌کنیم تا به $J_0 = \\int\\sec x\\,dx$ برسیم.',
            latex: 'J_8 = \\frac{1}{8}\\tan^7 x\\sec x - \\frac{7}{8}\\left(\\frac{1}{6}\\tan^5 x\\sec x - \\frac{5}{6}\\left(\\frac{1}{4}\\tan^3 x\\sec x - \\frac{3}{4}\\left(\\frac{1}{2}\\tan x\\sec x - \\frac{1}{2}J_0\\right)\\right)\\right)',
          },
          {
            label: 'ضرب ضرایب و جایگذاری J_0',
            text: 'ضرایب کسری را ساده کرده و $J_0 = \\ln|\\sec x + \\tan x|$ را جایگذاری می‌کنیم.',
            latex: '\\frac{1}{8}\\tan^7 x\\sec x - \\frac{7}{48}\\tan^5 x\\sec x + \\frac{35}{192}\\tan^3 x\\sec x - \\frac{35}{128}\\tan x\\sec x + \\frac{35}{128}\\ln|\\sec x+\\tan x|+C',
          },
        ],
        answerLatex: '\\frac{1}{8}\\tan^7 x\\sec x - \\frac{7}{48}\\tan^5 x\\sec x + \\frac{35}{192}\\tan^3 x\\sec x - \\frac{35}{128}\\tan x\\sec x + \\frac{35}{128}\\ln|\\sec x+\\tan x|+C',
      },
      {
        id: 'ch4-pr6-13',
        number: '۶-۱۳',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\sec^4\\left(\\frac{1}{2}x\\right)dx$ را بیابید.',
        hint: '$u=\\tan(x/2) \\Rightarrow du=\\frac{1}{2}\\sec^2(x/2)dx$.',
        steps: [
          {
            label: 'تشخیص توان زوج sec و جداسازی عامل du',
            text: 'یک عامل $\\sec^2(x/2)\\,dx$ جدا کرده و $\\sec^2(x/2) = 1+\\tan^2(x/2)$ را جایگزین می‌کنیم.',
            latex: '\\int \\left(1 + \\tan^2\\left(\\frac{x}{2}\\right)\\right)\\sec^2\\left(\\frac{x}{2}\\right)dx',
          },
          {
            label: 'تبدیل به متغیر u',
            text: 'تغییر متغیر $u = \\tan(x/2)$ با $\\sec^2(x/2)\\,dx = 2\\,du$ را اعمال می‌کنیم.',
            latex: '2\\int (1 + u^2)\\,du = 2u + \\frac{2}{3}u^3 + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = \\tan\\left(\\frac{x}{2}\\right)$ را در حاصل جایگذاری می‌کنیم.',
            latex: '2\\tan\\left(\\frac{x}{2}\\right) + \\frac{2}{3}\\tan^3\\left(\\frac{x}{2}\\right) + C',
          },
        ],
        answerLatex: '2\\tan\\left(\\frac{x}{2}\\right) + \\frac{2}{3}\\tan^3\\left(\\frac{x}{2}\\right) + C',
      },
      {
        id: 'ch4-pr6-14',
        number: '۶-۱۴',
        examTag: 'خواجه نصیر — دی ۹۰',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\frac{\\sin x\\cos x}{\\sin^4 x+\\cos^4 x}\\,dx$ را بیابید.',
        hint: 'دقیقاً مشابه مثال ۷-۱۸: تقسیم بر $\\cos^4 x$ و $u=\\tan^2 x$.',
        steps: [
          {
            label: 'تقسیم صورت و مخرج بر cos^4 x',
            text: 'صورت و مخرج را بر $\\cos^4 x$ تقسیم می‌کنیم تا کل عبارت بر حسب تانژانت و سِکانت نوشته شود.',
            latex: '\\int \\frac{\\tan x\\sec^2 x}{\\tan^4 x + 1}\\,dx = \\int \\frac{\\tan x\\sec^2 x}{(\\tan^2 x)^2 + 1}\\,dx',
          },
          {
            label: 'تغییر متغیر u = tan^2 x',
            text: 'با انتخاب $u = \\tan^2 x$ داریم $du = 2\\tan x\\sec^2 x\\,dx$ که انتگرال را به فرم استاندارد تبدیل می‌کند.',
            latex: '\\frac{1}{2}\\int \\frac{du}{u^2 + 1}',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به x',
            text: 'انتگرال آرک‌تانژانت را نوشته و $u = \\tan^2 x$ را جایگزین می‌کنیم.',
            latex: '\\frac{1}{2}\\tan^{-1}u + C = \\frac{1}{2}\\tan^{-1}(\\tan^2 x) + C',
          },
        ],
        answerLatex: '\\frac{1}{2}\\tan^{-1}(\\tan^2 x) + C',
      },
    ],
  },
];
