/**
 * Every word of the site lives here: edit freely without touching components.
 * Arabic strings render RTL, code/English strings LTR.
 */

export const scenes = [
  { id: 'boot', file: 'boot.sh' },
  { id: 'readme', file: 'README.md' },
  { id: 'maryam', file: 'maryam.ts' },
  { id: 'gallery', file: 'gallery/' },
  { id: 'wishes', file: 'wishes.test.ts' },
  { id: 'cake', file: 'cake.tsx' },
] as const

export type SceneId = (typeof scenes)[number]['id']

export const boot = {
  command: 'npm run birthday:maryamou',
  lines: [
    { text: 'loading years of friendship', ok: true },
    { text: 'setting theme → blue 💙', ok: true },
    { text: 'lighting the shmi3at 🕯️', ok: true },
    { text: 'wrapping a little gift', ok: true },
  ],
  ready: 'ready',
  title: 'Happy Shmi3at',
  name: 'Maryam',
  ar: 'عيد ميلاد سعيد مريمو',
  sub: 'قديت ليك واحد الحاجة صغيرة، تعبيراً على معزتك عندي… وهادي غير حاجة بسيطة بزاف، حيت نتي كتستاهلي كتر وكتر.',
  cta: 'يلا نحلّو الرسالة',
  ctaCode: 'git checkout surprise',
}

export const readme = {
  file: 'README.md',
  heading: 'هابي شميعات مريمو 💙',
  paragraphs: [
    'من مدة وأنا كنعرفك… إنسانة زوينة وقوية، وعزيز عليها الخير.',
    'والحاجة الزوينة أننا عندنا نفس النهار ديال عيد الميلاد، واخا ماشي نفس العام.',
    'كل عام كيدوز، كنتأكد أكثر بلي كاينين ناس قلال… ناس ولاد الناس، عزيز عليهم الخير.',
    'نتي عزيزة عليا بزاف، وبغيت ندير شي حاجة ولو بسيطة نهديها ليك، كعربون صداقة ومعزة.',
    'شكراً على كل لحظة زوينة، على كل ابتسامة، وعلى كل مساعدة قدمتيها ليا فهاد السنين اللي دازو. وبصراحة، كنفتاخر بيك بزاف.',
    'كنتمنى ليك مسيرة موفقة فالدومين ديالك، وإن شاء الله نشوفك فبلاصة زوينة بزاف تليق بيك. الله يحفظك، يفرحك، ويعطيك كل ما تمنيتي.',
  ],
  signoff: 'Joyeux anniversaire, Maryamou.',
}

export type Trait = { key: string; value: string; kind: 'string' | 'number' | 'color' | 'keyword'; note: string }

export const traits = {
  title: 'كيفاش كنشوفك',
  hint: 'كليكي على كل سطر',
  items: [
    { key: 'heart', value: '"pure"', kind: 'string', note: 'قلبك نقي وصافي، وهادشي اللي كيخليك مميزة. والناس الزوينين بصح، زوينين فالتعامل ديالهم مع الناس، ماشي غير فالمظهر.' },
    { key: 'smile', value: '"beautiful"', kind: 'string', note: 'ضحكتك زوينة… خليك ديما مبتسمة.' },
    { key: 'mind', value: '"brilliant"', kind: 'string', note: 'ذكية ومجتهدة، وكتعاوني الناس اللي محتاجين… بحالي أنا.' },
    { key: 'friendship', value: 'Infinity', kind: 'number', note: 'دازو سنين عرفتك فيهم مزيان: هضرنا، تناقشنا، حكيتي ليا وحكيت ليك، عاونتيني وعاونتك. وكنقدّر بزاف داكشي اللي كديري معايا.' },
    { key: 'favoriteColor', value: '"#2F6BFF"', kind: 'color', note: 'الأزرق: لون صافي، كيعبر على الهدوء وعلى الجمال… ونتي أبو الجمال.' },
    { key: 'placeInMyLife', value: 'huge', kind: 'keyword', note: 'بلاصتك عندي كبيرة بزاف، وما نقدرش نعبر عليها. صافي.' },
  ] as Trait[],
}

export const gallery = {
  title: 'شوية ديال الصور',
  kicker: 'git log --graph',
  heroUrl: 'maryam.dev/on-stage',
  heroLine: 'On stage, like a pro.',
  commits: [
    { hash: 'a3f9c1e', msg: 'feat: add the sweetest smile', ar: 'ضحكة زوينة' },
    { hash: '7b2d04a', msg: 'style: set theme to blue 💙', ar: 'الأزرق كيليق ليك' },
    { hash: 'e81c5f9', msg: 'chore: touch grass 🌿', ar: 'بين الشجر' },
    { hash: '4c6a2d1', msg: 'refactor: elegance++', ar: 'أبو الجمال' },
  ],
  hint: 'كليكي على شي صورة',
}

export const wishes = {
  file: 'wishes.test.ts',
  title: 'أمنيات… فيهم غير ✓',
  describe: "describe('Maryamou — the new year', () => { … })",
  run: 'npm test',
  tests: [
    { it: 'should be full of success, in shaa Allah', ar: 'عام مليء بالنجاحات إن شاء الله، فالخدمة وفالقراية' },
    { it: 'should come with health', ar: 'نتمنى ليك الصحة والعافية' },
    { it: 'should keep you on top', ar: 'كل عام ونتي الفوق' },
    { it: 'should bring only good', ar: 'نتمنى ليك كل ما هو خير، وفيما اختارو الله ليك' },
    { it: 'should keep that heart and soul', ar: 'تبقاي ديما بحال هكا: بهاد القلب الزوين وبهاد الروح الجميلة' },
    { it: 'should protect the ones you love', ar: 'الله يحفظ ليك قاع الناس اللي كتبغي واللي عزاز عليك' },
  ],
  summary: 'Tests: 6 passed, 6 total ✨',
}

export const cake = {
  title: 'تمنّاي شي أمنية…',
  sub: 'ومن بعد طفّي الشميعات',
  tap: 'كليكي على الشمع باش تطفيه',
  mic: 'ولا نفخي فالميكرو',
  micOn: 'كنسمع… نفخي!',
  deploy: '✓ Deployed to production — maryamou@new-year',
  final1: 'هابي شميعات مريمو 💙',
  final2: 'كل عام ونتي الفوق.',
  replay: 'cd ~ && start again',
}
