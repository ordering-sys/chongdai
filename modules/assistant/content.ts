import type { landingContent } from "@/modules/landing/content";

/** Answers taken from the landing page's FAQ, so the two never disagree. */
export type FaqId = (typeof landingContent)["en"]["faq"]["items"][number]["id"];
/** Answers written only for the chat. */
export type ChatId = keyof typeof en.answers;
export type TopicId = FaqId | ChatId;

/** `{basic}`, `{premium}`, `{upgrade}` and the plan limits are filled in from the live prices and `PLANS`. */
const en = {
  open: "Open chat help",
  close: "Close chat",
  title: "Chongdai help",
  sub: "Automatic answers, any time",
  log: "Conversation",
  hello: "Hello! What would you like to know about Chongdai? Pick a question, or type your own.",
  suggestions: "Suggested questions",
  placeholder: "Type your question",
  send: "Send",
  you: "You",
  unknown: "Sorry, I don't have an answer for that. Try other words, pick a question below, or email us.",
  email: "Email us",
  ai: {
    title: "Chongdai sales assistant",
    sub: "AI assistant, replies in seconds",
    hello: "Hello! I'm Chongdai's AI assistant. What are you planning? I can help you pick a plan and a design.",
    placeholder: "Ask me anything about Chongdai",
    note: "AI can make mistakes. Please don't share private details.",
    typing: "Writing a reply",
    limit: "I've reached my limit for now, so here is a short ready-made answer. Our team can help with the rest.",
    actions: { create: "Create your invitation", templates: "See the designs", pricing: "Compare plans", sample: "See a sample", contact: "Talk to our team" },
  },
  answers: {
    price: { q: "How much does it cost?", a: "Basic is {basic} and Premium is {premium}. You pay once per invitation, when you publish. Building and previewing are free." },
    plans: { q: "Basic or Premium: what's the difference?", a: "Basic has {basicPhotos} photos, a simple tap-to-open cover and up to {basicRsvps} RSVPs. Premium has {premiumPhotos} photos, an opening animation, your own song, unlimited RSVPs, a personal link for each guest, a guest list download and the gift ledger." },
    start: { q: "How do I make an invitation?", a: "Choose a design, fill in your names, date, venue and photos, then pay by KHQR and share the link. It takes about 10 minutes." },
    pay: { q: "How do I pay?", a: "By KHQR: scan the code on the payment page with ABA, ACLEDA or Wing. Your invitation goes live once the payment is confirmed. You can also choose “Pay through Telegram” there and pay with our team's help." },
    designs: { q: "Can I see the designs first?", a: "Yes. You can preview every design in full on this page, free and without signing in." },
    personal: { q: "Can each guest get their own link?", a: "Yes, with Premium. Each personal link greets the guest by title and name, and shows you who replied." },
    media: { q: "Can I add my own photos and music?", a: "Yes. Basic takes {basicPhotos} photos and Premium takes {premiumPhotos}. Both have built-in songs; uploading your own song needs Premium." },
    language: { q: "Is it in Khmer and English?", a: "Yes. Every invitation has both languages, and guests can switch between them." },
    signin: { q: "How do I sign in?", a: "With Google, or with a 6-digit code we send to your email. There is no password. Your guests never need an account." },
    refund: { q: "Can I get a refund?", a: "If you paid but your invitation was not published because of a problem on our side, contact us within 30 days and we will fix it or refund you. Once it is published, payments are not refundable, except where the law requires it." },
    contact: { q: "How do I contact you?", a: "Email us at {email}. Please don't send passwords or bank details." },
    hello: { q: "Hello", a: "Hello! Ask me about prices, designs, payment, or guest replies." },
    thanks: { q: "Thank you", a: "You're welcome! We wish you a beautiful celebration." },
  },
  tour: { show: "Show me", create: "Show me how to make one", starting: "Follow the pointer" },
  links: { pricing: "Compare plans", templates: "See the designs", create: "Create your invitation", terms: "Read the terms" },
};

const km = {
  open: "បើកជំនួយឆាត",
  close: "បិទឆាត",
  title: "ជំនួយ Chongdai",
  sub: "ឆ្លើយតបស្វ័យប្រវត្តិ គ្រប់ពេល",
  log: "ការសន្ទនា",
  hello: "សួស្ដី! តើអ្នកចង់ដឹងអ្វីអំពី Chongdai? ជ្រើសរើសសំណួរ ឬសរសេរសំណួររបស់អ្នក។",
  suggestions: "សំណួរណែនាំ",
  placeholder: "សរសេរសំណួររបស់អ្នក",
  send: "ផ្ញើ",
  you: "អ្នក",
  unknown: "សូមទោស ខ្ញុំមិនមានចម្លើយសម្រាប់សំណួរនេះទេ។ សាកប្រើពាក្យផ្សេង ជ្រើសរើសសំណួរខាងក្រោម ឬផ្ញើអ៊ីមែលមកយើង។",
  email: "ផ្ញើអ៊ីមែលមកយើង",
  ai: {
    title: "ជំនួយការលក់ Chongdai",
    sub: "ជំនួយការ AI ឆ្លើយតបភ្លាមៗ",
    hello: "សួស្ដី! ខ្ញុំជាជំនួយការ AI របស់ Chongdai។ តើអ្នកកំពុងរៀបចំកម្មវិធីអ្វី? ខ្ញុំអាចជួយជ្រើសរើសកញ្ចប់ និងគំរូដែលសមនឹងអ្នក។",
    placeholder: "សួរអំពី Chongdai",
    note: "AI អាចមានកំហុស។ សូមកុំផ្ញើព័ត៌មានឯកជន។",
    typing: "កំពុងសរសេរចម្លើយ",
    limit: "ពេលនេះខ្ញុំឆ្លើយដល់ចំនួនកំណត់ហើយ ដូច្នេះនេះជាចម្លើយខ្លីដែលមានស្រាប់។ ក្រុមការងារយើងអាចជួយបន្ថែម។",
    actions: { create: "បង្កើតលិខិតអញ្ជើញ", templates: "មើលគំរូ", pricing: "ប្រៀបធៀបកញ្ចប់", sample: "មើលឧទាហរណ៍", contact: "និយាយជាមួយក្រុមការងារ" },
  },
  answers: {
    price: { q: "តម្លៃប៉ុន្មាន?", a: "កញ្ចប់មូលដ្ឋាន {basic} និងកញ្ចប់ពិសេស {premium}។ បង់តែម្ដងក្នុងមួយលិខិតអញ្ជើញ ពេលផ្សព្វផ្សាយ។ ការបង្កើត និងមើលជាមុន ឥតគិតថ្លៃ។" },
    plans: { q: "កញ្ចប់មូលដ្ឋាន និងពិសេស ខុសគ្នាដូចម្ដេច?", a: "កញ្ចប់មូលដ្ឋានមានរូបថត {basicPhotos} សន្លឹក គម្របចុចបើកធម្មតា និង RSVP រហូតដល់ {basicRsvps}។ កញ្ចប់ពិសេសមានរូបថត {premiumPhotos} សន្លឹក ចលនាបើកធៀប បទចម្រៀងផ្ទាល់ខ្លួន RSVP គ្មានកំណត់ តំណផ្ទាល់ខ្លួនសម្រាប់ភ្ញៀវម្នាក់ៗ ការទាញយកបញ្ជីភ្ញៀវ និងបញ្ជីចំណងដៃ។" },
    start: { q: "តើបង្កើតលិខិតអញ្ជើញដោយរបៀបណា?", a: "ជ្រើសរើសគំរូ បំពេញឈ្មោះ កាលបរិច្ឆេទ ទីកន្លែង និងរូបថត បន្ទាប់មកបង់តាម KHQR ហើយចែករំលែកតំណ។ ចំណាយពេលប្រហែល ១០ នាទី។" },
    pay: { q: "តើបង់ប្រាក់ដោយរបៀបណា?", a: "បង់តាម KHQR៖ ស្កេនកូដនៅទំព័របង់ប្រាក់ដោយ ABA, ACLEDA ឬ Wing។ លិខិតអញ្ជើញរបស់អ្នកនឹងផ្សព្វផ្សាយ ពេលការបង់ប្រាក់ត្រូវបានបញ្ជាក់។ អ្នកក៏អាចជ្រើស “បង់ប្រាក់តាម Telegram” នៅទំព័រនោះ ដើម្បីឱ្យក្រុមការងារយើងជួយ។" },
    designs: { q: "តើអាចមើលគំរូជាមុនបានទេ?", a: "បាន។ អ្នកអាចមើលគំរូនីមួយៗពេញលេញនៅលើទំព័រនេះ ឥតគិតថ្លៃ និងមិនចាំបាច់ចូលគណនី។" },
    personal: { q: "តើភ្ញៀវម្នាក់ៗអាចមានតំណផ្ទាល់ខ្លួនបានទេ?", a: "បាន ជាមួយកញ្ចប់ពិសេស។ តំណផ្ទាល់ខ្លួនស្វាគមន៍ភ្ញៀវតាមងារ និងឈ្មោះ ហើយបង្ហាញអ្នកថានរណាបានឆ្លើយតប។" },
    media: { q: "តើអាចដាក់រូបថត និងចម្រៀងផ្ទាល់ខ្លួនបានទេ?", a: "បាន។ កញ្ចប់មូលដ្ឋានដាក់រូបថតបាន {basicPhotos} សន្លឹក និងកញ្ចប់ពិសេស {premiumPhotos} សន្លឹក។ កញ្ចប់ទាំងពីរមានបទចម្រៀងស្រាប់ ប៉ុន្តែការបង្ហោះចម្រៀងផ្ទាល់ខ្លួនត្រូវការកញ្ចប់ពិសេស។" },
    language: { q: "តើមានភាសាខ្មែរ និងអង់គ្លេសទេ?", a: "មាន។ លិខិតអញ្ជើញនីមួយៗមានទាំងពីរភាសា ហើយភ្ញៀវអាចប្ដូរភាសាបាន។" },
    signin: { q: "តើចូលគណនីដោយរបៀបណា?", a: "ចូលដោយ Google ឬដោយលេខកូដ ៦ ខ្ទង់ ដែលយើងផ្ញើទៅអ៊ីមែលរបស់អ្នក។ មិនមានពាក្យសម្ងាត់ទេ។ ភ្ញៀវរបស់អ្នកមិនចាំបាច់មានគណនីឡើយ។" },
    refund: { q: "តើអាចសុំប្រាក់វិញបានទេ?", a: "ប្រសិនបើអ្នកបានបង់ប្រាក់ ប៉ុន្តែលិខិតអញ្ជើញមិនត្រូវបានផ្សព្វផ្សាយដោយសារបញ្ហាខាងយើង សូមទាក់ទងយើងក្នុងរយៈពេល ៣០ ថ្ងៃ យើងនឹងដោះស្រាយ ឬសងប្រាក់វិញ។ ក្រោយពេលផ្សព្វផ្សាយ ប្រាក់មិនអាចសងវិញបានទេ លើកលែងតែច្បាប់តម្រូវ។" },
    contact: { q: "តើទាក់ទងអ្នកដោយរបៀបណា?", a: "ផ្ញើអ៊ីមែលមកយើងតាម {email}។ សូមកុំផ្ញើពាក្យសម្ងាត់ ឬព័ត៌មានធនាគារ។" },
    hello: { q: "សួស្ដី", a: "សួស្ដី! សួរខ្ញុំអំពីតម្លៃ គំរូ ការបង់ប្រាក់ ឬការឆ្លើយតបរបស់ភ្ញៀវ។" },
    thanks: { q: "អរគុណ", a: "មិនអីទេ! សូមជូនពរឱ្យកម្មវិធីរបស់អ្នកប្រព្រឹត្តទៅដោយរីករាយ។" },
  },
  tour: { show: "បង្ហាញខ្ញុំ", create: "បង្ហាញខ្ញុំពីរបៀបបង្កើត", starting: "សូមតាមដានសញ្ញាព្រួញ" },
  links: { pricing: "ប្រៀបធៀបកញ្ចប់", templates: "មើលគំរូ", create: "បង្កើតលិខិតអញ្ជើញ", terms: "អានលក្ខខណ្ឌ" },
} satisfies typeof en;

export const assistantContent = { km, en };
