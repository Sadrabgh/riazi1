import type { ChapterData } from '../../types';

export const ch06: ChapterData = {
  id: 'series',
  number: 6,
  title: 'سری‌های عددی و توانی',
  subtitle: 'آزمون‌های همگرایی، همگرایی مطلق و مشروط، بازه و شعاع همگرایی و بسط تیلور',
  pdfPages: 'ص ۶۷ تا ۷۶',
  accent: '#DC2626',
  accentSoft: 'rgba(220, 38, 38, 0.11)',
  estimatedMinutes: 65,
  cheatSheet: [
    { title: 'شرط لازم همگرایی', latex: '\\lim_{n\\to\\infty} a_n \\ne 0 \\implies \\sum a_n \\text{ واگراست}', note: 'صفر شدن حد شرط لازم است اما کافی نیست!' },
    { title: 'آزمون نسبت و ریشه', latex: 'L = \\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right| \\quad \\text{یا} \\quad L = \\lim_{n\\to\\infty}\\sqrt[n]{|a_n|}, \\quad L<1\\text{ همگرا},\\; L>1\\text{ واگرا}' },
    { title: 'آزمون سری متناوب (لایب‌نیتس)', latex: '\\sum(-1)^n b_n:\\; b_n \\text{ نزولی و } \\lim b_n = 0 \\implies \\text{همگرا}' },
    { title: 'سری p و آزمون مقایسه/انتگرال', latex: '\\sum\\frac{1}{n^p}:\\; \\text{همگرا}\\iff p>1, \\qquad \\sum_{n=a}^\\infty f(n) \\text{ هم‌رفتار با } \\int_a^\\infty f(x)\\,dx' },
    { title: 'بسط تیلور و مک‌لورن', latex: 'f(x) = \\sum_{n=0}^\\infty \\frac{f^{(n)}(a)}{n!}(x-a)^n, \\qquad f(x) = \\sum_{n=0}^\\infty \\frac{f^{(n)}(0)}{n!}x^n' },
  ],
  steps: [
    {
      id: 'ch6-s1',
      title: 'شرط لازم همگرایی، سری متناوب لایب‌نیتس و همگرایی مطلق/مشروط',
      tag: 'شرط لازم و لایب‌نیتس',
      intuition:
        'اولین کاری که قبل از هر آزمونی باید انجام دهید این است که حد جمله عمومی $a_n$ را در بی‌نهایت بگیرید: اگر صفر نشد، سری همان لحظه **واگراست** و تمام! برای سری‌های متناوب $(-1)^n b_n$، اگر $b_n$ نزولی و حدش صفر باشد، سری همگراست؛ آنگاه قدر مطلق را چک می‌کنیم تا ببینیم **همگرای مطلق** است یا **مشروط**.',
      formulas: [
        {
          title: 'همگرایی مطلق در برابر مشروط',
          latex: '\\sum|a_n|\\text{ همگرا} \\implies \\text{مطلق}, \\qquad \\sum a_n\\text{ همگرا ولی } \\sum|a_n|\\text{ واگرا} \\implies \\text{مشروط}',
          plainExplain: 'سری متناوب هارمونیک $\\sum\\frac{(-1)^n}{n}$ معروف‌ترین مثال همگرای مشروط است.',
        },
      ],
      examples: [
        {
          id: 'ch6-ex1-1',
          number: '۱-۱',
          question: 'همگرایی $\\sum_{n=1}^\\infty n\\sin\\frac{1}{n}$ را تعیین کنید.',
          hint: '$\\lim_{n\\to\\infty} n\\sin\\frac{1}{n} = 1 \\ne 0$.',
          steps: [
            {
              label: 'انتخاب آزمون (شرط لازم)',
              text: 'پیش از هر آزمون دیگری، شرط لازم همگرایی یعنی $\\lim_{n\\to\\infty} a_n = 0$ را بررسی می‌کنیم.',
              latex: 'a_n = n\\sin\\frac{1}{n}, \\qquad \\lim_{n\\to\\infty} a_n = \\lim_{n\\to\\infty} n\\sin\\frac{1}{n}',
            },
            {
              label: 'محاسبه حد با تغییر متغیر',
              text: 'با قرار دادن $u = \\frac{1}{n}$، هنگامی که $n\\to\\infty$ داریم $u\\to 0^+$ و از حد معروف مثلثاتی استفاده می‌کنیم.',
              latex: '\\lim_{n\\to\\infty} \\frac{\\sin(1/n)}{1/n} = \\lim_{u\\to 0^+} \\frac{\\sin u}{u} = 1',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'چون حد جمله عمومی برابر $1 \\ne 0$ است، شرط لازم همگرایی نقض می‌شود و سری واگراست.',
              latex: '\\lim_{n\\to\\infty} a_n = 1 \\ne 0 \\implies \\sum_{n=1}^\\infty n\\sin\\frac{1}{n} \\text{ واگراست}',
            },
          ],
          answerLatex: '\\text{واگرا}',
        },
        {
          id: 'ch6-ex1-2',
          number: '۱-۲',
          question: 'همگرایی $\\sum_{n=0}^\\infty\\left(1+\\frac{1}{n}\\right)^{n^2}$ را تعیین کنید.',
          hint: '$\\lim a_n = \\lim e^{n^2\\ln(1+1/n)} = +\\infty \\ne 0$.',
          steps: [
            {
              label: 'انتخاب آزمون (شرط لازم)',
              text: 'جمله عمومی دارای توان $n^2$ است؛ ابتدا حد آن را در بی‌نهایت می‌سنجیم تا ببینیم شرط لازم برقرار است یا نه.',
              latex: 'a_n = \\left(1+\\frac{1}{n}\\right)^{n^2} = \\left[\\left(1+\\frac{1}{n}\\right)^n\\right]^n',
            },
            {
              label: 'ساده‌سازی و محاسبه حد',
              text: 'با بازنویسی نمایی و استفاده از حد معروف $\\lim_{n\\to\\infty} n\\ln\\left(1+\\frac{1}{n}\\right) = 1$، مقدار حد در بی‌نهایت را می‌یابیم.',
              latex: '\\lim_{n\\to\\infty} a_n = \\lim_{n\\to\\infty} e^{n^2\\ln\\left(1+\\frac{1}{n}\\right)} = \\lim_{n\\to\\infty} e^{n \\cdot n\\ln\\left(1+\\frac{1}{n}\\right)} = e^{+\\infty} = +\\infty',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'چون حد جمله عمومی برابر $+\\infty \\ne 0$ است، شرط لازم همگرایی برقرار نیست و سری واگراست.',
              latex: '\\lim_{n\\to\\infty} a_n = +\\infty \\ne 0 \\implies \\sum_{n=0}^\\infty \\left(1+\\frac{1}{n}\\right)^{n^2} \\text{ واگراست}',
            },
          ],
          answerLatex: '\\text{واگرا}',
        },
        {
          id: 'ch6-ex1-3',
          number: '۱-۳',
          question: 'همگرایی $\\sum_{n=2}^\\infty\\frac{(-1)^n}{n\\log_3 n}$ را تعیین کنید.',
          hint: 'آزمون لایب‌نیتس: $b_n = \\frac{1}{n\\log_3 n}$ نزولی و حدش صفر است.',
          steps: [
            {
              label: 'انتخاب آزمون لایب‌نیتس',
              text: 'سری متناوب به صورت $\\sum (-1)^n b_n$ با $b_n = \\frac{1}{n\\log_3 n} > 0$ برای $n\\ge 2$ است؛ بنابراین آزمون لایب‌نیتس را به کار می‌بریم.',
              latex: 'b_n = \\frac{1}{n\\log_3 n} = \\frac{\\ln 3}{n\\ln n} > 0 \\quad (n \\ge 2)',
            },
            {
              label: 'بررسی شروط لایب‌نیتس',
              text: 'چون هر دو عامل $n$ و $\\log_3 n$ برای $n\\ge 2$ مثبت و اکیداً صعودی‌اند، مخرج صعودی و در نتیجه $b_n$ نزولی است و حد آن در بی‌نهایت صفر می‌شود.',
              latex: '(n+1)\\log_3(n+1) > n\\log_3 n \\implies b_{n+1} < b_n, \\qquad \\lim_{n\\to\\infty} \\frac{1}{n\\log_3 n} = 0',
            },
            {
              label: 'بررسی همگرایی مطلق با آزمون انتگرال',
              text: 'برای تفکیک همگرایی مطلق و مشروط، سری قدر مطلق $\\sum_{n=2}^\\infty \\frac{\\ln 3}{n\\ln n}$ را با آزمون انتگرال و تغییر متغیر $u = \\ln x$ بررسی می‌کنیم.',
              latex: '\\int_2^\\infty \\frac{\\ln 3}{x\\ln x}\\,dx = \\ln 3 \\int_{\\ln 2}^\\infty \\frac{du}{u} = \\ln 3 \\Big[\\ln u\\Big]_{\\ln 2}^\\infty = +\\infty',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'خود سری به کمک آزمون لایب‌نیتس همگرا، اما سری قدر مطلق آن واگراست؛ پس سری به‌طور مشروط همگراست.',
              latex: '\\sum_{n=2}^\\infty \\frac{(-1)^n}{n\\log_3 n} \\text{ همگرا، ولی } \\sum_{n=2}^\\infty \\frac{1}{n\\log_3 n} \\text{ واگرا} \\implies \\text{همگرای مشروط}',
            },
          ],
          answerLatex: '\\text{همگرا (مشروط)}',
        },
        {
          id: 'ch6-ex1-4',
          number: '۱-۴',
          question: 'همگرایی $A = 2-\\frac{3}{2}+\\frac{4}{3}-\\frac{5}{4}+\\dots$ و $B = 1-\\frac{2}{3}+\\frac{3}{5}-\\frac{4}{7}+\\dots$ را تعیین کنید.',
          hint: 'حد $|a_n|$ برای اولی ۱ و برای دومی $\\frac{1}{2}$ است (هیچ‌کدام صفر نیستند).',
          steps: [
            {
              label: 'نوشتن جمله عمومی هر دو سری',
              text: 'ابتدا الگوی جملات دو سری متناوب $A$ و $B$ را برای $n \\ge 1$ استخراج می‌کنیم.',
              latex: 'A = \\sum_{n=1}^\\infty (-1)^{n-1}\\frac{n+1}{n}, \\qquad B = \\sum_{n=1}^\\infty (-1)^{n-1}\\frac{n}{2n-1}',
            },
            {
              label: 'بررسی شرط لازم برای سری A',
              text: 'قدر مطلق جمله عمومی $A$ را در بی‌نهایت محاسبه می‌کنیم؛ چون صفر نمی‌شود، حد جمله عمومی موجود نیست و شرط لازم نقض می‌شود.',
              latex: '\\lim_{n\\to\\infty} |a_n| = \\lim_{n\\to\\infty} \\frac{n+1}{n} = 1 \\ne 0 \\implies \\lim_{n\\to\\infty} a_n \\ne 0',
            },
            {
              label: 'بررسی شرط لازم برای سری B',
              text: 'به‌طور مشابه، قدر مطلق جمله عمومی $B$ در بی‌نهایت به $\\frac{1}{2} \\ne 0$ میل می‌کند و شرط لازم برقرار نیست.',
              latex: '\\lim_{n\\to\\infty} |b_n| = \\lim_{n\\to\\infty} \\frac{n}{2n-1} = \\frac{1}{2} \\ne 0 \\implies \\lim_{n\\to\\infty} b_n \\ne 0',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'در هر دو سری شرط لازم همگرایی ($\\lim a_n = 0$) نقض شده است؛ بنابراین هر دو سری واگرا هستند.',
              latex: 'A \\text{ واگرا و } B \\text{ واگرا}',
            },
          ],
          answerLatex: '\\text{هر دو واگرا}',
        },
        {
          id: 'ch6-ex1-5',
          number: '۱-۵',
          question: 'همگرایی $\\sum_{n=1}^\\infty(-1)^n\\cos\\left(\\frac{1}{n}\\right)$ را تعیین کنید.',
          hint: '$\\lim\\cos(1/n) = 1 \\ne 0$.',
          steps: [
            {
              label: 'انتخاب آزمون (شرط لازم)',
              text: 'پیش از اعمال آزمون لایب‌نیتس، بررسی می‌کنیم که آیا جمله عمومی در بی‌نهایت به صفر میل می‌کند یا خیر.',
              latex: 'a_n = (-1)^n\\cos\\left(\\frac{1}{n}\\right), \\qquad |a_n| = \\left|\\cos\\left(\\frac{1}{n}\\right)\\right|',
            },
            {
              label: 'محاسبه حد قدر مطلق جمله عمومی',
              text: 'با توجه به پیوستگی تابع کسینوس در صفر، وقتی $n\\to\\infty$ داریم $\\frac{1}{n}\\to 0$ و مقدار کسینوس به $1$ میل می‌کند.',
              latex: '\\lim_{n\\to\\infty} |a_n| = \\lim_{n\\to\\infty} \\cos\\left(\\frac{1}{n}\\right) = \\cos(0) = 1 \\ne 0',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'جمله عمومی به جای میل به صفر، میان $+1$ و $-1$ نوسان می‌کند؛ بنابراین شرط لازم نقض شده و سری واگراست.',
              latex: '\\lim_{n\\to\\infty} (-1)^n\\cos\\left(\\frac{1}{n}\\right) \\ne 0 \\implies \\sum_{n=1}^\\infty (-1)^n\\cos\\left(\\frac{1}{n}\\right) \\text{ واگراست}',
            },
          ],
          answerLatex: '\\text{واگرا}',
        },
        {
          id: 'ch6-ex1-6',
          number: '۱-۶',
          examTag: 'خواجه نصیر — دی ۹۲',
          question: 'همگرایی مطلق یا مشروط $\\sum_{n=2}^\\infty\\frac{(-1)^n}{n\\ln n}$ را بررسی کنید.',
          hint: 'خود سری با لایب‌نیتس همگرا، اما قدر مطلقش با آزمون انتگرال $\\int_2^\\infty\\frac{dx}{x\\ln x}=\\infty$ واگراست.',
          steps: [
            {
              label: 'بررسی همگرایی با آزمون لایب‌نیتس',
              text: 'سری متناوب با $b_n = \\frac{1}{n\\ln n} > 0$ برای $n\\ge 2$ است. چون $n\\ln n$ اکیداً صعودی است، $b_n$ نزولی بوده و حد آن در بی‌نهایت صفر است.',
              latex: 'b_{n+1} = \\frac{1}{(n+1)\\ln(n+1)} < \\frac{1}{n\\ln n} = b_n, \\qquad \\lim_{n\\to\\infty} \\frac{1}{n\\ln n} = 0',
            },
            {
              label: 'تشکیل سری قدر مطلق و انتخاب آزمون انتگرال',
              text: 'اکنون برای تشخیص مطلق یا مشروط بودن، سری قدر مطلق $\\sum_{n=2}^\\infty \\frac{1}{n\\ln n}$ را بررسی می‌کنیم. تابع $f(x)=\\frac{1}{x\\ln x}$ برای $x\\ge 2$ مثبت، پیوسته و نزولی است.',
              latex: '\\sum_{n=2}^\\infty |a_n| = \\sum_{n=2}^\\infty \\frac{1}{n\\ln n}, \\qquad I = \\int_2^\\infty \\frac{dx}{x\\ln x}',
            },
            {
              label: 'محاسبه انتگرال ناسره',
              text: 'با تغییر متغیر $u = \\ln x$ داریم $du = \\frac{dx}{x}$ و حدود انتگرال از $\\ln 2$ تا $+\\infty$ می‌شود.',
              latex: 'I = \\lim_{t\\to\\infty} \\int_{\\ln 2}^{\\ln t} \\frac{du}{u} = \\lim_{t\\to\\infty} \\Big[\\ln u\\Big]_{\\ln 2}^{\\ln t} = \\lim_{t\\to\\infty} \\big(\\ln(\\ln t) - \\ln(\\ln 2)\\big) = +\\infty',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'خود سری به موجب آزمون لایب‌نیتس همگراست، اما سری قدر مطلق آن به موجب آزمون انتگرال واگراست؛ بنابراین سری همگرای مشروط است.',
              latex: '\\sum_{n=2}^\\infty \\frac{(-1)^n}{n\\ln n} \\text{ همگرا، ولی } \\sum_{n=2}^\\infty \\frac{1}{n\\ln n} \\text{ واگرا} \\implies \\text{همگرای مشروط}',
            },
          ],
          answerLatex: '\\text{همگرای مشروط}',
        },
        {
          id: 'ch6-ex1-7',
          number: '۱-۷',
          examTag: 'خواجه نصیر — دی ۹۱',
          question: 'همگرایی $\\sum_{n=1}^\\infty(-1)^n(\\sqrt{n+\\sqrt{n}}-\\sqrt{n})$ را بررسی کنید.',
          hint: 'در مزدوج ضرب کنید تا حد $|a_n|$ برابر $\\frac{1}{2}\\ne 0$ شود.',
          steps: [
            {
              label: 'بررسی شرط لازم و رفع ابهام با مزدوج',
              text: 'ابتدا قدر مطلق جمله عمومی $b_n = \\sqrt{n+\\sqrt{n}}-\\sqrt{n}$ را بررسی می‌کنیم که در بی‌نهایت شکل مبهم $\\infty - \\infty$ دارد؛ پس در مزدوج ضرب و تقسیم می‌کنیم.',
              latex: '|a_n| = \\big(\\sqrt{n+\\sqrt{n}}-\\sqrt{n}\\big)\\cdot\\frac{\\sqrt{n+\\sqrt{n}}+\\sqrt{n}}{\\sqrt{n+\\sqrt{n}}+\\sqrt{n}} = \\frac{\\sqrt{n}}{\\sqrt{n+\\sqrt{n}}+\\sqrt{n}}',
            },
            {
              label: 'ساده‌سازی و محاسبه حد',
              text: 'صورت و مخرج را بر $\\sqrt{n}$ تقسیم می‌کنیم تا حد در بی‌نهایت به‌وضوح به دست آید.',
              latex: '\\lim_{n\\to\\infty} |a_n| = \\lim_{n\\to\\infty} \\frac{1}{\\sqrt{1+\\frac{1}{\\sqrt{n}}}+1} = \\frac{1}{\\sqrt{1+0}+1} = \\frac{1}{2}',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'چون $\\lim_{n\\to\\infty}|a_n| = \\frac{1}{2} \\ne 0$ است، حد جمله عمومی صفر نمی‌شود (بین $+\\frac{1}{2}$ و $-\\frac{1}{2}$ نوسان می‌کند) و سری واگراست.',
              latex: '\\lim_{n\\to\\infty} |a_n| = \\frac{1}{2} \\ne 0 \\implies \\sum_{n=1}^\\infty (-1)^n(\\sqrt{n+\\sqrt{n}}-\\sqrt{n}) \\text{ واگراست}',
            },
          ],
          answerLatex: '\\text{واگرا}',
        },
      ],
    },
    {
      id: 'ch6-s2',
      title: 'آزمون‌های نسبت، ریشه، مقایسه و انتگرال',
      tag: 'آزمون‌های همگرایی',
      intuition:
        'انتخاب آزمون درست نصف راه است: هر جا فاکتوریل $n!$ یا توان $n$ دیدید سراغ **نسبت یا ریشه** بروید؛ هر جا کسری از چندجمله‌ای و رادیکال بود سراغ **هم‌ارزی با سری $p$** بروید؛ و هر جا $\\ln n$ یا $e$ با مشتقش کنار هم بود سراغ **آزمون انتگرال** بروید.',
      checkpoint: {
        id: 'ch6-cp1',
        prompt: 'برای بررسی همگرایی سری $\\sum_{n=1}^\\infty \\frac{n!(n+1)!}{(3n)!}$ بهترین آزمون کدام است؟',
        options: ['آزمون نسبت', 'آزمون انتگرال', 'آزمون سری متناوب', 'آزمون سری p'],
        correctIndex: 0,
        feedback: 'به دلیل وجود فاکتوریل‌ها، آزمون نسبت آن‌ها را به سادگی با هم ساده می‌کند.',
      },
      examples: [
        {
          id: 'ch6-ex1-8',
          number: '۱-۸',
          question: 'همگرایی $\\sum_{n=1}^\\infty\\frac{2^n}{n^3}$ را بررسی کنید.',
          hint: 'آزمون نسبت: $L = 2 > 1$.',
          steps: [
            {
              label: 'انتخاب آزمون نسبت',
              text: 'به دلیل وجود جمله نمایی $2^n$ در صورت، آزمون نسبت انتخاب مناسبی است.',
              latex: 'a_n = \\frac{2^n}{n^3}, \\qquad L = \\lim_{n\\to\\infty} \\left|\\frac{a_{n+1}}{a_n}\\right|',
            },
            {
              label: 'تشکیل نسبت و ساده‌سازی',
              text: 'نسبت $\\frac{a_{n+1}}{a_n}$ را نوشته و توان‌های $2$ و جملات $n$ را جداگانه ساده می‌کنیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{2^{n+1}/(n+1)^3}{2^n/n^3} = \\lim_{n\\to\\infty} 2\\left(\\frac{n}{n+1}\\right)^3 = 2\\cdot 1^3 = 2',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'چون مقدار حد آزمون نسبت $L = 2 > 1$ است، طبق آزمون نسبت سری واگراست.',
              latex: 'L = 2 > 1 \\implies \\sum_{n=1}^\\infty \\frac{2^n}{n^3} \\text{ واگراست}',
            },
          ],
          answerLatex: '\\text{واگرا}',
        },
        {
          id: 'ch6-ex1-9',
          number: '۱-۹',
          question: 'همگرایی $\\sum_{n=1}^\\infty\\frac{n!(n+1)!}{(3n)!}$ را بررسی کنید.',
          hint: 'آزمون نسبت: $\\frac{(n+1)(n+2)}{(3n+3)(3n+2)(3n+1)} \\to 0 < 1$.',
          steps: [
            {
              label: 'انتخاب آزمون نسبت',
              text: 'به دلیل حضور فاکتوریل در صورت و مخرج، آزمون نسبت سریع‌ترین راه برای ساده‌سازی جملات است.',
              latex: 'a_n = \\frac{n!(n+1)!}{(3n)!}, \\qquad a_{n+1} = \\frac{(n+1)!(n+2)!}{(3n+3)!}',
            },
            {
              label: 'ساده‌سازی فاکتوریل‌ها در نسبت',
              text: 'با استفاده از $(k+1)! = (k+1)k!$ و $(3n+3)! = (3n+3)(3n+2)(3n+1)(3n)!$ نسبت را ساده می‌کنیم.',
              latex: '\\frac{a_{n+1}}{a_n} = \\frac{(n+1)!(n+2)!}{(3n+3)!}\\cdot\\frac{(3n)!}{n!(n+1)!} = \\frac{(n+1)(n+2)}{(3n+3)(3n+2)(3n+1)}',
            },
            {
              label: 'محاسبه حد و نتیجه‌گیری',
              text: 'درجه مخرج ($3$) از درجه صورت ($2$) بیشتر است؛ بنابراین حد برابر صفر ($L = 0 < 1$) شده و سری همگراست.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{n^2+3n+2}{27n^3+54n^2+33n+6} = 0 < 1 \\implies \\sum_{n=1}^\\infty \\frac{n!(n+1)!}{(3n)!} \\text{ همگراست}',
            },
          ],
          answerLatex: '\\text{همگرا}',
        },
        {
          id: 'ch6-ex1-10',
          number: '۱-۱۰',
          examTag: 'خواجه نصیر — دی ۹۷',
          question: 'همگرایی $\\sum_{n=1}^\\infty\\frac{e^{n/2}\\cdot n!}{n^n}$ را بررسی کنید.',
          hint: 'آزمون نسبت می‌دهد $e^{1/2}\\cdot\\lim(\\frac{n}{n+1})^n = e^{1/2}\\cdot e^{-1} = e^{-1/2} < 1$.',
          steps: [
            {
              label: 'انتخاب آزمون نسبت',
              text: 'به دلیل وجود هم‌زمان $n!$، $n^n$ و جمله نمایی $e^{n/2}$، آزمون نسبت را به کار می‌بریم.',
              latex: 'a_n = \\frac{e^{n/2}\\cdot n!}{n^n}, \\qquad L = \\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n}',
            },
            {
              label: 'تشکیل نسبت و ساده‌سازی',
              text: 'نسبت $\\frac{a_{n+1}}{a_n}$ را تشکیل داده و فاکتور $(n+1)$ را از صورت و مخرج ساده می‌کنیم.',
              latex: '\\frac{a_{n+1}}{a_n} = \\frac{e^{(n+1)/2}(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^n}{e^{n/2}n!} = e^{1/2}\\left(\\frac{n}{n+1}\\right)^n',
            },
            {
              label: 'محاسبه حد و نتیجه‌گیری',
              text: 'می‌دانیم $\\lim_{n\\to\\infty}\\left(\\frac{n}{n+1}\\right)^n = e^{-1}$؛ در نتیجه $L = e^{-1/2} < 1$ بوده و سری همگراست.',
              latex: 'L = e^{1/2}\\cdot e^{-1} = e^{-1/2} = \\frac{1}{\\sqrt{e}} < 1 \\implies \\sum_{n=1}^\\infty \\frac{e^{n/2}\\cdot n!}{n^n} \\text{ همگراست}',
            },
          ],
          answerLatex: '\\text{همگرا}',
        },
        {
          id: 'ch6-ex1-11',
          number: '۱-۱۱',
          question: 'همگرایی $\\sum_{n=1}^\\infty\\frac{n!}{n^n}$ را بررسی کنید.',
          hint: 'آزمون نسبت: $\\lim\\left(\\frac{n}{n+1}\\right)^n = \\frac{1}{e} < 1$.',
          steps: [
            {
              label: 'انتخاب آزمون نسبت',
              text: 'وجود $n!$ و $n^n$ در جمله عمومی نشان می‌دهد که آزمون نسبت بهترین انتخاب است.',
              latex: 'a_n = \\frac{n!}{n^n}, \\qquad L = \\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n}',
            },
            {
              label: 'ساده‌سازی کسر نسبت',
              text: 'جمله $(n+1)! = (n+1)n!$ و $(n+1)^{n+1} = (n+1)(n+1)^n$ را ساده می‌کنیم.',
              latex: '\\frac{a_{n+1}}{a_n} = \\frac{(n+1)!}{(n+1)^{n+1}}\\cdot\\frac{n^n}{n!} = \\frac{n^n}{(n+1)^n} = \\frac{1}{\\left(1+\\frac{1}{n}\\right)^n}',
            },
            {
              label: 'محاسبه حد و نتیجه‌گیری',
              text: 'از حد معروف عدد نپر استفاده می‌کنیم؛ چون $L = \\frac{1}{e} < 1$ است، سری همگراست.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{1}{\\left(1+\\frac{1}{n}\\right)^n} = \\frac{1}{e} < 1 \\implies \\sum_{n=1}^\\infty \\frac{n!}{n^n} \\text{ همگراست}',
            },
          ],
          answerLatex: '\\text{همگرا}',
        },
        {
          id: 'ch6-ex1-12',
          number: '۱-۱۲',
          examTag: 'خواجه نصیر — دی ۹۱',
          question: 'همگرایی $\\sum_{n=1}^\\infty e^{-n\\ln n}$ را بررسی کنید.',
          hint: '$e^{-n\\ln n} = n^{-n} = \\frac{1}{n^n}$؛ با آزمون ریشه $\\lim \\frac{1}{n} = 0 < 1$.',
          steps: [
            {
              label: 'ساده‌سازی جمله عمومی',
              text: 'با استفاده از خواص لگاریتم و تابع نمایی ($e^{a\\ln b} = b^a$)، جمله عمومی را به شکل ساده‌تر می‌نویسیم.',
              latex: 'a_n = e^{-n\\ln n} = \\left(e^{\\ln n}\\right)^{-n} = n^{-n} = \\frac{1}{n^n}',
            },
            {
              label: 'اعمال آزمون ریشه',
              text: 'چون کل جمله عمومی به توان $n$ رسیده است، آزمون ریشه کوشی $L = \\lim_{n\\to\\infty}\\sqrt[n]{|a_n|}$ را اجرا می‌کنیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\sqrt[n]{\\frac{1}{n^n}} = \\lim_{n\\to\\infty} \\frac{1}{n} = 0',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'از آنجا که $L = 0 < 1$ است، طبق آزمون ریشه سری همگراست.',
              latex: 'L = 0 < 1 \\implies \\sum_{n=1}^\\infty e^{-n\\ln n} \\text{ همگراست}',
            },
          ],
          answerLatex: '\\text{همگرا}',
        },
        {
          id: 'ch6-ex1-13',
          number: '۱-۱۳',
          question: 'همگرایی $\\sum_{n=1}^\\infty\\frac{n+5}{n\\sqrt{n+3}}$ را بررسی کنید.',
          hint: 'هم‌ارز $\\sum\\frac{1}{\\sqrt{n}}$ ($p=\\frac{1}{2}\\le 1$).',
          steps: [
            {
              label: 'انتخاب سری مرجع برای مقایسه حدی',
              text: 'در بی‌نهایت صورت هم‌ارز $n$ و مخرج هم‌ارز $n\\sqrt{n} = n^{3/2}$ است؛ پس جمله عمومی هم‌ارز $\\frac{1}{\\sqrt{n}}$ بوده و سری $b_n = \\frac{1}{\\sqrt{n}}$ را انتخاب می‌کنیم.',
              latex: 'a_n = \\frac{n+5}{n\\sqrt{n+3}}, \\qquad b_n = \\frac{1}{\\sqrt{n}}',
            },
            {
              label: 'محاسبه حد نسبت در آزمون مقایسه حدی',
              text: 'حد $\\frac{a_n}{b_n}$ را در بی‌نهایت محاسبه می‌کنیم و نشان می‌دهیم عددی مثبت و متناهی است.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{a_n}{b_n} = \\lim_{n\\to\\infty} \\frac{(n+5)\\sqrt{n}}{n\\sqrt{n+3}} = \\lim_{n\\to\\infty} \\left(1+\\frac{5}{n}\\right)\\frac{1}{\\sqrt{1+\\frac{3}{n}}} = 1',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'چون $0 < L = 1 < \\infty$ است، هر دو سری هم‌رفتارند؛ و چون سری $p$ با $p = \\frac{1}{2} \\le 1$ واگراست، سری اصلی نیز واگراست.',
              latex: '\\sum_{n=1}^\\infty \\frac{1}{n^{1/2}} \\;\\left(p=\\frac{1}{2}\\le 1\\right) \\text{ واگرا} \\implies \\sum_{n=1}^\\infty \\frac{n+5}{n\\sqrt{n+3}} \\text{ واگراست}',
            },
          ],
          answerLatex: '\\text{واگرا}',
        },
        {
          id: 'ch6-ex1-14',
          number: '۱-۱۴',
          question: 'همگرایی $\\sum_{n=1}^\\infty\\frac{4\\sqrt{n}-1}{n^2+2\\sqrt{n}}$ را بررسی کنید.',
          hint: 'هم‌ارز $4\\sum\\frac{1}{n^{3/2}}$ ($p=\\frac{3}{2}>1$).',
          steps: [
            {
              label: 'انتخاب سری مرجع برای مقایسه حدی',
              text: 'با نگه داشتن بالاترین توان $n$ در صورت ($4n^{1/2}$) و مخرج ($n^2$)، جمله عمومی هم‌ارز $\\frac{4}{n^{3/2}}$ است؛ پس $b_n = \\frac{1}{n^{3/2}}$ را انتخاب می‌کنیم.',
              latex: 'a_n = \\frac{4\\sqrt{n}-1}{n^2+2\\sqrt{n}} > 0, \\qquad b_n = \\frac{1}{n^{3/2}}',
            },
            {
              label: 'محاسبه حد نسبت مقایسه حدی',
              text: 'نسبت $\\frac{a_n}{b_n}$ را تشکیل داده و صورت و مخرج را بر $n^2$ تقسیم می‌کنیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{a_n}{b_n} = \\lim_{n\\to\\infty} \\frac{4n^2 - n^{3/2}}{n^2+2\\sqrt{n}} = \\lim_{n\\to\\infty} \\frac{4 - n^{-1/2}}{1 + 2n^{-3/2}} = 4',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'چون $0 < L = 4 < \\infty$ و سری $\\sum \\frac{1}{n^{3/2}}$ یک سری $p$ با $p = \\frac{3}{2} > 1$ (همگرا) است، سری اصلی نیز همگراست.',
              latex: '\\sum_{n=1}^\\infty \\frac{1}{n^{3/2}} \\;\\left(p=\\frac{3}{2}>1\\right) \\text{ همگرا} \\implies \\sum_{n=1}^\\infty \\frac{4\\sqrt{n}-1}{n^2+2\\sqrt{n}} \\text{ همگراست}',
            },
          ],
          answerLatex: '\\text{همگرا}',
        },
        {
          id: 'ch6-ex1-15',
          number: '۱-۱۵',
          examTag: 'خواجه نصیر — دی ۹۶',
          question: 'همگرایی $\\sum_{n=2}^\\infty\\frac{2^{\\ln(\\ln n)}}{n\\ln n}$ را بررسی کنید.',
          hint: 'آزمون انتگرال با $u=\\ln(\\ln x)$: $\\int_{\\ln\\ln 2}^\\infty 2^u du = \\infty$.',
          steps: [
            {
              label: 'انتخاب آزمون انتگرال و بررسی شروط',
              text: 'تابع $f(x)=\\frac{2^{\\ln(\\ln x)}}{x\\ln x} = \\frac{1}{x(\\ln x)^{1-\\ln 2}}$ برای $x\\ge 2$ مثبت، پیوسته و اکیداً نزولی است (زیرا $1-\\ln 2 > 0$). پس آزمون انتگرال معتبر است.',
              latex: 'f(x) = \\frac{2^{\\ln(\\ln x)}}{x\\ln x} = \\frac{1}{x(\\ln x)^{1-\\ln 2}}, \\qquad I = \\int_2^\\infty \\frac{2^{\\ln(\\ln x)}}{x\\ln x}\\,dx',
            },
            {
              label: 'تغییر متغیر و محاسبه انتگرال',
              text: 'با قرار دادن $u = \\ln(\\ln x)$ داریم $du = \\frac{dx}{x\\ln x}$ و انتگرال به یک انتگرال نمایی ساده تبدیل می‌شود.',
              latex: 'u = \\ln(\\ln x) \\implies du = \\frac{dx}{x\\ln x}, \\qquad I = \\int_{\\ln(\\ln 2)}^\\infty 2^u\\,du',
            },
            {
              label: 'ارزیابی حد انتگرال و نتیجه‌گیری',
              text: 'انتگرال تابع $2^u$ در بی‌نهایت به $+\\infty$ واگرا می‌شود؛ بنابراین طبق آزمون انتگرال، سری واگراست.',
              latex: 'I = \\lim_{t\\to\\infty} \\left[\\frac{2^u}{\\ln 2}\\right]_{\\ln(\\ln 2)}^t = +\\infty \\implies \\sum_{n=2}^\\infty \\frac{2^{\\ln(\\ln n)}}{n\\ln n} \\text{ واگراست}',
            },
          ],
          answerLatex: '\\text{واگرا}',
        },
        {
          id: 'ch6-ex1-16',
          number: '۱-۱۶',
          examTag: 'خواجه نصیر — اردیبهشت ۹۸',
          question: 'همگرایی $\\sum_{n=3}^\\infty\\frac{1}{n\\ln n\\sqrt{(\\ln n)^2-1}}$ را بررسی کنید.',
          hint: 'آزمون انتگرال با $u=\\ln x$: $\\int_{\\ln 3}^\\infty\\frac{du}{u\\sqrt{u^2-1}} = [\\sec^{-1}u]_{\\ln 3}^\\infty = \\frac{\\pi}{2}-\\sec^{-1}(\\ln 3)$.',
          steps: [
            {
              label: 'انتخاب آزمون انتگرال',
              text: 'برای $x\\ge 3$ داریم $\\ln x \\ge \\ln 3 > 1$، بنابراین مخرج مثبت و اکیداً صعودی و در نتیجه $f(x)=\\frac{1}{x\\ln x\\sqrt{(\\ln x)^2-1}}$ مثبت، پیوسته و نزولی است.',
              latex: 'I = \\int_3^\\infty \\frac{dx}{x\\ln x\\sqrt{(\\ln x)^2-1}}',
            },
            {
              label: 'تغییر متغیر و یافتن پادمشتق',
              text: 'با تغییر متغیر $u = \\ln x$ داریم $du = \\frac{dx}{x}$ و انتگرال به فرم استاندارد مشتق $\\sec^{-1} u$ تبدیل می‌شود.',
              latex: 'u = \\ln x \\implies I = \\int_{\\ln 3}^\\infty \\frac{du}{u\\sqrt{u^2-1}} = \\lim_{t\\to\\infty} \\Big[\\sec^{-1} u\\Big]_{\\ln 3}^t',
            },
            {
              label: 'محاسبه حد و نتیجه‌گیری',
              text: 'با توجه به $\\lim_{t\\to\\infty}\\sec^{-1} t = \\frac{\\pi}{2}$، حاصل انتگرال عددی متناهی است؛ پس طبق آزمون انتگرال سری همگراست.',
              latex: 'I = \\frac{\\pi}{2} - \\sec^{-1}(\\ln 3) < \\infty \\implies \\sum_{n=3}^\\infty \\frac{1}{n\\ln n\\sqrt{(\\ln n)^2-1}} \\text{ همگراست}',
            },
          ],
          answerLatex: '\\text{همگرا}',
        },
        {
          id: 'ch6-ex1-17',
          number: '۱-۱۷',
          question: 'همگرایی $\\sum_{n=2}^\\infty\\frac{1}{n(\\ln n)^3}$ (و برای شروع از $n=1$ واگرا به‌خاطر صفر مخرج) را بررسی کنید.',
          hint: 'آزمون انتگرال با $u=\\ln x$: $\\int u^{-3}du = [-\\frac{1}{2u^2}]$ که از $n=2$ همگرا (مقدار $\\frac{1}{2(\\ln 2)^2}$) و اگر از $n=1$ شروع شود در $u=0$ واگراست.',
          steps: [
            {
              label: 'بررسی نقطه شروع و انتخاب آزمون انتگرال',
              text: 'اگر اندیس از $n=1$ شروع شود، به دلیل $\\ln 1 = 0$ جمله اول تعریف‌نشده و سری واگراست. برای $n\\ge 2$ تابع $f(x)=\\frac{1}{x(\\ln x)^3}$ مثبت، پیوسته و نزولی است؛ پس آزمون انتگرال را اجرا می‌کنیم.',
              latex: 'n=1: \\; \\ln 1 = 0 \\;(\\text{تعریف‌نشده}), \\qquad n \\ge 2: \\; I = \\int_2^\\infty \\frac{dx}{x(\\ln x)^3}',
            },
            {
              label: 'محاسبه انتگرال با تغییر متغیر',
              text: 'با قرار دادن $u = \\ln x$ داریم $du = \\frac{dx}{x}$ و حدود انتگرال از $\\ln 2$ تا $+\\infty$ می‌شود.',
              latex: 'I = \\int_{\\ln 2}^\\infty u^{-3}\\,du = \\lim_{t\\to\\infty} \\left[-\\frac{1}{2u^2}\\right]_{\\ln 2}^t = 0 - \\left(-\\frac{1}{2(\\ln 2)^2}\\right) = \\frac{1}{2(\\ln 2)^2}',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'انتگرال روی $[2,\\infty)$ عددی متناهی است؛ پس سری برای $n\\ge 2$ همگرا، اما در صورت شروع از $n=1$ واگراست.',
              latex: 'I = \\frac{1}{2(\\ln 2)^2} < \\infty \\implies \\text{از } n\\ge 2 \\text{ همگرا و از } n=1 \\text{ واگراست}',
            },
          ],
          answerLatex: '\\text{از } n=1 \\text{ واگرا (از } n\\ge 2 \\text{ همگرا)}',
        },
        {
          id: 'ch6-ex1-18',
          number: '۱-۱۸',
          question: 'همگرایی $\\sum_{n=1}^\\infty\\frac{e^{-\\sqrt{n}}}{\\sqrt{n}}$ را بررسی کنید.',
          hint: 'آزمون انتگرال با $u=\\sqrt{x}$: $2\\int_1^\\infty e^{-u}du = \\frac{2}{e}$.',
          steps: [
            {
              label: 'انتخاب آزمون انتگرال',
              text: 'تابع $f(x)=\\frac{e^{-\\sqrt{x}}}{\\sqrt{x}}$ برای $x\\ge 1$ مثبت، پیوسته و نزولی است و عبارت $\\sqrt{x}$ کنار مشتق خود قرار دارد؛ پس آزمون انتگرال مناسب است.',
              latex: 'I = \\int_1^\\infty \\frac{e^{-\\sqrt{x}}}{\\sqrt{x}}\\,dx',
            },
            {
              label: 'تغییر متغیر و محاسبه انتگرال',
              text: 'با قرار دادن $u = \\sqrt{x}$ داریم $du = \\frac{dx}{2\\sqrt{x}}$ یعنی $\\frac{dx}{\\sqrt{x}} = 2\\,du$.',
              latex: 'I = 2\\int_1^\\infty e^{-u}\\,du = 2\\lim_{t\\to\\infty} \\Big[-e^{-u}\\Big]_1^t = 2\\left(0 + e^{-1}\\right) = \\frac{2}{e}',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'چون حاصل انتگرال ناسره برابر $\\frac{2}{e} < \\infty$ (متناهی) است، طبق آزمون انتگرال سری همگراست.',
              latex: 'I = \\frac{2}{e} < \\infty \\implies \\sum_{n=1}^\\infty \\frac{e^{-\\sqrt{n}}}{\\sqrt{n}} \\text{ همگراست}',
            },
          ],
          answerLatex: '\\text{همگرا}',
        },
        {
          id: 'ch6-ex1-19',
          number: '۱-۱۹',
          question: 'همگرایی $\\sum_{n=1}^\\infty\\frac{1}{n+1398}$ را بررسی کنید.',
          hint: 'آزمون انتگرال یا مقایسه با $\\sum\\frac{1}{n}$.',
          steps: [
            {
              label: 'انتخاب آزمون انتگرال',
              text: 'تابع $f(x)=\\frac{1}{x+1398}$ برای $x\\ge 1$ مثبت، پیوسته و اکیداً نزولی است؛ آزمون انتگرال را اعمال می‌کنیم (در مقایسه حدی نیز با سری هارمونیک هم‌رفتار است).',
              latex: 'I = \\int_1^\\infty \\frac{dx}{x+1398}',
            },
            {
              label: 'محاسبه انتگرال ناسره',
              text: 'پادمشتق $\\frac{1}{x+1398}$ برابر $\\ln(x+1398)$ است که در بی‌نهایت به $+\\infty$ میل می‌کند.',
              latex: 'I = \\lim_{t\\to\\infty} \\Big[\\ln(x+1398)\\Big]_1^t = \\lim_{t\\to\\infty} \\big(\\ln(t+1398) - \\ln 1399\\big) = +\\infty',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'چون انتگرال ناسره واگراست، طبق آزمون انتگرال سری اصلی نیز واگراست.',
              latex: 'I = +\\infty \\implies \\sum_{n=1}^\\infty \\frac{1}{n+1398} \\text{ واگراست}',
            },
          ],
          answerLatex: '\\text{واگرا}',
        },
        {
          id: 'ch6-ex1-20',
          number: '۱-۲۰',
          examTag: 'خواجه نصیر — دی ۸۵',
          question: 'همگرایی $\\sum_{n=1}^\\infty\\frac{e^{\\tan^{-1}n}}{1+n^2}$ را بررسی کنید.',
          hint: 'آزمون انتگرال با $t=\\tan^{-1}x$: $\\int_{\\pi/4}^{\\pi/2} e^t dt = e^{\\pi/2}-e^{\\pi/4}$.',
          steps: [
            {
              label: 'انتخاب آزمون انتگرال',
              text: 'در جمله عمومی، $\\tan^{-1}n$ همراه با مشتق آن یعنی $\\frac{1}{1+n^2}$ دیده می‌شود. برای $x\\ge 1$ تابع $f(x)=\\frac{e^{\\tan^{-1}x}}{1+x^2}$ مثبت، پیوسته و به دلیل منفی بودن مشتق، اکیداً نزولی است.',
              latex: 'f\'(x) = \\frac{e^{\\tan^{-1}x}(1-2x)}{(1+x^2)^2} < 0 \\; (x\\ge 1), \\qquad I = \\int_1^\\infty \\frac{e^{\\tan^{-1}x}}{1+x^2}\\,dx',
            },
            {
              label: 'تغییر متغیر و محاسبه انتگرال',
              text: 'با تغییر متغیر $t = \\tan^{-1}x$ داریم $dt = \\frac{dx}{1+x^2}$؛ وقتی $x=1$ است $t=\\frac{\\pi}{4}$ و وقتی $x\\to\\infty$ است $t\\to\\frac{\\pi}{2}$.',
              latex: 'I = \\int_{\\pi/4}^{\\pi/2} e^t\\,dt = \\Big[e^t\\Big]_{\\pi/4}^{\\pi/2} = e^{\\pi/2} - e^{\\pi/4}',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'چون مقدار انتگرال عددی متناهی است، طبق آزمون انتگرال سری همگراست.',
              latex: 'I = e^{\\pi/2} - e^{\\pi/4} < \\infty \\implies \\sum_{n=1}^\\infty \\frac{e^{\\tan^{-1}n}}{1+n^2} \\text{ همگراست}',
            },
          ],
          answerLatex: '\\text{همگرا}',
        },
        {
          id: 'ch6-ex1-21',
          number: '۱-۲۱',
          examTag: 'خواجه نصیر — دی ۹۰',
          question: 'همگرایی $\\sum_{n=1}^\\infty\\operatorname{csch} n$ را بررسی کنید.',
          hint: 'آزمون انتگرال روی $\\frac{2e^x}{e^{2x}-1}$ با $t=e^x$: $\\ln|\\frac{t-1}{t+1}|_e^\\infty$.',
          steps: [
            {
              label: 'بازنویسی بر حسب تابع نمایی و انتخاب آزمون انتگرال',
              text: 'تعریف تابع هذلولوی $\\operatorname{csch} x = \\frac{2}{e^x - e^{-x}} = \\frac{2e^x}{e^{2x}-1}$ را می‌نویسیم که برای $x\\ge 1$ مثبت، پیوسته و نزولی است.',
              latex: '\\operatorname{csch} x = \\frac{2e^x}{e^{2x}-1}, \\qquad I = \\int_1^\\infty \\frac{2e^x}{e^{2x}-1}\\,dx',
            },
            {
              label: 'تغییر متغیر و تجزیه کسر',
              text: 'با قرار دادن $t = e^x$ داریم $dt = e^x\\,dx$ و با تجزیه کسر $\\frac{2}{t^2-1} = \\frac{1}{t-1} - \\frac{1}{t+1}$ انتگرال را محاسبه می‌کنیم.',
              latex: 'I = \\int_e^\\infty \\frac{2\\,dt}{t^2-1} = \\lim_{b\\to\\infty} \\left[\\ln\\left|\\frac{t-1}{t+1}\\right|\\right]_e^b = \\ln 1 - \\ln\\frac{e-1}{e+1} = \\ln\\frac{e+1}{e-1}',
            },
            {
              label: 'نتیجه‌گیری نهایی',
              text: 'از آنجا که انتگرال به عدد متناهی $\\ln\\frac{e+1}{e-1}$ همگراست، طبق آزمون انتگرال سری همگراست.',
              latex: 'I = \\ln\\frac{e+1}{e-1} < \\infty \\implies \\sum_{n=1}^\\infty \\operatorname{csch} n \\text{ همگراست}',
            },
          ],
          answerLatex: '\\text{همگرا}',
        },
        {
          id: 'ch6-ex2',
          number: '۲',
          question: 'به ازای کدام مقادیر $p$ سری $\\sum_{n=1}^\\infty\\frac{\\sqrt{n+1}-\\sqrt{n}}{n^p}$ همگراست؟',
          hint: 'ضرب در مزدوج: هم‌ارز $\\frac{1}{2}\\sum\\frac{1}{n^{p+1/2}}$.',
          steps: [
            {
              label: 'گویا کردن صورت با ضرب در مزدوج',
              text: 'صورت کسر دارای تفاضل دو رادیکال است؛ صورت و مخرج را در مزدوج آن یعنی $\\sqrt{n+1}+\\sqrt{n}$ ضرب می‌کنیم.',
              latex: 'a_n = \\frac{\\sqrt{n+1}-\\sqrt{n}}{n^p}\\cdot\\frac{\\sqrt{n+1}+\\sqrt{n}}{\\sqrt{n+1}+\\sqrt{n}} = \\frac{1}{n^p(\\sqrt{n+1}+\\sqrt{n})}',
            },
            {
              label: 'آزمون مقایسه حدی با سری p',
              text: 'در بی‌نهایت داریم $\\sqrt{n+1}+\\sqrt{n} \\sim 2\\sqrt{n}$؛ پس با سری $b_n = \\frac{1}{n^{p+1/2}}$ مقایسه حدی می‌کنیم.',
              latex: '\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = \\lim_{n\\to\\infty} \\frac{n^{p+1/2}}{n^p(\\sqrt{n+1}+\\sqrt{n})} = \\lim_{n\\to\\infty} \\frac{1}{\\sqrt{1+\\frac{1}{n}}+1} = \\frac{1}{2} > 0',
            },
            {
              label: 'شرط همگرایی سری p و نتیجه‌گیری',
              text: 'سری اصلی با $\\sum \\frac{1}{n^{p+1/2}}$ هم‌رفتار است که دقیقاً زمانی همگراست که توان مخرج اکیداً بزرگ‌تر از $1$ باشد.',
              latex: 'p + \\frac{1}{2} > 1 \\iff p > \\frac{1}{2}',
            },
          ],
          answerLatex: 'p > \\frac{1}{2}',
        },
        {
          id: 'ch6-ex3',
          number: '۳',
          question: 'همگرایی $A=\\sum n(\\cos\\frac{1}{n}-1)$ و $B=\\sum n(\\cos\\frac{1}{n^2}-1)$ را بحث کنید.',
          hint: 'هم‌ارزی $\\cos u - 1 \\sim -\\frac{u^2}{2}$: پس $A \\sim -\\frac{1}{2}\\sum\\frac{1}{n}$ (واگرا) و $B \\sim -\\frac{1}{2}\\sum\\frac{1}{n^3}$ (همگرا).',
          steps: [
            {
              label: 'تغییر علامت و استفاده از هم‌ارزی مثلثاتی',
              text: 'چون $\\cos u - 1 \\le 0$ است، علامت منفی را فاکتور می‌گیریم تا سری جمله‌مثبت شود و از هم‌ارزی معروف $1-\\cos u \\sim \\frac{u^2}{2}$ در $u\\to 0$ استفاده می‌کنیم.',
              latex: '\\lim_{u\\to 0} \\frac{1 - \\cos u}{u^2} = \\frac{1}{2} \\implies 1 - \\cos u \\sim \\frac{u^2}{2}',
            },
            {
              label: 'بررسی سری A با مقایسه حدی',
              text: 'برای $-A = \\sum n(1-\\cos\\frac{1}{n})$ داریم $u = \\frac{1}{n}$ و جمله عمومی هم‌ارز $\\frac{1}{2n}$ است؛ با سری هارمونیک $b_n = \\frac{1}{n}$ مقایسه حدی می‌کنیم.',
              latex: '\\lim_{n\\to\\infty} \\frac{n\\left(1-\\cos\\frac{1}{n}\\right)}{1/n} = \\lim_{n\\to\\infty} \\frac{1-\\cos(1/n)}{(1/n)^2} = \\frac{1}{2} > 0 \\implies A \\text{ واگراست}',
            },
            {
              label: 'بررسی سری B با مقایسه حدی',
              text: 'برای $-B = \\sum n(1-\\cos\\frac{1}{n^2})$ داریم $u = \\frac{1}{n^2}$ و جمله عمومی هم‌ارز $\\frac{1}{2n^3}$ است؛ با سری $b_n = \\frac{1}{n^3}$ ($p=3>1$) مقایسه حدی می‌کنیم.',
              latex: '\\lim_{n\\to\\infty} \\frac{n\\left(1-\\cos\\frac{1}{n^2}\\right)}{1/n^3} = \\lim_{n\\to\\infty} \\frac{1-\\cos(1/n^2)}{(1/n^2)^2} = \\frac{1}{2} > 0 \\implies B \\text{ همگراست}',
            },
          ],
          answerLatex: 'A\\text{: واگرا}, \\qquad B\\text{: همگرا}',
        },
        {
          id: 'ch6-ex4',
          number: '۴',
          question: 'به ازای چه مقادیری از $p$ سری $\\sum_{k=3}^\\infty\\frac{1}{k(\\ln k)(\\ln\\ln k)^p}$ همگراست؟',
          hint: 'آزمون انتگرال با $u=\\ln(\\ln x)$: $\\int_{\\ln\\ln 3}^\\infty\\frac{du}{u^p}$.',
          steps: [
            {
              label: 'بررسی حالت p ≤ 0 و انتخاب آزمون انتگرال',
              text: 'برای $k\\ge 3$ داریم $\\ln\\ln k > 0$. اگر $p\\le 0$ باشد جمله عمومی از $\\frac{c}{k\\ln k}$ بزرگ‌تر بوده و واگراست. برای $p>0$ تابع $f(x)=\\frac{1}{x(\\ln x)(\\ln\\ln x)^p}$ مثبت، پیوسته و نزولی است؛ پس آزمون انتگرال را اجرا می‌کنیم.',
              latex: 'I = \\int_3^\\infty \\frac{dx}{x(\\ln x)(\\ln\\ln x)^p}',
            },
            {
              label: 'تغییر متغیر و تبدیل به انتگرال p',
              text: 'با قرار دادن $u = \\ln(\\ln x)$ داریم $du = \\frac{dx}{x\\ln x}$ و انتگرال به فرم استاندارد تبدیل می‌شود.',
              latex: 'u = \\ln(\\ln x) \\implies du = \\frac{dx}{x\\ln x}, \\qquad I = \\int_{\\ln(\\ln 3)}^\\infty \\frac{du}{u^p}',
            },
            {
              label: 'تحلیل همگرایی انتگرال و نتیجه‌گیری',
              text: 'انتگرال ناسره $\\int_a^\\infty \\frac{du}{u^p}$ (با $a=\\ln(\\ln 3)>0$) دقیقاً زمانی همگراست که $p > 1$ باشد.',
              latex: 'I < \\infty \\iff p > 1',
            },
          ],
          answerLatex: 'p > 1',
        },
        {
          id: 'ch6-ex5',
          number: '۵',
          question: 'مقادیر $p>0$ را چنان بیابید که $\\sum_{n=1}^\\infty(\\sqrt{3n^p+1}-\\sqrt{3n^p-3})$ همگرا باشد.',
          hint: 'ضرب در مزدوج می‌دهد هم‌ارز $\\frac{2}{\\sqrt{3}n^{p/2}}$.',
          steps: [
            {
              label: 'گویا کردن جمله عمومی با مزدوج',
              text: 'جمله عمومی تفاضل دو رادیکال است؛ آن را در مزدوجش ضرب و تقسیم می‌کنیم تا شکل کسری استاندارد پیدا کند.',
              latex: 'a_n = \\big(\\sqrt{3n^p+1}-\\sqrt{3n^p-3}\\big)\\cdot\\frac{\\sqrt{3n^p+1}+\\sqrt{3n^p-3}}{\\sqrt{3n^p+1}+\\sqrt{3n^p-3}} = \\frac{4}{\\sqrt{3n^p+1}+\\sqrt{3n^p-3}}',
            },
            {
              label: 'آزمون مقایسه حدی با سری p',
              text: 'برای $p>0$ در بی‌نهایت داریم $\\sqrt{3n^p+1}+\\sqrt{3n^p-3} \\sim 2\\sqrt{3}\\,n^{p/2}$؛ پس با سری $b_n = \\frac{1}{n^{p/2}}$ مقایسه حدی می‌کنیم.',
              latex: '\\lim_{n\\to\\infty} \\frac{a_n}{b_n} = \\lim_{n\\to\\infty} \\frac{4n^{p/2}}{\\sqrt{3n^p+1}+\\sqrt{3n^p-3}} = \\lim_{n\\to\\infty} \\frac{4}{\\sqrt{3+n^{-p}}+\\sqrt{3-3n^{-p}}} = \\frac{2}{\\sqrt{3}} > 0',
            },
            {
              label: 'شرط همگرایی سری p و نتیجه‌گیری',
              text: 'چون حد مقایسه حدی مثبت و متناهی است، سری اصلی با $\\sum \\frac{1}{n^{p/2}}$ هم‌رفتار بوده و دقیقاً برای $\\frac{p}{2} > 1$ همگراست.',
              latex: '\\frac{p}{2} > 1 \\iff p > 2',
            },
          ],
          answerLatex: 'p > 2',
        },
      ],
    },
    {
      id: 'ch6-s3',
      title: 'بازه و شعاع همگرایی سری‌های توانی',
      tag: 'بازه و شعاع همگرایی',
      intuition:
        'برای یافتن بازه همگرایی همیشه ۳ قدم دقیق داریم: (۱) با آزمون نسبت یا ریشه نامعادله $L(x) < 1$ را حل می‌کنیم تا بازه باز و شعاع همگرایی $R$ به دست آید؛ (۲) نقطه ابتدای بازه را جداگانه در سری اصلی جایگذاری و تست می‌کنیم؛ (۳) نقطه انتهای بازه را جداگانه جایگذاری و تست می‌کنیم.',
      trap: {
        title: 'فراموش کردن بررسی دو سر بازه',
        body: 'نصف نمره سوال بازه همگرایی در امتحان مربوط به چک کردن دو نقطه مرزی است؛ بازه می‌تواند باز $(a,b)$، نیمه‌باز $[a,b)$ یا $(a,b]$ و یا بسته $[a,b]$ باشد.',
      },
      examples: [
        {
          id: 'ch6-ex6-1',
          number: '۶-۱',
          question: 'بازه و شعاع همگرایی $\\sum_{n=1}^\\infty\\frac{x^{n-1}}{n\\cdot 3^n}$ را بیابید.',
          hint: 'آزمون نسبت می‌دهد $\\frac{|x|}{3} < 1 \\Rightarrow |x|<3$؛ در $x=-3$ متناوب همگرا و در $x=3$ هارمونیک واگرا.',
          steps: [
            {
              label: 'شعاع همگرایی و بازه باز با آزمون نسبت',
              text: 'آزمون نسبت را روی جمله عمومی $a_n(x)=\\frac{x^{n-1}}{n\\cdot 3^n}$ اعمال و شرط $L < 1$ را حل می‌کنیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\left|\\frac{x^n / ((n+1)3^{n+1})}{x^{n-1} / (n\\cdot 3^n)}\\right| = \\lim_{n\\to\\infty} \\frac{n}{n+1}\\cdot\\frac{|x|}{3} = \\frac{|x|}{3} < 1 \\implies |x| < 3, \\; R = 3',
            },
            {
              label: 'بررسی سر چپ بازه (x = -3)',
              text: 'با جایگذاری $x = -3$ در سری اصلی، یک سری متناوب هارمونیک به دست می‌آید که طبق آزمون لایب‌نیتس همگراست.',
              latex: 'x = -3: \\quad \\sum_{n=1}^\\infty \\frac{(-3)^{n-1}}{n\\cdot 3^n} = \\frac{1}{3}\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n} \\quad (\\text{همگرا با لایب‌نیتس})',
            },
            {
              label: 'بررسی سر راست بازه (x = 3)',
              text: 'با جایگذاری $x = 3$، ضریب ثابتی از سری هارمونیک به دست می‌آید که واگراست.',
              latex: 'x = 3: \\quad \\sum_{n=1}^\\infty \\frac{3^{n-1}}{n\\cdot 3^n} = \\frac{1}{3}\\sum_{n=1}^\\infty \\frac{1}{n} \\quad (\\text{سری هارمونیک، واگرا})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'سر چپ ($x=-3$) عضو بازه همگرایی است اما سر راست ($x=3$) خیر.',
              latex: 'R = 3, \\qquad I = [-3, 3)',
            },
          ],
          answerLatex: 'R = 3, \\quad I = [-3, 3)',
        },
        {
          id: 'ch6-ex6-2',
          number: '۶-۲',
          examTag: 'خواجه نصیر — دی ۸۶',
          question: 'بازه و شعاع همگرایی $\\sum_{n=2}^\\infty\\frac{(-1)^n(x-3)^n}{n\\ln n}$ را بیابید.',
          hint: '$|x-3|<1 \\Rightarrow 2<x<4$؛ در $x=2$ برابر $\\sum\\frac{1}{n\\ln n}$ (واگرا) و در $x=4$ متناوب (همگرا).',
          steps: [
            {
              label: 'شعاع همگرایی و بازه باز با آزمون نسبت',
              text: 'آزمون نسبت را اجرا کرده و شرط $L < 1$ را برای $x$ حل می‌کنیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{n\\ln n}{(n+1)\\ln(n+1)}|x-3| = |x-3| < 1 \\implies 2 < x < 4, \\; R = 1',
            },
            {
              label: 'بررسی سر چپ بازه (x = 2)',
              text: 'با قرار دادن $x = 2$ داریم $(-1)^n(-1)^n = 1$ و سری مثبت $\\sum_{n=2}^\\infty \\frac{1}{n\\ln n}$ حاصل می‌شود که با آزمون انتگرال واگراست.',
              latex: 'x = 2: \\quad \\sum_{n=2}^\\infty \\frac{(-1)^n(-1)^n}{n\\ln n} = \\sum_{n=2}^\\infty \\frac{1}{n\\ln n} \\quad (\\text{واگرا با آزمون انتگرال})',
            },
            {
              label: 'بررسی سر راست بازه (x = 4)',
              text: 'با قرار دادن $x = 4$ داریم $(x-3)^n = 1$ و سری متناوب $\\sum_{n=2}^\\infty \\frac{(-1)^n}{n\\ln n}$ حاصل می‌شود که با آزمون لایب‌نیتس همگراست.',
              latex: 'x = 4: \\quad \\sum_{n=2}^\\infty \\frac{(-1)^n}{n\\ln n} \\quad (\\text{همگرا با آزمون لایب‌نیتس})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'سر چپ واگرا و سر راست همگراست؛ بنابراین بازه همگرایی نیمه‌باز است.',
              latex: 'R = 1, \\qquad I = (2, 4]',
            },
          ],
          answerLatex: 'R = 1, \\quad I = (2, 4]',
        },
        {
          id: 'ch6-ex6-3',
          number: '۶-۳',
          examTag: 'خواجه نصیر — دی ۹۶',
          question: 'بازه همگرایی $\\sum_{n=1}^\\infty\\frac{(-1)^n}{n x^n}$ را بیابید.',
          hint: '$\\frac{1}{|x|} < 1 \\Rightarrow |x|>1$؛ در $x=1$ متناوب همگرا و در $x=-1$ هارمونیک واگرا.',
          steps: [
            {
              label: 'یافتن ناحیه باز همگرایی با آزمون نسبت',
              text: 'برای $x\\ne 0$، آزمون نسبت را روی جمله عمومی $a_n(x)=\\frac{(-1)^n}{nx^n}$ اجرا می‌کنیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\left|\\frac{n x^n}{(n+1)x^{n+1}}\\right| = \\frac{1}{|x|} < 1 \\implies |x| > 1 \\implies x < -1 \\;\\text{ یا }\\; x > 1',
            },
            {
              label: 'بررسی سر چپ (x = -1)',
              text: 'با جایگذاری $x = -1$ داریم $\\frac{(-1)^n}{(-1)^n} = 1$ و سری هارمونیک $\\sum_{n=1}^\\infty \\frac{1}{n}$ به دست می‌آید که واگراست.',
              latex: 'x = -1: \\quad \\sum_{n=1}^\\infty \\frac{(-1)^n}{n(-1)^n} = \\sum_{n=1}^\\infty \\frac{1}{n} \\quad (\\text{سری هارمونیک، واگرا})',
            },
            {
              label: 'بررسی سر راست (x = 1)',
              text: 'با جایگذاری $x = 1$، سری متناوب هارمونیک $\\sum_{n=1}^\\infty \\frac{(-1)^n}{n}$ حاصل می‌شود که طبق آزمون لایب‌نیتس همگراست.',
              latex: 'x = 1: \\quad \\sum_{n=1}^\\infty \\frac{(-1)^n}{n} \\quad (\\text{همگرا با آزمون لایب‌نیتس})',
            },
            {
              label: 'نوشتن بازه نهایی همگرایی',
              text: 'نقطه $x=1$ عضو بازه همگرایی است اما $x=-1$ خیر.',
              latex: 'I = (-\\infty, -1) \\cup [1, +\\infty)',
            },
          ],
          answerLatex: '(-\\infty, -1) \\cup [1, +\\infty)',
        },
        {
          id: 'ch6-ex6-4',
          number: '۶-۴',
          examTag: 'خواجه نصیر — دی ۹۲',
          question: 'بازه و شعاع همگرایی $\\sum_{n=0}^\\infty n^2(x-3)^n$ را بیابید.',
          hint: '$|x-3|<1 \\Rightarrow 2<x<4$؛ در هر دو مرز جمله عمومی به $\\infty$ میل می‌کند (واگرا).',
          steps: [
            {
              label: 'شعاع همگرایی و بازه باز با آزمون نسبت',
              text: 'آزمون نسبت را روی جمله عمومی اعمال و بازه باز همگرایی را استخراج می‌کنیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\left|\\frac{(n+1)^2(x-3)^{n+1}}{n^2(x-3)^n}\\right| = |x-3|\\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)^2 = |x-3| < 1 \\implies 2 < x < 4, \\; R = 1',
            },
            {
              label: 'بررسی سر چپ بازه (x = 2)',
              text: 'با جایگذاری $x = 2$ داریم $\\sum_{n=0}^\\infty (-1)^n n^2$؛ چون $\\lim_{n\\to\\infty}|a_n| = +\\infty \\ne 0$، شرط لازم نقض شده و سری واگراست.',
              latex: 'x = 2: \\quad \\sum_{n=0}^\\infty (-1)^n n^2, \\quad \\lim_{n\\to\\infty} n^2 = +\\infty \\ne 0 \\quad (\\text{واگرا})',
            },
            {
              label: 'بررسی سر راست بازه (x = 4)',
              text: 'با جایگذاری $x = 4$ داریم $\\sum_{n=0}^\\infty n^2$؛ در اینجا نیز $\\lim_{n\\to\\infty} n^2 = +\\infty \\ne 0$ و سری واگراست.',
              latex: 'x = 4: \\quad \\sum_{n=0}^\\infty n^2, \\quad \\lim_{n\\to\\infty} n^2 = +\\infty \\ne 0 \\quad (\\text{واگرا})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'هر دو سر بازه واگرا هستند؛ بنابراین بازه همگرایی باز است.',
              latex: 'R = 1, \\qquad I = (2, 4)',
            },
          ],
          answerLatex: 'R = 1, \\quad I = (2, 4)',
        },
        {
          id: 'ch6-ex6-5',
          number: '۶-۵',
          examTag: 'خواجه نصیر — دی ۹۱',
          question: 'بازه و شعاع همگرایی $\\sum_{n=1}^\\infty\\left(1+\\frac{1}{n}\\right)^n x^n$ را بیابید.',
          hint: 'آزمون ریشه می‌دهد $|x|<1$؛ در $x=\\pm 1$ حد $|a_n|=e\\ne 0$ (واگرا).',
          steps: [
            {
              label: 'شعاع همگرایی و بازه باز با آزمون ریشه',
              text: 'به دلیل وجود توان $n$ روی هر دو عامل، آزمون ریشه کوشی سریع‌ترین روش است.',
              latex: 'L = \\lim_{n\\to\\infty} \\sqrt[n]{\\left|\\left(1+\\frac{1}{n}\\right)^n x^n\\right|} = \\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)|x| = |x| < 1 \\implies -1 < x < 1, \\; R = 1',
            },
            {
              label: 'بررسی سر چپ بازه (x = -1)',
              text: 'با جایگذاری $x = -1$، قدر مطلق جمله عمومی به عدد نپر $e \\ne 0$ میل می‌کند؛ پس شرط لازم نقض شده و سری واگراست.',
              latex: 'x = -1: \\quad \\sum_{n=1}^\\infty (-1)^n\\left(1+\\frac{1}{n}\\right)^n, \\quad \\lim_{n\\to\\infty}|a_n| = e \\ne 0 \\quad (\\text{واگرا})',
            },
            {
              label: 'بررسی سر راست بازه (x = 1)',
              text: 'با جایگذاری $x = 1$، جمله عمومی به $e \\ne 0$ میل می‌کند و مجدداً شرط لازم نقض می‌شود.',
              latex: 'x = 1: \\quad \\sum_{n=1}^\\infty \\left(1+\\frac{1}{n}\\right)^n, \\quad \\lim_{n\\to\\infty} a_n = e \\ne 0 \\quad (\\text{واگرا})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'هیچ‌یک از دو سر بازه در ناحیه همگرایی قرار نمی‌گیرند.',
              latex: 'R = 1, \\qquad I = (-1, 1)',
            },
          ],
          answerLatex: 'R = 1, \\quad I = (-1, 1)',
        },
      ],
      exercises: [
        {
          id: 'ch6-pr1',
          number: '۱',
          examTag: 'خواجه نصیر — دی ۸۴',
          difficulty: 'امتحانی',
          question: 'بازه همگرایی $\\sum_{n=1}^\\infty\\frac{\\ln n}{e^n(x-1)^n}$ را بیابید.',
          hint: 'آزمون نسبت: $\\frac{1}{e|x-1|} < 1 \\Rightarrow |x-1| > \\frac{1}{e}$؛ در دو مرز $\\ln n\\to\\infty$ (واگرا).',
          steps: [
            {
              label: 'یافتن ناحیه باز همگرایی با آزمون نسبت',
              text: 'برای $x\\ne 1$، آزمون نسبت را اجرا می‌کنیم و از $\\lim_{n\\to\\infty}\\frac{\\ln(n+1)}{\\ln n} = 1$ استفاده می‌کنیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{\\ln(n+1)}{\\ln n}\\cdot\\frac{1}{e|x-1|} = \\frac{1}{e|x-1|} < 1 \\implies |x-1| > \\frac{1}{e}',
            },
            {
              label: 'بررسی سر چپ (x = 1 - 1/e)',
              text: 'در این نقطه $e(x-1) = -1$ شده و سری به $\\sum_{n=1}^\\infty (-1)^n \\ln n$ تبدیل می‌شود که چون $\\lim_{n\\to\\infty}\\ln n = +\\infty \\ne 0$، واگراست.',
              latex: 'x = 1 - \\frac{1}{e}: \\quad \\sum_{n=1}^\\infty (-1)^n \\ln n, \\quad \\lim_{n\\to\\infty} \\ln n = +\\infty \\ne 0 \\quad (\\text{واگرا})',
            },
            {
              label: 'بررسی سر راست (x = 1 + 1/e)',
              text: 'در این نقطه $e(x-1) = 1$ شده و سری به $\\sum_{n=1}^\\infty \\ln n$ تبدیل می‌شود که با نقض شرط لازم واگراست.',
              latex: 'x = 1 + \\frac{1}{e}: \\quad \\sum_{n=1}^\\infty \\ln n, \\quad \\lim_{n\\to\\infty} \\ln n = +\\infty \\ne 0 \\quad (\\text{واگرا})',
            },
            {
              label: 'نوشتن بازه نهایی همگرایی',
              text: 'چون هر دو نقطه مرزی واگرا هستند، بازه همگرایی اجتماع دو بازه باز است.',
              latex: 'I = \\left(-\\infty, 1-\\frac{1}{e}\\right) \\cup \\left(1+\\frac{1}{e}, +\\infty\\right)',
            },
          ],
          answerLatex: '\\left(-\\infty, 1-\\frac{1}{e}\\right) \\cup \\left(1+\\frac{1}{e}, +\\infty\\right)',
        },
        {
          id: 'ch6-pr2',
          number: '۲',
          examTag: 'خواجه نصیر — دی ۸۵',
          difficulty: 'امتحانی',
          question: 'بازه و شعاع همگرایی $\\sum_{n=1}^\\infty\\left(\\frac{5}{4}\\right)^{n+1}\\frac{(x-1)^n}{n+1}$ را بیابید.',
          hint: '$\\frac{5}{4}|x-1|<1 \\Rightarrow |x-1|<\\frac{4}{5}$؛ در $x=\\frac{1}{5}$ متناوب (همگرا) و در $x=\\frac{9}{5}$ هارمونیک (واگرا).',
          steps: [
            {
              label: 'شعاع همگرایی و بازه باز با آزمون نسبت',
              text: 'آزمون نسبت را اجرا و شرط $L < 1$ را برای $x$ حل می‌کنیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{5}{4}\\cdot\\frac{n+1}{n+2}|x-1| = \\frac{5}{4}|x-1| < 1 \\implies |x-1| < \\frac{4}{5} \\implies \\frac{1}{5} < x < \\frac{9}{5}, \\; R = \\frac{4}{5}',
            },
            {
              label: 'بررسی سر چپ بازه (x = 1/5)',
              text: 'با جایگذاری $x = \\frac{1}{5}$ داریم $x-1 = -\\frac{4}{5}$ و سری متناوب $\\frac{5}{4}\\sum_{n=1}^\\infty \\frac{(-1)^n}{n+1}$ به دست می‌آید که طبق آزمون لایب‌نیتس همگراست.',
              latex: 'x = \\frac{1}{5}: \\quad \\frac{5}{4}\\sum_{n=1}^\\infty \\frac{(-1)^n}{n+1} \\quad (\\text{همگرا با آزمون لایب‌نیتس})',
            },
            {
              label: 'بررسی سر راست بازه (x = 9/5)',
              text: 'با جایگذاری $x = \\frac{9}{5}$ داریم $x-1 = \\frac{4}{5}$ و سری $\\frac{5}{4}\\sum_{n=1}^\\infty \\frac{1}{n+1}$ به دست می‌آید که با سری هارمونیک هم‌رفتار و واگراست.',
              latex: 'x = \\frac{9}{5}: \\quad \\frac{5}{4}\\sum_{n=1}^\\infty \\frac{1}{n+1} \\quad (\\text{هم‌رفتار با سری هارمونیک، واگرا})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'سر چپ در بازه همگرایی قرار می‌گیرد و سر راست خیر.',
              latex: 'R = \\frac{4}{5}, \\qquad I = \\left[\\frac{1}{5}, \\frac{9}{5}\\right)',
            },
          ],
          answerLatex: 'R = \\frac{4}{5}, \\quad I = \\left[\\frac{1}{5}, \\frac{9}{5}\\right)',
        },
        {
          id: 'ch6-pr3',
          number: '۳',
          examTag: 'خواجه نصیر — خرداد ۹۸',
          difficulty: 'امتحانی',
          question: 'بازه و شعاع همگرایی $\\sum_{n=0}^\\infty\\frac{1}{n+2}\\left(\\frac{x-2}{3}\\right)^n$ را بیابید.',
          hint: '$|x-2|<3 \\Rightarrow -1<x<5$؛ در $x=-1$ متناوب همگرا و در $x=5$ واگرا.',
          steps: [
            {
              label: 'شعاع همگرایی و بازه باز با آزمون نسبت',
              text: 'با اعمال آزمون نسبت، شرط همگرایی مطلق در بازه باز را به دست می‌آوریم.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{n+2}{n+3}\\left|\\frac{x-2}{3}\\right| = \\frac{|x-2|}{3} < 1 \\implies |x-2| < 3 \\implies -1 < x < 5, \\; R = 3',
            },
            {
              label: 'بررسی سر چپ بازه (x = -1)',
              text: 'با قرار دادن $x = -1$ داریم $\\frac{x-2}{3} = -1$ و سری متناوب $\\sum_{n=0}^\\infty \\frac{(-1)^n}{n+2}$ حاصل می‌شود که با آزمون لایب‌نیتس همگراست.',
              latex: 'x = -1: \\quad \\sum_{n=0}^\\infty \\frac{(-1)^n}{n+2} \\quad (\\text{همگرا با آزمون لایب‌نیتس})',
            },
            {
              label: 'بررسی سر راست بازه (x = 5)',
              text: 'با قرار دادن $x = 5$ داریم $\\frac{x-2}{3} = 1$ و سری $\\sum_{n=0}^\\infty \\frac{1}{n+2}$ به دست می‌آید که با مقایسه حدی با سری هارمونیک واگراست.',
              latex: 'x = 5: \\quad \\sum_{n=0}^\\infty \\frac{1}{n+2} \\quad (\\text{هم‌رفتار با سری هارمونیک، واگرا})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'سر چپ ($x=-1$) همگرا و سر راست ($x=5$) واگراست.',
              latex: 'R = 3, \\qquad I = [-1, 5)',
            },
          ],
          answerLatex: 'R = 3, \\quad I = [-1, 5)',
        },
        {
          id: 'ch6-pr4',
          number: '۴',
          examTag: 'خواجه نصیر — دی ۹۷',
          difficulty: 'امتحانی',
          question: 'بازه و شعاع همگرایی $\\sum_{n=2}^\\infty\\frac{(x-4)^n}{n\\ln n}$ را بیابید.',
          hint: '$|x-4|<1 \\Rightarrow 3<x<5$؛ در $x=3$ متناوب همگرا و در $x=5$ واگرا.',
          steps: [
            {
              label: 'شعاع همگرایی و بازه باز با آزمون نسبت',
              text: 'آزمون نسبت را اجرا کرده و شعاع و بازه باز همگرایی را محاسبه می‌کنیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{n\\ln n}{(n+1)\\ln(n+1)}|x-4| = |x-4| < 1 \\implies 3 < x < 5, \\; R = 1',
            },
            {
              label: 'بررسی سر چپ بازه (x = 3)',
              text: 'با جایگذاری $x = 3$ داریم $(x-4)^n = (-1)^n$ و سری متناوب $\\sum_{n=2}^\\infty \\frac{(-1)^n}{n\\ln n}$ حاصل می‌شود که طبق آزمون لایب‌نیتس همگراست.',
              latex: 'x = 3: \\quad \\sum_{n=2}^\\infty \\frac{(-1)^n}{n\\ln n} \\quad (\\text{همگرا با آزمون لایب‌نیتس})',
            },
            {
              label: 'بررسی سر راست بازه (x = 5)',
              text: 'با جایگذاری $x = 5$ داریم $(x-4)^n = 1$ و سری $\\sum_{n=2}^\\infty \\frac{1}{n\\ln n}$ حاصل می‌شود که طبق آزمون انتگرال واگراست.',
              latex: 'x = 5: \\quad \\sum_{n=2}^\\infty \\frac{1}{n\\ln n}, \\quad \\int_2^\\infty \\frac{dx}{x\\ln x} = +\\infty \\quad (\\text{واگرا})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'سر چپ بسته و سر راست باز خواهد بود.',
              latex: 'R = 1, \\qquad I = [3, 5)',
            },
          ],
          answerLatex: 'R = 1, \\quad I = [3, 5)',
        },
        {
          id: 'ch6-pr5',
          number: '۵',
          difficulty: 'پایه',
          question: 'بازه و شعاع همگرایی $\\sum_{n=1}^\\infty\\frac{x^n}{\\sqrt{n}}$ را بیابید.',
          hint: '$|x|<1$؛ در $x=-1$ متناوب همگرا و در $x=1$ سری $p=1/2$ واگرا.',
          steps: [
            {
              label: 'شعاع همگرایی و بازه باز با آزمون نسبت',
              text: 'آزمون نسبت را روی جمله عمومی اجرا کرده و بازه باز را به دست می‌آوریم.',
              latex: 'L = \\lim_{n\\to\\infty} \\sqrt{\\frac{n}{n+1}}|x| = |x| < 1 \\implies -1 < x < 1, \\; R = 1',
            },
            {
              label: 'بررسی سر چپ بازه (x = -1)',
              text: 'با جایگذاری $x = -1$، سری متناوب $\\sum_{n=1}^\\infty \\frac{(-1)^n}{\\sqrt{n}}$ به دست می‌آید که چون $b_n = \\frac{1}{\\sqrt{n}}$ نزولی و حدش صفر است، طبق لایب‌نیتس همگراست.',
              latex: 'x = -1: \\quad \\sum_{n=1}^\\infty \\frac{(-1)^n}{\\sqrt{n}} \\quad (\\text{همگرا با آزمون لایب‌نیتس})',
            },
            {
              label: 'بررسی سر راست بازه (x = 1)',
              text: 'با جایگذاری $x = 1$، سری $p$ به شکل $\\sum_{n=1}^\\infty \\frac{1}{n^{1/2}}$ با $p = \\frac{1}{2} \\le 1$ حاصل می‌شود که واگراست.',
              latex: 'x = 1: \\quad \\sum_{n=1}^\\infty \\frac{1}{n^{1/2}} \\;\\left(p=\\frac{1}{2}\\le 1\\right) \\quad (\\text{واگرا})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'سر چپ عضو بازه همگرایی است اما سر راست نیست.',
              latex: 'R = 1, \\qquad I = [-1, 1)',
            },
          ],
          answerLatex: 'R = 1, \\quad I = [-1, 1)',
        },
        {
          id: 'ch6-pr6',
          number: '۶',
          difficulty: 'پایه',
          question: 'بازه و شعاع همگرایی $\\sum_{n=1}^\\infty\\frac{(-1)^{n-1}x^n}{n^3}$ را بیابید.',
          hint: '$|x|<1$ و در هر دو مرز $x=\\pm 1$ سری $p=3>1$ همگراست.',
          steps: [
            {
              label: 'شعاع همگرایی و بازه باز با آزمون نسبت',
              text: 'با اعمال آزمون نسبت، بازه باز همگرایی و شعاع $R$ را به دست می‌آوریم.',
              latex: 'L = \\lim_{n\\to\\infty} \\left(\\frac{n}{n+1}\\right)^3 |x| = |x| < 1 \\implies -1 < x < 1, \\; R = 1',
            },
            {
              label: 'بررسی سر چپ بازه (x = -1)',
              text: 'با جایگذاری $x = -1$ داریم $(-1)^{n-1}(-1)^n = -1$ و سری $-\\sum_{n=1}^\\infty \\frac{1}{n^3}$ حاصل می‌شود که یک سری $p$ با $p = 3 > 1$ و بنابراین همگراست.',
              latex: 'x = -1: \\quad -\\sum_{n=1}^\\infty \\frac{1}{n^3} \\; (p = 3 > 1) \\quad (\\text{همگرا})',
            },
            {
              label: 'بررسی سر راست بازه (x = 1)',
              text: 'با جایگذاری $x = 1$، سری $\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n^3}$ حاصل می‌شود که سری قدر مطلق آن $\\sum \\frac{1}{n^3}$ همگراست؛ پس همگرای مطلق است.',
              latex: 'x = 1: \\quad \\sum_{n=1}^\\infty \\frac{(-1)^{n-1}}{n^3}, \\quad \\sum_{n=1}^\\infty \\frac{1}{n^3} < \\infty \\quad (\\text{همگرای مطلق})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'چون سری در هر دو مرز همگراست، بازه همگرایی بسته است.',
              latex: 'R = 1, \\qquad I = [-1, 1]',
            },
          ],
          answerLatex: 'R = 1, \\quad I = [-1, 1]',
        },
        {
          id: 'ch6-pr7',
          number: '۷',
          difficulty: 'پایه',
          question: 'بازه و شعاع همگرایی $\\sum_{n=1}^\\infty n^n x^n$ را بیابید.',
          hint: 'آزمون ریشه: $\\lim n|x| = \\infty$ برای $x\\ne 0$.',
          steps: [
            {
              label: 'انتخاب آزمون ریشه کوشی',
              text: 'هر دو عامل در جمله عمومی به توان $n$ رسیده‌اند؛ بنابراین آزمون ریشه کوشی سریع‌ترین روش برای تعیین شعاع همگرایی است.',
              latex: 'L = \\lim_{n\\to\\infty} \\sqrt[n]{|n^n x^n|} = \\lim_{n\\to\\infty} n|x|',
            },
            {
              label: 'تحلیل مقدار حد به ازای مقادیر x',
              text: 'اگر $x \\ne 0$ باشد، حد $L = +\\infty > 1$ شده و سری واگراست؛ اما در مرکز سری یعنی $x = 0$ تمام جملات صفر بوده و سری همگراست.',
              latex: 'x \\ne 0 \\implies L = +\\infty > 1 \\;(\\text{واگرا}), \\qquad x = 0 \\implies \\sum_{n=1}^\\infty 0 = 0 \\;(\\text{همگرا})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'سری فقط در نقطه تک $x=0$ همگراست؛ پس شعاع همگرایی صفر است.',
              latex: 'R = 0, \\qquad I = \\{0\\}',
            },
          ],
          answerLatex: 'R = 0, \\quad I = \\{0\\}',
        },
        {
          id: 'ch6-pr8',
          number: '۸',
          difficulty: 'پایه',
          question: 'بازه و شعاع همگرایی $\\sum_{n=1}^\\infty(-1)^n n\\,4^n x^n$ را بیابید.',
          hint: '$4|x|<1 \\Rightarrow |x|<\\frac{1}{4}$ و در هر دو مرز جمله عمومی به $\\infty$ می‌رود.',
          steps: [
            {
              label: 'شعاع همگرایی و بازه باز با آزمون نسبت',
              text: 'آزمون نسبت را اجرا کرده و شرط $L < 1$ را حل می‌کنیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{(n+1)4^{n+1}|x|^{n+1}}{n\\,4^n|x|^n} = 4|x| < 1 \\implies |x| < \\frac{1}{4}, \\; R = \\frac{1}{4}',
            },
            {
              label: 'بررسی سر چپ بازه (x = -1/4)',
              text: 'با جایگذاری $x = -\\frac{1}{4}$ داریم $(-1)^n 4^n(-\\frac{1}{4})^n = 1$ و سری $\\sum_{n=1}^\\infty n$ حاصل می‌شود که با نقض شرط لازم واگراست.',
              latex: 'x = -\\frac{1}{4}: \\quad \\sum_{n=1}^\\infty n, \\quad \\lim_{n\\to\\infty} n = +\\infty \\ne 0 \\quad (\\text{واگرا})',
            },
            {
              label: 'بررسی سر راست بازه (x = 1/4)',
              text: 'با جایگذاری $x = \\frac{1}{4}$، سری $\\sum_{n=1}^\\infty (-1)^n n$ حاصل می‌شود که در آن نیز $\\lim_{n\\to\\infty}|a_n| = +\\infty \\ne 0$ و سری واگراست.',
              latex: 'x = \\frac{1}{4}: \\quad \\sum_{n=1}^\\infty (-1)^n n, \\quad \\lim_{n\\to\\infty} n = +\\infty \\ne 0 \\quad (\\text{واگرا})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'هر دو سر بازه واگرا هستند و بازه همگرایی باز است.',
              latex: 'R = \\frac{1}{4}, \\qquad I = \\left(-\\frac{1}{4}, \\frac{1}{4}\\right)',
            },
          ],
          answerLatex: 'R = \\frac{1}{4}, \\quad I = \\left(-\\frac{1}{4}, \\frac{1}{4}\\right)',
        },
        {
          id: 'ch6-pr9',
          number: '۹',
          difficulty: 'امتحانی',
          question: 'بازه و شعاع همگرایی $\\sum_{n=2}^\\infty(-1)^n\\frac{x^n}{4^n\\ln n}$ را بیابید.',
          hint: '$|x|<4$؛ در $x=4$ متناوب همگرا و در $x=-4$ مقایسه با $\\frac{1}{n}$ (چون $\\ln n < n$) واگرا.',
          steps: [
            {
              label: 'شعاع همگرایی و بازه باز با آزمون نسبت',
              text: 'با اعمال آزمون نسبت و توجه به $\\lim_{n\\to\\infty}\\frac{\\ln n}{\\ln(n+1)} = 1$، بازه باز را می‌یابیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{\\ln n}{\\ln(n+1)}\\cdot\\frac{|x|}{4} = \\frac{|x|}{4} < 1 \\implies |x| < 4 \\implies -4 < x < 4, \\; R = 4',
            },
            {
              label: 'بررسی سر چپ بازه (x = -4)',
              text: 'با جایگذاری $x = -4$، سری $\\sum_{n=2}^\\infty \\frac{1}{\\ln n}$ به دست می‌آید. چون برای $n\\ge 2$ داریم $\\ln n < n \\implies \\frac{1}{\\ln n} > \\frac{1}{n}$، با مقایسه با سری هارمونیک واگراست.',
              latex: 'x = -4: \\quad \\sum_{n=2}^\\infty \\frac{1}{\\ln n}, \\quad \\frac{1}{\\ln n} > \\frac{1}{n} \\quad (\\text{واگرا با مقایسه})',
            },
            {
              label: 'بررسی سر راست بازه (x = 4)',
              text: 'با جایگذاری $x = 4$، سری متناوب $\\sum_{n=2}^\\infty \\frac{(-1)^n}{\\ln n}$ حاصل می‌شود که چون $b_n = \\frac{1}{\\ln n}$ نزولی و حدش صفر است، طبق لایب‌نیتس همگراست.',
              latex: 'x = 4: \\quad \\sum_{n=2}^\\infty \\frac{(-1)^n}{\\ln n} \\quad (\\text{همگرا با آزمون لایب‌نیتس})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'سر چپ واگرا و سر راست همگراست.',
              latex: 'R = 4, \\qquad I = (-4, 4]',
            },
          ],
          answerLatex: 'R = 4, \\quad I = (-4, 4]',
        },
        {
          id: 'ch6-pr10',
          number: '۱۰',
          difficulty: 'امتحانی',
          question: 'بازه و شعاع همگرایی $\\sum_{n=2}^\\infty\\frac{(x-4)^n}{n\\ln^2 n}$ را بیابید.',
          hint: '$|x-4|<1 \\Rightarrow 3<x<5$؛ در هر دو مرز با آزمون انتگرال $\\int\\frac{dx}{x\\ln^2 x} < \\infty$ همگراست!',
          steps: [
            {
              label: 'شعاع همگرایی و بازه باز با آزمون نسبت',
              text: 'آزمون نسبت را اجرا کرده و بازه باز همگرایی را تعیین می‌کنیم.',
              latex: 'L = \\lim_{n\\to\\infty} \\frac{n\\ln^2 n}{(n+1)\\ln^2(n+1)}|x-4| = |x-4| < 1 \\implies 3 < x < 5, \\; R = 1',
            },
            {
              label: 'بررسی سر راست بازه (x = 5)',
              text: 'سری جمله‌مثبت در $x = 5$ یعنی $\\sum_{n=2}^\\infty \\frac{1}{n\\ln^2 n}$ را با آزمون انتگرال و تغییر متغیر $u=\\ln x$ می‌سنجیم؛ چون حاصل متناهی است، همگراست.',
              latex: 'x = 5: \\quad \\int_2^\\infty \\frac{dx}{x\\ln^2 x} = \\int_{\\ln 2}^\\infty \\frac{du}{u^2} = \\left[-\\frac{1}{u}\\right]_{\\ln 2}^\\infty = \\frac{1}{\\ln 2} < \\infty \\quad (\\text{همگرا})',
            },
            {
              label: 'بررسی سر چپ بازه (x = 3)',
              text: 'در $x = 3$ سری متناوب $\\sum_{n=2}^\\infty \\frac{(-1)^n}{n\\ln^2 n}$ حاصل می‌شود؛ چون سری قدر مطلق آن (مرحله قبل) همگراست، در این نقطه نیز همگرای مطلق است.',
              latex: 'x = 3: \\quad \\sum_{n=2}^\\infty \\frac{(-1)^n}{n\\ln^2 n}, \\quad \\sum_{n=2}^\\infty \\frac{1}{n\\ln^2 n} < \\infty \\quad (\\text{همگرای مطلق})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'هر دو سر بازه همگرا هستند؛ بنابراین بازه همگرایی بسته است.',
              latex: 'R = 1, \\qquad I = [3, 5]',
            },
          ],
          answerLatex: 'R = 1, \\quad I = [3, 5]',
        },
        {
          id: 'ch6-pr11',
          number: '۱۱',
          difficulty: 'پایه',
          question: 'بازه و شعاع همگرایی $\\sum_{n=1}^\\infty\\frac{(-1)^n 2^{2n} x^{2n}}{2^n}$ را بیابید.',
          hint: 'ساده‌سازی: $\\sum(-1)^n (2x^2)^n$ (سری هندسی با قدر نسبت $-2x^2$).',
          steps: [
            {
              label: 'ساده‌سازی و یافتن شعاع همگرایی (سری هندسی)',
              text: 'با ساده‌سازی $\\frac{2^{2n}}{2^n} = 2^n$، سری به یک سری هندسی با قدر نسبت $r = -2x^2$ تبدیل می‌شود که برای $|r| < 1$ همگراست.',
              latex: '\\sum_{n=1}^\\infty (-1)^n 2^n x^{2n} = \\sum_{n=1}^\\infty (-2x^2)^n, \\quad |-2x^2| < 1 \\implies |x| < \\frac{1}{\\sqrt{2}}, \\; R = \\frac{1}{\\sqrt{2}}',
            },
            {
              label: 'بررسی سر چپ بازه (x = -1/√2)',
              text: 'با جایگذاری $x = -\\frac{1}{\\sqrt{2}}$ داریم $2x^2 = 1$ و سری $\\sum_{n=1}^\\infty (-1)^n$ به دست می‌آید که به دلیل نقض شرط لازم واگراست.',
              latex: 'x = -\\frac{1}{\\sqrt{2}}: \\quad \\sum_{n=1}^\\infty (-1)^n, \\quad \\lim_{n\\to\\infty}|a_n| = 1 \\ne 0 \\quad (\\text{واگرا})',
            },
            {
              label: 'بررسی سر راست بازه (x = 1/√2)',
              text: 'با جایگذاری $x = \\frac{1}{\\sqrt{2}}$ نیز $2x^2 = 1$ شده و همان سری نوسانی $\\sum_{n=1}^\\infty (-1)^n$ حاصل می‌شود که واگراست.',
              latex: 'x = \\frac{1}{\\sqrt{2}}: \\quad \\sum_{n=1}^\\infty (-1)^n, \\quad \\lim_{n\\to\\infty}|a_n| = 1 \\ne 0 \\quad (\\text{واگرا})',
            },
            {
              label: 'نوشتن بازه و شعاع نهایی',
              text: 'هر دو سر بازه واگرا هستند و بازه همگرایی باز است.',
              latex: 'R = \\frac{1}{\\sqrt{2}}, \\qquad I = \\left(-\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)',
            },
          ],
          answerLatex: 'R = \\frac{1}{\\sqrt{2}}, \\quad I = \\left(-\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)',
        },
      ],
    },
  ],
};
