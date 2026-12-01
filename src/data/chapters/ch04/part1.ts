import type { LessonStep } from '../../../types';

/**
 * فصل چهارم (انتگرال) — بخش اول:
 * گام ۱: تعریف و ۷ قانون پایه (مثال ۱-۱ تا ۱-۱۰ + تمرین ۱-۱ تا ۱-۱۰)
 * گام ۲: تکنیک ۱ — تغییر متغیر و ترکیبی (مثال ۲-۱ تا ۲-۱۰، مثال ۳-۱ تا ۳-۹ + تمرین ۲-۱ تا ۲-۲۰)
 * گام ۳: تکنیک ۲ — انتگرال‌های رادیکالی (مثال ۴-۱ تا ۴-۱۰)
 */
export const ch04Part1Steps: LessonStep[] = [
  {
    id: 'ch4-s1',
    title: 'تعریف انتگرال نامعین و ۷ قانون پایه (همراه با ساده‌سازی)',
    tag: '۷ قانون پایه',
    intuition:
      'انتگرال نامعین دقیقاً عمل معکوس مشتق (پادمشتق) است. قانون طلایی جزوه را همیشه پیش از شروع یادتان باشد: **همواره ساده‌سازی جبری یا مثلثاتی بر انتگرال‌گیری اولویت دارد** — بسیاری از انتگرال‌های ظاهراً سخت با یک ضرب یا اتحاد ساده به ۷ قانون پایه برمی‌گردند.',
    formulas: [
      {
        title: '۷ قانون پایه انتگرال‌گیری',
        latex: '\\int x^n dx = \\frac{x^{n+1}}{n+1}+C\\;(n\\ne -1), \\quad \\int e^x dx = e^x+C, \\quad \\int\\frac{dx}{x}=\\ln|x|+C',
        plainExplain: 'به علاوه انتگرال‌های مثلثاتی پایه ($\\sin, \\cos, \\tan, \\cot, \\sec^2, \\csc^2, \\sec\\tan, \\sec, \\csc$) و دو فرمول کسری $\\frac{1}{x^2+a^2}$ و $\\frac{1}{x^2-a^2}$.',
      },
      {
        title: 'قانون ۷ (تانژانت معکوس و لگاریتم کسری)',
        latex: '\\int\\frac{dx}{x^2+a^2} = \\frac{1}{a}\\tan^{-1}\\left(\\frac{x}{a}\\right)+C, \\qquad \\int\\frac{dx}{x^2-a^2} = \\frac{1}{2a}\\ln\\left|\\frac{x-a}{x+a}\\right|+C',
        plainExplain: 'در هر دو فرمول، اگر به جای $x$ عبارت $x+b$ باشد، جواب دقیقاً به همان شکل با جابه‌جایی به دست می‌آید.',
      },
    ],
    checkpoint: {
      id: 'ch4-cp1',
      prompt: 'حاصل $\\int \\frac{dx}{x^2 + 9}$ کدام است؟',
      options: [
        '$\\frac{1}{3}\\tan^{-1}(\\frac{x}{3}) + C$',
        '$\\tan^{-1}(\\frac{x}{3}) + C$',
        '$\\frac{1}{9}\\tan^{-1}(\\frac{x}{9}) + C$',
        '$\\ln(x^2+9) + C$',
      ],
      correctIndex: 0,
      feedback: 'طبق قانون ۷ با $a=3$ داریم $\\frac{1}{3}\\tan^{-1}(\\frac{x}{3}) + C$.',
    },
    examples: [
      {
        id: 'ch4-ex1-1',
        number: '۱-۱',
        question: 'حاصل $\\int\\left(1 + 2x - \\sqrt{x} + \\frac{4}{x} - e^x\\right)dx$ را بیابید.',
        hint: 'تک‌تک جملات را با قوانین ۱، ۲ و ۳ انتگرال بگیرید.',
        steps: [
          {
            label: 'بازنویسی توان‌ها و تفکیک انتگرال',
            text: 'رادیکال را به شکل توان کسری $\\sqrt{x} = x^{1/2}$ می‌نویسیم و انتگرال مجموع را به مجموع انتگرال‌ها می‌شکنیم:',
            latex: '\\int 1\\,dx + 2\\int x\\,dx - \\int x^{1/2}\\,dx + 4\\int\\frac{1}{x}\\,dx - \\int e^x\\,dx',
          },
          {
            label: 'اعمال قوانین پایه روی هر جمله',
            text: 'برای سه جمله اول قانون توان، برای جمله چهارم قانون لگاریتم و برای جمله پنجم قانون نمایی را به کار می‌بریم:',
            latex: 'x + 2\\cdot\\frac{x^2}{2} - \\frac{x^{3/2}}{3/2} + 4\\ln|x| - e^x + C',
          },
          {
            label: 'ساده‌سازی ضرایب نهایی',
            text: 'کسرها و ضرایب عددی را ساده می‌کنیم تا پاسخ نهایی به دست آید:',
            latex: 'x + x^2 - \\frac{2}{3}x^{3/2} + 4\\ln|x| - e^x + C',
          },
        ],
        answerLatex: 'x + x^2 - \\frac{2}{3}x^{3/2} + 4\\ln|x| - e^x + C',
      },
      {
        id: 'ch4-ex1-2',
        number: '۱-۲',
        question: 'حاصل $\\int\\left(\\sin x - 2\\cos x + \\frac{3}{x^2+4}\\right)dx$ را بیابید.',
        hint: 'جمله سوم قانون ۷ با $a=2$ است.',
        steps: [
          {
            label: 'تفکیک جملات و شناسایی فرم استاندارد',
            text: 'ضرایب ثابت را بیرون می‌آوریم و در جمله سوم $4 = 2^2$ را برای اعمال قانون ۷ مشخص می‌کنیم:',
            latex: '\\int \\sin x\\,dx - 2\\int \\cos x\\,dx + 3\\int\\frac{dx}{x^2+2^2}',
          },
          {
            label: 'اعمال قوانین مثلثاتی و قانون ۷',
            text: 'انتگرال $\\sin x$ برابر $-\\cos x$، انتگرال $\\cos x$ برابر $\\sin x$ و انتگرال کسر با $a=2$ برابر $\\frac{1}{2}\\tan^{-1}(\\frac{x}{2})$ است:',
            latex: '-\\cos x - 2(\\sin x) + 3\\cdot\\frac{1}{2}\\tan^{-1}\\left(\\frac{x}{2}\\right) + C',
          },
          {
            label: 'ساده‌سازی پاسخ نهایی',
            text: 'ضریب جمله سوم را مرتب می‌کنیم:',
            latex: '-\\cos x - 2\\sin x + \\frac{3}{2}\\tan^{-1}\\left(\\frac{x}{2}\\right) + C',
          },
        ],
        answerLatex: '-\\cos x - 2\\sin x + \\frac{3}{2}\\tan^{-1}\\left(\\frac{x}{2}\\right) + C',
      },
      {
        id: 'ch4-ex1-3',
        number: '۱-۳',
        question: 'حاصل $\\int(3x^2 - \\sqrt{5x} + 2)\\,dx$ را بیابید.',
        hint: '$\\sqrt{5x} = \\sqrt{5}\\,x^{1/2}$.',
        steps: [
          {
            label: 'تفکیک ضریب رادیکالی و بازنویسی توان',
            text: 'عبارت $\\sqrt{5x}$ را به صورت $\\sqrt{5}\\,x^{1/2}$ می‌نویسیم و انتگرال را روی جملات تفکیک می‌کنیم:',
            latex: '3\\int x^2\\,dx - \\sqrt{5}\\int x^{1/2}\\,dx + 2\\int dx',
          },
          {
            label: 'اعمال قانون توان برای هر جمله',
            text: 'توان هر جمله را یک واحد اضافه کرده و بر توان جدید تقسیم می‌کنیم:',
            latex: '3\\cdot\\frac{x^3}{3} - \\sqrt{5}\\cdot\\frac{x^{3/2}}{3/2} + 2x + C',
          },
          {
            label: 'ساده‌سازی و بازگشت به فرم رادیکالی',
            text: 'ضرایب را ساده کرده و $x^{3/2} = x\\sqrt{x}$ را با $\\sqrt{5}$ ترکیب می‌کنیم:',
            latex: 'x^3 - \\frac{2\\sqrt{5}}{3}x^{3/2} + 2x + C = x^3 - \\frac{2}{3}x\\sqrt{5x} + 2x + C',
          },
        ],
        answerLatex: 'x^3 - \\frac{2}{3}x\\sqrt{5x} + 2x + C',
      },
      {
        id: 'ch4-ex1-4',
        number: '۱-۴',
        question: 'حاصل $\\int\\left(\\frac{1}{2x} - \\frac{2}{x^2} + \\frac{3}{\\sqrt{x}}\\right)dx$ را بیابید.',
        hint: 'جملات را به صورت $\\frac{1}{2}x^{-1} - 2x^{-2} + 3x^{-1/2}$ بنویسید.',
        steps: [
          {
            label: 'تبدیل کسرها به توان‌های منفی و کسری',
            text: 'پیش از انتگرال‌گیری، مخرج‌ها را به صورت توان منفی می‌نویسیم و ضرایب ثابت را جدا می‌کنیم:',
            latex: '\\frac{1}{2}\\int\\frac{dx}{x} - 2\\int x^{-2}\\,dx + 3\\int x^{-1/2}\\,dx',
          },
          {
            label: 'اعمال قوانین لگاریتم و توان',
            text: 'برای جمله اول قانون لگاریتم و برای دو جمله دیگر قانون توان را اجرا می‌کنیم:',
            latex: '\\frac{1}{2}\\ln|x| - 2\\cdot\\frac{x^{-1}}{-1} + 3\\cdot\\frac{x^{1/2}}{1/2} + C',
          },
          {
            label: 'ساده‌سازی علامت‌ها و ضرایب',
            text: 'منفی در منفی مثبت می‌شود و تقسیم بر $\\frac{1}{2}$ معادل ضرب در ۲ است:',
            latex: '\\frac{1}{2}\\ln|x| + \\frac{2}{x} + 6\\sqrt{x} + C',
          },
        ],
        answerLatex: '\\frac{1}{2}\\ln|x| + \\frac{2}{x} + 6\\sqrt{x} + C',
      },
      {
        id: 'ch4-ex1-5',
        number: '۱-۵',
        question: 'حاصل $\\int\\left(2e^x + \\frac{6}{x} + \\ln 2\\right)dx$ را بیابید.',
        hint: '$\\ln 2$ یک عدد ثابت است؛ پس انتگرال آن $(\\ln 2)x$ می‌شود.',
        steps: [
          {
            label: 'تفکیک جملات و تشخیص عدد ثابت',
            text: 'توجه کنید که $\\ln 2$ متغیر $x$ ندارد و صرفاً یک عدد ثابت است؛ پس آن را از انتگرال بیرون می‌آوریم:',
            latex: '2\\int e^x\\,dx + 6\\int\\frac{dx}{x} + (\\ln 2)\\int dx',
          },
          {
            label: 'اعمال قوانین نمایی، لگاریتم و ثابت',
            text: 'هر سه انتگرال مستقیماً با قوانین پایه محاسبه می‌شوند:',
            latex: '2e^x + 6\\ln|x| + (\\ln 2)\\cdot x + C',
          },
          {
            label: 'مرتب‌سازی پاسخ نهایی',
            text: 'برای جلوگیری از اشتباه خواندن $\\ln(2x)$، عبارت $\\ln 2$ را داخل پرانتز نگه می‌داریم:',
            latex: '2e^x + 6\\ln|x| + (\\ln 2)x + C',
          },
        ],
        answerLatex: '2e^x + 6\\ln|x| + (\\ln 2)x + C',
      },
      {
        id: 'ch4-ex1-6',
        number: '۱-۶',
        question: 'حاصل $\\int\\frac{x^2+3x-2}{\\sqrt{x}}\\,dx$ را بیابید.',
        hint: 'تک‌تک جملات صورت را بر $x^{1/2}$ تقسیم کنید.',
        steps: [
          {
            label: 'تفکیک کسر و تبدیل به توان کسری',
            text: 'ابتدا ساده‌سازی جبری انجام می‌دهیم و هر جمله صورت را بر $\\sqrt{x} = x^{1/2}$ تقسیم می‌کنیم:',
            latex: '\\int\\left(\\frac{x^2}{x^{1/2}} + \\frac{3x}{x^{1/2}} - \\frac{2}{x^{1/2}}\\right)dx = \\int\\left(x^{3/2} + 3x^{1/2} - 2x^{-1/2}\\right)dx',
          },
          {
            label: 'اعمال قانون توان روی هر جمله',
            text: 'توان‌ها به ترتیب به $\\frac{5}{2}$، $\\frac{3}{2}$ و $\\frac{1}{2}$ تبدیل می‌شوند:',
            latex: '\\frac{x^{5/2}}{5/2} + 3\\cdot\\frac{x^{3/2}}{3/2} - 2\\cdot\\frac{x^{1/2}}{1/2} + C',
          },
          {
            label: 'ساده‌سازی ضرایب و بازنویسی رادیکالی',
            text: 'کسرها را ساده می‌کنیم و توان‌های کسری را به شکل رادیکالی می‌نویسیم:',
            latex: '\\frac{2}{5}x^{5/2} + 2x^{3/2} - 4x^{1/2} + C = \\frac{2}{5}x^2\\sqrt{x} + 2x\\sqrt{x} - 4\\sqrt{x} + C',
          },
        ],
        answerLatex: '\\frac{2}{5}x^2\\sqrt{x} + 2x\\sqrt{x} - 4\\sqrt{x} + C',
      },
      {
        id: 'ch4-ex1-7',
        number: '۱-۷',
        question: 'حاصل $\\int(x^3 - 2x^2)\\left(\\frac{1}{x} - 5\\right)dx$ را بیابید.',
        hint: 'ابتدا دو پرانتز را در هم ضرب کنید.',
        steps: [
          {
            label: 'ضرب دو پرانتز و ساده‌سازی جبری',
            text: 'چون انتگرال حاصل‌ضرب برابر حاصل‌ضرب انتگرال‌ها نیست، ابتدا دو پرانتز را در هم ضرب می‌کنیم:',
            latex: '(x^3 - 2x^2)\\left(\\frac{1}{x} - 5\\right) = x^2 - 5x^3 - 2x + 10x^2 = -5x^3 + 11x^2 - 2x',
          },
          {
            label: 'انتگرال‌گیری از چندجمله‌ای حاصل',
            text: 'اکنون قانون توان را روی هر سه جمله اعمال می‌کنیم:',
            latex: '\\int(-5x^3 + 11x^2 - 2x)\\,dx = -5\\cdot\\frac{x^4}{4} + 11\\cdot\\frac{x^3}{3} - 2\\cdot\\frac{x^2}{2} + C',
          },
          {
            label: 'ساده‌سازی ضرایب نهایی',
            text: 'ضریب جمله آخر را ساده می‌کنیم تا پاسخ نهایی به دست آید:',
            latex: '-\\frac{5}{4}x^4 + \\frac{11}{3}x^3 - x^2 + C',
          },
        ],
        answerLatex: '-\\frac{5}{4}x^4 + \\frac{11}{3}x^3 - x^2 + C',
      },
      {
        id: 'ch4-ex1-8',
        number: '۱-۸',
        question: 'حاصل $\\int\\frac{\\cos 2x}{\\cos x - \\sin x}\\,dx$ را بیابید.',
        hint: 'از اتحاد $\\cos 2x = \\cos^2 x - \\sin^2 x$ و اتحاد مزدوج استفاده کنید.',
        steps: [
          {
            label: 'باز کردن صورت با اتحاد دو برابر کمان',
            text: 'صورت را با اتحاد $\\cos 2x = \\cos^2 x - \\sin^2 x$ می‌نویسیم و سپس با اتحاد مزدوج تجزیه می‌کنیم:',
            latex: '\\frac{\\cos 2x}{\\cos x - \\sin x} = \\frac{\\cos^2 x - \\sin^2 x}{\\cos x - \\sin x} = \\frac{(\\cos x - \\sin x)(\\cos x + \\sin x)}{\\cos x - \\sin x}',
          },
          {
            label: 'حذف عامل مشترک صورت و مخرج',
            text: 'عبارت $\\cos x - \\sin x$ از صورت و مخرج ساده می‌شود و انتگرال به شکل پایه درمی‌آید:',
            latex: '\\int(\\cos x + \\sin x)\\,dx',
          },
          {
            label: 'انتگرال‌گیری نهایی',
            text: 'انتگرال $\\cos x$ برابر $\\sin x$ و انتگرال $\\sin x$ برابر $-\\cos x$ است:',
            latex: '\\sin x - \\cos x + C',
          },
        ],
        answerLatex: '\\sin x - \\cos x + C',
      },
      {
        id: 'ch4-ex1-9',
        number: '۱-۹',
        question: 'حاصل $\\int(\\sin x + \\cos x)^2\\,dx$ را بیابید.',
        hint: 'مربع را باز کنید تا $1 + \\sin 2x$ ظاهر شود.',
        steps: [
          {
            label: 'بسط اتحاد مربع دوجمله‌ای',
            text: 'ابتدا توان ۲ را باز می‌کنیم تا جملات مثلثاتی آشکار شوند:',
            latex: '(\\sin x + \\cos x)^2 = \\sin^2 x + \\cos^2 x + 2\\sin x\\cos x',
          },
          {
            label: 'ساده‌سازی با اتحادهای مثلثاتی',
            text: 'از دو اتحاد $\\sin^2 x + \\cos^2 x = 1$ و $2\\sin x\\cos x = \\sin 2x$ استفاده می‌کنیم:',
            latex: '\\int(1 + \\sin 2x)\\,dx',
          },
          {
            label: 'انتگرال‌گیری نهایی',
            text: 'انتگرال $1$ برابر $x$ و انتگرال $\\sin 2x$ برابر $-\\frac{1}{2}\\cos 2x$ است:',
            latex: 'x - \\frac{1}{2}\\cos 2x + C',
          },
        ],
        answerLatex: 'x - \\frac{1}{2}\\cos 2x + C',
      },
      {
        id: 'ch4-ex1-10',
        number: '۱-۱۰',
        question: 'حاصل $\\int 2\\sin^2 x\\,dx$ را بیابید.',
        hint: 'از اتحاد $2\\sin^2 x = 1 - \\cos 2x$ استفاده کنید.',
        steps: [
          {
            label: 'کاهش توان با اتحاد مثلثاتی',
            text: 'توان ۲ سینوس را با اتحاد کاهش توان $2\\sin^2 x = 1 - \\cos 2x$ به توان ۱ تبدیل می‌کنیم:',
            latex: '\\int 2\\sin^2 x\\,dx = \\int(1 - \\cos 2x)\\,dx',
          },
          {
            label: 'تفکیک و انتگرال‌گیری از هر جمله',
            text: 'انتگرال $\\cos 2x$ به خاطر ضریب ۲ در زاویه برابر $\\frac{1}{2}\\sin 2x$ می‌شود:',
            latex: '\\int 1\\,dx - \\int \\cos 2x\\,dx = x - \\frac{1}{2}\\sin 2x + C',
          },
          {
            label: 'نوشتن پاسخ نهایی',
            text: 'عبارت ساده است و پاسخ نهایی به شکل زیر ثبت می‌شود:',
            latex: 'x - \\frac{1}{2}\\sin 2x + C',
          },
        ],
        answerLatex: 'x - \\frac{1}{2}\\sin 2x + C',
      },
    ],
    exercises: [
      {
        id: 'ch4-pr1-1',
        number: '۱-۱',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\left(x^5 + x^{3/4} + \\frac{1}{x^2}\\right)dx$ را بیابید.',
        hint: 'قانون توان روی هر سه جمله.',
        steps: [
          {
            label: 'بازنویسی توان منفی و تفکیک انتگرال',
            text: 'جمله $\\frac{1}{x^2}$ را به صورت $x^{-2}$ می‌نویسیم تا قانون توان روی هر سه جمله قابل اجرا باشد:',
            latex: '\\int x^5\\,dx + \\int x^{3/4}\\,dx + \\int x^{-2}\\,dx',
          },
          {
            label: 'اعمال قانون توان',
            text: 'به توان هر جمله یک واحد اضافه می‌کنیم ($5+1=6$، $\\frac{3}{4}+1=\\frac{7}{4}$ و $-2+1=-1$):',
            latex: '\\frac{x^6}{6} + \\frac{x^{7/4}}{7/4} + \\frac{x^{-1}}{-1} + C',
          },
          {
            label: 'ساده‌سازی کسرها و توان منفی',
            text: 'تقسیم بر $\\frac{7}{4}$ را به ضرب در $\\frac{4}{7}$ و $x^{-1}$ را به $\\frac{1}{x}$ تبدیل می‌کنیم:',
            latex: '\\frac{1}{6}x^6 + \\frac{4}{7}x^{7/4} - \\frac{1}{x} + C',
          },
        ],
        answerLatex: '\\frac{1}{6}x^6 + \\frac{4}{7}x^{7/4} - \\frac{1}{x} + C',
      },
      {
        id: 'ch4-pr1-2',
        number: '۱-۲',
        difficulty: 'پایه',
        question: 'حاصل $\\int x(2x+1)^2\\,dx$ را بیابید.',
        hint: 'پرانتز را باز کرده در $x$ ضرب کنید.',
        steps: [
          {
            label: 'بسط مربع و ضرب در x',
            text: 'ابتدا اتحاد $(2x+1)^2 = 4x^2 + 4x + 1$ را باز کرده و سپس در $x$ ضرب می‌کنیم:',
            latex: 'x(4x^2 + 4x + 1) = 4x^3 + 4x^2 + x',
          },
          {
            label: 'اعمال قانون توان روی چندجمله‌ای',
            text: 'انتگرال هر جمله را جداگانه محاسبه می‌کنیم:',
            latex: '\\int(4x^3 + 4x^2 + x)\\,dx = 4\\cdot\\frac{x^4}{4} + 4\\cdot\\frac{x^3}{3} + \\frac{x^2}{2} + C',
          },
          {
            label: 'ساده‌سازی ضرایب نهایی',
            text: 'عدد ۴ در صورت و مخرج جمله اول ساده می‌شود:',
            latex: 'x^4 + \\frac{4}{3}x^3 + \\frac{1}{2}x^2 + C',
          },
        ],
        answerLatex: 'x^4 + \\frac{4}{3}x^3 + \\frac{1}{2}x^2 + C',
      },
      {
        id: 'ch4-pr1-3',
        number: '۱-۳',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\sqrt{x}(x^2 - 1)\\,dx$ را بیابید.',
        hint: 'تبدیل به $x^{5/2} - x^{1/2}$.',
        steps: [
          {
            label: 'تبدیل رادیکال به توان و ضرب در پرانتز',
            text: '$\\sqrt{x} = x^{1/2}$ را در هر دو جمله داخل پرانتز ضرب می‌کنیم:',
            latex: 'x^{1/2}(x^2 - 1) = x^{1/2 + 2} - x^{1/2} = x^{5/2} - x^{1/2}',
          },
          {
            label: 'اعمال قانون توان',
            text: 'توان‌ها به $\\frac{5}{2}+1 = \\frac{7}{2}$ و $\\frac{1}{2}+1 = \\frac{3}{2}$ افزایش می‌یابند:',
            latex: '\\int(x^{5/2} - x^{1/2})\\,dx = \\frac{x^{7/2}}{7/2} - \\frac{x^{3/2}}{3/2} + C',
          },
          {
            label: 'ساده‌سازی ضرایب کسری',
            text: 'مخرج‌های کسری را معکوس کرده در صورت ضرب می‌کنیم:',
            latex: '\\frac{2}{7}x^{7/2} - \\frac{2}{3}x^{3/2} + C',
          },
        ],
        answerLatex: '\\frac{2}{7}x^{7/2} - \\frac{2}{3}x^{3/2} + C',
      },
      {
        id: 'ch4-pr1-4',
        number: '۱-۴',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\left(3\\sqrt{x} - \\frac{2}{x^3} + \\frac{1}{x}\\right)dx$ را بیابید.',
        hint: '$-2x^{-3}$ انتگرالش $+x^{-2}$ است.',
        steps: [
          {
            label: 'بازنویسی توان‌ها و تفکیک جملات',
            text: 'جملات اول و دوم را به صورت توان کسری و منفی می‌نویسیم:',
            latex: '3\\int x^{1/2}\\,dx - 2\\int x^{-3}\\,dx + \\int\\frac{dx}{x}',
          },
          {
            label: 'اعمال قوانین توان و لگاریتم',
            text: 'برای دو جمله اول قانون توان و برای جمله سوم قانون لگاریتم را اعمال می‌کنیم:',
            latex: '3\\cdot\\frac{x^{3/2}}{3/2} - 2\\cdot\\frac{x^{-2}}{-2} + \\ln|x| + C',
          },
          {
            label: 'ساده‌سازی نهایی',
            text: 'ضرایب را ساده کرده و $x^{-2}$ را به صورت $\\frac{1}{x^2}$ می‌نویسیم:',
            latex: '2x^{3/2} + \\frac{1}{x^2} + \\ln|x| + C',
          },
        ],
        answerLatex: '2x^{3/2} + \\frac{1}{x^2} + \\ln|x| + C',
      },
      {
        id: 'ch4-pr1-5',
        number: '۱-۵',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\left(\\frac{e^x}{2} + x\\sqrt{x}\\right)dx$ را بیابید.',
        hint: '$x\\sqrt{x} = x^{3/2}$.',
        steps: [
          {
            label: 'ساده‌سازی توان جمله دوم و تفکیک انتگرال',
            text: 'چون $x\\sqrt{x} = x^1\\cdot x^{1/2} = x^{3/2}$ است، انتگرال را به دو بخش جداگانه می‌شکنیم:',
            latex: '\\frac{1}{2}\\int e^x\\,dx + \\int x^{3/2}\\,dx',
          },
          {
            label: 'اعمال قوانین نمایی و توان',
            text: 'انتگرال $e^x$ خود $e^x$ است و توان جمله دوم به $\\frac{3}{2}+1 = \\frac{5}{2}$ می‌رسد:',
            latex: '\\frac{1}{2}e^x + \\frac{x^{5/2}}{5/2} + C',
          },
          {
            label: 'ساده‌سازی ضریب کسری',
            text: 'تقسیم بر $\\frac{5}{2}$ را به ضرب در $\\frac{2}{5}$ تبدیل می‌کنیم:',
            latex: '\\frac{1}{2}e^x + \\frac{2}{5}x^{5/2} + C',
          },
        ],
        answerLatex: '\\frac{1}{2}e^x + \\frac{2}{5}x^{5/2} + C',
      },
      {
        id: 'ch4-pr1-6',
        number: '۱-۶',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\left(\\sqrt{x^3} - \\frac{1}{2\\sqrt{x}} + \\sqrt{2}\\right)dx$ را بیابید.',
        hint: '$\\sqrt{x^3}=x^{3/2}$ و انتگرال $\\frac{1}{2\\sqrt{x}}$ دقیقاً $\\sqrt{x}$ است.',
        steps: [
          {
            label: 'تبدیل رادیکال‌ها به توان کسری',
            text: 'داریم $\\sqrt{x^3} = x^{3/2}$ و $\\frac{1}{2\\sqrt{x}} = \\frac{1}{2}x^{-1/2}$ و جمله سوم عدد ثابت $\\sqrt{2}$ است:',
            latex: '\\int x^{3/2}\\,dx - \\frac{1}{2}\\int x^{-1/2}\\,dx + \\sqrt{2}\\int dx',
          },
          {
            label: 'اعمال قانون توان روی هر جمله',
            text: 'مشتق $\\sqrt{x}$ دقیقاً $\\frac{1}{2\\sqrt{x}}$ است؛ با قانون توان نیز همان نتیجه به دست می‌آید:',
            latex: '\\frac{x^{5/2}}{5/2} - \\frac{1}{2}\\cdot\\frac{x^{1/2}}{1/2} + \\sqrt{2}\\,x + C',
          },
          {
            label: 'ساده‌سازی نهایی',
            text: 'ضرایب کسری را ساده می‌کنیم:',
            latex: '\\frac{2}{5}x^{5/2} - \\sqrt{x} + \\sqrt{2}\\,x + C',
          },
        ],
        answerLatex: '\\frac{2}{5}x^{5/2} - \\sqrt{x} + \\sqrt{2}\\,x + C',
      },
      {
        id: 'ch4-pr1-7',
        number: '۱-۷',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\left(\\frac{1}{3x} - \\frac{3}{2x^2} + \\frac{\\sqrt{x}}{2}\\right)dx$ را بیابید.',
        hint: 'جملات را با توان منفی و کسری بنویسید.',
        steps: [
          {
            label: 'تفکیک ضرایب و بازنویسی توان‌ها',
            text: 'ضرایب عددی را بیرون آورده و جملات را به فرم استاندارد تبدیل می‌کنیم:',
            latex: '\\frac{1}{3}\\int\\frac{dx}{x} - \\frac{3}{2}\\int x^{-2}\\,dx + \\frac{1}{2}\\int x^{1/2}\\,dx',
          },
          {
            label: 'اعمال قوانین لگاریتم و توان',
            text: 'انتگرال هر جمله را جداگانه می‌گیریم:',
            latex: '\\frac{1}{3}\\ln|x| - \\frac{3}{2}\\cdot\\frac{x^{-1}}{-1} + \\frac{1}{2}\\cdot\\frac{x^{3/2}}{3/2} + C',
          },
          {
            label: 'ساده‌سازی ضرایب و علامت‌ها',
            text: 'علامت جمله دوم مثبت شده و عدد ۲ در جمله سوم ساده می‌شود:',
            latex: '\\frac{1}{3}\\ln|x| + \\frac{3}{2x} + \\frac{1}{3}x^{3/2} + C',
          },
        ],
        answerLatex: '\\frac{1}{3}\\ln|x| + \\frac{3}{2x} + \\frac{1}{3}x^{3/2} + C',
      },
      {
        id: 'ch4-pr1-8',
        number: '۱-۸',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\frac{x^2+2x+1}{x^2}\\,dx$ را بیابید.',
        hint: 'کسر را به $1 + \\frac{2}{x} + x^{-2}$ تفکیک کنید.',
        steps: [
          {
            label: 'تفکیک صورت بر مخرج تک‌جمله‌ای',
            text: 'هر جمله صورت را جداگانه بر $x^2$ تقسیم می‌کنیم:',
            latex: '\\int\\left(\\frac{x^2}{x^2} + \\frac{2x}{x^2} + \\frac{1}{x^2}\\right)dx = \\int\\left(1 + \\frac{2}{x} + x^{-2}\\right)dx',
          },
          {
            label: 'اعمال قوانین پایه',
            text: 'از هر سه جمله با قوانین ثابت، لگاریتم و توان انتگرال می‌گیریم:',
            latex: 'x + 2\\ln|x| + \\frac{x^{-1}}{-1} + C',
          },
          {
            label: 'ساده‌سازی جمله آخر',
            text: 'توان منفی را به صورت کسر می‌نویسیم:',
            latex: 'x + 2\\ln|x| - \\frac{1}{x} + C',
          },
        ],
        answerLatex: 'x + 2\\ln|x| - \\frac{1}{x} + C',
      },
      {
        id: 'ch4-pr1-9',
        number: '۱-۹',
        difficulty: 'پایه',
        question: 'حاصل $\\int x^3\\left(2x + \\frac{1}{x}\\right)dx$ را بیابید.',
        hint: 'ضرب کنید: $2x^4 + x^2$.',
        steps: [
          {
            label: 'ضرب و تبدیل به چندجمله‌ای',
            text: 'ابتدا $x^3$ را در هر دو جمله داخل پرانتز ضرب می‌کنیم:',
            latex: '\\int\\left(2x^4 + \\frac{x^3}{x}\\right)dx = \\int(2x^4 + x^2)\\,dx',
          },
          {
            label: 'اعمال قانون توان',
            text: 'انتگرال هر دو جمله را با قانون توان حساب می‌کنیم:',
            latex: '2\\cdot\\frac{x^5}{5} + \\frac{x^3}{3} + C',
          },
          {
            label: 'مرتب‌سازی پاسخ نهایی',
            text: 'ضرایب را به شکل استاندارد می‌نویسیم:',
            latex: '\\frac{2}{5}x^5 + \\frac{1}{3}x^3 + C',
          },
        ],
        answerLatex: '\\frac{2}{5}x^5 + \\frac{1}{3}x^3 + C',
      },
      {
        id: 'ch4-pr1-10',
        number: '۱-۱۰',
        difficulty: 'پایه',
        question: 'حاصل $\\int(x-1)^9\\,dx$ را بیابید.',
        hint: 'تغییر متغیر خطی $u=x-1$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر خطی',
            text: 'عبارت داخل پرانتز را $u$ می‌گیریم و دیفرانسیل آن را می‌نویسیم:',
            latex: 'u = x - 1 \\implies du = dx',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری بر حسب u',
            text: 'انتگرال به شکل ساده قانون توان تبدیل می‌شود:',
            latex: '\\int u^9\\,du = \\frac{u^{10}}{10} + C',
          },
          {
            label: 'بازگشت به متغیر اصلی x',
            text: 'مقدار $u = x - 1$ را جایگذاری می‌کنیم:',
            latex: '\\frac{1}{10}(x-1)^{10} + C',
          },
        ],
        answerLatex: '\\frac{1}{10}(x-1)^{10} + C',
      },
    ],
  },
  {
    id: 'ch4-s2',
    title: 'تکنیک ۱: تغییر متغیر و ترکیب تغییر متغیر با سایر روش‌ها',
    tag: 'تغییر متغیر',
    intuition:
      'هر وقت در انتگرال هم یک تابع $g(x)$ و هم مشتق آن $g\'(x)$ (تا یک ضریب ثابت) را دیدید، فوراً $u = g(x)$ بگیرید. در انتگرال‌های نپردار (شامل $e^x$) یا لگاریتمی هم اغلب گرفتن $u = e^x$ یا $u = \\ln x$ انتگرال را به یک کسر یا جزبه‌جز ساده تبدیل می‌کند.',
    formulas: [
      {
        title: 'قاعده تغییر متغیر',
        latex: '\\int f(g(x))\\,g\'(x)\\,dx = \\int f(u)\\,du \\qquad (u = g(x),\\; du = g\'(x)\\,dx)',
        plainExplain: 'در انتها حتماً $u$ را دوباره بر حسب $x$ جایگذاری کنید.',
      },
    ],
    examples: [
      {
        id: 'ch4-ex2-1',
        number: '۲-۱',
        question: 'حاصل $\\int(2x+6)^5\\,dx$ را بیابید.',
        hint: '$u=2x+6 \\Rightarrow du=2dx$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'پایه توان را برابر $u$ قرار می‌دهیم و $dx$ را بر حسب $du$ به دست می‌آوریم:',
            latex: 'u = 2x + 6 \\implies du = 2\\,dx \\implies dx = \\frac{du}{2}',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری بر حسب u',
            text: 'ضریب $\\frac{1}{2}$ را بیرون آورده و قانون توان را اجرا می‌کنیم:',
            latex: '\\int u^5\\cdot\\frac{du}{2} = \\frac{1}{2}\\int u^5\\,du = \\frac{1}{2}\\cdot\\frac{u^6}{6} + C = \\frac{1}{12}u^6 + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'به جای $u$ عبارت $2x+6$ را قرار می‌دهیم:',
            latex: '\\frac{1}{12}(2x+6)^6 + C',
          },
        ],
        answerLatex: '\\frac{1}{12}(2x+6)^6 + C',
      },
      {
        id: 'ch4-ex2-2',
        number: '۲-۲',
        question: 'حاصل $\\int[(x-1)^5 + 3(x-1)^2 + 5]\\,dx$ را بیابید.',
        hint: '$u=x-1 \\Rightarrow du=dx$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر خطی',
            text: 'عبارت مشترک $x-1$ را $u$ نام‌گذاری می‌کنیم:',
            latex: 'u = x - 1 \\implies du = dx',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری از چندجمله‌ای',
            text: 'انتگرال به یک چندجمله‌ای ساده بر حسب $u$ تبدیل می‌شود:',
            latex: '\\int(u^5 + 3u^2 + 5)\\,du = \\frac{u^6}{6} + 3\\cdot\\frac{u^3}{3} + 5u + C = \\frac{1}{6}u^6 + u^3 + 5u + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = x - 1$ را جایگذاری می‌کنیم:',
            latex: '\\frac{1}{6}(x-1)^6 + (x-1)^3 + 5(x-1) + C',
          },
        ],
        answerLatex: '\\frac{1}{6}(x-1)^6 + (x-1)^3 + 5(x-1) + C',
      },
      {
        id: 'ch4-ex2-3',
        number: '۲-۳',
        question: 'حاصل $\\int x e^{x^2}\\,dx$ را بیابید.',
        hint: '$u=x^2 \\Rightarrow du=2xdx$.',
        steps: [
          {
            label: 'انتخاب تغییر متغیر مناسب',
            text: 'توان تابع نمایی یعنی $x^2$ را $u$ می‌گیریم، چون مشتق آن ($2x$) با ضریب $x$ بیرون هم‌خوانی دارد:',
            latex: 'u = x^2 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{du}{2}',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری',
            text: 'عبارت $x\\,dx$ را با $\\frac{du}{2}$ جایگزین می‌کنیم:',
            latex: '\\int e^u\\cdot\\frac{du}{2} = \\frac{1}{2}\\int e^u\\,du = \\frac{1}{2}e^u + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'به جای $u$ مقدار $x^2$ را می‌گذاریم:',
            latex: '\\frac{1}{2}e^{x^2} + C',
          },
        ],
        answerLatex: '\\frac{1}{2}e^{x^2} + C',
      },
      {
        id: 'ch4-ex2-4',
        number: '۲-۴',
        question: 'حاصل $\\int x^5 e^{1-x^6}\\,dx$ را بیابید.',
        hint: '$u=1-x^6 \\Rightarrow du=-6x^5dx$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر از توان e',
            text: 'توان $1-x^6$ را $u$ می‌گیریم تا $x^5\\,dx$ بر حسب $du$ بیان شود:',
            latex: 'u = 1 - x^6 \\implies du = -6x^5\\,dx \\implies x^5\\,dx = -\\frac{du}{6}',
          },
          {
            label: 'جایگذاری و محاسبه انتگرال',
            text: 'ضریب $-\\frac{1}{6}$ را بیرون آورده و از $e^u$ انتگرال می‌گیریم:',
            latex: '-\\frac{1}{6}\\int e^u\\,du = -\\frac{1}{6}e^u + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = 1 - x^6$ را جایگذاری می‌کنیم:',
            latex: '-\\frac{1}{6}e^{1-x^6} + C',
          },
        ],
        answerLatex: '-\\frac{1}{6}e^{1-x^6} + C',
      },
      {
        id: 'ch4-ex2-5',
        number: '۲-۵',
        question: 'حاصل $\\int\\frac{2x^4}{x^5+1}\\,dx$ را بیابید.',
        hint: '$u=x^5+1 \\Rightarrow du=5x^4dx$.',
        steps: [
          {
            label: 'انتخاب مخرج به عنوان u',
            text: 'چون مشتق مخرج ($5x^4$) تا یک ضریب ثابت در صورت وجود دارد، مخرج را $u$ می‌گیریم:',
            latex: 'u = x^5 + 1 \\implies du = 5x^4\\,dx \\implies x^4\\,dx = \\frac{du}{5}',
          },
          {
            label: 'جایگذاری و اعمال قانون لگاریتم',
            text: 'ضریب ۲ و $\\frac{1}{5}$ را بیرون می‌آوریم و از $\\frac{1}{u}$ انتگرال می‌گیریم:',
            latex: '2\\int\\frac{1}{u}\\cdot\\frac{du}{5} = \\frac{2}{5}\\int\\frac{du}{u} = \\frac{2}{5}\\ln|u| + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'عبارت $u = x^5 + 1$ را جایگذاری می‌کنیم:',
            latex: '\\frac{2}{5}\\ln|x^5+1| + C',
          },
        ],
        answerLatex: '\\frac{2}{5}\\ln|x^5+1| + C',
      },
      {
        id: 'ch4-ex2-6',
        number: '۲-۶',
        question: 'حاصل $\\int\\frac{10x^3-5x}{\\sqrt{x^4-x^2+6}}\\,dx$ را بیابید.',
        hint: '$u=x^4-x^2+6 \\Rightarrow du=(4x^3-2x)dx$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر از زیر رادیکال',
            text: 'عبارت زیر رادیکال را $u$ می‌گیریم و ارتباط صورت را با $du$ مشخص می‌کنیم:',
            latex: 'u = x^4 - x^2 + 6 \\implies du = (4x^3 - 2x)\\,dx = 2(2x^3 - x)\\,dx',
          },
          {
            label: 'تطبیق صورت و جایگذاری',
            text: 'از صورت عدد ۵ را فاکتور می‌گیریم: $(10x^3-5x)\\,dx = 5(2x^3-x)\\,dx = \\frac{5}{2}du$. پس:',
            latex: '\\frac{5}{2}\\int\\frac{du}{\\sqrt{u}} = \\frac{5}{2}\\int u^{-1/2}\\,du = \\frac{5}{2}\\cdot\\frac{u^{1/2}}{1/2} + C = 5\\sqrt{u} + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'عبارت $u = x^4 - x^2 + 6$ را جایگذاری می‌کنیم:',
            latex: '5\\sqrt{x^4-x^2+6} + C',
          },
        ],
        answerLatex: '5\\sqrt{x^4-x^2+6} + C',
      },
      {
        id: 'ch4-ex2-7',
        number: '۲-۷',
        question: 'حاصل $\\int\\frac{1}{x\\ln x}\\,dx$ را بیابید.',
        hint: '$u=\\ln x \\Rightarrow du=\\frac{dx}{x}$.',
        steps: [
          {
            label: 'انتخاب u = ln x',
            text: 'مشتق $\\ln x$ برابر $\\frac{1}{x}$ است که دقیقاً در مخرج کنار $dx$ قرار دارد:',
            latex: 'u = \\ln x \\implies du = \\frac{dx}{x}',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری',
            text: 'انتگرال به شکل پایه لگاریتمی درمی‌آید:',
            latex: '\\int\\frac{1}{\\ln x}\\cdot\\frac{dx}{x} = \\int\\frac{du}{u} = \\ln|u| + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'به جای $u$ مقدار $\\ln x$ را قرار می‌دهیم:',
            latex: '\\ln|\\ln x| + C',
          },
        ],
        answerLatex: '\\ln|\\ln x| + C',
      },
      {
        id: 'ch4-ex2-8',
        number: '۲-۸',
        question: 'حاصل $\\int\\frac{\\ln(x^2)}{x}\\,dx$ را بیابید.',
        hint: '$\\ln(x^2) = 2\\ln x$ و $u=\\ln x$.',
        steps: [
          {
            label: 'ساده‌سازی لگاریتم و تعریف تغییر متغیر',
            text: 'ابتدا با خاصیت لگاریتم $\\ln(x^2) = 2\\ln x$ می‌نویسیم و سپس $u = \\ln x$ می‌گیریم:',
            latex: 'u = \\ln x \\implies du = \\frac{dx}{x}',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری',
            text: 'ضریب ۲ را بیرون آورده و از $u$ انتگرال می‌گیریم:',
            latex: '2\\int\\frac{\\ln x}{x}\\,dx = 2\\int u\\,du = 2\\cdot\\frac{u^2}{2} + C = u^2 + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'به جای $u$ مقدار $\\ln x$ را جایگذاری می‌کنیم:',
            latex: '(\\ln x)^2 + C',
          },
        ],
        answerLatex: '(\\ln x)^2 + C',
      },
      {
        id: 'ch4-ex2-9',
        number: '۲-۹',
        question: 'حاصل $\\int(x+1)(x-2)^9\\,dx$ را بیابید.',
        hint: '$u=x-2 \\Rightarrow x+1 = u+3$.',
        steps: [
          {
            label: 'تغییر متغیر روی پرانتز توان‌دار',
            text: 'برای اینکه مجبور به بسط توان ۹ نشویم، $u = x - 2$ می‌گیریم و $x+1$ را بر حسب $u$ می‌نویسیم:',
            latex: 'u = x - 2 \\implies du = dx, \\qquad x = u + 2 \\implies x + 1 = u + 3',
          },
          {
            label: 'جایگذاری، ضرب و انتگرال‌گیری',
            text: 'پرانتز $(u+3)$ را در $u^9$ ضرب کرده و با قانون توان انتگرال می‌گیریم:',
            latex: '\\int(u+3)u^9\\,du = \\int(u^{10} + 3u^9)\\,du = \\frac{u^{11}}{11} + \\frac{3u^{10}}{10} + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'به جای $u$ عبارت $x - 2$ را جایگذاری می‌کنیم:',
            latex: '\\frac{1}{11}(x-2)^{11} + \\frac{3}{10}(x-2)^{10} + C',
          },
        ],
        answerLatex: '\\frac{1}{11}(x-2)^{11} + \\frac{3}{10}(x-2)^{10} + C',
      },
      {
        id: 'ch4-ex2-10',
        number: '۲-۱۰',
        question: 'حاصل $\\int\\frac{\\sin\\sqrt{x}}{\\sqrt{x}}\\,dx$ را بیابید.',
        hint: '$u=\\sqrt{x} \\Rightarrow du=\\frac{dx}{2\\sqrt{x}}$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر از کمان سینوس',
            text: 'عبارت داخل سینوس یعنی $\\sqrt{x}$ را $u$ می‌گیریم:',
            latex: 'u = \\sqrt{x} \\implies du = \\frac{dx}{2\\sqrt{x}} \\implies \\frac{dx}{\\sqrt{x}} = 2\\,du',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری مثلثاتی',
            text: 'عبارت $\\frac{dx}{\\sqrt{x}}$ را با $2\\,du$ جایگزین می‌کنیم:',
            latex: '\\int\\sin u\\cdot(2\\,du) = 2\\int\\sin u\\,du = -2\\cos u + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'به جای $u$ مقدار $\\sqrt{x}$ را می‌گذاریم:',
            latex: '-2\\cos\\sqrt{x} + C',
          },
        ],
        answerLatex: '-2\\cos\\sqrt{x} + C',
      },
      {
        id: 'ch4-ex3-1',
        number: '۳-۱',
        question: 'حاصل $\\int\\frac{\\cos x}{\\sqrt{1+\\sin x}}\\,dx$ را بیابید.',
        hint: '$u = 1+\\sin x \\Rightarrow du = \\cos x\\,dx$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'عبارت زیر رادیکال را $u$ می‌گیریم، چون مشتق آن دقیقاً صورت کسر است:',
            latex: 'u = 1 + \\sin x \\implies du = \\cos x\\,dx',
          },
          {
            label: 'جایگذاری و اعمال قانون توان',
            text: 'کسر $\\frac{1}{\\sqrt{u}}$ را به شکل $u^{-1/2}$ نوشته و انتگرال می‌گیریم:',
            latex: '\\int\\frac{du}{\\sqrt{u}} = \\int u^{-1/2}\\,du = \\frac{u^{1/2}}{1/2} + C = 2\\sqrt{u} + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'عبارت $u = 1 + \\sin x$ را جایگذاری می‌کنیم:',
            latex: '2\\sqrt{1+\\sin x} + C',
          },
        ],
        answerLatex: '2\\sqrt{1+\\sin x} + C',
      },
      {
        id: 'ch4-ex3-2',
        number: '۳-۲',
        question: 'حاصل $\\int x^3\\cos(x^2)\\,dx$ را بیابید.',
        hint: '$u=x^2 \\Rightarrow du=2xdx$ و سپس جزبه‌جز روی $\\frac{1}{2}\\int u\\cos u\\,du$.',
        steps: [
          {
            label: 'تغییر متغیر اولیه',
            text: 'ابتدا $x^3 = x^2\\cdot x$ می‌نویسیم و $u = x^2$ قرار می‌دهیم:',
            latex: 'u = x^2 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{du}{2}',
          },
          {
            label: 'جایگذاری و تبدیل به انتگرال جزبه‌جز',
            text: 'با جایگذاری $x^2 = u$ و $x\\,dx = \\frac{du}{2}$ به یک انتگرال استاندارد جزبه‌جز می‌رسیم:',
            latex: '\\int x^2\\cos(x^2)\\cdot x\\,dx = \\frac{1}{2}\\int u\\cos u\\,du',
          },
          {
            label: 'اجرای انتگرال‌گیری جزبه‌جز',
            text: 'با انتخاب $w = u$ ($dw = du$) و $dv = \\cos u\\,du$ ($v = \\sin u$) داریم:',
            latex: '\\frac{1}{2}\\left(u\\sin u - \\int\\sin u\\,du\\right) = \\frac{1}{2}(u\\sin u + \\cos u) + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = x^2$ را جایگذاری کرده و $\\frac{1}{2}$ را پخش می‌کنیم:',
            latex: '\\frac{1}{2}x^2\\sin(x^2) + \\frac{1}{2}\\cos(x^2) + C',
          },
        ],
        answerLatex: '\\frac{1}{2}x^2\\sin(x^2) + \\frac{1}{2}\\cos(x^2) + C',
      },
      {
        id: 'ch4-ex3-3',
        number: '۳-۳',
        question: 'حاصل $\\int\\frac{\\sin^3 x}{\\sqrt{\\cos x}}\\,dx$ را بیابید.',
        hint: '$u=\\cos x$ و $\\sin^2 x = 1 - u^2$.',
        steps: [
          {
            label: 'جداسازی یک عامل sin x و تعریف تغییر متغیر',
            text: 'توان فرد $\\sin^3 x$ را به $\\sin^2 x\\cdot\\sin x = (1-\\cos^2 x)\\sin x$ می‌شکنیم و $u = \\cos x$ می‌گیریم:',
            latex: 'u = \\cos x \\implies du = -\\sin x\\,dx \\implies \\sin x\\,dx = -du',
          },
          {
            label: 'جایگذاری و تبدیل به توان‌های کسری',
            text: 'جملات صورت را بر $u^{1/2}$ تقسیم می‌کنیم:',
            latex: '\\int\\frac{1-u^2}{u^{1/2}}(-du) = \\int(u^{3/2} - u^{-1/2})\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به متغیر x',
            text: 'قانون توان را اجرا کرده و سپس $u = \\cos x$ را جایگذاری می‌کنیم:',
            latex: '\\frac{2}{5}u^{5/2} - 2u^{1/2} + C = \\frac{2}{5}\\cos^{5/2}x - 2\\sqrt{\\cos x} + C',
          },
        ],
        answerLatex: '\\frac{2}{5}\\cos^{5/2}x - 2\\sqrt{\\cos x} + C',
      },
      {
        id: 'ch4-ex3-4',
        number: '۳-۴',
        question: 'حاصل $\\int\\sin(\\ln x)\\,dx$ را بیابید.',
        hint: '$u=\\ln x \\Rightarrow x=e^u, dx=e^u du$ و سپس جزبه‌جز چرخه‌ای.',
        steps: [
          {
            label: 'تغییر متغیر لگاریتمی',
            text: 'عبارت داخل سینوس را $u$ می‌گیریم و $dx$ را بر حسب $u$ می‌نویسیم:',
            latex: 'u = \\ln x \\implies x = e^u \\implies dx = e^u\\,du',
          },
          {
            label: 'تبدیل به انتگرال چرخه‌ای و جزبه‌جز اول',
            text: 'نام انتگرال را $I = \\int e^u\\sin u\\,du$ می‌گذاریم و با $w = \\sin u, dv = e^u du$ جزبه‌جز اول را می‌زنیم:',
            latex: 'I = e^u\\sin u - \\int e^u\\cos u\\,du',
          },
          {
            label: 'جزبه‌جز دوم و حل معادله بر حسب I',
            text: 'بار دوم با $w = \\cos u, dv = e^u du$ به خود $I$ برمی‌گردیم:',
            latex: 'I = e^u\\sin u - \\left(e^u\\cos u + \\int e^u\\sin u\\,du\\right) \\implies 2I = e^u(\\sin u - \\cos u)',
          },
          {
            label: 'تقسیم بر ۲ و بازگشت به متغیر x',
            text: 'با جایگذاری $e^u = x$ و $u = \\ln x$ پاسخ نهایی به دست می‌آید:',
            latex: 'I = \\frac{1}{2}e^u(\\sin u - \\cos u) + C = \\frac{x}{2}(\\sin(\\ln x) - \\cos(\\ln x)) + C',
          },
        ],
        answerLatex: '\\frac{x}{2}(\\sin(\\ln x) - \\cos(\\ln x)) + C',
      },
      {
        id: 'ch4-ex3-5',
        number: '۳-۵',
        question: 'حاصل $\\int\\frac{dx}{x\\ln^2 x}$ را بیابید.',
        hint: '$u=\\ln x \\Rightarrow \\int u^{-2}du$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'چون مشتق $\\ln x$ برابر $\\frac{1}{x}$ است، $u = \\ln x$ می‌گیریم:',
            latex: 'u = \\ln x \\implies du = \\frac{dx}{x}',
          },
          {
            label: 'جایگذاری و اعمال قانون توان',
            text: 'انتگرال به شکل توان منفی ساده می‌شود:',
            latex: '\\int\\frac{du}{u^2} = \\int u^{-2}\\,du = \\frac{u^{-1}}{-1} + C = -\\frac{1}{u} + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = \\ln x$ را جایگذاری می‌کنیم:',
            latex: '-\\frac{1}{\\ln x} + C',
          },
        ],
        answerLatex: '-\\frac{1}{\\ln x} + C',
      },
      {
        id: 'ch4-ex3-6',
        number: '۳-۶',
        question: 'حاصل $\\int\\sec^2 x\\ln(\\tan x)\\,dx$ را بیابید.',
        hint: '$u=\\tan x \\Rightarrow \\int\\ln u\\,du = u\\ln u - u + C$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'مشتق $\\tan x$ دقیقاً $\\sec^2 x$ است؛ پس $u = \\tan x$ می‌گیریم:',
            latex: 'u = \\tan x \\implies du = \\sec^2 x\\,dx',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری جزبه‌جز از ln u',
            text: 'انتگرال به $\\int \\ln u\\,du$ تبدیل می‌شود که با جزبه‌جز ($w = \\ln u, dv = du$) حل می‌شود:',
            latex: '\\int\\ln u\\,du = u\\ln u - \\int u\\cdot\\frac{1}{u}\\,du = u\\ln u - u + C',
          },
          {
            label: 'بازگشت به متغیر x و فاکتورگیری',
            text: 'به جای $u$ مقدار $\\tan x$ را می‌گذاریم و از آن فاکتور می‌گیریم:',
            latex: '\\tan x\\ln(\\tan x) - \\tan x + C = \\tan x(\\ln(\\tan x) - 1) + C',
          },
        ],
        answerLatex: '\\tan x(\\ln(\\tan x) - 1) + C',
      },
      {
        id: 'ch4-ex3-7',
        number: '۳-۷',
        question: 'حاصل $\\int\\frac{\\sin(\\ln x)}{x^2}\\,dx$ را بیابید.',
        hint: '$u=\\ln x \\Rightarrow \\int e^{-u}\\sin u\\,du$.',
        steps: [
          {
            label: 'تغییر متغیر لگاریتمی',
            text: 'عبارت داخل سینوس را $u$ قرار می‌دهیم تا کسر بر حسب $e^{-u}$ نوشته شود:',
            latex: 'u = \\ln x \\implies x = e^u, \\quad \\frac{dx}{x} = du, \\quad \\frac{1}{x} = e^{-u}',
          },
          {
            label: 'جایگذاری و اجرای جزبه‌جز اول',
            text: 'نام انتگرال را $I = \\int e^{-u}\\sin u\\,du$ می‌گذاریم و با $w = \\sin u, dv = e^{-u}du$ داریم:',
            latex: 'I = -e^{-u}\\sin u + \\int e^{-u}\\cos u\\,du',
          },
          {
            label: 'جزبه‌جز دوم و یافتن I',
            text: 'دوباره با $w = \\cos u, dv = e^{-u}du$ انتگرال می‌گیریم:',
            latex: 'I = -e^{-u}\\sin u - e^{-u}\\cos u - I \\implies 2I = -e^{-u}(\\sin u + \\cos u)',
          },
          {
            label: 'ساده‌سازی و بازگشت به متغیر x',
            text: 'بر ۲ تقسیم کرده و $e^{-u} = \\frac{1}{x}$ و $u = \\ln x$ را جایگذاری می‌کنیم:',
            latex: '-\\frac{1}{2}e^{-u}(\\sin u + \\cos u) + C = -\\frac{\\sin(\\ln x) + \\cos(\\ln x)}{2x} + C',
          },
        ],
        answerLatex: '-\\frac{\\sin(\\ln x) + \\cos(\\ln x)}{2x} + C',
      },
      {
        id: 'ch4-ex3-8',
        number: '۳-۸',
        question: 'حاصل $\\int\\frac{dx}{e^x+1}$ را بیابید.',
        hint: '$u=e^x \\Rightarrow \\int\\frac{du}{u(u+1)} = \\int(\\frac{1}{u}-\\frac{1}{u+1})du$.',
        steps: [
          {
            label: 'تغییر متغیر نمایی',
            text: 'برای تبدیل انتگرال به کسر گویا، $u = e^x$ می‌گیریم:',
            latex: 'u = e^x \\implies du = e^x\\,dx = u\\,dx \\implies dx = \\frac{du}{u}',
          },
          {
            label: 'جایگذاری و تفکیک کسر به کسرهای جزئی',
            text: 'انتگرال را با تفکیک $\\frac{1}{u(u+1)} = \\frac{1}{u} - \\frac{1}{u+1}$ ساده می‌کنیم:',
            latex: '\\int\\frac{du}{u(u+1)} = \\int\\left(\\frac{1}{u} - \\frac{1}{u+1}\\right)du',
          },
          {
            label: 'انتگرال‌گیری بر حسب u',
            text: 'هر دو جمله مستقیماً به لگاریتم تبدیل می‌شوند:',
            latex: '\\ln|u| - \\ln|u+1| + C',
          },
          {
            label: 'بازگشت به متغیر x و ساده‌سازی',
            text: 'چون $e^x > 0$ است، $\\ln(e^x) = x$ و قدرمطلق $e^x+1$ برداشته می‌شود:',
            latex: '\\ln(e^x) - \\ln(e^x+1) + C = x - \\ln(e^x + 1) + C',
          },
        ],
        answerLatex: 'x - \\ln(e^x + 1) + C',
      },
      {
        id: 'ch4-ex3-9',
        number: '۳-۹',
        question: 'حاصل $\\int\\frac{1-e^{-x}}{1+e^{-x}}\\,dx$ را بیابید.',
        hint: '$u=e^{-x} \\Rightarrow \\int\\frac{u-1}{u(u+1)}du = \\int(\\frac{2}{u+1}-\\frac{1}{u})du$.',
        steps: [
          {
            label: 'تغییر متغیر نمایی',
            text: 'عبارت $e^{-x}$ را برابر $u$ قرار می‌دهیم:',
            latex: 'u = e^{-x} \\implies du = -e^{-x}\\,dx = -u\\,dx \\implies dx = -\\frac{du}{u}',
          },
          {
            label: 'جایگذاری و تجزیه به کسرهای جزئی',
            text: 'علامت منفی را در صورت ضرب کرده و کسر گویا را تفکیک می‌کنیم:',
            latex: '\\int\\frac{1-u}{1+u}\\left(-\\frac{du}{u}\\right) = \\int\\frac{u-1}{u(u+1)}\\,du = \\int\\left(\\frac{2}{u+1} - \\frac{1}{u}\\right)du',
          },
          {
            label: 'انتگرال‌گیری بر حسب u',
            text: 'از هر دو کسر با قانون لگاریتم انتگرال می‌گیریم:',
            latex: '2\\ln|u+1| - \\ln|u| + C',
          },
          {
            label: 'بازگشت به متغیر x و ساده‌سازی',
            text: 'مقدار $u = e^{-x} > 0$ را جایگذاری می‌کنیم؛ داریم $-\\ln(e^{-x}) = x$:',
            latex: '2\\ln(1+e^{-x}) - \\ln(e^{-x}) + C = 2\\ln(1+e^{-x}) + x + C',
          },
        ],
        answerLatex: '2\\ln(1+e^{-x}) + x + C',
      },
    ],
    exercises: [
      {
        id: 'ch4-pr2-1',
        number: '۲-۱',
        difficulty: 'پایه',
        question: 'حاصل $\\int e^{5x}\\,dx$ را بیابید.',
        hint: '$u=5x$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر خطی',
            text: 'توان تابع نمایی را $u$ می‌گیریم:',
            latex: 'u = 5x \\implies du = 5\\,dx \\implies dx = \\frac{du}{5}',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری',
            text: 'ضریب $\\frac{1}{5}$ را بیرون آورده از $e^u$ انتگرال می‌گیریم:',
            latex: '\\frac{1}{5}\\int e^u\\,du = \\frac{1}{5}e^u + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'به جای $u$ مقدار $5x$ را می‌گذاریم:',
            latex: '\\frac{1}{5}e^{5x} + C',
          },
        ],
        answerLatex: '\\frac{1}{5}e^{5x}+C',
      },
      {
        id: 'ch4-pr2-2',
        number: '۲-۲',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\sqrt{4x-1}\\,dx$ را بیابید.',
        hint: '$u=4x-1$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'عبارت زیر رادیکال را برابر $u$ قرار می‌دهیم:',
            latex: 'u = 4x - 1 \\implies du = 4\\,dx \\implies dx = \\frac{du}{4}',
          },
          {
            label: 'جایگذاری و اعمال قانون توان',
            text: 'رادیکال را به توان $\\frac{1}{2}$ تبدیل کرده انتگرال می‌گیریم:',
            latex: '\\frac{1}{4}\\int u^{1/2}\\,du = \\frac{1}{4}\\cdot\\frac{2}{3}u^{3/2} + C = \\frac{1}{6}u^{3/2} + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'عبارت $u = 4x - 1$ را جایگذاری می‌کنیم:',
            latex: '\\frac{1}{6}(4x-1)^{3/2} + C',
          },
        ],
        answerLatex: '\\frac{1}{6}(4x-1)^{3/2}+C',
      },
      {
        id: 'ch4-pr2-3',
        number: '۲-۳',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\frac{dx}{3x+5}$ را بیابید.',
        hint: '$u=3x+5$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'مخرج خطی را برابر $u$ قرار می‌دهیم:',
            latex: 'u = 3x + 5 \\implies du = 3\\,dx \\implies dx = \\frac{du}{3}',
          },
          {
            label: 'جایگذاری و اعمال قانون لگاریتم',
            text: 'ضریب $\\frac{1}{3}$ را بیرون آورده و از $\\frac{1}{u}$ انتگرال می‌گیریم:',
            latex: '\\frac{1}{3}\\int\\frac{du}{u} = \\frac{1}{3}\\ln|u| + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = 3x + 5$ را جایگذاری می‌کنیم:',
            latex: '\\frac{1}{3}\\ln|3x+5| + C',
          },
        ],
        answerLatex: '\\frac{1}{3}\\ln|3x+5|+C',
      },
      {
        id: 'ch4-pr2-4',
        number: '۲-۴',
        difficulty: 'پایه',
        question: 'حاصل $\\int e^{1-x}\\,dx$ را بیابید.',
        hint: '$u=1-x$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'توان $1-x$ را $u$ می‌گیریم:',
            latex: 'u = 1 - x \\implies du = -dx \\implies dx = -du',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری',
            text: 'علامت منفی بیرون می‌آید و انتگرال $e^u$ برابر خود آن است:',
            latex: '-\\int e^u\\,du = -e^u + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = 1 - x$ را جایگذاری می‌کنیم:',
            latex: '-e^{1-x} + C',
          },
        ],
        answerLatex: '-e^{1-x}+C',
      },
      {
        id: 'ch4-pr2-5',
        number: '۲-۵',
        difficulty: 'پایه',
        question: 'حاصل $\\int 2x e^{x^2-1}\\,dx$ را بیابید.',
        hint: '$u=x^2-1$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'توان $x^2-1$ را $u$ می‌گیریم که مشتق آن دقیقاً $2x$ است:',
            latex: 'u = x^2 - 1 \\implies du = 2x\\,dx',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری',
            text: 'کل عبارت $2x\\,dx$ با $du$ جایگزین می‌شود:',
            latex: '\\int e^u\\,du = e^u + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'به جای $u$ عبارت $x^2 - 1$ را قرار می‌دهیم:',
            latex: 'e^{x^2-1} + C',
          },
        ],
        answerLatex: 'e^{x^2-1}+C',
      },
      {
        id: 'ch4-pr2-6',
        number: '۲-۶',
        difficulty: 'پایه',
        question: 'حاصل $\\int x(x^2+1)^5\\,dx$ را بیابید.',
        hint: '$u=x^2+1$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'عبارت داخل پرانتز توان‌دار را $u$ می‌گیریم:',
            latex: 'u = x^2 + 1 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{du}{2}',
          },
          {
            label: 'جایگذاری و اعمال قانون توان',
            text: 'ضریب $\\frac{1}{2}$ را بیرون آورده از $u^5$ انتگرال می‌گیریم:',
            latex: '\\frac{1}{2}\\int u^5\\,du = \\frac{1}{2}\\cdot\\frac{u^6}{6} + C = \\frac{1}{12}u^6 + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'عبارت $u = x^2 + 1$ را جایگذاری می‌کنیم:',
            latex: '\\frac{1}{12}(x^2+1)^6 + C',
          },
        ],
        answerLatex: '\\frac{1}{12}(x^2+1)^6+C',
      },
      {
        id: 'ch4-pr2-7',
        number: '۲-۷',
        difficulty: 'پایه',
        question: 'حاصل $\\int 3x\\sqrt{x^2+8}\\,dx$ را بیابید.',
        hint: '$u=x^2+8$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'عبارت زیر رادیکال را $u$ قرار می‌دهیم:',
            latex: 'u = x^2 + 8 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{du}{2}',
          },
          {
            label: 'جایگذاری و اعمال قانون توان',
            text: 'ضریب $3\\cdot\\frac{1}{2} = \\frac{3}{2}$ بیرون می‌آید و با $\\frac{2}{3}$ حاصل از انتگرال ساده می‌شود:',
            latex: '\\frac{3}{2}\\int u^{1/2}\\,du = \\frac{3}{2}\\cdot\\frac{2}{3}u^{3/2} + C = u^{3/2} + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = x^2 + 8$ را جایگذاری می‌کنیم:',
            latex: '(x^2+8)^{3/2} + C',
          },
        ],
        answerLatex: '(x^2+8)^{3/2}+C',
      },
      {
        id: 'ch4-pr2-8',
        number: '۲-۸',
        difficulty: 'پایه',
        question: 'حاصل $\\int x^2(x^3+1)^{3/4}\\,dx$ را بیابید.',
        hint: '$u=x^3+1$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'عبارت داخل پرانتز را $u$ می‌گیریم تا $x^2\\,dx$ به $du$ تبدیل شود:',
            latex: 'u = x^3 + 1 \\implies du = 3x^2\\,dx \\implies x^2\\,dx = \\frac{du}{3}',
          },
          {
            label: 'جایگذاری و اعمال قانون توان',
            text: 'توان به $\\frac{3}{4}+1 = \\frac{7}{4}$ می‌رسد و ضریب در $\\frac{4}{7}$ ضرب می‌شود:',
            latex: '\\frac{1}{3}\\int u^{3/4}\\,du = \\frac{1}{3}\\cdot\\frac{4}{7}u^{7/4} + C = \\frac{4}{21}u^{7/4} + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'عبارت $u = x^3 + 1$ را جایگذاری می‌کنیم:',
            latex: '\\frac{4}{21}(x^3+1)^{7/4} + C',
          },
        ],
        answerLatex: '\\frac{4}{21}(x^3+1)^{7/4}+C',
      },
      {
        id: 'ch4-pr2-9',
        number: '۲-۹',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\frac{x^2}{(x^3+5)^2}\\,dx$ را بیابید.',
        hint: '$u=x^3+5$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'پایه مخرج یعنی $x^3+5$ را $u$ می‌گیریم:',
            latex: 'u = x^3 + 5 \\implies du = 3x^2\\,dx \\implies x^2\\,dx = \\frac{du}{3}',
          },
          {
            label: 'جایگذاری و اعمال قانون توان',
            text: 'کسر را به صورت توان منفی $u^{-2}$ می‌نویسیم و انتگرال می‌گیریم:',
            latex: '\\frac{1}{3}\\int u^{-2}\\,du = \\frac{1}{3}\\cdot\\frac{u^{-1}}{-1} + C = -\\frac{1}{3u} + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = x^3 + 5$ را در مخرج قرار می‌دهیم:',
            latex: '-\\frac{1}{3(x^3+5)} + C',
          },
        ],
        answerLatex: '-\\frac{1}{3(x^3+5)}+C',
      },
      {
        id: 'ch4-pr2-10',
        number: '۲-۱۰',
        difficulty: 'پایه',
        question: 'حاصل $\\int(x+1)(x^2+2x+5)^{12}\\,dx$ را بیابید.',
        hint: '$u=x^2+2x+5$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'پرانتز با توان بالا را $u$ می‌گیریم و از مشتق آن ۲ را فاکتور می‌گیریم:',
            latex: 'u = x^2 + 2x + 5 \\implies du = (2x+2)\\,dx = 2(x+1)\\,dx \\implies (x+1)\\,dx = \\frac{du}{2}',
          },
          {
            label: 'جایگذاری و اعمال قانون توان',
            text: 'ضریب $\\frac{1}{2}$ را بیرون آورده از $u^{12}$ انتگرال می‌گیریم:',
            latex: '\\frac{1}{2}\\int u^{12}\\,du = \\frac{1}{2}\\cdot\\frac{u^{13}}{13} + C = \\frac{1}{26}u^{13} + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'عبارت $u = x^2 + 2x + 5$ را جایگذاری می‌کنیم:',
            latex: '\\frac{1}{26}(x^2+2x+5)^{13} + C',
          },
        ],
        answerLatex: '\\frac{1}{26}(x^2+2x+5)^{13}+C',
      },
      {
        id: 'ch4-pr2-11',
        number: '۲-۱۱',
        difficulty: 'پایه',
        question: 'حاصل $\\int(3x^2-1)e^{x^3-x}\\,dx$ را بیابید.',
        hint: '$u=x^3-x$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'توان تابع نمایی را $u$ می‌گیریم؛ مشتق آن دقیقاً پرانتز ضریب است:',
            latex: 'u = x^3 - x \\implies du = (3x^2 - 1)\\,dx',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری',
            text: 'انتگرال به ساده‌ترین فرم نمایی تبدیل می‌شود:',
            latex: '\\int e^u\\,du = e^u + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = x^3 - x$ را جایگذاری می‌کنیم:',
            latex: 'e^{x^3-x} + C',
          },
        ],
        answerLatex: 'e^{x^3-x}+C',
      },
      {
        id: 'ch4-pr2-12',
        number: '۲-۱۲',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\frac{3x^4+12x^3+6}{x^5+5x^4+10x+12}\\,dx$ را بیابید.',
        hint: 'صورت برابر $\\frac{3}{5}$ مشتق مخرج است ($5x^4+20x^3+10$).',
        steps: [
          {
            label: 'تعریف تغییر متغیر از مخرج',
            text: 'مخرج را $u$ می‌گیریم و از مشتق آن عدد ۵ را فاکتور می‌گیریم:',
            latex: 'u = x^5 + 5x^4 + 10x + 12 \\implies du = (5x^4 + 20x^3 + 10)\\,dx = 5(x^4 + 4x^3 + 2)\\,dx',
          },
          {
            label: 'تطبیق صورت و جایگذاری',
            text: 'از صورت عدد ۳ را فاکتور می‌گیریم: $(3x^4+12x^3+6)\\,dx = 3(x^4+4x^3+2)\\,dx = \\frac{3}{5}du$. پس:',
            latex: '\\frac{3}{5}\\int\\frac{du}{u} = \\frac{3}{5}\\ln|u| + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'عبارت مخرج را به جای $u$ قرار می‌دهیم:',
            latex: '\\frac{3}{5}\\ln|x^5+5x^4+10x+12| + C',
          },
        ],
        answerLatex: '\\frac{3}{5}\\ln|x^5+5x^4+10x+12|+C',
      },
      {
        id: 'ch4-pr2-13',
        number: '۲-۱۳',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\frac{3x-3}{(x^2-2x+6)^2}\\,dx$ را بیابید.',
        hint: '$u=x^2-2x+6 \\Rightarrow du=(2x-2)dx$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر از پایه مخرج',
            text: 'عبارت داخل پرانتز مخرج را $u$ قرار می‌دهیم و ضریب ۲ را فاکتور می‌گیریم:',
            latex: 'u = x^2 - 2x + 6 \\implies du = (2x-2)\\,dx = 2(x-1)\\,dx \\implies (x-1)\\,dx = \\frac{du}{2}',
          },
          {
            label: 'جایگذاری و اعمال قانون توان',
            text: 'صورت برابر $3(x-1)$ است؛ پس ضریب $\\frac{3}{2}$ بیرون می‌آید:',
            latex: '\\frac{3}{2}\\int\\frac{du}{u^2} = \\frac{3}{2}\\int u^{-2}\\,du = \\frac{3}{2}\\left(-\\frac{1}{u}\\right) + C = -\\frac{3}{2u} + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = x^2 - 2x + 6$ را جایگذاری می‌کنیم:',
            latex: '-\\frac{3}{2(x^2-2x+6)} + C',
          },
        ],
        answerLatex: '-\\frac{3}{2(x^2-2x+6)}+C',
      },
      {
        id: 'ch4-pr2-14',
        number: '۲-۱۴',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int\\frac{6x-3}{4x^2-4x+1}\\,dx$ را بیابید.',
        hint: 'مخرج برابر $(2x-1)^2$ و صورت برابر $3(2x-1)$ است!',
        steps: [
          {
            label: 'ساده‌سازی جبری قبل از انتگرال‌گیری',
            text: 'از صورت ۳ فاکتور می‌گیریم و مخرج را به صورت اتحاد مربع کامل $(2x-1)^2$ می‌نویسیم تا عامل مشترک حذف شود:',
            latex: '\\frac{6x-3}{4x^2-4x+1} = \\frac{3(2x-1)}{(2x-1)^2} = \\frac{3}{2x-1}',
          },
          {
            label: 'تغییر متغیر خطی و انتگرال‌گیری',
            text: 'با $u = 2x - 1$ داریم $du = 2\\,dx$ یعنی $dx = \\frac{du}{2}$:',
            latex: '3\\int\\frac{1}{u}\\cdot\\frac{du}{2} = \\frac{3}{2}\\int\\frac{du}{u} = \\frac{3}{2}\\ln|u| + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'عبارت $u = 2x - 1$ را جایگذاری می‌کنیم:',
            latex: '\\frac{3}{2}\\ln|2x-1| + C',
          },
        ],
        answerLatex: '\\frac{3}{2}\\ln|2x-1|+C',
      },
      {
        id: 'ch4-pr2-15',
        number: '۲-۱۵',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\frac{\\ln(5x)}{x}\\,dx$ را بیابید.',
        hint: '$u=\\ln(5x) \\Rightarrow du=\\frac{dx}{x}$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'عبارت $\\ln(5x)$ را $u$ می‌گیریم؛ مشتق آن برابر $\\frac{5}{5x} = \\frac{1}{x}$ است:',
            latex: 'u = \\ln(5x) \\implies du = \\frac{5}{5x}\\,dx = \\frac{dx}{x}',
          },
          {
            label: 'جایگذاری و اعمال قانون توان',
            text: 'انتگرال به شکل ساده $\\int u\\,du$ درمی‌آید:',
            latex: '\\int u\\,du = \\frac{1}{2}u^2 + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = \\ln(5x)$ را جایگذاری می‌کنیم:',
            latex: '\\frac{1}{2}(\\ln 5x)^2 + C',
          },
        ],
        answerLatex: '\\frac{1}{2}(\\ln 5x)^2+C',
      },
      {
        id: 'ch4-pr2-16',
        number: '۲-۱۶',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\frac{dx}{x(\\ln x)^2}$ را بیابید.',
        hint: '$u=\\ln x$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'چون $\\frac{dx}{x}$ مشتق $\\ln x$ است، $u = \\ln x$ می‌گیریم:',
            latex: 'u = \\ln x \\implies du = \\frac{dx}{x}',
          },
          {
            label: 'جایگذاری و اعمال قانون توان',
            text: 'کسر را به توان منفی $u^{-2}$ تبدیل کرده انتگرال می‌گیریم:',
            latex: '\\int\\frac{du}{u^2} = \\int u^{-2}\\,du = -\\frac{1}{u} + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'به جای $u$ مقدار $\\ln x$ را قرار می‌دهیم:',
            latex: '-\\frac{1}{\\ln x} + C',
          },
        ],
        answerLatex: '-\\frac{1}{\\ln x}+C',
      },
      {
        id: 'ch4-pr2-17',
        number: '۲-۱۷',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\frac{2x\\ln(x^2+1)}{x^2+1}\\,dx$ را بیابید.',
        hint: '$u=\\ln(x^2+1) \\Rightarrow du = \\frac{2x}{x^2+1}dx$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'کل عبارت لگاریتمی را $u$ می‌گیریم، چون مشتق آن دقیقاً عامل $\\frac{2x}{x^2+1}$ است:',
            latex: 'u = \\ln(x^2+1) \\implies du = \\frac{2x}{x^2+1}\\,dx',
          },
          {
            label: 'جایگذاری و اعمال قانون توان',
            text: 'انتگرال به $\\int u\\,du$ کاهش می‌یابد:',
            latex: '\\int u\\,du = \\frac{1}{2}u^2 + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = \\ln(x^2+1)$ را جایگذاری می‌کنیم:',
            latex: '\\frac{1}{2}[\\ln(x^2+1)]^2 + C',
          },
        ],
        answerLatex: '\\frac{1}{2}[\\ln(x^2+1)]^2+C',
      },
      {
        id: 'ch4-pr2-18',
        number: '۲-۱۸',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\frac{e^{\\sqrt{x}}}{\\sqrt{x}}\\,dx$ را بیابید.',
        hint: '$u=\\sqrt{x}$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر',
            text: 'توان $\\sqrt{x}$ را $u$ قرار می‌دهیم:',
            latex: 'u = \\sqrt{x} \\implies du = \\frac{dx}{2\\sqrt{x}} \\implies \\frac{dx}{\\sqrt{x}} = 2\\,du',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری',
            text: 'ضریب ۲ بیرون می‌آید و انتگرال $e^u$ محاسبه می‌شود:',
            latex: '\\int e^u\\cdot(2\\,du) = 2\\int e^u\\,du = 2e^u + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'به جای $u$ مقدار $\\sqrt{x}$ را می‌گذاریم:',
            latex: '2e^{\\sqrt{x}} + C',
          },
        ],
        answerLatex: '2e^{\\sqrt{x}}+C',
      },
      {
        id: 'ch4-pr2-19',
        number: '۲-۱۹',
        difficulty: 'امتحانی',
        question: 'حاصل $\\int x\\cos^2(x^2)\\,dx$ را بیابید.',
        hint: '$u=x^2$ و سپس $\\cos^2 u = \\frac{1+\\cos 2u}{2}$.',
        steps: [
          {
            label: 'تغییر متغیر از زاویه کسینوس',
            text: 'ابتدا $u = x^2$ می‌گیریم تا عامل $x\\,dx$ حذف شود:',
            latex: 'u = x^2 \\implies du = 2x\\,dx \\implies x\\,dx = \\frac{du}{2}',
          },
          {
            label: 'کاهش توان با اتحاد مثلثاتی',
            text: 'با جایگذاری و استفاده از اتحاد $\\cos^2 u = \\frac{1+\\cos 2u}{2}$ داریم:',
            latex: '\\frac{1}{2}\\int\\cos^2 u\\,du = \\frac{1}{2}\\int\\frac{1+\\cos 2u}{2}\\,du = \\frac{1}{4}\\int(1+\\cos 2u)\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به متغیر x',
            text: 'انتگرال را حساب کرده و سپس $u = x^2$ را جایگذاری می‌کنیم:',
            latex: '\\frac{1}{4}\\left(u + \\frac{1}{2}\\sin 2u\\right) + C = \\frac{1}{4}x^2 + \\frac{1}{8}\\sin(2x^2) + C',
          },
        ],
        answerLatex: '\\frac{1}{4}x^2 + \\frac{1}{8}\\sin(2x^2) + C',
      },
      {
        id: 'ch4-pr2-20',
        number: '۲-۲۰',
        difficulty: 'پایه',
        question: 'حاصل $\\int\\frac{1}{x}\\sin(2\\ln x)\\,dx$ را بیابید.',
        hint: '$u=2\\ln x$.',
        steps: [
          {
            label: 'تعریف تغییر متغیر از کمان سینوس',
            text: 'عبارت داخل سینوس را $u$ قرار می‌دهیم:',
            latex: 'u = 2\\ln x \\implies du = \\frac{2}{x}\\,dx \\implies \\frac{dx}{x} = \\frac{du}{2}',
          },
          {
            label: 'جایگذاری و انتگرال‌گیری مثلثاتی',
            text: 'ضریب $\\frac{1}{2}$ بیرون می‌آید و انتگرال $\\sin u$ برابر $-\\cos u$ است:',
            latex: '\\frac{1}{2}\\int\\sin u\\,du = -\\frac{1}{2}\\cos u + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = 2\\ln x$ را جایگذاری می‌کنیم:',
            latex: '-\\frac{1}{2}\\cos(2\\ln x) + C',
          },
        ],
        answerLatex: '-\\frac{1}{2}\\cos(2\\ln x)+C',
      },
    ],
  },
  {
    id: 'ch4-s3',
    title: 'تکنیک ۲: انتگرال‌های رادیکالی (حذف رادیکال با u^n)',
    tag: 'رادیکالی',
    intuition:
      'قانون کلیدی در انتگرال‌های رادیکالی (زمانی که زیر رادیکال درجه ۲ مثل $\\sqrt{a^2-x^2}$ نباشد) این است: **عبارت زیر رادیکال را برابر $u^{\\text{فرجه}}$ قرار دهید**. اگر چند رادیکال با فرجه‌های مختلف (مثلاً ۲ و ۳) داشتید، توان $u$ را کوچک‌ترین مضرب مشترک فرجه‌ها (مثلاً $u^6$) بگیرید.',
    formulas: [
      {
        title: 'تغییر متغیر حذف رادیکال',
        latex: '\\sqrt[n]{g(x)} \\implies g(x) = u^n, \\qquad \\sqrt{x} \\;\\&\\; \\sqrt[3]{x} \\implies x = u^6',
        plainExplain: 'با این کار رادیکال‌ها کاملاً از بین می‌روند و انتگرال به چندجمله‌ای، کسری یا جزبه‌جز تبدیل می‌شود.',
      },
    ],
    examples: [
      {
        id: 'ch4-ex4-1',
        number: '۴-۱',
        question: 'حاصل $\\int e^{\\sqrt{x}}\\,dx$ را بیابید.',
        hint: '$x=u^2 \\Rightarrow dx=2udu$ و سپس جزبه‌جز.',
        steps: [
          {
            label: 'حذف رادیکال با تغییر متغیر',
            text: 'چون فرجه رادیکال ۲ است، $x = u^2$ قرار می‌دهیم تا رادیکال حذف شود:',
            latex: 'x = u^2 \\implies \\sqrt{x} = u, \\qquad dx = 2u\\,du',
          },
          {
            label: 'جایگذاری و آماده‌سازی برای جزبه‌جز',
            text: 'انتگرال به ضرب یک چندجمله‌ای در تابع نمایی تبدیل می‌شود:',
            latex: '\\int e^u\\cdot 2u\\,du = 2\\int u e^u\\,du',
          },
          {
            label: 'اجرای انتگرال‌گیری جزبه‌جز',
            text: 'با انتخاب $w = u$ ($dw = du$) و $dv = e^u\\,du$ ($v = e^u$) داریم:',
            latex: '2\\left(u e^u - \\int e^u\\,du\\right) = 2(u e^u - e^u) + C = 2e^u(u-1) + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'به جای $u$ مقدار $\\sqrt{x}$ را قرار می‌دهیم:',
            latex: '2e^{\\sqrt{x}}(\\sqrt{x}-1) + C',
          },
        ],
        answerLatex: '2e^{\\sqrt{x}}(\\sqrt{x}-1) + C',
      },
      {
        id: 'ch4-ex4-2',
        number: '۴-۲',
        question: 'حاصل $\\int\\sin(\\sqrt{x-1})\\,dx$ را بیابید.',
        hint: '$x-1=u^2 \\Rightarrow 2\\int u\\sin u\\,du$.',
        steps: [
          {
            label: 'حذف رادیکال با تغییر متغیر',
            text: 'عبارت زیر رادیکال با فرجه ۲ را برابر $u^2$ قرار می‌دهیم:',
            latex: 'x - 1 = u^2 \\implies \\sqrt{x-1} = u, \\qquad dx = 2u\\,du',
          },
          {
            label: 'جایگذاری در انتگرال',
            text: 'رادیکال حذف شده و انتگرال به شکل جزبه‌جز درمی‌آید:',
            latex: '\\int\\sin u\\cdot 2u\\,du = 2\\int u\\sin u\\,du',
          },
          {
            label: 'اجرای انتگرال‌گیری جزبه‌جز',
            text: 'با $w = u$ ($dw = du$) و $dv = \\sin u\\,du$ ($v = -\\cos u$) داریم:',
            latex: '2\\left(-u\\cos u + \\int\\cos u\\,du\\right) = 2(-u\\cos u + \\sin u) + C = 2\\sin u - 2u\\cos u + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = \\sqrt{x-1}$ را جایگذاری می‌کنیم:',
            latex: '2\\sin\\sqrt{x-1} - 2\\sqrt{x-1}\\cos\\sqrt{x-1} + C',
          },
        ],
        answerLatex: '2\\sin\\sqrt{x-1} - 2\\sqrt{x-1}\\cos\\sqrt{x-1} + C',
      },
      {
        id: 'ch4-ex4-3',
        number: '۴-۳',
        question: 'حاصل $\\int\\frac{\\sqrt{x}}{1+\\sqrt[4]{x}}\\,dx$ را بیابید.',
        hint: 'ک.م.م فرجه‌های ۲ و ۴ برابر ۴ است: $x=u^4 \\Rightarrow 4\\int\\frac{u^5}{1+u}du$.',
        steps: [
          {
            label: 'تغییر متغیر با ک.م.م فرجه‌ها',
            text: 'کوچک‌ترین مضرب مشترک فرجه‌های ۲ و ۴ برابر ۴ است؛ پس $x = u^4$ می‌گیریم:',
            latex: 'x = u^4 \\implies \\sqrt{x} = u^2, \\quad \\sqrt[4]{x} = u, \\quad dx = 4u^3\\,du',
          },
          {
            label: 'جایگذاری و تقسیم چندجمله‌ای',
            text: 'کسر $\\frac{u^5}{u+1}$ را تقسیم می‌کنیم تا به چندجمله‌ای و یک کسر ساده تبدیل شود:',
            latex: '4\\int\\frac{u^2\\cdot u^3}{1+u}\\,du = 4\\int\\frac{u^5}{u+1}\\,du = 4\\int\\left(u^4 - u^3 + u^2 - u + 1 - \\frac{1}{u+1}\\right)du',
          },
          {
            label: 'انتگرال‌گیری بر حسب u',
            text: 'از هر جمله با قوانین توان و لگاریتم انتگرال گرفته و ضریب ۴ را پخش می‌کنیم:',
            latex: '4\\left(\\frac{u^5}{5} - \\frac{u^4}{4} + \\frac{u^3}{3} - \\frac{u^2}{2} + u - \\ln|u+1|\\right) + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'با جایگذاری $u = x^{1/4}$ (و چون $x^{1/4}+1 > 0$) پاسخ نهایی به دست می‌آید:',
            latex: '\\frac{4}{5}x^{5/4} - x + \\frac{4}{3}x^{3/4} - 2x^{1/2} + 4x^{1/4} - 4\\ln(1+x^{1/4}) + C',
          },
        ],
        answerLatex: '\\frac{4}{5}x^{5/4} - x + \\frac{4}{3}x^{3/4} - 2x^{1/2} + 4x^{1/4} - 4\\ln(1+x^{1/4}) + C',
      },
      {
        id: 'ch4-ex4-4',
        number: '۴-۴',
        question: 'حاصل $\\int\\frac{1+\\sqrt[3]{x}}{1+\\sqrt{x}}\\,dx$ را بیابید.',
        hint: '$x=u^6 \\Rightarrow 6\\int\\frac{u^5+u^7}{1+u^3}du$.',
        steps: [
          {
            label: 'تغییر متغیر با ک.م.م فرجه‌های ۲ و ۳',
            text: 'ک.م.م فرجه‌های ۲ و ۳ برابر ۶ است؛ پس $x = u^6$ قرار می‌دهیم:',
            latex: 'x = u^6 \\implies \\sqrt[3]{x} = u^2, \\quad \\sqrt{x} = u^3, \\quad dx = 6u^5\\,du',
          },
          {
            label: 'جایگذاری و تقسیم چندجمله‌ای',
            text: 'پس از جایگذاری، صورت $u^7 + u^5$ را بر $u^3 + 1$ تقسیم می‌کنیم:',
            latex: '6\\int\\frac{u^5(1+u^2)}{1+u^3}\\,du = 6\\int\\left(u^4 + u^2 - u - \\frac{u^2 - u}{u^3 + 1}\\right)du',
          },
          {
            label: 'تجزیه مخرج و تفکیک کسرهای جزئی',
            text: 'مخرج را به $(u+1)(u^2-u+1)$ تجزیه کرده و کسر باقی‌مانده را تفکیک می‌کنیم:',
            latex: '6\\int\\left(u^4 + u^2 - u - \\frac{2/3}{u+1} + \\frac{-\\frac{1}{3}u + \\frac{2}{3}}{u^2-u+1}\\right)du',
          },
          {
            label: 'انتگرال‌گیری نهایی و بازگشت به x',
            text: 'با انتگرال‌گیری از چندجمله‌ای، لگاریتم و تکمیل مربع $u^2-u+1 = (u-\\frac{1}{2})^2 + \\frac{3}{4}$ و جایگذاری $u = x^{1/6}$ داریم:',
            latex: '\\frac{6}{5}x^{5/6} + 2x^{1/2} - 3x^{1/3} - 4\\ln(x^{1/6}+1) - \\ln(x^{1/3}-x^{1/6}+1) + 2\\sqrt{3}\\tan^{-1}\\frac{2x^{1/6}-1}{\\sqrt{3}} + C',
          },
        ],
        answerLatex: '\\frac{6}{5}x^{5/6}+2x^{1/2}-3x^{1/3}+4\\ln(x^{1/6}+1)-2\\ln(x^{1/3}-x^{1/6}+1)-\\frac{4}{\\sqrt{3}}\\tan^{-1}\\frac{2x^{1/6}-1}{\\sqrt{3}}+C',
      },
      {
        id: 'ch4-ex4-5',
        number: '۴-۵',
        question: 'حاصل $\\int\\frac{dx}{x\\sqrt{x-1}}$ را بیابید.',
        hint: '$u^2=x-1 \\Rightarrow x=u^2+1, dx=2udu$.',
        steps: [
          {
            label: 'حذف رادیکال با تغییر متغیر',
            text: 'زیر رادیکال را برابر $u^2$ قرار می‌دهیم و $x$ و $dx$ را بر حسب $u$ می‌نویسیم:',
            latex: 'x - 1 = u^2 \\implies \\sqrt{x-1} = u, \\quad x = u^2 + 1, \\quad dx = 2u\\,du',
          },
          {
            label: 'جایگذاری و ساده‌سازی کسر',
            text: 'عامل $u$ از صورت و مخرج ساده می‌شود و انتگرال به قانون ۷ تبدیل می‌گردد:',
            latex: '\\int\\frac{2u\\,du}{(u^2+1)\\cdot u} = 2\\int\\frac{du}{u^2+1} = 2\\tan^{-1}u + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'مقدار $u = \\sqrt{x-1}$ را جایگذاری می‌کنیم:',
            latex: '2\\tan^{-1}\\sqrt{x-1} + C',
          },
        ],
        answerLatex: '2\\tan^{-1}\\sqrt{x-1} + C',
      },
      {
        id: 'ch4-ex4-6',
        number: '۴-۶',
        question: 'حاصل $\\int\\frac{dx}{2\\sqrt{x+3}+x}$ را بیابید.',
        hint: '$u^2=x+3 \\Rightarrow 2\\int\\frac{udu}{(u+3)(u-1)}$.',
        steps: [
          {
            label: 'حذف رادیکال با تغییر متغیر',
            text: 'عبارت زیر رادیکال را $u^2$ می‌گیریم تا $x$ و $dx$ بر حسب $u$ بیان شوند:',
            latex: 'x + 3 = u^2 \\implies \\sqrt{x+3} = u, \\quad x = u^2 - 3, \\quad dx = 2u\\,du',
          },
          {
            label: 'جایگذاری و تجزیه مخرج',
            text: 'مخرج به $u^2 + 2u - 3 = (u+3)(u-1)$ تبدیل می‌شود:',
            latex: '\\int\\frac{2u\\,du}{2u + u^2 - 3} = \\int\\frac{2u}{(u+3)(u-1)}\\,du',
          },
          {
            label: 'تفکیک کسرهای جزئی و انتگرال‌گیری',
            text: 'کسر را به صورت $\\frac{A}{u+3} + \\frac{B}{u-1}$ تفکیک می‌کنیم ($A = \\frac{3}{2}$ و $B = \\frac{1}{2}$):',
            latex: '\\int\\left(\\frac{3/2}{u+3} + \\frac{1/2}{u-1}\\right)du = \\frac{3}{2}\\ln|u+3| + \\frac{1}{2}\\ln|u-1| + C',
          },
          {
            label: 'بازگشت به متغیر x',
            text: 'با جایگذاری $u = \\sqrt{x+3}$ (و چون $\\sqrt{x+3}+3 > 0$) داریم:',
            latex: '\\frac{3}{2}\\ln(\\sqrt{x+3}+3) + \\frac{1}{2}\\ln|\\sqrt{x+3}-1| + C',
          },
        ],
        answerLatex: '\\frac{3}{2}\\ln(\\sqrt{x+3}+3) + \\frac{1}{2}\\ln|\\sqrt{x+3}-1| + C',
      },
      {
        id: 'ch4-ex4-7',
        number: '۴-۷',
        question: 'حاصل $\\int\\frac{dx}{x^2+x\\sqrt{x}}$ را بیابید.',
        hint: '$x=u^2 \\Rightarrow 2\\int\\frac{du}{u^2(u+1)}$.',
        steps: [
          {
            label: 'حذف رادیکال با تغییر متغیر',
            text: 'قرار می‌دهیم $x = u^2$ تا $\\sqrt{x} = u$ و $dx = 2u\\,du$ شود:',
            latex: 'x = u^2 \\implies \\sqrt{x} = u, \\qquad dx = 2u\\,du',
          },
          {
            label: 'جایگذاری و ساده‌سازی عامل مشترک',
            text: 'از مخرج $u^3$ فاکتور گرفته و یک عامل $u$ با صورت ساده می‌کنیم:',
            latex: '\\int\\frac{2u\\,du}{u^4 + u^3} = 2\\int\\frac{u\\,du}{u^3(u+1)} = 2\\int\\frac{du}{u^2(u+1)}',
          },
          {
            label: 'تفکیک کسرهای جزئی و انتگرال‌گیری',
            text: 'کسر را به $\\frac{1}{u^2} - \\frac{1}{u} + \\frac{1}{u+1}$ تجزیه کرده انتگرال می‌گیریم:',
            latex: '2\\int\\left(u^{-2} - \\frac{1}{u} + \\frac{1}{u+1}\\right)du = -\\frac{2}{u} - 2\\ln|u| + 2\\ln|u+1| + C',
          },
          {
            label: 'بازگشت به متغیر x و ادغام لگاریتم‌ها',
            text: 'تفاضل دو لگاریتم را ترکیب کرده و $u = \\sqrt{x}$ را جایگذاری می‌کنیم:',
            latex: '-\\frac{2}{\\sqrt{x}} + 2\\ln\\left|\\frac{\\sqrt{x}+1}{\\sqrt{x}}\\right| + C',
          },
        ],
        answerLatex: '-\\frac{2}{\\sqrt{x}} + 2\\ln\\left|\\frac{\\sqrt{x}+1}{\\sqrt{x}}\\right| + C',
      },
      {
        id: 'ch4-ex4-8',
        number: '۴-۸',
        question: 'حاصل $\\int\\frac{x^3\\,dx}{\\sqrt[3]{x^2+1}}$ را بیابید.',
        hint: '$u^3=x^2+1 \\Rightarrow 2xdx=3u^2du$ و $x^2=u^3-1$.',
        steps: [
          {
            label: 'حذف رادیکال با فرجه ۳',
            text: 'عبارت زیر رادیکال را برابر $u^3$ قرار می‌دهیم و $x^3\\,dx = x^2\\cdot(x\\,dx)$ را بر حسب $u$ می‌نویسیم:',
            latex: 'x^2 + 1 = u^3 \\implies x^2 = u^3 - 1, \\qquad 2x\\,dx = 3u^2\\,du \\implies x\\,dx = \\frac{3}{2}u^2\\,du',
          },
          {
            label: 'جایگذاری و ساده‌سازی به چندجمله‌ای',
            text: 'یک عامل $u$ با مخرج ساده شده و پرانتز در $u$ ضرب می‌شود:',
            latex: '\\int\\frac{(u^3-1)\\cdot\\frac{3}{2}u^2\\,du}{u} = \\frac{3}{2}\\int(u^4 - u)\\,du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به متغیر x',
            text: 'قانون توان را اجرا کرده و سپس $u = (x^2+1)^{1/3}$ را جایگذاری می‌کنیم:',
            latex: '\\frac{3}{2}\\left(\\frac{u^5}{5} - \\frac{u^2}{2}\\right) + C = \\frac{3}{10}(x^2+1)^{5/3} - \\frac{3}{4}(x^2+1)^{2/3} + C',
          },
        ],
        answerLatex: '\\frac{3}{10}(x^2+1)^{5/3} - \\frac{3}{4}(x^2+1)^{2/3} + C',
      },
      {
        id: 'ch4-ex4-9',
        number: '۴-۹',
        question: 'حاصل $\\int\\frac{dx}{\\sqrt{x}-\\sqrt[3]{x}}$ را بیابید.',
        hint: '$x=u^6 \\Rightarrow 6\\int\\frac{u^3}{u-1}du$.',
        steps: [
          {
            label: 'تغییر متغیر با ک.م.م فرجه‌های ۲ و ۳',
            text: 'قرار می‌دهیم $x = u^6$ تا هر دو رادیکال حذف شوند:',
            latex: 'x = u^6 \\implies \\sqrt{x} = u^3, \\quad \\sqrt[3]{x} = u^2, \\quad dx = 6u^5\\,du',
          },
          {
            label: 'جایگذاری، ساده‌سازی و تقسیم چندجمله‌ای',
            text: 'از مخرج $u^2$ فاکتور گرفته با صورت ساده می‌کنیم و سپس تقسیم انجام می‌دهیم:',
            latex: '6\\int\\frac{u^5\\,du}{u^3 - u^2} = 6\\int\\frac{u^3}{u-1}\\,du = 6\\int\\left(u^2 + u + 1 + \\frac{1}{u-1}\\right)du',
          },
          {
            label: 'انتگرال‌گیری و بازگشت به متغیر x',
            text: 'انتگرال هر جمله را حساب کرده، در ۶ ضرب می‌کنیم و $u = \\sqrt[6]{x}$ را جایگذاری می‌کنیم:',
            latex: '6\\left(\\frac{u^3}{3} + \\frac{u^2}{2} + u + \\ln|u-1|\\right) + C = 2\\sqrt{x} + 3\\sqrt[3]{x} + 6\\sqrt[6]{x} + 6\\ln|\\sqrt[6]{x}-1| + C',
          },
        ],
        answerLatex: '2\\sqrt{x} + 3\\sqrt[3]{x} + 6\\sqrt[6]{x} + 6\\ln|\\sqrt[6]{x}-1| + C',
      },
      {
        id: 'ch4-ex4-10',
        number: '۴-۱۰',
        question: 'حاصل $\\int\\frac{1}{x}\\sqrt{\\frac{1+x}{1-x}}\\,dx$ را بیابید.',
        hint: '$u^2 = \\frac{1+x}{1-x} \\Rightarrow x = \\frac{u^2-1}{u^2+1},\\; dx = \\frac{4u}{(u^2+1)^2}du$.',
        steps: [
          {
            label: 'حذف رادیکال کسری با تغییر متغیر',
            text: 'کل کسر زیر رادیکال را برابر $u^2$ قرار می‌دهیم و $x$ و $dx$ را بر حسب $u$ حل می‌کنیم:',
            latex: 'u^2 = \\frac{1+x}{1-x} \\implies x = \\frac{u^2-1}{u^2+1}, \\qquad dx = \\frac{4u}{(u^2+1)^2}\\,du',
          },
          {
            label: 'جایگذاری و تبدیل به کسر گویا',
            text: 'عبارت‌های $\\frac{1}{x}$، رادیکال و $dx$ را جایگذاری و ساده می‌کنیم:',
            latex: '\\int\\frac{u^2+1}{u^2-1}\\cdot u\\cdot\\frac{4u}{(u^2+1)^2}\\,du = \\int\\frac{4u^2}{(u^2-1)(u^2+1)}\\,du',
          },
          {
            label: 'تفکیک به دو فرمول قانون ۷ و انتگرال‌گیری',
            text: 'از اتحاد $\\frac{2u^2}{(u^2-1)(u^2+1)} = \\frac{1}{u^2-1} + \\frac{1}{u^2+1}$ استفاده کرده و انتگرال می‌گیریم:',
            latex: '2\\int\\left(\\frac{1}{u^2-1} + \\frac{1}{u^2+1}\\right)du = 2\\left(\\frac{1}{2}\\ln\\left|\\frac{u-1}{u+1}\\right| + \\tan^{-1}u\\right) + C',
          },
          {
            label: 'بازگشت به متغیر x و ساده‌سازی کسر',
            text: 'با جایگذاری $u = \\sqrt{\\frac{1+x}{1-x}}$ و ضرب صورت و مخرج کسر داخل لگاریتم در $\\sqrt{1-x}$ داریم:',
            latex: '\\ln\\left|\\frac{\\sqrt{1+x}-\\sqrt{1-x}}{\\sqrt{1+x}+\\sqrt{1-x}}\\right| + 2\\tan^{-1}\\sqrt{\\frac{1+x}{1-x}} + C',
          },
        ],
        answerLatex: '\\ln\\left|\\frac{\\sqrt{1+x}-\\sqrt{1-x}}{\\sqrt{1+x}+\\sqrt{1-x}}\\right| + 2\\tan^{-1}\\sqrt{\\frac{1+x}{1-x}} + C',
      },
    ],
  },
];
