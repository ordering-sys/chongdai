const en = {
  /** The editor's first step: its name, and the line under it. */
  step: "Birthday person",
  hint: "Whose birthday it is, in Khmer and English.",
  person: "Birthday person",
  nameKm: "Name (Khmer)",
  nameEn: "Name (English)",
  nameKmExample: "សុខ លីដា",
  nameEnExample: "Sok Lida",
  relation: "Who is this person to you?",
  relations: {
    "": "Don't show", son: "Our son", daughter: "Our daughter", father: "Our father", mother: "Our mother",
    grandfather: "Our grandfather", grandmother: "Our grandmother",
  },
  age: "Age on this birthday",
  ageExample: "5",
  ageHelp: "Leave it empty to hide the age.",
  hosts: "Invited by",
  optional: "optional",
  hostsKm: "Names (Khmer)",
  hostsEn: "Names (English)",
  hostsKmExample: "សុខ ដារ៉ា និង ចាន់ សុភា",
  hostsEnExample: "Sok Dara & Chan Sophea",
  hostsHelp: "For example the parents, or the children who hold the party.",
  showsAs: "On the invitation",
  /** Example in the program step. */
  eventKmExample: "ពិធីកាត់នំខួបកំណើត",
  eventEnExample: "Cake cutting",
};

const km: typeof en = {
  step: "ម្ចាស់ខួបកំណើត",
  hint: "ឈ្មោះម្ចាស់ខួបកំណើត ជាភាសាខ្មែរ និងអង់គ្លេស។",
  person: "ម្ចាស់ខួបកំណើត",
  nameKm: "ឈ្មោះ (ខ្មែរ)",
  nameEn: "ឈ្មោះ (អង់គ្លេស)",
  nameKmExample: en.nameKmExample,
  nameEnExample: en.nameEnExample,
  relation: "ត្រូវជាអ្វីនឹងអ្នកអញ្ជើញ?",
  relations: {
    "": "មិនបង្ហាញ", son: "កូនប្រុស", daughter: "កូនស្រី", father: "ឪពុក", mother: "ម្ដាយ",
    grandfather: "ជីតា", grandmother: "ជីដូន",
  },
  age: "អាយុគម្រប់",
  ageExample: "៥",
  ageHelp: "ទុកទទេ បើមិនចង់បង្ហាញអាយុ។",
  hosts: "អ្នកអញ្ជើញ",
  optional: "មិនបង្ខំ",
  hostsKm: "ឈ្មោះ (ខ្មែរ)",
  hostsEn: "ឈ្មោះ (អង់គ្លេស)",
  hostsKmExample: en.hostsKmExample,
  hostsEnExample: en.hostsEnExample,
  hostsHelp: "ឧទាហរណ៍ ឪពុកម្ដាយ ឬកូនៗដែលរៀបចំកម្មវិធី។",
  showsAs: "បង្ហាញលើលិខិតអញ្ជើញ",
  eventKmExample: en.eventKmExample,
  eventEnExample: en.eventEnExample,
};

export const birthdayContent = { km, en };
