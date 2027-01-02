import { PLANS } from "@/lib/mock-data";
import { formatPlanPrice, type PlanPrices } from "@/modules/plans/prices";
import { COMPANY } from "@/lib/company";
import { toKhmerNumerals } from "@/lib/khmer";
import type { LegalDoc, PhotoCredit } from "@/modules/legal/components/LegalPage";
import { ACTIVITY_LOG_MONTHS, DRAFT_IDLE_MONTHS, PAYMENT_DETAIL_DAYS, PURGE_GRACE_DAYS } from "@/modules/retention/lib/policy";

/* ─── Shared page chrome ─────────────────────────────────────────────── */

const uiEn = {
  updated: "Last updated:",
  langHint: "use the language menu above to switch language",
  contactTitle: "Contact us",
  contactBody: {
    privacy: "Questions or requests about your privacy or your data:",
    terms: "Questions about these terms:",
  },
  read: { privacy: "Read the Privacy Policy", terms: "Read the Terms of Service" },
  home: "Back to Chongdai",
  contents: "On this page",
  newTab: "(opens in a new tab)",
};

const uiKm: typeof uiEn = {
  updated: "កែប្រែចុងក្រោយ៖",
  langHint: "ចុចម៉ឺនុយភាសា ខាងលើ ដើម្បីប្ដូរភាសា",
  contactTitle: "ទាក់ទងយើង",
  contactBody: {
    privacy: "សម្រាប់សំណួរ ឬសំណើអំពីឯកជនភាព ឬទិន្នន័យរបស់អ្នក៖",
    terms: "សម្រាប់សំណួរអំពីលក្ខខណ្ឌទាំងនេះ៖",
  },
  read: { privacy: "អានគោលការណ៍ឯកជនភាព", terms: "អានលក្ខខណ្ឌប្រើប្រាស់" },
  home: "ត្រឡប់ទៅ Chongdai",
  contents: "មាតិកា",
  newTab: "(បើកក្នុងផ្ទាំងថ្មី)",
};

export const legalUi = { km: uiKm, en: uiEn };

/* ─── Privacy Policy ─────────────────────────────────────────────────── */

const GOOGLE_POLICY = "https://developers.google.com/terms/api-services-user-data-policy";

const privacyEn: LegalDoc = {
  title: "Privacy Policy",
  intro: `This policy explains what information Chongdai ("we") collects when you use our service, how we use it, and the choices you have. Chongdai is run by ${COMPANY.name}, ${COMPANY.cityEn}, Cambodia.`,
  sections: [
    {
      heading: "Information we collect",
      body: [
        "From hosts (people who create invitations):",
        {
          list: [
            "Your email address, used to sign you in.",
            "If you sign in with Google: your name, email address and Google account ID. We don't receive your Google password, contacts, files or any other Google data.",
            "Your language choice (Khmer or English).",
            "The invitation content you enter: the names of the bride, groom and their parents (for a birthday: the name and age of the person whose birthday it is, how they are related to you, and the names of the hosts), the event date, time and schedule, the venue name, address and map location, photos, music you upload, and your gift KHQR image and note.",
            "Payment records: the plan, amount, currency, payment reference and status. You pay by scanning a KHQR code in your own banking app, so we never receive your bank login, card number or account balance.",
            "With Premium, the names and titles of guests you invite by name. Only add people you are actually inviting.",
            "With Premium, the gifts you choose to record in your gift ledger: who gave them, the amount or item, which side they are from, and your notes. This is a record you type in yourself; we don't receive, check or move gift money.",
          ],
        },
        "From guests (people who open an invitation):",
        {
          list: [
            "If you reply to an invitation: your name, whether you will attend, how many people are coming, and any message you write.",
            "We count how many times an invitation is opened, but we don't record who opened it, except on a personal invitation link: then we record when that link was first opened, so the host knows you received it. Anyone the link is forwarded to sees your name on it.",
          ],
        },
        "From visitors who use the chat on our home page: what you type there is sent to our AI provider so it can write a reply. We don't store the conversation; it disappears when you leave or reload the page. To prevent abuse, we count replies using a coded form of your IP address, deleted within about 2 days. Please don't type private details in the chat.",
        "We don't use advertising or analytics trackers. We use one cookie to keep hosts signed in, and your browser stores your language choice.",
      ],
    },
    {
      heading: "Google sign-in",
      body: [
        "When you choose Continue with Google, Google shares your name, email address and Google account ID with us. We use them only to create your account, sign you in and show your name in the app.",
        "We don't use Google user data for advertising, we don't sell it, and we don't share it with anyone except the service providers listed below that run the app. No person reads it, except to fix a problem you ask us about, for security, or where the law requires it.",
        {
          text: "Chongdai's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
          link: { label: "Google API Services User Data Policy", href: GOOGLE_POLICY },
        },
      ],
    },
    {
      heading: "How we use information",
      body: [
        {
          list: [
            "To sign you in and keep your account secure.",
            "To build, show and host your invitation at its link.",
            "To show you your guests' replies and how many times your invitation was opened.",
            "To process payments and publish your invitation.",
            "To send sign-in codes and important messages about your account or payments.",
            "To prevent abuse and fix problems.",
            "To keep a record of every change our staff make to an account, invitation or payment (such as confirming a payment by hand or taking an invitation offline): who made it, when, and why.",
            "To keep an activity log of what happens in the app, so we can give support and spot misuse: sign-ins, and when an invitation is created, edited, published, paid for, replied to or deleted. It says which part was changed, never what was written, who replied or what a gift was.",
          ],
        },
        "We don't sell personal information, and we don't use it for advertising.",
      ],
    },
    {
      heading: "Who can see your information",
      body: [
        {
          list: [
            "A published invitation is public: anyone with its link can see everything on it, including photos, the venue and the gift KHQR. Only add what you are happy for your guests to see and share.",
            "Draft invitations are visible only to you.",
            "Guest replies are visible only to the host of that invitation and to us.",
            "Your gift ledger is visible only to you and to us. Guests never see it.",
            "\"Us\" means a small number of authorised Chongdai staff, who use an internal admin console to give support, confirm payments and enforce our terms. They can see account, invitation and payment details, but never your Google password or bank details, which we don't receive.",
            "The service providers that run the app for us (below).",
          ],
        },
      ],
    },
    {
      heading: "Service providers",
      body: [
        "We use these providers to run Chongdai. They process data only on our instructions:",
        {
          list: [
            "Supabase: database, file storage and sign-in.",
            "Google: sign-in with Google.",
            "Our email provider: sending sign-in codes.",
            "Our hosting provider: serving the website.",
            "Alibaba Cloud (Model Studio, Singapore): writing the AI replies in the chat on our home page. It receives the chat messages and normally keeps them for no more than 30 days, or longer where the law or the security of its service requires it.",
            "Bakong (National Bank of Cambodia): processing KHQR payments.",
          ],
        },
        "Some of these providers store data on servers outside Cambodia. We may also disclose information when the law of the Kingdom of Cambodia requires it.",
      ],
    },
    {
      heading: "How long we keep it",
      body: [
        {
          list: [
            "Your account stays open until you ask us to delete it.",
            `Published invitations stay online for ${PLANS.basic.onlineMonths} months after the event date with Basic, or ${PLANS.premium.onlineMonths} months with Premium. The period counts from the event date, but from no later than 12 months after you publish.`,
            "With a Custom plan, we agree the online period with you in writing before you pay. Everything else in this section applies the same way once that period ends.",
            `After that, the link shows only the couple's names (or the name of the person whose birthday it is), the date and a note that the invitation has ended. ${PURGE_GRACE_DAYS} days later we delete its photos, music, gift KHQR, event details, guest replies, guest list, gift ledger and view counts. We keep the names, date and link so the link can keep saying that the invitation has ended.`,
            `Unpaid drafts that you haven't edited for ${DRAFT_IDLE_MONTHS} months are deleted, together with their photos and music.`,
            `We delete unfinished payment attempts after ${PAYMENT_DETAIL_DAYS} days. For completed payments we keep the amount, plan, date and reference for as long as accounting and tax rules require, and delete the other details from the payment provider after ${PAYMENT_DETAIL_DAYS} days.`,
            `We delete activity log entries after ${ACTIVITY_LOG_MONTHS} months, or when you ask us to delete your account.`,
            "When you ask us to delete your account, we delete your invitations, photos, music, guest replies and gift ledgers. We keep payment records, no longer linked to your account, where accounting and tax rules require it.",
            "Deleted data can stay in our backups for up to 30 days before it is overwritten.",
          ],
        },
      ],
    },
    {
      heading: "Your choices",
      body: [
        {
          list: [
            "You can see and change your invitation content in the editor at any time.",
            "You can see your guests' replies on your invitation's dashboard until they are deleted. With Premium you can also download them as a file.",
            "You can ask us for a copy of your data, ask us to correct it, or ask us to delete your account. Email us from your account's email address.",
            "Guests who want their reply removed can ask the host, or email us with the invitation link.",
          ],
        },
      ],
    },
    {
      heading: "Security",
      body: [
        "We use encrypted connections (HTTPS) and access rules in our database, so each host can see only their own invitations and guest replies. Only authorised staff can use our admin console, and every change they make is logged with a reason. No system is perfectly secure, so please keep your email account safe.",
      ],
    },
    {
      heading: "Children",
      body: [
        "You must be 18 or older to create an account. A birthday invitation can be about a child. Only the child's parent or guardian, or an adult with their permission, may add the child's name, age and photos. We ask for the age, never the birth date. Anyone with the link can see the invitation, so share it only with people you trust. A parent or guardian can ask us to remove a child's information at any time.",
      ],
    },
    {
      heading: "Changes to this policy",
      body: [
        "If we change this policy, we will update the date at the top. If a change is significant, we will tell hosts by email or in the app.",
      ],
    },
  ],
};

const privacyKm: LegalDoc = {
  title: "គោលការណ៍ឯកជនភាព",
  intro: `គោលការណ៍នេះពន្យល់អំពីព័ត៌មានដែល Chongdai («យើង») ប្រមូល នៅពេលអ្នកប្រើសេវាកម្មរបស់យើង របៀបដែលយើងប្រើព័ត៌មាននោះ និងជម្រើសដែលអ្នកមាន។ Chongdai ដំណើរការដោយ ${COMPANY.name} ${COMPANY.cityKm} ប្រទេសកម្ពុជា។`,
  sections: [
    {
      heading: "ព័ត៌មានដែលយើងប្រមូល",
      body: [
        "ពីម្ចាស់កម្មវិធី (អ្នកបង្កើតលិខិតអញ្ជើញ)៖",
        {
          list: [
            "អាសយដ្ឋានអ៊ីមែលរបស់អ្នក សម្រាប់ចូលគណនី។",
            "ប្រសិនបើអ្នកចូលគណនីតាម Google៖ ឈ្មោះ អាសយដ្ឋានអ៊ីមែល និងលេខសម្គាល់គណនី Google របស់អ្នក។ យើងមិនទទួលបានពាក្យសម្ងាត់ Google បញ្ជីទំនាក់ទំនង ឯកសារ ឬទិន្នន័យ Google ផ្សេងទៀតរបស់អ្នកទេ។",
            "ភាសាដែលអ្នកជ្រើសរើស (ខ្មែរ ឬអង់គ្លេស)។",
            "ខ្លឹមសារលិខិតអញ្ជើញដែលអ្នកបញ្ចូល៖ ឈ្មោះកូនកំលោះ កូនក្រមុំ និងមាតាបិតា (សម្រាប់ខួបកំណើត៖ ឈ្មោះ និងអាយុរបស់ម្ចាស់ខួបកំណើត ត្រូវជាអ្វីនឹងអ្នក និងឈ្មោះអ្នកអញ្ជើញ) កាលបរិច្ឆេទ ម៉ោង និងកម្មវិធី ឈ្មោះទីកន្លែង អាសយដ្ឋាន និងទីតាំងលើផែនទី រូបថត តន្ត្រីដែលអ្នកបង្ហោះ និងរូប KHQR ព្រមទាំងកំណត់ចំណាំសម្រាប់ចំណងដៃ។",
            "កំណត់ត្រាការបង់ប្រាក់៖ កញ្ចប់ ចំនួនទឹកប្រាក់ រូបិយប័ណ្ណ លេខយោង និងស្ថានភាពនៃការបង់ប្រាក់។ អ្នកបង់ប្រាក់ដោយស្កេន KHQR ក្នុងកម្មវិធីធនាគាររបស់អ្នកផ្ទាល់ ដូច្នេះយើងមិនដែលទទួលបានព័ត៌មានចូលគណនីធនាគារ លេខកាត ឬសមតុល្យគណនីរបស់អ្នកទេ។",
            "សម្រាប់កញ្ចប់ពិសេស៖ ឈ្មោះ និងគោរមងាររបស់ភ្ញៀវដែលអ្នកអញ្ជើញតាមឈ្មោះ។ សូមបញ្ចូលតែអ្នកដែលអ្នកពិតជាអញ្ជើញប៉ុណ្ណោះ។",
            "សម្រាប់កញ្ចប់ពិសេស៖ ចំណងដៃដែលអ្នកជ្រើសកត់ត្រាក្នុងបញ្ជីចំណងដៃ៖ អ្នកណាជូន ចំនួនទឹកប្រាក់ ឬអំណោយ ខាងប្រុស ឬខាងស្រី និងកំណត់ចំណាំរបស់អ្នក។ នេះជាកំណត់ត្រាដែលអ្នកវាយបញ្ចូលដោយខ្លួនឯង យើងមិនទទួល មិនពិនិត្យ ឬមិនផ្ទេរប្រាក់ចំណងដៃទេ។",
          ],
        },
        "ពីភ្ញៀវ (អ្នកបើកមើលលិខិតអញ្ជើញ)៖",
        {
          list: [
            "ប្រសិនបើអ្នកឆ្លើយតបលិខិតអញ្ជើញ៖ ឈ្មោះរបស់អ្នក ថាតើអ្នកនឹងចូលរួមឬអត់ ចំនួនអ្នកដែលមកជាមួយ និងសារដែលអ្នកសរសេរ។",
            "យើងរាប់ចំនួនដងដែលលិខិតអញ្ជើញត្រូវបានបើក ប៉ុន្តែមិនកត់ត្រាថាអ្នកណាជាអ្នកបើកទេ លើកលែងតែតំណលិខិតអញ្ជើញផ្ទាល់ឈ្មោះ៖ ពេលនោះយើងកត់ត្រាពេលដែលតំណនោះត្រូវបានបើកលើកដំបូង ដើម្បីឱ្យម្ចាស់កម្មវិធីដឹងថាអ្នកបានទទួល។ អ្នកណាដែលទទួលតំណនោះបន្ត នឹងឃើញឈ្មោះរបស់អ្នកនៅលើវា។",
          ],
        },
        "ពីអ្នកប្រើឆាតនៅទំព័រដើម៖ អ្វីដែលអ្នកសរសេរក្នុងឆាត ត្រូវបានផ្ញើទៅអ្នកផ្ដល់សេវា AI របស់យើង ដើម្បីសរសេរចម្លើយ។ យើងមិនរក្សាទុកការសន្ទនាទេ វានឹងបាត់ពេលអ្នកចាកចេញ ឬផ្ទុកទំព័រឡើងវិញ។ ដើម្បីការពារការប្រើប្រាស់ខុស យើងរាប់ចំនួនចម្លើយដោយប្រើអាសយដ្ឋាន IP របស់អ្នកជាទម្រង់កូដ ដែលត្រូវលុបក្នុងរយៈពេលប្រហែល ២ ថ្ងៃ។ សូមកុំសរសេរព័ត៌មានឯកជនក្នុងឆាត។",
        "យើងមិនប្រើកម្មវិធីតាមដានសម្រាប់ការផ្សាយពាណិជ្ជកម្ម ឬការវិភាគទេ។ យើងប្រើខូគី (cookie) មួយ ដើម្បីរក្សាការចូលគណនីរបស់ម្ចាស់កម្មវិធី ហើយកម្មវិធីរុករករបស់អ្នករក្សាទុកភាសាដែលអ្នកជ្រើសរើស។",
      ],
    },
    {
      heading: "ការចូលគណនីតាម Google",
      body: [
        "នៅពេលអ្នកជ្រើសរើស «បន្តជាមួយ Google» Google ចែករំលែកឈ្មោះ អាសយដ្ឋានអ៊ីមែល និងលេខសម្គាល់គណនី Google របស់អ្នកមកយើង។ យើងប្រើព័ត៌មាននេះតែដើម្បីបង្កើតគណនី ចូលគណនី និងបង្ហាញឈ្មោះរបស់អ្នកក្នុងកម្មវិធីប៉ុណ្ណោះ។",
        "យើងមិនប្រើទិន្នន័យអ្នកប្រើប្រាស់ Google សម្រាប់ការផ្សាយពាណិជ្ជកម្ម មិនលក់ និងមិនចែករំលែកវាជាមួយអ្នកណាឡើយ លើកលែងតែអ្នកផ្ដល់សេវាដែលដំណើរការកម្មវិធីនេះ ដូចមានរាយខាងក្រោម។ គ្មាននរណាម្នាក់អានទិន្នន័យនេះទេ លើកលែងតែដើម្បីដោះស្រាយបញ្ហាដែលអ្នកស្នើសុំ ដើម្បីសុវត្ថិភាព ឬតាមការតម្រូវរបស់ច្បាប់។",
        {
          text: "ការប្រើប្រាស់ និងការផ្ទេរព័ត៌មានដែល Chongdai ទទួលបានពី Google APIs គោរពតាមគោលការណ៍ទិន្នន័យអ្នកប្រើប្រាស់នៃសេវា Google API រួមទាំងតម្រូវការប្រើប្រាស់មានកំណត់ (Limited Use)។",
          link: { label: "Google API Services User Data Policy", href: GOOGLE_POLICY },
        },
      ],
    },
    {
      heading: "របៀបដែលយើងប្រើព័ត៌មាន",
      body: [
        {
          list: [
            "ដើម្បីឱ្យអ្នកចូលគណនី និងរក្សាសុវត្ថិភាពគណនីរបស់អ្នក។",
            "ដើម្បីបង្កើត បង្ហាញ និងផ្ទុកលិខិតអញ្ជើញរបស់អ្នកនៅតំណរបស់វា។",
            "ដើម្បីបង្ហាញការឆ្លើយតបរបស់ភ្ញៀវ និងចំនួនដងដែលលិខិតអញ្ជើញរបស់អ្នកត្រូវបានបើក។",
            "ដើម្បីដំណើរការការបង់ប្រាក់ និងផ្សព្វផ្សាយលិខិតអញ្ជើញរបស់អ្នក។",
            "ដើម្បីផ្ញើលេខកូដចូលគណនី និងសារសំខាន់ៗអំពីគណនី ឬការបង់ប្រាក់របស់អ្នក។",
            "ដើម្បីការពារការរំលោភបំពាន និងដោះស្រាយបញ្ហា។",
            "ដើម្បីកត់ត្រារាល់ការផ្លាស់ប្ដូរដែលបុគ្គលិករបស់យើងធ្វើលើគណនី លិខិតអញ្ជើញ ឬការបង់ប្រាក់ (ដូចជាការបញ្ជាក់ការបង់ប្រាក់ដោយដៃ ឬការបិទលិខិតអញ្ជើញ)៖ អ្នកណាជាអ្នកធ្វើ ពេលណា និងហេតុអ្វី។",
            "ដើម្បីរក្សាទុកកំណត់ត្រាសកម្មភាពក្នុងកម្មវិធី សម្រាប់ផ្ដល់ជំនួយ និងរកឃើញការប្រើប្រាស់មិនត្រឹមត្រូវ៖ ការចូលគណនី និងពេលលិខិតអញ្ជើញត្រូវបានបង្កើត កែសម្រួល ផ្សព្វផ្សាយ បង់ប្រាក់ ឆ្លើយតប ឬលុប។ កំណត់ត្រានេះប្រាប់តែផ្នែកណាដែលបានកែ មិនរក្សាទុកអ្វីដែលបានសរសេរ អ្នកណាបានឆ្លើយតប ឬចំណងដៃអ្វីឡើយ។",
          ],
        },
        "យើងមិនលក់ព័ត៌មានផ្ទាល់ខ្លួន ហើយមិនប្រើវាសម្រាប់ការផ្សាយពាណិជ្ជកម្មទេ។",
      ],
    },
    {
      heading: "អ្នកណាអាចមើលឃើញព័ត៌មានរបស់អ្នក",
      body: [
        {
          list: [
            "លិខិតអញ្ជើញដែលបានផ្សព្វផ្សាយគឺជាសាធារណៈ៖ អ្នកណាដែលមានតំណ អាចមើលឃើញអ្វីៗទាំងអស់នៅលើវា រួមទាំងរូបថត ទីកន្លែង និងរូប KHQR ចំណងដៃ។ សូមបញ្ចូលតែព័ត៌មានដែលអ្នកពេញចិត្តឱ្យភ្ញៀវមើល និងចែករំលែកប៉ុណ្ណោះ។",
            "លិខិតអញ្ជើញព្រាង មានតែអ្នកទេដែលអាចមើលឃើញ។",
            "ការឆ្លើយតបរបស់ភ្ញៀវ មានតែម្ចាស់លិខិតអញ្ជើញនោះ និងយើងប៉ុណ្ណោះដែលអាចមើលឃើញ។",
            "បញ្ជីចំណងដៃរបស់អ្នក មានតែអ្នក និងយើងប៉ុណ្ណោះដែលអាចមើលឃើញ។ ភ្ញៀវមិនដែលឃើញវាទេ។",
            "«យើង» សំដៅលើបុគ្គលិក Chongdai មួយចំនួនតូចដែលមានការអនុញ្ញាត ដែលប្រើប្រព័ន្ធគ្រប់គ្រងផ្ទៃក្នុង ដើម្បីផ្ដល់ជំនួយ បញ្ជាក់ការបង់ប្រាក់ និងអនុវត្តលក្ខខណ្ឌរបស់យើង។ ពួកគេអាចមើលឃើញព័ត៌មានគណនី លិខិតអញ្ជើញ និងការបង់ប្រាក់ ប៉ុន្តែមិនដែលឃើញពាក្យសម្ងាត់ Google ឬព័ត៌មានធនាគាររបស់អ្នកទេ ព្រោះយើងមិនទទួលព័ត៌មានទាំងនោះ។",
            "អ្នកផ្ដល់សេវាដែលដំណើរការកម្មវិធីឱ្យយើង (ខាងក្រោម)។",
          ],
        },
      ],
    },
    {
      heading: "អ្នកផ្ដល់សេវា",
      body: [
        "យើងប្រើអ្នកផ្ដល់សេវាទាំងនេះ ដើម្បីដំណើរការ Chongdai។ ពួកគេដំណើរការទិន្នន័យតាមការណែនាំរបស់យើងតែប៉ុណ្ណោះ៖",
        {
          list: [
            "Supabase៖ មូលដ្ឋានទិន្នន័យ ការផ្ទុកឯកសារ និងការចូលគណនី។",
            "Google៖ ការចូលគណនីតាម Google។",
            "អ្នកផ្ដល់សេវាអ៊ីមែលរបស់យើង៖ ការផ្ញើលេខកូដចូលគណនី។",
            "អ្នកផ្ដល់សេវាបង្ហោះគេហទំព័ររបស់យើង៖ ការដំណើរការគេហទំព័រ។",
            "Alibaba Cloud (Model Studio ប្រទេសសិង្ហបុរី)៖ ការសរសេរចម្លើយ AI ក្នុងឆាតនៅទំព័រដើម។ ក្រុមហ៊ុននេះទទួលបានសារក្នុងឆាត ហើយជាធម្មតារក្សាទុកមិនលើសពី ៣០ ថ្ងៃ ឬយូរជាងនេះ ប្រសិនបើច្បាប់ ឬសុវត្ថិភាពនៃសេវារបស់ខ្លួនតម្រូវ។",
            "បាគង (ធនាគារជាតិនៃកម្ពុជា)៖ ការដំណើរការការបង់ប្រាក់ KHQR។",
          ],
        },
        "អ្នកផ្ដល់សេវាខ្លះរក្សាទុកទិន្នន័យនៅលើម៉ាស៊ីនមេនៅក្រៅប្រទេសកម្ពុជា។ យើងក៏អាចបង្ហាញព័ត៌មាន នៅពេលច្បាប់នៃព្រះរាជាណាចក្រកម្ពុជាតម្រូវ។",
      ],
    },
    {
      heading: "រយៈពេលរក្សាទុក",
      body: [
        {
          list: [
            "គណនីរបស់អ្នកនៅបើក រហូតដល់អ្នកស្នើឱ្យលុប។",
            `លិខិតអញ្ជើញដែលបានផ្សព្វផ្សាយ នៅលើបណ្ដាញរយៈពេល ${toKhmerNumerals(PLANS.basic.onlineMonths)} ខែ បន្ទាប់ពីថ្ងៃកម្មវិធី សម្រាប់កញ្ចប់មូលដ្ឋាន ឬ ${toKhmerNumerals(PLANS.premium.onlineMonths)} ខែ សម្រាប់កញ្ចប់ពិសេស។ រយៈពេលនេះរាប់ចាប់ពីថ្ងៃកម្មវិធី ប៉ុន្តែមិនយឺតជាង ${toKhmerNumerals(12)} ខែ បន្ទាប់ពីថ្ងៃដែលអ្នកផ្សព្វផ្សាយឡើយ។`,
            "សម្រាប់កញ្ចប់ផ្ទាល់ខ្លួន យើងព្រមព្រៀងរយៈពេលនៅលើបណ្ដាញជាមួយអ្នកជាលាយលក្ខណ៍អក្សរ មុនពេលអ្នកបង់ប្រាក់។ ចំណុចផ្សេងទៀតក្នុងផ្នែកនេះ អនុវត្តដូចគ្នា នៅពេលរយៈពេលនោះបញ្ចប់។",
            `បន្ទាប់មក តំណនឹងបង្ហាញតែឈ្មោះគូស្វាមីភរិយា (ឬឈ្មោះម្ចាស់ខួបកំណើត) កាលបរិច្ឆេទ និងសារថាលិខិតអញ្ជើញបានបញ្ចប់។ ${toKhmerNumerals(PURGE_GRACE_DAYS)} ថ្ងៃក្រោយមក យើងលុបរូបថត តន្ត្រី រូប KHQR ចំណងដៃ ព័ត៌មានកម្មវិធី ការឆ្លើយតបរបស់ភ្ញៀវ បញ្ជីភ្ញៀវ បញ្ជីចំណងដៃ និងចំនួនដងដែលបានបើកមើល។ យើងរក្សាទុកតែឈ្មោះ កាលបរិច្ឆេទ និងតំណ ដើម្បីឱ្យតំណនៅតែបង្ហាញថាលិខិតអញ្ជើញបានបញ្ចប់។`,
            `លិខិតអញ្ជើញព្រាងដែលមិនទាន់បង់ប្រាក់ ហើយអ្នកមិនបានកែសម្រួលរយៈពេល ${toKhmerNumerals(DRAFT_IDLE_MONTHS)} ខែ នឹងត្រូវលុប រួមទាំងរូបថត និងតន្ត្រីរបស់វា។`,
            `យើងលុបការបង់ប្រាក់ដែលមិនបានបញ្ចប់ បន្ទាប់ពី ${toKhmerNumerals(PAYMENT_DETAIL_DAYS)} ថ្ងៃ។ សម្រាប់ការបង់ប្រាក់ដែលបានបញ្ចប់ យើងរក្សាទុកចំនួនទឹកប្រាក់ កញ្ចប់ កាលបរិច្ឆេទ និងលេខយោង តាមរយៈពេលដែលច្បាប់គណនេយ្យ និងពន្ធដារតម្រូវ ហើយលុបព័ត៌មានលម្អិតផ្សេងទៀតពីអ្នកផ្ដល់សេវាបង់ប្រាក់ បន្ទាប់ពី ${toKhmerNumerals(PAYMENT_DETAIL_DAYS)} ថ្ងៃ។`,
            `យើងលុបកំណត់ត្រាសកម្មភាពបន្ទាប់ពី ${toKhmerNumerals(ACTIVITY_LOG_MONTHS)} ខែ ឬនៅពេលអ្នកស្នើឱ្យលុបគណនី។`,
            "នៅពេលអ្នកស្នើឱ្យលុបគណនី យើងលុបលិខិតអញ្ជើញ រូបថត តន្ត្រី ការឆ្លើយតបរបស់ភ្ញៀវ និងបញ្ជីចំណងដៃ។ យើងរក្សាទុកកំណត់ត្រាការបង់ប្រាក់ ដោយលែងភ្ជាប់ជាមួយគណនីរបស់អ្នក តាមតម្រូវការគណនេយ្យ និងពន្ធដារ។",
            `ទិន្នន័យដែលបានលុប អាចនៅសល់ក្នុងច្បាប់បម្រុងទុក (backup) របស់យើង រហូតដល់ ${toKhmerNumerals(30)} ថ្ងៃ មុនពេលត្រូវសរសេរជាន់លើ។`,
          ],
        },
      ],
    },
    {
      heading: "ជម្រើសរបស់អ្នក",
      body: [
        {
          list: [
            "អ្នកអាចមើល និងកែប្រែខ្លឹមសារលិខិតអញ្ជើញរបស់អ្នក ក្នុងផ្ទាំងកែសម្រួលបានគ្រប់ពេល។",
            "អ្នកអាចមើលការឆ្លើយតបរបស់ភ្ញៀវ នៅលើផ្ទាំងគ្រប់គ្រងលិខិតអញ្ជើញរបស់អ្នក រហូតដល់ពេលវាត្រូវលុប។ ជាមួយកញ្ចប់ពិសេស អ្នកក៏អាចទាញយកវាជាឯកសារបានដែរ។",
            "អ្នកអាចស្នើសុំច្បាប់ចម្លងទិន្នន័យរបស់អ្នក ស្នើឱ្យកែតម្រូវ ឬស្នើឱ្យលុបគណនីរបស់អ្នក។ សូមផ្ញើអ៊ីមែលមកយើង ពីអាសយដ្ឋានអ៊ីមែលនៃគណនីរបស់អ្នក។",
            "ភ្ញៀវដែលចង់លុបការឆ្លើយតបរបស់ខ្លួន អាចស្នើទៅម្ចាស់លិខិតអញ្ជើញ ឬផ្ញើអ៊ីមែលមកយើង ជាមួយតំណលិខិតអញ្ជើញនោះ។",
          ],
        },
      ],
    },
    {
      heading: "សុវត្ថិភាព",
      body: [
        "យើងប្រើការតភ្ជាប់ដែលបានអ៊ិនគ្រីប (HTTPS) និងច្បាប់កំណត់សិទ្ធិក្នុងមូលដ្ឋានទិន្នន័យ ដើម្បីឱ្យម្ចាស់កម្មវិធីម្នាក់ៗមើលឃើញតែលិខិតអញ្ជើញ និងការឆ្លើយតបរបស់ភ្ញៀវរបស់ខ្លួនប៉ុណ្ណោះ។ មានតែបុគ្គលិកដែលមានការអនុញ្ញាតទេ ដែលអាចប្រើប្រព័ន្ធគ្រប់គ្រងរបស់យើង ហើយរាល់ការផ្លាស់ប្ដូរដែលពួកគេធ្វើ ត្រូវបានកត់ត្រាទុកជាមួយមូលហេតុ។ គ្មានប្រព័ន្ធណាមានសុវត្ថិភាពទាំងស្រុងនោះទេ ដូច្នេះសូមរក្សាសុវត្ថិភាពគណនីអ៊ីមែលរបស់អ្នក។",
      ],
    },
    {
      heading: "កុមារ",
      body: [
        `អ្នកត្រូវមានអាយុយ៉ាងហោចណាស់ ${toKhmerNumerals(18)} ឆ្នាំ ដើម្បីបង្កើតគណនី។ ធៀបខួបកំណើតអាចជារបស់កុមារ។ មានតែឪពុកម្តាយ ឬអាណាព្យាបាល ឬមនុស្សពេញវ័យដែលមានការអនុញ្ញាតពីពួកគេ ទើបអាចបញ្ចូលឈ្មោះ អាយុ និងរូបថតរបស់កុមារបាន។ យើងសួរតែអាយុ មិនសួរថ្ងៃខែឆ្នាំកំណើតទេ។ អ្នកដែលមានតំណអាចមើលធៀបបាន ដូច្នេះសូមផ្ញើទៅតែអ្នកដែលអ្នកទុកចិត្ត។ ឪពុកម្តាយ ឬអាណាព្យាបាលអាចស្នើឱ្យយើងលុបព័ត៌មានរបស់កុមារបានគ្រប់ពេល។`,
      ],
    },
    {
      heading: "ការផ្លាស់ប្ដូរគោលការណ៍នេះ",
      body: [
        "ប្រសិនបើយើងផ្លាស់ប្ដូរគោលការណ៍នេះ យើងនឹងកែកាលបរិច្ឆេទនៅខាងលើ។ ប្រសិនបើការផ្លាស់ប្ដូរនោះសំខាន់ យើងនឹងជូនដំណឹងដល់ម្ចាស់កម្មវិធីតាមអ៊ីមែល ឬក្នុងកម្មវិធី។",
      ],
    },
  ],
};

export const privacyContent = { km: privacyKm, en: privacyEn };

/* ─── Terms of Service ───────────────────────────────────────────────── */

/**
 * Photos in the invitation designs whose licence asks for credit (CC BY, CC BY-SA). Public domain,
 * CC0 and generated images need none. Add one here whenever a design uses such a photo
 * (sources are in each design's README.md).
 */
const photoCredits = (uses: [string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Cassia fistula (Golden rain tree) flowers", href: "https://commons.wikimedia.org/wiki/File:Cassia_fistula_(Golden_rain_tree)_flowers.jpg", author: "Basile Morin", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Khmer motifs chan flower", href: "https://commons.wikimedia.org/wiki/File:Khmer_motifs_chan_flower.jpg", author: "Alex.ch", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
  { use: uses[2], title: "Egetræ colorolie1", href: "https://commons.wikimedia.org/wiki/File:Egetr%C3%A6_colorolie1.jpg", author: "Jorgenmj", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[3], title: "Ang Kep Nam Huai San - Asian palmyra palm (MGK20549)", href: "https://commons.wikimedia.org/wiki/File:Ang_Kep_Nam_Huai_San_-_Asian_palmyra_palm_(MGK20549).jpg", author: "Markus G. Klötzer", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Orchid Mist design's flowers and leaves (modules/designs/orchid-mist/README.md). */
const orchidPhotoCredits = (uses: [string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Orchidee (phalaenopsis) (actm) 03", href: "https://commons.wikimedia.org/wiki/File:Orchidee_(phalaenopsis)_(actm)_03.jpg", author: "Agnes Monkelbaan", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Phalaenopsis white cultivar 1", href: "https://commons.wikimedia.org/wiki/File:Phalaenopsis_white_cultivar_1.jpg", author: "Ianaré Sévi", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[2], title: "Phalaenopsis c.v. orchid", href: "https://commons.wikimedia.org/wiki/File:Phalaenopsis_c.v._orchid_(49376467972).jpg", author: "geoff mckay", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
  { use: uses[3], title: "Eucalyptus Cinerea", href: "https://commons.wikimedia.org/wiki/File:Eucalyptus_Cinerea_(40335349065).jpg", author: "Steve McDonald", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
];

/** The same for the Parisian Letters design's flowers, stamp, rooftops and pen (modules/designs/parisian-letters/README.md). */
const parisianPhotoCredits = (uses: [string, string, string, string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Funchal, Monte IMG 1958", href: "https://commons.wikimedia.org/wiki/File:Funchal,_Monte_IMG_1958.JPG", author: "Hedwig Storch", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[1], title: "Hydrangea macrophylla 005", href: "https://commons.wikimedia.org/wiki/File:Hydrangea_macrophylla_005.JPG", author: "Dominicus Johannes Bergsma", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[2], title: "Nikko Blue", href: "https://commons.wikimedia.org/wiki/File:Nikko_Blue.jpg", author: "Michele Dorsey Walfred", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
  { use: uses[3], title: "Blue hydrangea 0705", href: "https://commons.wikimedia.org/wiki/File:Blue_hydrangea_0705.jpg", author: "Gsmith144", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[4], title: "Paris 06 - 72 rue de Rennes", href: "https://commons.wikimedia.org/wiki/File:Paris_06_-_72_rue_de_Rennes.jpg", author: "Selbymay", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[5], title: "Roofs in Paris, 15 November 2015", href: "https://commons.wikimedia.org/wiki/File:Roofs_in_Paris,_15_November_2015.jpg", author: "fotologic", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
  { use: uses[6], title: "Inoxcrom Sevilla Negro 2", href: "https://commons.wikimedia.org/wiki/File:Inoxcrom_Sevilla_Negro_2.jpg", author: "Enrique Íñiguez Rodríguez (Qoan)", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Moonlit Garden design's wisteria (modules/designs/moonlit-garden/README.md). */
const moonlitPhotoCredits = (uses: [string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Funchal, Monte - Wisteria sinensis (Chinesischer Blauregen) IMG 1926", href: "https://commons.wikimedia.org/wiki/File:Funchal,_Monte_-_Wisteria_sinensis_(Chinesischer_Blauregen)_IMG_1926.JPG", author: "Hedwig Storch", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[1], title: "Wisteria sinensis (Chinese wisteria), hanging violet flower racemes (SaatPilot)", href: "https://commons.wikimedia.org/wiki/File:Wisteria_sinensis_(Chinese_wisteria),_hanging_violet_flower_racemes_(SaatPilot).jpg", author: "Steffen Bauer SaatPilot", licence: "CC BY 4.0", licenceHref: "https://creativecommons.org/licenses/by/4.0/" },
  { use: uses[2], title: "Atlas roslin pl Glicynia japońska 11267 8230", href: "https://commons.wikimedia.org/wiki/File:Atlas_roslin_pl_Glicynia_japo%C5%84ska_11267_8230.jpg", author: "Joanna Boisse", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Crystal Palace design's gardenia (modules/designs/crystal-palace/README.md). */
const crystalPhotoCredits = (uses: [string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Gardenia Jasminoides", href: "https://commons.wikimedia.org/wiki/File:Gardenia_Jasminoides.jpg", author: "KimLNo", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Gardenia jasminoides Double-flowered side", href: "https://commons.wikimedia.org/wiki/File:Gardenia_jasminoides_Double-flowered_side.JPG", author: "Alpsdake", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[2], title: "Gardenia jasminoides 1DS-II 2-6065", href: "https://commons.wikimedia.org/wiki/File:Gardenia_jasminoides_1DS-II_2-6065.jpg", author: "SAplants", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Autumn Serenade design's dahlia, maple leaves and avenue (modules/designs/autumn-serenade/README.md). */
const autumnPhotoCredits = (uses: [string, string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "DAVID HOWARDweb", href: "https://commons.wikimedia.org/wiki/File:DAVID_HOWARDweb.jpg", author: "Marktee1", licence: "CC BY 4.0", licenceHref: "https://creativecommons.org/licenses/by/4.0/" },
  { use: uses[1], title: "Maple leaf in autumn", href: "https://commons.wikimedia.org/wiki/File:Maple_leaf_in_autumn.jpg", author: "Ron Clausen", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[2], title: "Autumn Norway Maple Leaf", href: "https://commons.wikimedia.org/wiki/File:Autumn_Norway_Maple_Leaf.jpg", author: "Ninjatacoshell", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[3], title: "Autumn Silver Maple Leaf", href: "https://commons.wikimedia.org/wiki/File:Autumn_Silver_Maple_Leaf.jpg", author: "Ninjatacoshell", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[4], title: "Linden der Max-Reger-Allee im Herbst", href: "https://commons.wikimedia.org/wiki/File:Linden_der_Max-Reger-Allee_im_Herbst.jpg", author: "Glitzerli", licence: "CC BY 4.0", licenceHref: "https://creativecommons.org/licenses/by/4.0/" },
];

/** The same for the Celestial Love design's cosmos (modules/designs/celestial-love/README.md). */
const celestialPhotoCredits = (use: string): PhotoCredit[] => [
  { use, title: "Cosmos bipinnatus 1DS-II 4-6569", href: "https://commons.wikimedia.org/wiki/File:Cosmos_bipinnatus_1DS-II_4-6569.jpg", author: "SAplants", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Silk & Stone design's one bloom from a photo that asks for it (modules/designs/silk-and-stone/README.md). */
const silkStonePhotoCredits = (use: string): PhotoCredit[] => [
  { use, title: "Anthurium andraeanum album, Yercaud, Salem, India", href: "https://commons.wikimedia.org/wiki/File:Anthurium_andraeanum_album-yercaud-salem-India.JPG", author: "Yercaud-elango", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Lavender Château design's two fields (modules/designs/lavender-chateau/README.md). `uses`: in the same order. */
const lavenderPhotoCredits = (uses: [string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Plateau de Valensole", href: "https://commons.wikimedia.org/wiki/File:Plateau_de_Valensole.jpg", author: "Ylliab Photo", licence: "CC BY-SA 2.0", licenceHref: "https://creativecommons.org/licenses/by-sa/2.0/" },
  { use: uses[1], title: "Lavender field near Valensole", href: "https://commons.wikimedia.org/wiki/File:Lavender_field_near_Valensole.jpg", author: "Einaz80", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Pearl Sonata design's camellia (modules/designs/pearl-sonata/README.md). `uses`: the bloom, the bud, the leaves. */
const pearlPhotoCredits = (uses: [string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "華東山茶-重瓣玫瑰型 Camellia japnonica Double Rose Form -昆明植物園 Kunming Botanic Gardens, China- (38473790660)", href: "https://commons.wikimedia.org/wiki/File:%E8%8F%AF%E6%9D%B1%E5%B1%B1%E8%8C%B6-%E9%87%8D%E7%93%A3%E7%8E%AB%E7%91%B0%E5%9E%8B_Camellia_japnonica_Double_Rose_Form_-%E6%98%86%E6%98%8E%E6%A4%8D%E7%89%A9%E5%9C%92_Kunming_Botanic_Gardens,_China-_(38473790660).jpg", author: "阿橋 HQ", licence: "CC BY-SA 2.0", licenceHref: "https://creativecommons.org/licenses/by-sa/2.0/" },
  { use: uses[1], title: "Camellia bud (8489558855)", href: "https://commons.wikimedia.org/wiki/File:Camellia_bud_(8489558855).jpg", author: "Ruth Hartnup", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
  { use: uses[2], title: "Camellia 'Bernadette Karsten' leaf top", href: "https://commons.wikimedia.org/wiki/File:Camellia_%27Bernadette_Karsten%27_leaf_top.png", author: "Eric Polk", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Emerald Dynasty design's magnolias (modules/designs/emerald-dynasty/README.md). `uses`: the open bloom, the bud, the bloom seen from the front, the courtyard's tree. */
const emeraldPhotoCredits = (uses: [string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Yulan Magnolia Magnolia denudata Flower", href: "https://commons.wikimedia.org/wiki/File:Yulan_Magnolia_Magnolia_denudata_Flower.jpg", author: "Derek Ramsey (Ram-Man)", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Flower, Yulan magnolia - Flickr - nekonomania (1)", href: "https://commons.wikimedia.org/wiki/File:Flower,_Yulan_magnolia_-_Flickr_-_nekonomania_(1).jpg", author: "Yoko Nekonomania", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
  { use: uses[2], title: "Magnolia denudata in Higashiyoka 2019 04", href: "https://commons.wikimedia.org/wiki/File:Magnolia_denudata_in_Higashiyoka_2019_04.jpg", author: "Peka", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[3], title: "CIMG0857", href: "https://commons.wikimedia.org/wiki/File:CIMG0857.JPG", author: "ARAHEU1623", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
];

/** The same for the Scarlet Promise design's carnations (modules/designs/scarlet-promise/README.md). `uses`: the open blooms, the buds. */
const scarletPhotoCredits = (uses: [string, string]): PhotoCredit[] => [
  { use: uses[0], title: "BBC Gardeners World - 2017-06-15 - Andy Mabbett - 25", href: "https://commons.wikimedia.org/wiki/File:BBC_Gardeners_World_-_2017-06-15_-_Andy_Mabbett_-_25.jpg", author: "Andy Mabbett", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Bouquet of pink carnations", href: "https://commons.wikimedia.org/wiki/File:Bouquet_of_pink_carnations.jpg", author: "Kain Kalju", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
];

/** The same for the Golden Harvest design (modules/designs/golden-harvest/README.md). `uses`: the open sunflower, the sunflower with its bud, the first, second and third ear of rice, the far trees. */
const goldenHarvestPhotoCredits = (uses: [string, string, string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "VallejoSunflower", href: "https://commons.wikimedia.org/wiki/File:VallejoSunflower.jpg", author: "Jeffreyrea", licence: "CC BY 3.0", licenceHref: "https://creativecommons.org/licenses/by/3.0/" },
  { use: uses[1], title: "Sunflower 10-24 (22429146402)", href: "https://commons.wikimedia.org/wiki/File:Sunflower_10-24_(22429146402).jpg", author: "Don Graham", licence: "CC BY-SA 2.0", licenceHref: "https://creativecommons.org/licenses/by-sa/2.0/" },
  { use: uses[2], title: "Oryza sativa Ear rice Stugaru roman rice IMG 3971", href: "https://commons.wikimedia.org/wiki/File:Oryza_sativa_Ear_rice_Stugaru_roman_rice_IMG_3971.jpg", author: "あおもりくま (Aomorikuma)", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[3], title: "Oryza sativa Ear rice Stugaru roman rice IMG 3946 01", href: "https://commons.wikimedia.org/wiki/File:Oryza_sativa_Ear_rice_Stugaru_roman_rice_IMG_3946_01.jpg", author: "あおもりくま (Aomorikuma)", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[4], title: "Asian rice (Oryza sativa) നെല്ല്. (32398084044)", href: "https://commons.wikimedia.org/wiki/File:Asian_rice_(Oryza_sativa)_%E0%B4%A8%E0%B5%86%E0%B4%B2%E0%B5%8D%E0%B4%B2%E0%B5%8D._(32398084044).jpg", author: "Rison Thumboor", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
  { use: uses[5], title: "Cambodia's rice fields", href: "https://commons.wikimedia.org/wiki/File:Cambodia's_rice_fields.jpg", author: "Dmitry A. Mottl", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Neang Neak Legend design (modules/designs/neang-neak/README.md). `uses`: the whole lily, the single bloom at the letter's edge. */
const neangNeakPhotoCredits = (uses: [string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Crinum asiaticum 003", href: "https://commons.wikimedia.org/wiki/File:Crinum_asiaticum_003.jpg", author: "Amada44", licence: "CC BY 3.0", licenceHref: "https://creativecommons.org/licenses/by/3.0/" },
  { use: uses[1], title: "Crinum asiaticum-IMG 4494", href: "https://commons.wikimedia.org/wiki/File:Crinum_asiaticum-IMG_4494.jpg", author: "C T Johansson", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
];

/** The same for the Khmer Kite design (modules/designs/khmer-kite/README.md). `uses`: the pressed flower, the bloom seen from the side, the buds. */
const khmerKitePhotoCredits = (uses: [string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "WTMTL t54 20110829 0343", href: "https://commons.wikimedia.org/wiki/File:WTMTL_t54_20110829_0343.JPG", author: "Lorraine Deslauriers, Nicolas Sauvé, Josiane Lévesque", licence: "CC BY 3.0", licenceHref: "https://creativecommons.org/licenses/by/3.0/" },
  { use: uses[1], title: "JGS Morning Glory", href: "https://commons.wikimedia.org/wiki/File:JGS_Morning_Glory.jpg", author: "Gregography", licence: "CC BY 3.0", licenceHref: "https://creativecommons.org/licenses/by/3.0/" },
  { use: uses[2], title: "Ipomee tricolor", href: "https://commons.wikimedia.org/wiki/File:Ipomee_tricolor.JPG", author: "Hugues CREPIN", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
];

/** The same for the First Snow design (modules/designs/first-snow/README.md). `uses`: the amaryllis plant and bud, the single bloom, the bird, the doe, the six pieces of window frost. */
const firstSnowPhotoCredits = (uses: [string, string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Roter Ritterstern (Hippeastrum) aus der Familie der Amaryllisgewächse", href: "https://commons.wikimedia.org/wiki/File:Roter_Ritterstern_(Hippeastrum)_aus_der_Familie_der_Amaryllisgew%C3%A4chse.jpg", author: "Reneman", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[1], title: "Red lion amaryllis 1", href: "https://commons.wikimedia.org/wiki/File:Red_lion_amaryllis_1.jpg", author: "Anders Lagerås", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[2], title: "Bird feeder in the mountains of Slovakia", href: "https://commons.wikimedia.org/wiki/File:Bird_feeder_in_the_mountains_of_Slovakia.webm", author: "Lubo Ondrasko", licence: "CC BY 3.0", licenceHref: "https://creativecommons.org/licenses/by/3.0/" },
  { use: uses[3], title: "Odocoileus-virginianus-borealis", href: "https://commons.wikimedia.org/wiki/File:Odocoileus-virginianus-borealis.ogv", author: "Captain-tucker", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[4], title: "Eisblumenfenster 3", href: "https://commons.wikimedia.org/wiki/File:Eisblumenfenster_3.jpg", author: "Christoph Waghubinger (Lewenstein)", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[4], title: "Eisblumen an Doppelglasscheibe 3", href: "https://commons.wikimedia.org/wiki/File:Eisblumen_an_Doppelglasscheibe_3.JPG", author: "Kritzolina", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[4], title: "Frost on the window 05", href: "https://commons.wikimedia.org/wiki/File:Frost_on_the_window_05.jpg", author: "Alexandr frolov", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[4], title: "Ice crystals at window07", href: "https://commons.wikimedia.org/wiki/File:Ice_crystals_at_window07.jpg", author: "Helen Filatova", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[4], title: "Ice crystals on a window, Newport, Isle of Wight, England", href: "https://commons.wikimedia.org/wiki/File:Ice_crystals_on_a_window,_Newport,_Isle_of_Wight,_England.jpg", author: "ITookSomePhotos", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[4], title: "Baden-Baden-Eisblumen-02-2009-gje", href: "https://commons.wikimedia.org/wiki/File:Baden-Baden-Eisblumen-02-2009-gje.jpg", author: "Gerd Eichmann", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Peacock Dance design (modules/designs/peacock-dance/README.md). `uses`: the film of the display and the garden, the peahen, the feather's eye, the plumbago on its stem, the round cluster, the hanging cluster. */
const peacockDancePhotoCredits = (uses: [string, string, string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Peacock dance, at Botanical Garden Hyderabad", href: "https://commons.wikimedia.org/wiki/File:Peacock_dance,_at_Botanical_Garden_Hyderabad.webm", author: "KCVelaga, refined by Rihaan180", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Peacock Courtship and Mating Ritual in the Wild", href: "https://commons.wikimedia.org/wiki/File:Peacock_Courtship_and_Mating_Ritual_in_the_Wild.webm", author: "Rohit Sharma", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[2], title: "Pavo cristatus feather-mx", href: "https://commons.wikimedia.org/wiki/File:Pavo_cristatus_feather-mx.jpg", author: "Beyond silence", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[3], title: "Plumbago auriculata 5Dsr 1-2646", href: "https://commons.wikimedia.org/wiki/File:Plumbago_auriculata_5Dsr_1-2646.jpg", author: "SAplants", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[4], title: "Fleur Plumbago Auriculata Zaghouan NP", href: "https://commons.wikimedia.org/wiki/File:Fleur_Plumbago_Auriculata_Zaghouan_NP.jpg", author: "El Golli Mohamed", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[5], title: "Plumbago auriculata (7)", href: "https://commons.wikimedia.org/wiki/File:Plumbago_auriculata_(7).jpg", author: "Dinkun Chen", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Water Moon design (modules/designs/water-moon/README.md). `uses`: the tuberose spray, the banana leaf, the egret. Its open florets are in the public domain, and its river, lanterns, boats and doors are our own work. */
const waterMoonPhotoCredits = (uses: [string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Tuberoses", href: "https://commons.wikimedia.org/wiki/File:Tuberoses.jpg", author: "BARAKAT2011", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[1], title: "Banana leaf close up", href: "https://commons.wikimedia.org/wiki/File:Banana_leaf_close_up.jpg", author: "Hysocc", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[2], title: "Little Egret-1000781, Dingle Peninsula, Co. Kerry, Ireland", href: "https://commons.wikimedia.org/wiki/File:Little_Egret-1000781,_Dingle_Peninsula,_Co._Kerry,_Ireland.webm", author: "Maoileann", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Shadow Theatre design (modules/designs/shadow-theatre/README.md). `uses`: the spray, the open blossom. Its doors, screen and puppets are our own work. */
const shadowTheatrePhotoCredits = (uses: [string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Royal poinciana flower", href: "https://commons.wikimedia.org/wiki/File:Royal_poinciana_flower.jpg", author: "Tharani sithuraj.S", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Royal Poinciana 2", href: "https://commons.wikimedia.org/wiki/File:Royal_Poinciana_2.jpg", author: "Danish971", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Butterfly Waltz design (modules/designs/butterfly-waltz/README.md). `uses`: the peach spray, the cream flower, the bud, the folded butterfly. Its meadow, paper and other butterflies are free of conditions. */
const butterflyWaltzPhotoCredits = (uses: [string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "DP2M7801 Sweet Pea Flowers from the Dacha Garden", href: "https://www.flickr.com/photos/12535240@N05/15102667795", author: "carlfbagge", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
  { use: uses[1], title: "sweet pea flower", href: "https://www.flickr.com/photos/130942787@N03/48618026173", author: "Guy&natural", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
  { use: uses[2], title: "Edelwicke (Lathyrus odoratus) Blüte focus stack-20200628-RM-175552", href: "https://commons.wikimedia.org/wiki/File:Edelwicke_(Lathyrus_odoratus)_Bl%C3%BCte_focus_stack-20200628-RM-175552.jpg", author: "Ermell", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[3], title: "Great Orange-tip", href: "https://commons.wikimedia.org/wiki/File:Great_Orange-tip_(39565904414).jpg", author: "Charlie Jackson", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
];

/** The same for the Love Express design (modules/designs/love-express/README.md). `uses`: the sprig, the pressed specimen, then the landscapes: morning, rice fields, valley, gallery windows, sunset. Its train, bridge, pavilion, carriage and hardware are our own renders. */
const loveExpressPhotoCredits = (uses: [string, string, string, string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Convallaria majalis inflorescence - Keila", href: "https://commons.wikimedia.org/wiki/File:Convallaria_majalis_inflorescence_-_Keila.jpg", author: "Ivar Leidus", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Convallaria majalis 0002", href: "https://commons.wikimedia.org/wiki/File:Convallaria_majalis_0002.JPG", author: "H. Zell", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
  { use: uses[2], title: "Green paddy fields with fog, mountains and faint clouds at sunset in Vang Vieng", href: "https://commons.wikimedia.org/wiki/File:Green_paddy_fields_with_fog,_mountains_and_faint_clouds_at_sunset_in_Vang_Vieng.jpg", author: "Basile Morin", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[3], title: "Tortuous dirt road in wet paddy fields and green hills in Vang Vieng, Laos", href: "https://commons.wikimedia.org/wiki/File:Tortuous_dirt_road_in_wet_paddy_fields_and_green_hills_in_Vang_Vieng,_Laos.jpg", author: "Basile Morin", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[4], title: "Karst mountains colorful clouds and mist at sunrise from the top of Mount Nam Xay Vang Vieng Laos", href: "https://commons.wikimedia.org/wiki/File:Karst_mountains_colorful_clouds_and_mist_at_sunrise_from_the_top_of_Mount_Nam_Xay_Vang_Vieng_Laos.jpg", author: "Basile Morin", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[5], title: "Water reflection of karst mountains at golden hour in Vang Vieng Laos (panoramic)", href: "https://commons.wikimedia.org/wiki/File:Water_reflection_of_karst_mountains_at_golden_hour_in_Vang_Vieng_Laos_(panoramic).jpg", author: "Basile Morin", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[6], title: "Wooden walkway leading to a hut with straw roof in front of karst mountains at sunset, Vang Vieng, Laos", href: "https://commons.wikimedia.org/wiki/File:Wooden_walkway_leading_to_a_hut_with_straw_roof_in_front_of_karst_mountains_at_sunset,_Vang_Vieng,_Laos.jpg", author: "Basile Morin", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Deco Soirée design (modules/designs/deco-soiree/README.md). `uses`: the calla at the left of the arch, the one at its right, the lying one, the city. Its ballroom, chandelier, dancers and hardware are our own renders. */
const decoSoireePhotoCredits = (uses: [string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Calla Lily or Arum Lily (Zantedeschia aethiopica)", href: "https://commons.wikimedia.org/wiki/File:Calla_Lily_or_Arum_Lily_(Zantedeschia_aethiopica).jpg", author: "Godwin Borg", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Calla lily (Zantedeschia aethiopica), Parque do Monteiro-Mor, Lisbon, Portugal julesvernex2", href: "https://commons.wikimedia.org/wiki/File:Calla_lily_(Zantedeschia_aethiopica),_Parque_do_Monteiro-Mor,_Lisbon,_Portugal_julesvernex2.jpg", author: "Jules Verne Times Two", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[2], title: "Alismatales - Zantedeschia aethiopica - 3", href: "https://commons.wikimedia.org/wiki/File:Alismatales_-_Zantedeschia_aethiopica_-_3.jpg", author: "Emőke Dénes", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[3], title: "Phnom Penh (33497766118)", href: "https://commons.wikimedia.org/wiki/File:Phnom_Penh_(33497766118).jpg", author: "Avec un sac sur le dos", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
];

/** The same for the Balloon Sky design's daisy (modules/designs/birthday-balloon-sky/README.md). Its other photos are in the public domain (CC0); the basket, balloons, cloth and cake are our own renders. */
const balloonSkyPhotoCredits = (use: string): PhotoCredit[] => [
  { use, title: "Daisy Gänseblümchen Bellis perennis 01", href: "https://commons.wikimedia.org/wiki/File:Daisy_G%C3%A4nsebl%C3%BCmchen_Bellis_perennis_01.jpg", author: "Norbert Nagel", licence: "CC BY-SA 3.0", licenceHref: "https://creativecommons.org/licenses/by-sa/3.0/" },
];

/** The same for the Golden Lotus design's leaf (modules/designs/golden-lotus/README.md). Its flowers are in the public domain. */
const goldenLotusPhotoCredits = (use: string): PhotoCredit[] => [
  { use, title: "Nelumbo lutea 262162089", href: "https://commons.wikimedia.org/wiki/File:Nelumbo_lutea_262162089.jpg", author: "Alex Abair", licence: "CC BY 4.0", licenceHref: "https://creativecommons.org/licenses/by/4.0/" },
];

/** The same for the Classic Ivory design's ivory freesia (modules/designs/classic-ivory/README.md). `uses`: the spray, the open flower and bud. */
const classicIvoryPhotoCredits = (uses: [string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Freesia alba x liechtlinii - Flickr - Kevin Thiele", href: "https://commons.wikimedia.org/wiki/File:Freesia_alba_x_liechtlinii_-_Flickr_-_Kevin_Thiele.jpg", author: "Kevin Thiele", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
  { use: uses[1], title: "Freesia leichtlinii subsp. alba 1DS-II 3-5759", href: "https://commons.wikimedia.org/wiki/File:Freesia_leichtlinii_subsp._alba_1DS-II_3-5759.jpg", author: "SAplants", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Ocean Vows design's wave and sand (modules/designs/ocean-vows/README.md). */
const oceanPhotoCredits = (use: string): PhotoCredit[] => [
  { use, title: "Air Laut di Gili Trawangan", href: "https://commons.wikimedia.org/wiki/File:Air_Laut_di_Gili_Trawangan.jpg", author: "Eryantii", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Rumduol design's yellow ylang-ylang (modules/designs/rumduol/README.md). */
const rumduolPhotoCredits = (use: string): PhotoCredit[] => [
  { use, title: "Cananga odorata var. fruticosa SF26087-02", href: "https://commons.wikimedia.org/wiki/File:Cananga_odorata_var._fruticosa_SF26087-02.jpg", author: "Steve Fitzgerald", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Royal Maroon design's orchid (modules/designs/royal-frame/README.md). */
const royalMaroonPhotoCredits = (use: string): PhotoCredit[] => [
  { use, title: "210409 055 SD Botanic Gdn - Dickinson Family Conservatory, World of Orchids, Cymbidium Kiwi Midnight 'Geyserland'", href: "https://commons.wikimedia.org/wiki/File:210409_055_SD_Botanic_Gdn_-_Dickinson_Family_Conservatory,_World_of_Orchids,_Cymbidium_Kiwi_Midnight_%27Geyserland%27.jpg", author: "cultivar413", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
];

/** The same for the Jasmine design's Arabian jasmine (modules/designs/modern-minimal/README.md). `uses`: the open flower with its leaves, the buds, the cluster. */
const jasminePhotoCredits = (uses: [string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Jasminum sambac Flower", href: "https://commons.wikimedia.org/wiki/File:Jasminum_sambac_Flower.jpg", author: "PapiPijuan", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Jasminum sambac 10zz", href: "https://commons.wikimedia.org/wiki/File:Jasminum_sambac_10zz.jpg", author: "David J. Stang", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[2], title: "Melati Putih (Jasminum sambac), Bandung, Jawa Barat", href: "https://commons.wikimedia.org/wiki/File:Melati_Putih_(Jasminum_sambac),_Bandung,_Jawa_Barat.jpg", author: "Jaka firman purnama", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Jade Garden design's pale green hellebore (modules/designs/photo-story/README.md). `uses`: the open flower, the spray, the bud, the single stem. */
const jadeGardenPhotoCredits = (uses: [string, string, string, string]): PhotoCredit[] =>
  ["211322", "211418", "211706", "212055"].map((n, i) => ({
    use: uses[i],
    title: `Helleborus odorus 'Zlavast' 20220220 ${n}`,
    href: `https://commons.wikimedia.org/wiki/File:Helleborus_odorus_%27Zlavast%27_Waldst._%26_Kit._ex_Willd.-_Enum._Pl._-Willdenow-_1-_592_(1809)._20220220_${n}.jpg`,
    author: "Motohiro Sunou",
    licence: "CC BY 4.0",
    licenceHref: "https://creativecommons.org/licenses/by/4.0/",
  }));

/** And for its butterflies and bee. `uses`: the lime butterfly, the emerald one, the bee. */
const jadeGardenInsectCredits = (uses: [string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Common emigrant new", href: "https://commons.wikimedia.org/wiki/File:Common_emigrant_new.png", author: "Samraj J M", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Green Banded Peacock (Papilio palinurus) (8367029867)", href: "https://commons.wikimedia.org/wiki/File:Green_Banded_Peacock_(Papilio_palinurus)_(8367029867).jpg", author: "Bernard Dupont", licence: "CC BY-SA 2.0", licenceHref: "https://creativecommons.org/licenses/by-sa/2.0/" },
  { use: uses[2], title: "Apis mellifera (in flight) (cropped)", href: "https://commons.wikimedia.org/wiki/File:Apis_mellifera_(in_flight)_(cropped).jpg", author: "Hans Hillewaert", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Angkor Dusk design's pink lotus (modules/designs/angkor-dusk/README.md). `uses`: in the same order. */
const angkorPhotoCredits = (uses: [string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Nelumbo nucifera, also known as Indian lotus in bud stage (Image 7 of 7)", href: "https://commons.wikimedia.org/wiki/File:Nelumbo_nucifera,_also_known_as_Indian_lotus_in_bud_stage_(Image_7_of_7).jpg", author: "Subhrajyoti07", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Lotus bud at Aquatic Plant Garden; 2009", href: "https://commons.wikimedia.org/wiki/File:Lotus_bud_at_Aquatic_Plant_Garden;_2009.jpg", author: "TANAKA Juuyoh (田中十洋)", licence: "CC BY 2.0", licenceHref: "https://creativecommons.org/licenses/by/2.0/" },
  { use: uses[2], title: "Nelumno nucifera open flower - botanic garden adelaide2", href: "https://commons.wikimedia.org/wiki/File:Nelumno_nucifera_open_flower_-_botanic_garden_adelaide2.jpg", author: "Peripitus", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[3], title: "Lotus 20190607 110841", href: "https://commons.wikimedia.org/wiki/File:Lotus_20190607_110841.jpg", author: "Ka23 13", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** The same for the Sapphire Night design's blue water lilies (modules/designs/sapphire-night/README.md). `uses`: the wide flower, the flower on the staircase, the open flower, the leaf. */
const sapphirePhotoCredits = (uses: [string, string, string, string]): PhotoCredit[] => [
  { use: uses[0], title: "Nymphaea nouchali var. caerulea 1DS-II 1-C4131", href: "https://commons.wikimedia.org/wiki/File:Nymphaea_nouchali_var._caerulea_1DS-II_1-C4131.jpg", author: "SAplants", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[1], title: "Nymphaea caerulea-20091014-RM-115358", href: "https://commons.wikimedia.org/wiki/File:Nymphaea_caerulea-20091014-RM-115358.jpg", author: "Ermell", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
  { use: uses[2], title: "Nymphaea nouchali", href: "https://commons.wikimedia.org/wiki/File:Nymphaea_nouchali.JPG", author: "Benutzer:Callipides", licence: "CC BY-SA 2.0 DE", licenceHref: "https://creativecommons.org/licenses/by-sa/2.0/de/" },
  { use: uses[3], title: "Egyptian Museum - Lotus petal", href: "https://commons.wikimedia.org/wiki/File:Egyptian_Museum_-_Lotus_petal.JPG", author: "Daniel Mayer", licence: "CC BY-SA 4.0", licenceHref: "https://creativecommons.org/licenses/by-sa/4.0/" },
];

/** Terms quote the live plan prices, so they are built per request from public.plans. */
export function termsContent(prices: PlanPrices) {
const basicEn = formatPlanPrice(prices.basic, "en");
const premiumEn = formatPlanPrice(prices.premium, "en");
const basicKm = formatPlanPrice(prices.basic, "km");
const premiumKm = formatPlanPrice(prices.premium, "km");

const termsEn: LegalDoc = {
  title: "Terms of Service",
  intro: `These terms apply when you use Chongdai, run by ${COMPANY.name}. By creating an account or publishing an invitation, you agree to them.`,
  sections: [
    {
      heading: "Your account",
      body: [
        {
          list: [
            "You must be 18 or older.",
            "Use a real email address that you control. You are responsible for what happens in your account, so keep your email account secure.",
            "One account can create many invitations.",
          ],
        },
      ],
    },
    {
      heading: "Prices and payment",
      body: [
        "Building, previewing and editing an invitation is free. You pay once per invitation, when you publish it:",
        {
          list: [
            `Basic: ${basicEn.usd} (${basicEn.riel}), up to ${PLANS.basic.maxPhotos} photos.`,
            `Premium: ${premiumEn.usd} (${premiumEn.riel}), up to ${PLANS.premium.maxPhotos} photos and your own music.`,
          ],
        },
        "You pay by KHQR. The invitation is published when the payment is confirmed. Editing after you publish is free. A payment covers one invitation only and can't be moved to another invitation.",
        "We may change our prices. A new price applies only to payments made after the change: an invitation you have already paid for keeps its plan.",
      ],
    },
    {
      heading: "Refunds",
      body: [
        "If you paid but your invitation was not published because of a problem on our side, contact us within 30 days and we will fix it or refund you. Once an invitation is published, payments are not refundable, except where the law requires it.",
      ],
    },
    {
      heading: "Your content",
      body: [
        {
          list: [
            "You keep ownership of the photos, music, names and text you add.",
            "You allow us to store, copy and show that content only to run your invitation and the service.",
            "Only upload content you have the right to use. Don't upload someone else's music or photos without their permission.",
            "Don't use Chongdai for anything illegal, misleading, hateful or sexual, or to collect other people's information without their consent.",
          ],
        },
        "We may remove content or take an invitation offline if it breaks these terms or the law. We record the reason each time, and you can contact us if you think we made a mistake.",
      ],
    },
    {
      heading: "Gifts",
      body: [
        "The gift section shows the KHQR image you upload. Guests send money straight to your bank account. Chongdai never receives, holds or transfers gift money and is not responsible for those payments. Check that your KHQR image is correct.",
        "With Premium, you can keep a gift ledger of the gifts you received. It holds only what you type in. We don't check it against any payment, and it is deleted with the rest of the invitation's content, so download it if you want to keep it.",
      ],
    },
    {
      heading: "Guest information",
      body: [
        "Guest replies are for your event only. Don't sell them or use them to send spam.",
        `With Basic, an invitation accepts up to ${PLANS.basic.maxRsvps} RSVPs. One RSVP is one form a guest sends, for up to 10 people. After that, guests see that online replies are closed. Premium has no RSVP limit. You can upgrade a published Basic invitation to Premium by paying the difference.`,
      ],
    },
    {
      heading: "Availability",
      body: [
        `We work to keep Chongdai running, but it may sometimes be unavailable for maintenance or because of problems outside our control. A published invitation stays online for ${PLANS.basic.onlineMonths} months after the event date with Basic, or ${PLANS.premium.onlineMonths} months with Premium (for a Custom plan, the period we agree with you in writing), unless you ask us to remove it or it breaks these terms. After that its content is deleted as described in our Privacy Policy.`,
      ],
    },
    {
      heading: "Closing your account",
      body: [
        "You can stop using Chongdai and ask us to delete your account at any time. We may suspend accounts that break these terms.",
      ],
    },
    {
      heading: "Limitation of liability",
      body: [
        "Chongdai is provided as it is. As far as the law allows, we are not responsible for indirect losses, and our total responsibility to you for an invitation is limited to the amount you paid for it.",
      ],
    },
    {
      heading: "Governing law",
      body: ["These terms are governed by the laws of the Kingdom of Cambodia."],
    },
    {
      heading: "Changes to these terms",
      body: [
        "We may update these terms. We will update the date at the top and tell hosts about significant changes by email or in the app.",
      ],
    },
    {
      heading: "Photo credits",
      body: [
        "The Khmer Heritage design uses these photos from Wikimedia Commons. We cropped, cut out and recoloured them. Our edited versions of the CC BY-SA photos are available under the same licences.",
        { credits: photoCredits(["Golden shower flowers and petals", "Carved kbach on the gates, frame and seal", "Wood grain", "Sugar palm at sunset"]) },
        "The Orchid Mist design uses these photos from Wikimedia Commons, edited and shared in the same way.",
        { credits: orchidPhotoCredits(["Cascade of white orchids and orchid bud", "Cluster of white orchids", "Single orchid, petals and the wax seal's flower", "Eucalyptus leaves and their shadow"]) },
        "The Parisian Letters design uses these photos from Wikimedia Commons, some redrawn as engravings, edited and shared in the same way.",
        { credits: parisianPhotoCredits(["Blue hydrangea heads", "Single florets, leaves and the wax seal's flower", "Hydrangea on the closing page", "Deep-blue hydrangea in the corner", "Building engraved on the stamp", "Paris rooftops", "Fountain pen"]) },
        "The Moonlit Garden design uses these wisteria photos from Wikimedia Commons, cut out and recoloured, and shared in the same way.",
        { credits: moonlitPhotoCredits(["Hanging wisteria and falling petals", "Smaller wisteria further back", "Wisteria leaves"]) },
        "The Crystal Palace design uses these gardenia photos from Wikimedia Commons, cut out, joined and recoloured, and shared in the same way.",
        { credits: crystalPhotoCredits(["White gardenia", "Gardenia leaves and falling petals", "Gardenia bud"]) },
        "The Autumn Serenade design uses these photos from Wikimedia Commons, cut out, retouched and recoloured (some redrawn), and shared in the same way.",
        { credits: autumnPhotoCredits(["Copper dahlia", "Golden maple leaf and brass clasp", "Amber maple leaf and maple branch drawing", "Red maple leaf", "Autumn avenue"]) },
        "The Celestial Love design uses this photo from Wikimedia Commons, cut out and recoloured, and shared in the same way.",
        { credits: celestialPhotoCredits("Blush cosmos stems and the pressed cosmos") },
        "The Silk & Stone design uses this photo from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way.",
        { credits: silkStonePhotoCredits("White anthurium on the gift card") },
        "The Lavender Château design uses these photos from Wikimedia Commons, retouched, recoloured and joined with our own drawings, and shared in the same way.",
        { credits: lavenderPhotoCredits(["Lavender fields seen from the window", "The lavender rows, trees and sky around the house, by day and at dusk"]) },
        "The Pearl Sonata design uses these photos from Wikimedia Commons, cut out, retouched, recoloured and joined into one sprig, and shared in the same way.",
        { credits: pearlPhotoCredits(["Blush camellia bloom, its loose petals and the flower pressed into the paper", "Camellia bud beside the bloom", "Camellia leaves"]) },
        "The Emerald Dynasty design uses these magnolia photos from Wikimedia Commons, cut out, retouched, recoloured and joined into one branch, or traced as carving and embroidery, and shared in the same way.",
        { credits: emeraldPhotoCredits(["Ivory magnolia on the branch", "Magnolia bud on the branch", "Magnolia seen from the front, its falling petals, and the carved, pressed and embroidered magnolias", "Magnolia tree in the courtyard"]) },
        "The Scarlet Promise design uses these carnation photos from Wikimedia Commons, cut out, retouched, recoloured and joined into sprays, and shared in the same way.",
        { credits: scarletPhotoCredits(["Scarlet carnations in full bloom", "Carnation buds beside the blooms"]) },
        "The Golden Harvest design uses these photos from Wikimedia Commons, cut out, retouched, recoloured and joined into stalks, rows and trees, and shared in the same way.",
        { credits: goldenHarvestPhotoCredits(["Sunflower seen from the front, and its falling petals", "Sunflower with its bud and leaf", "Ear of ripe rice, the fullest one", "Ear of ripe rice, the second one", "Ear of ripe rice, the third one", "Trees and sugar palms on the horizon"]) },
        "The Neang Neak Legend design uses these lily photos from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way.",
        { credits: neangNeakPhotoCredits(["White crinum lily by the arch and beside the closing ring", "Crinum bloom and bud at the edge of the letter"]) },
        "The Khmer Kite design uses these morning glory photos from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way.",
        { credits: khmerKitePhotoCredits(["Morning glory pressed into the letter", "Morning glory seen from the side, on the bamboo post", "Morning glory buds on the portrait's frame and the bamboo post"]) },
        "The First Snow design uses these photos and films from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way. Its cabin was made with AI.",
        { credits: firstSnowPhotoCredits(["Red amaryllis at the portrait, and its bud", "Red amaryllis on the letter", "Bird on the snowy branch", "Doe in the snow", "Frost on the glass"]) },
        "The Peacock Dance design uses these photos and films from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way.",
        { credits: peacockDancePhotoCredits(["Dancing peacock and the garden around it", "Peahen in the clearing", "Eye of the peacock feather", "Blue plumbago on the doors and beside the portrait", "Blue plumbago beside the date and on the reply and gift sheets", "Blue plumbago at the end"]) },
        "The Water Moon design uses these photos and film from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way.",
        { credits: waterMoonPhotoCredits(["White tuberose beside the doors", "Banana leaf over the letter, on the lanterns and beside the programme", "Egret on the far bank at the end"]) },
        "The Shadow Theatre design uses these flame-tree photos from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way.",
        { credits: shadowTheatrePhotoCredits(["Flame-tree flowers on the doors, beside the portrait and at the end", "Open flame-tree blossom beside the date and on the reply and gift sheets, and the falling petals"]) },
        { credits: butterflyWaltzPhotoCredits(["Peach sweet peas on the doors, in the meadow, beside the portrait and at the end, and the drifting petals", "Cream sweet peas on the doors, beside the portrait and at the end", "Sweet pea buds beside the date and the programme", "The folded butterfly beside the portrait"]) },
        "The Deco Soirée design uses these flower and city photos from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way.",
        { credits: decoSoireePhotoCredits(["Calla lily in the vase at the left of the portrait", "Calla lily in the vase at the right of the portrait", "Calla lily behind the last card and on the reply and gift sheets", "The city at night at the end"]) },
        "The Balloon Sky design uses this flower photo from Wikimedia Commons, cut out, and shared in the same way.",
        { credits: balloonSkyPhotoCredits("Daisy") },
        "The Love Express design uses these flower and landscape photos from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way.",
        { credits: loveExpressPhotoCredits(["Lily of the valley in the wall vase and on the reply and gift sheets", "Pressed lily of the valley on the ticket at the end, and after a reply", "Misty fields through the doors and behind the portrait", "Rice fields behind the invitation and the schedule", "The valley under the railway bridge", "Mountains in the windows of the gallery, and beside the invitation on computers", "The walkway at sunset and at night, with the wedding pavilion added"]) },
        "The Golden Lotus design uses this lotus leaf photo from Wikimedia Commons, cut out, retouched and recoloured.",
        { credits: goldenLotusPhotoCredits("Lotus leaf at the opening, beside the portrait and at the end") },
        "The Royal Maroon design uses this orchid photo from Wikimedia Commons, cut out and retouched. Its carved kbach corners were made with AI.",
        { credits: royalMaroonPhotoCredits("Burgundy orchids on the doors, beside the portrait and at the end") },
        "The Jasmine design uses these jasmine photos from Wikimedia Commons, cut out, joined, retouched and recoloured, and shared in the same way.",
        { credits: jasminePhotoCredits(["Open jasmine and its leaves on the cover, above the invitation, on the calendar and menu, the falling petals and the leaf shadow", "Jasmine buds and stem on the cover, above the invitation and on the schedule", "Cluster of jasmine at the top, beside the venue and at the end"]) },
        "The Sapphire Night design uses these water lily photos from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way.",
        { credits: sapphirePhotoCredits(["Blue water lily in the left corners", "Blue water lily on the staircase", "Open blue water lily in the right corners", "Lily leaf under the flowers"]) },
        "The Angkor Dusk design uses these lotus photos from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way. Its carved stone frame was made with AI.",
        { credits: angkorPhotoCredits(["Pink lotus bud", "Pink lotus half open", "Pink lotus in full bloom", "Lotus leaf under the flowers"]) },
        "The Jade Garden design uses these hellebore photos from Wikimedia Commons, cut out, retouched and recoloured. Its garden path was made with AI.",
        { credits: jadeGardenPhotoCredits(["Open hellebore on the menu and wherever there is no portrait", "Spray of hellebore on the garden gate and the place", "Hellebore bud beside the day", "Single hellebore on the garden gate and the bench"]) },
        "Its butterflies and bee come from these photos, cut out, retouched and brightened, and shared in the same way.",
        { credits: jadeGardenInsectCredits(["Lime butterfly", "Emerald butterfly", "Bee by the schedule"]) },
        "The Classic Ivory design uses these freesia photos from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way.",
        { credits: classicIvoryPhotoCredits(["Spray of ivory freesia at the head of the letter and on the cover", "Open freesia at the end of the letter, on the menu and after a reply, and the bud beside the day"]) },
        "The Rumduol design uses this yellow ylang-ylang photo from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way.",
        { credits: rumduolPhotoCredits("Yellow ylang-ylang on the cover, by the portrait and the day, and at the end of the letter") },
        "The Ocean Vows design uses this photo from Wikimedia Commons, cut out, retouched and recoloured, and shared in the same way.",
        { credits: oceanPhotoCredits("Waves and sand, under the photographs and between the pages") },
      ],
    },
  ],
};

const termsKm: LegalDoc = {
  title: "លក្ខខណ្ឌប្រើប្រាស់",
  intro: `លក្ខខណ្ឌទាំងនេះអនុវត្ត នៅពេលអ្នកប្រើ Chongdai ដែលដំណើរការដោយ ${COMPANY.name}។ ដោយបង្កើតគណនី ឬផ្សព្វផ្សាយលិខិតអញ្ជើញ អ្នកយល់ព្រមតាមលក្ខខណ្ឌទាំងនេះ។`,
  sections: [
    {
      heading: "គណនីរបស់អ្នក",
      body: [
        {
          list: [
            `អ្នកត្រូវមានអាយុយ៉ាងហោចណាស់ ${toKhmerNumerals(18)} ឆ្នាំ។`,
            "សូមប្រើអាសយដ្ឋានអ៊ីមែលពិត ដែលអ្នកគ្រប់គ្រង។ អ្នកទទួលខុសត្រូវចំពោះសកម្មភាពក្នុងគណនីរបស់អ្នក ដូច្នេះសូមរក្សាសុវត្ថិភាពគណនីអ៊ីមែលរបស់អ្នក។",
            "គណនីមួយអាចបង្កើតលិខិតអញ្ជើញបានច្រើន។",
          ],
        },
      ],
    },
    {
      heading: "តម្លៃ និងការបង់ប្រាក់",
      body: [
        "ការបង្កើត ការមើលជាមុន និងការកែសម្រួលលិខិតអញ្ជើញ គឺឥតគិតថ្លៃ។ អ្នកបង់ប្រាក់តែម្ដងសម្រាប់លិខិតអញ្ជើញនីមួយៗ នៅពេលផ្សព្វផ្សាយ៖",
        {
          list: [
            `មូលដ្ឋាន៖ ${basicKm.usd} (${basicKm.riel}) រូបថតរហូតដល់ ${toKhmerNumerals(PLANS.basic.maxPhotos)} សន្លឹក។`,
            `ពិសេស៖ ${premiumKm.usd} (${premiumKm.riel}) រូបថតរហូតដល់ ${toKhmerNumerals(PLANS.premium.maxPhotos)} សន្លឹក និងតន្ត្រីផ្ទាល់ខ្លួន។`,
          ],
        },
        "អ្នកបង់ប្រាក់តាម KHQR។ លិខិតអញ្ជើញនឹងត្រូវផ្សព្វផ្សាយ នៅពេលការបង់ប្រាក់ត្រូវបានបញ្ជាក់។ ការកែសម្រួលក្រោយផ្សព្វផ្សាយ ឥតគិតថ្លៃ។ ការបង់ប្រាក់មួយដង សម្រាប់លិខិតអញ្ជើញតែមួយប៉ុណ្ណោះ ហើយមិនអាចផ្ទេរទៅលិខិតអញ្ជើញផ្សេងបានទេ។",
        "យើងអាចផ្លាស់ប្ដូរតម្លៃ។ តម្លៃថ្មីអនុវត្តតែចំពោះការបង់ប្រាក់ដែលធ្វើឡើងក្រោយការផ្លាស់ប្ដូរប៉ុណ្ណោះ៖ លិខិតអញ្ជើញដែលអ្នកបានបង់ប្រាក់រួចហើយ នៅតែរក្សាគម្រោងដដែល។",
      ],
    },
    {
      heading: "ការសងប្រាក់វិញ",
      body: [
        `ប្រសិនបើអ្នកបានបង់ប្រាក់ ប៉ុន្តែលិខិតអញ្ជើញមិនបានផ្សព្វផ្សាយ ដោយសារបញ្ហាពីខាងយើង សូមទាក់ទងយើងក្នុងរយៈពេល ${toKhmerNumerals(30)} ថ្ងៃ យើងនឹងដោះស្រាយ ឬសងប្រាក់ជូនអ្នកវិញ។ នៅពេលលិខិតអញ្ជើញបានផ្សព្វផ្សាយហើយ ការបង់ប្រាក់មិនអាចសងវិញបានទេ លើកលែងតែច្បាប់តម្រូវ។`,
      ],
    },
    {
      heading: "ខ្លឹមសាររបស់អ្នក",
      body: [
        {
          list: [
            "អ្នកនៅតែជាម្ចាស់រូបថត តន្ត្រី ឈ្មោះ និងអត្ថបទដែលអ្នកបញ្ចូល។",
            "អ្នកអនុញ្ញាតឱ្យយើងរក្សាទុក ចម្លង និងបង្ហាញខ្លឹមសារនោះ តែដើម្បីដំណើរការលិខិតអញ្ជើញរបស់អ្នក និងសេវាកម្មនេះប៉ុណ្ណោះ។",
            "សូមបង្ហោះតែខ្លឹមសារដែលអ្នកមានសិទ្ធិប្រើ។ កុំបង្ហោះតន្ត្រី ឬរូបថតរបស់អ្នកដទៃ ដោយគ្មានការអនុញ្ញាតពីពួកគេ។",
            "កុំប្រើ Chongdai សម្រាប់អ្វីដែលខុសច្បាប់ បំភាន់ ញុះញង់ឱ្យស្អប់ ឬអាសអាភាស ឬដើម្បីប្រមូលព័ត៌មានអ្នកដទៃ ដោយគ្មានការយល់ព្រម។",
          ],
        },
        "យើងអាចលុបខ្លឹមសារ ឬបិទលិខិតអញ្ជើញ ប្រសិនបើវាបំពានលក្ខខណ្ឌទាំងនេះ ឬច្បាប់។ យើងកត់ត្រាមូលហេតុរាល់ពេល ហើយអ្នកអាចទាក់ទងយើង ប្រសិនបើអ្នកគិតថាយើងធ្វើខុស។",
      ],
    },
    {
      heading: "ចំណងដៃ",
      body: [
        "ផ្នែកចំណងដៃបង្ហាញរូប KHQR ដែលអ្នកបង្ហោះ។ ភ្ញៀវផ្ញើប្រាក់ចូលគណនីធនាគាររបស់អ្នកដោយផ្ទាល់។ Chongdai មិនដែលទទួល រក្សាទុក ឬផ្ទេរប្រាក់ចំណងដៃទេ ហើយមិនទទួលខុសត្រូវចំពោះការទូទាត់ទាំងនោះឡើយ។ សូមពិនិត្យថារូប KHQR របស់អ្នកត្រឹមត្រូវ។",
        "ជាមួយកញ្ចប់ពិសេស អ្នកអាចកត់ត្រាចំណងដៃដែលអ្នកទទួលបាន ក្នុងបញ្ជីចំណងដៃ។ វាមានតែអ្វីដែលអ្នកវាយបញ្ចូលប៉ុណ្ណោះ។ យើងមិនផ្ទៀងផ្ទាត់វាជាមួយការទូទាត់ណាមួយទេ ហើយវានឹងត្រូវលុបរួមជាមួយខ្លឹមសារផ្សេងទៀតរបស់លិខិតអញ្ជើញ ដូច្នេះសូមទាញយកទុក ប្រសិនបើអ្នកចង់រក្សាវា។",
      ],
    },
    {
      heading: "ព័ត៌មានភ្ញៀវ",
      body: [
        "ការឆ្លើយតបរបស់ភ្ញៀវ គឺសម្រាប់កម្មវិធីរបស់អ្នកតែប៉ុណ្ណោះ។ កុំលក់ ឬប្រើវាដើម្បីផ្ញើសាររំខាន (spam)។",
        `សម្រាប់កញ្ចប់មូលដ្ឋាន លិខិតអញ្ជើញមួយទទួល RSVP បានរហូតដល់ ${toKhmerNumerals(PLANS.basic.maxRsvps)}។ RSVP មួយ គឺទម្រង់មួយដែលភ្ញៀវផ្ញើ សម្រាប់មនុស្សរហូតដល់ ${toKhmerNumerals(10)} នាក់។ បន្ទាប់មក ភ្ញៀវនឹងឃើញថាការឆ្លើយតបតាមអនឡាញបានបិទ។ កញ្ចប់ពិសេសគ្មានកំណត់ RSVP ទេ។ អ្នកអាចដំឡើងលិខិតអញ្ជើញកញ្ចប់មូលដ្ឋានដែលបានផ្សព្វផ្សាយ ទៅកញ្ចប់ពិសេស ដោយបង់តែប្រាក់លើស។`,
      ],
    },
    {
      heading: "ភាពអាចប្រើបាននៃសេវាកម្ម",
      body: [
        `យើងខិតខំរក្សាឱ្យ Chongdai ដំណើរការជានិច្ច ប៉ុន្តែពេលខ្លះវាអាចមិនដំណើរការ ដោយសារការថែទាំ ឬបញ្ហាក្រៅពីការគ្រប់គ្រងរបស់យើង។ លិខិតអញ្ជើញដែលបានផ្សព្វផ្សាយ នៅលើបណ្ដាញរយៈពេល ${toKhmerNumerals(PLANS.basic.onlineMonths)} ខែ បន្ទាប់ពីថ្ងៃកម្មវិធី សម្រាប់កញ្ចប់មូលដ្ឋាន ឬ ${toKhmerNumerals(PLANS.premium.onlineMonths)} ខែ សម្រាប់កញ្ចប់ពិសេស (សម្រាប់កញ្ចប់ផ្ទាល់ខ្លួន គឺរយៈពេលដែលយើងព្រមព្រៀងជាមួយអ្នកជាលាយលក្ខណ៍អក្សរ) លើកលែងតែអ្នកស្នើឱ្យដកចេញ ឬវាបំពានលក្ខខណ្ឌទាំងនេះ។ បន្ទាប់មក ខ្លឹមសាររបស់វានឹងត្រូវលុប ដូចមានចែងក្នុងគោលការណ៍ឯកជនភាពរបស់យើង។`,
      ],
    },
    {
      heading: "ការបិទគណនី",
      body: [
        "អ្នកអាចឈប់ប្រើ Chongdai និងស្នើឱ្យលុបគណនីរបស់អ្នកបានគ្រប់ពេល។ យើងអាចផ្អាកគណនីដែលបំពានលក្ខខណ្ឌទាំងនេះ។",
      ],
    },
    {
      heading: "ការកំណត់ការទទួលខុសត្រូវ",
      body: [
        "Chongdai ត្រូវបានផ្ដល់ជូនតាមស្ថានភាពដែលវាមាន។ ក្នុងកម្រិតដែលច្បាប់អនុញ្ញាត យើងមិនទទួលខុសត្រូវចំពោះការខូចខាតដោយប្រយោលទេ ហើយការទទួលខុសត្រូវសរុបរបស់យើងចំពោះលិខិតអញ្ជើញនីមួយៗ មិនលើសពីចំនួនទឹកប្រាក់ដែលអ្នកបានបង់សម្រាប់លិខិតអញ្ជើញនោះឡើយ។",
      ],
    },
    {
      heading: "ច្បាប់គ្រប់គ្រង",
      body: ["លក្ខខណ្ឌទាំងនេះស្ថិតក្រោមច្បាប់នៃព្រះរាជាណាចក្រកម្ពុជា។"],
    },
    {
      heading: "ការផ្លាស់ប្ដូរលក្ខខណ្ឌ",
      body: [
        "យើងអាចធ្វើបច្ចុប្បន្នភាពលក្ខខណ្ឌទាំងនេះ។ យើងនឹងកែកាលបរិច្ឆេទនៅខាងលើ ហើយជូនដំណឹងដល់ម្ចាស់កម្មវិធីអំពីការផ្លាស់ប្ដូរសំខាន់ៗ តាមអ៊ីមែល ឬក្នុងកម្មវិធី។",
      ],
    },
    {
      heading: "ប្រភពរូបថត",
      body: [
        "គំរូ «មរតកខ្មែរ» ប្រើរូបថតខាងក្រោមពី Wikimedia Commons។ យើងបានកាត់ និងកែពណ៌រូបទាំងនេះ។ រូប CC BY-SA ដែលយើងបានកែ អាចប្រើបានក្រោមអាជ្ញាប័ណ្ណដដែល។",
        { credits: photoCredits(["ផ្ការាជព្រឹក្ស និងត្របកផ្កា", "ចម្លាក់ក្បាច់លើទ្វារ ស៊ុម និងត្រា", "សាច់ឈើ", "ដើមត្នោតពេលថ្ងៃលិច"]) },
        "គំរូ «អ័រគីដេក្នុងអ័ព្ទ» ប្រើរូបថតខាងក្រោមពី Wikimedia Commons ដែលយើងបានកែ និងចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: orchidPhotoCredits(["ទងផ្កាអ័រគីដេស និងក្រពុំ", "បាច់ផ្កាអ័រគីដេស", "ផ្កាអ័រគីដេមួយទង ត្របកផ្កា និងផ្កាលើត្រាក្រមួន", "ស្លឹកអឺកាលីបទូស និងស្រមោលស្លឹក"]) },
        "គំរូ «សំបុត្រពីប៉ារីស» ប្រើរូបថតខាងក្រោមពី Wikimedia Commons ដែលយើងបានកែ (រូបខ្លះគូរឡើងវិញជាចម្លាក់) និងចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: parisianPhotoCredits(["បាច់ផ្កាអ៊ីដ្រង់ហ្សាពណ៌ខៀវ", "ផ្កាតូចៗ ស្លឹក និងផ្កាលើត្រាក្រមួន", "ផ្កាអ៊ីដ្រង់ហ្សានៅទំព័រចុងក្រោយ", "ផ្កាអ៊ីដ្រង់ហ្សាពណ៌ខៀវចាស់នៅជ្រុង", "អគារលើតែមប្រៃសណីយ៍", "ដំបូលផ្ទះនៅទីក្រុងប៉ារីស", "ប៊ិចទឹកខ្មៅ"]) },
        "គំរូ «សួនក្រោមពន្លឺចន្ទ» ប្រើរូបថតខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ និងកែពណ៌ និងចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: moonlitPhotoCredits(["ផ្កាវីស្តេរីយ៉ាដែលព្យួរចុះ និងត្របកផ្កា", "ផ្កាវីស្តេរីយ៉ាតូចៗនៅខាងក្រោយ", "ស្លឹកវីស្តេរីយ៉ា"]) },
        "គំរូ «វិមានគ្រីស្តាល់» ប្រើរូបថតខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ ផ្គុំ និងកែពណ៌ និងចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: crystalPhotoCredits(["ផ្កាហ្គាដេនីយ៉ាពណ៌ស", "ស្លឹក និងត្របកផ្កាហ្គាដេនីយ៉ា", "ក្រពុំផ្កាហ្គាដេនីយ៉ា"]) },
        "គំរូ «បទភ្លេងរដូវស្លឹកឈើជ្រុះ» ប្រើរូបថតខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ (រូបខ្លះគូរឡើងវិញ) និងចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: autumnPhotoCredits(["ផ្កាដាលីយ៉ាពណ៌ទង់ដែង", "ស្លឹកម៉េផលពណ៌មាស និងក្ដាប់លង្ហិន", "ស្លឹកម៉េផលពណ៌លឿងទុំ និងគំនូរមែកម៉េផល", "ស្លឹកម៉េផលពណ៌ក្រហម", "ផ្លូវដើមឈើរដូវស្លឹកឈើជ្រុះ"]) },
        "គំរូ «ស្នេហ៍ក្រោមពន្លឺតារា» ប្រើរូបថតខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ និងកែពណ៌ និងចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: celestialPhotoCredits("ទងផ្កាខូស្មូសពណ៌ផ្កាឈូកស្រាល និងផ្កាខូស្មូសសង្កត់ស្ងួត") },
        "គំរូ «សូត្រ និង សិលា» ប្រើរូបថតខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ និងចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: silkStonePhotoCredits("ផ្កាអាន់ធូរីយ៉ូមពណ៌ស លើប័ណ្ណចំណងដៃ") },
        "គំរូ «ប្រាសាទផ្កាឡាវេនឌ័រ» ប្រើរូបថតខាងក្រោមពី Wikimedia Commons ដែលយើងបានកែសម្រួល កែពណ៌ និងផ្គុំជាមួយគំនូររបស់យើង និងចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: lavenderPhotoCredits(["ចម្ការផ្កាឡាវេនឌ័រ មើលពីបង្អួច", "ជួរផ្កាឡាវេនឌ័រ ដើមឈើ និងមេឃជុំវិញផ្ទះ ពេលថ្ងៃ និងពេលព្រលប់"]) },
        "គំរូ «បទភ្លេងគុជខ្យង» ប្រើរូបថតខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល កែពណ៌ និងផ្គុំជាទងតែមួយ និងចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: pearlPhotoCredits(["ផ្កាខាមេលៀពណ៌ផ្កាឈូកស្រាល ត្របកផ្កា និងផ្កាសង្កត់លើក្រដាស", "ក្រពុំផ្កាខាមេលៀនៅក្បែរផ្ការីក", "ស្លឹកផ្កាខាមេលៀ"]) },
        "គំរូ «រាជវង្សមរកត» ប្រើរូបថតផ្កាម៉ាញ៉ូលីយ៉ាខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល កែពណ៌ និងផ្គុំជាមែកតែមួយ ឬចម្លងជាចម្លាក់ និងប៉ាក់ ហើយចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: emeraldPhotoCredits(["ផ្កាម៉ាញ៉ូលីយ៉ាពណ៌ភ្លុកលើមែក", "ក្រពុំផ្កាម៉ាញ៉ូលីយ៉ាលើមែក", "ផ្កាម៉ាញ៉ូលីយ៉ាមើលពីមុខ ត្របកដែលធ្លាក់ និងផ្កាដែលឆ្លាក់ សង្កត់ និងប៉ាក់", "ដើមម៉ាញ៉ូលីយ៉ាក្នុងទីធ្លា"]) },
        "គំរូ «ពាក្យសន្យាពណ៌ក្រហម» ប្រើរូបថតផ្កាខារណេសិនខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល កែពណ៌ និងផ្គុំជាបាច់តូចៗ ហើយចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: scarletPhotoCredits(["ផ្កាខារណេសិនពណ៌ក្រហមដែលរីកពេញ", "ក្រពុំផ្កាខារណេសិននៅក្បែរផ្ការីក"]) },
        "គំរូ «រដូវច្រូតកាត់មាស» ប្រើរូបថតខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល កែពណ៌ និងផ្គុំជាដើមស្រូវ ជួរស្រូវ និងជួរដើមឈើ ហើយចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: goldenHarvestPhotoCredits(["ផ្កាឈូករ័ត្នមើលពីមុខ និងត្របកដែលធ្លាក់", "ផ្កាឈូករ័ត្ន ជាមួយក្រពុំ និងស្លឹក", "កួរស្រូវទុំដែលពេញជាងគេ", "កួរស្រូវទុំទីពីរ", "កួរស្រូវទុំទីបី", "ដើមឈើ និងដើមត្នោតនៅជើងមេឃ"]) },
        "គំរូ «ព្រះថោង នាងនាគ» ប្រើរូបថតផ្កាខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ ហើយចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: neangNeakPhotoCredits(["ផ្កាគ្រីនុមពណ៌ស នៅក្បែរក្របនាគ និងនៅឈុតចុងក្រោយ", "ផ្កា និងក្រពុំគ្រីនុម នៅគែមលិខិត"]) },
        "គំរូ «ខ្លែងខ្មែរ» ប្រើរូបថតផ្កាខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ ហើយចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: khmerKitePhotoCredits(["ផ្កាម៉នីងគ្លរីសង្កត់លើលិខិត", "ផ្កាម៉នីងគ្លរីមើលពីចំហៀង លើបង្គោលឫស្សី", "ក្រពុំផ្កាម៉នីងគ្លរី លើស៊ុមរូបថត និងបង្គោលឫស្សី"]) },
        "គំរូ «ព្រិលដំបូង» ប្រើរូបថត និងវីដេអូខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ ហើយចែករំលែកតាមរបៀបដូចគ្នា។ ផ្ទះឈើក្នុងគំរូនេះធ្វើដោយ AI។",
        { credits: firstSnowPhotoCredits(["ផ្កាអាម៉ារីលីសក្រហម ក្បែររូបថត និងក្រពុំរបស់វា", "ផ្កាអាម៉ារីលីសក្រហម លើលិខិត", "បក្សីលើមែកឈើមានព្រិល", "ក្តាន់ញីលើព្រិល", "ទឹកកកលើកញ្ចក់"]) },
        "គំរូ «របាំក្ងោក» ប្រើរូបថត និងវីដេអូខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ ហើយចែករំលែកតាមលក្ខខណ្ឌដូចគ្នា។",
        { credits: peacockDancePhotoCredits(["ក្ងោករាំ និងសួនជុំវិញ", "ក្ងោកញីនៅក្នុងសួន", "ភ្នែកនៃរោមក្ងោក", "ផ្កាភ្លុមបាហ្គោពណ៌ខៀវ នៅលើទ្វារ និងក្បែររូបថត", "ផ្កាភ្លុមបាហ្គោពណ៌ខៀវ ក្បែរកាលបរិច្ឆេទ និងលើសន្លឹកឆ្លើយតប និងចំណងដៃ", "ផ្កាភ្លុមបាហ្គោពណ៌ខៀវ នៅចុងបញ្ចប់"]) },
        "គំរូ «បណ្ដែតប្រទីប» ប្រើរូបថត និងវីដេអូខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ ហើយចែករំលែកតាមលក្ខខណ្ឌដូចគ្នា។",
        { credits: waterMoonPhotoCredits(["ផ្កាធូបឺរ៉ូសពណ៌ស ក្បែរទ្វារ", "ស្លឹកចេក លើលិខិត លើប្រទីប និងក្បែរកម្មវិធី", "កុកស នៅច្រាំងម្ខាង នៅចុងបញ្ចប់"]) },
        "គំរូ «ល្ខោនស្បែក» ប្រើរូបថតផ្កាក្ងោកខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ ហើយចែករំលែកតាមលក្ខខណ្ឌដូចគ្នា។",
        { credits: shadowTheatrePhotoCredits(["ផ្កាក្ងោក លើទ្វារ ក្បែររូបថត និងនៅចុងបញ្ចប់", "ផ្កាក្ងោករីក ក្បែរកាលបរិច្ឆេទ លើសន្លឹកឆ្លើយតប និងចំណងដៃ និងត្របកដែលជ្រុះ"]) },
        { credits: butterflyWaltzPhotoCredits(["ផ្កាស្វីតភីពណ៌ផ្លែប៉ែស លើទ្វារ ក្នុងវាលស្មៅ ក្បែររូបថត និងនៅចុងបញ្ចប់ និងត្របកដែលរសាត់", "ផ្កាស្វីតភីពណ៌ក្រែម លើទ្វារ ក្បែររូបថត និងនៅចុងបញ្ចប់", "ក្រពុំផ្កាស្វីតភី ក្បែរកាលបរិច្ឆេទ និងកម្មវិធី", "មេអំបៅបិទស្លាប ក្បែររូបថត"]) },
        "គំរូ «រាត្រីអាតដេកូ» ប្រើរូបថតផ្កា និងទីក្រុងខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងប្តូរពណ៌ ហើយចែករំលែកតាមលក្ខខណ្ឌដូចគ្នា។",
        { credits: decoSoireePhotoCredits(["ផ្កាកាឡា ក្នុងថូខាងឆ្វេងរូបថត", "ផ្កាកាឡា ក្នុងថូខាងស្តាំរូបថត", "ផ្កាកាឡា ខាងក្រោយកាតចុងបញ្ចប់ និងលើសន្លឹកឆ្លើយតប និងចំណងដៃ", "ទីក្រុងពេលយប់ នៅចុងបញ្ចប់"]) },
        "គំរូ «ប៉ោងប៉ោងលើមេឃ» ប្រើរូបថតផ្កាខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ ហើយចែករំលែកតាមលក្ខខណ្ឌដូចគ្នា។",
        { credits: balloonSkyPhotoCredits("ផ្កាដេស៊ី") },
        "គំរូ «រថភ្លើងស្នេហា» ប្រើរូបថតផ្កា និងទេសភាពខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ ហើយចែករំលែកតាមលក្ខខណ្ឌដូចគ្នា។",
        { credits: loveExpressPhotoCredits(["ផ្កាលីលីជ្រលងភ្នំ ក្នុងថូជាប់ជញ្ជាំង លើសន្លឹកឆ្លើយតប និងចំណងដៃ", "ផ្កាលីលីជ្រលងភ្នំស្ងួត លើសំបុត្រនៅចុងបញ្ចប់ និងក្រោយពេលឆ្លើយតប", "វាលស្រែមានអ័ព្ទ តាមកញ្ចក់ទ្វារ និងខាងក្រោយរូបថត", "វាលស្រែ ខាងក្រោយលិខិតអញ្ជើញ និងកម្មវិធី", "ជ្រលងភ្នំ ក្រោមស្ពានរថភ្លើង", "ភ្នំ តាមបង្អួចក្នុងកម្រងរូបថត និងនៅសងខាងធៀបលើកុំព្យូទ័រ", "ផ្លូវឈើពេលថ្ងៃលិច និងពេលយប់ ដែលបានបន្ថែមរោងការ"]) },
        "គំរូ «ផ្កាឈូកមាស» ប្រើរូបថតស្លឹកឈូកខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌។",
        { credits: goldenLotusPhotoCredits("ស្លឹកឈូក នៅពេលបើកធៀប ក្បែររូបថត និងនៅចុងបញ្ចប់") },
        "គំរូ «ក្រហមរាជ» ប្រើរូបថតផ្កាអ័រគីដេខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ និងកែសម្រួល។ ក្បាច់នៅជ្រុងទាំងបួនធ្វើដោយ AI។",
        { credits: royalMaroonPhotoCredits("ផ្កាអ័រគីដេពណ៌ក្រហមចាស់ នៅលើទ្វារ ក្បែររូបថត និងនៅចុងបញ្ចប់") },
        "គំរូ «ផ្កាម្លិះ» ប្រើរូបថតផ្កាម្លិះខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ តភ្ជាប់ កែសម្រួល និងកែពណ៌ ហើយចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: jasminePhotoCredits(["ផ្កាម្លិះរីក និងស្លឹក នៅលើគម្រប ខាងលើពាក្យអញ្ជើញ ប្រតិទិន និងម៉ឺនុយ ព្រមទាំងត្របកផ្កាជ្រុះ និងស្រមោលស្លឹក", "ក្រពុំ និងទងផ្កាម្លិះ នៅលើគម្រប ខាងលើពាក្យអញ្ជើញ និងលើកម្មវិធី", "កញ្ចុំផ្កាម្លិះ នៅខាងលើ ក្បែរទីកន្លែង និងនៅចុងបញ្ចប់"]) },
        "គំរូ «រាត្រីត្បូងនីល» ប្រើរូបថតផ្កាព្រលឹតខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ ហើយចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: sapphirePhotoCredits(["ផ្កាព្រលឹតខៀវ នៅជ្រុងខាងឆ្វេង", "ផ្កាព្រលឹតខៀវ នៅលើជណ្តើរ", "ផ្កាព្រលឹតខៀវរីក នៅជ្រុងខាងស្តាំ", "ស្លឹកព្រលឹត នៅក្រោមផ្កា"]) },
        "គំរូ «អង្គរពេលព្រលប់» ប្រើរូបថតផ្កាឈូកខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ និងកែពណ៌ និងចែករំលែកតាមរបៀបដូចគ្នា។ ស៊ុមថ្មចម្លាក់ក្នុងគំរូនេះ បង្កើតដោយ AI។",
        { credits: angkorPhotoCredits(["ក្រពុំផ្កាឈូក", "ផ្កាឈូកដែលកំពុងរីក", "ផ្កាឈូករីកពេញ", "ស្លឹកឈូកនៅក្រោមផ្កា"]) },
        "គំរូ «សួនមរកត» ប្រើរូបថតផ្កាហេលឡេប័រ (Helleborus) ខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌។ រូបផ្លូវក្នុងសួនត្រូវបានបង្កើតដោយ AI។",
        { credits: jadeGardenPhotoCredits(["ផ្ការីក នៅលើម៉ឺនុយ និងកន្លែងដែលគ្មានរូបថតគូ", "មែកផ្កា នៅលើទ្វារសួន និងផ្នែកទីកន្លែង", "ក្រពុំផ្កា នៅផ្នែកថ្ងៃមង្គល", "ផ្កាមួយទង នៅលើទ្វារសួន និងលើកៅអី"]) },
        "មេអំបៅ និងឃ្មុំក្នុងគំរូនេះ យកចេញពីរូបថតខាងក្រោម ដែលយើងបានកាត់ កែសម្រួល និងធ្វើឱ្យពណ៌ភ្លឺ និងចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: jadeGardenInsectCredits(["មេអំបៅពណ៌បៃតងខ្ចី", "មេអំបៅពណ៌បៃតងមរកត", "ឃ្មុំ នៅផ្នែកកម្មវិធី"]) },
        "គំរូ «ភ្លុកបុរាណ» ប្រើរូបថតផ្កាហ្វ្រីស៊ា (Freesia) ខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ ហើយចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: classicIvoryPhotoCredits(["មែកផ្កា នៅក្បាលសំបុត្រ និងលើគម្រប", "ផ្ការីក នៅចុងសំបុត្រ លើម៉ឺនុយ និងក្រោយពេលឆ្លើយតប ព្រមទាំងក្រពុំក្បែរថ្ងៃខែ"]) },
        "គំរូ «រំដួល» ប្រើរូបថតផ្កាអ៊ីឡាងអ៊ីឡាងពណ៌លឿង (Ylang-ylang) ខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ ហើយចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: rumduolPhotoCredits("ផ្កាលើគម្រប ក្បែររូបថត ក្បែរថ្ងៃខែ និងនៅចុងសំបុត្រ") },
        "គំរូ «សច្ចាស្នេហ៍មាត់សមុទ្រ» ប្រើរូបថតខាងក្រោមពី Wikimedia Commons ដែលយើងបានកាត់ កែសម្រួល និងកែពណ៌ និងចែករំលែកតាមរបៀបដូចគ្នា។",
        { credits: oceanPhotoCredits("រលក និងខ្សាច់ ក្រោមរូបថត និងនៅចន្លោះទំព័រ") },
      ],
    },
  ],
};

return { km: termsKm, en: termsEn };
}
