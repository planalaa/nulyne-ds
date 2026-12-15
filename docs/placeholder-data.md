# Placeholder data on the public site (Batch A, 15 Dec 2026)

The Netlify sandbox, its deploy previews and (from Batch B) Storybook are **public**. Until Mustafa / IT answer (open-questions, Mustafa F), they show no client strategy text, no real-looking organisation or person names, and no real email domains (Alaa, 14 Dec, decision D3 on PR #3). Product copy (labels, buttons, menus, empty states) stays word for word from Figma.

This table records every replacement, so screenshot comparisons with Figma can read it as **flagged test data** (rule 7). Figma itself is unchanged (the real-domain emails in Figma are F173).

## Organisations
| In Figma / reference | In code (EN · AR) |
|---|---|
| Ministry of Sport · وزارة الرياضة (Sidebar workspace) | Organisation A · الجهة أ |
| "the Ministry" / "the Ministry’s" · الوزارة (ChangeElementDialog samples) | Organisation A / Organisation A’s · الجهة أ |
| PlanA Agency · وكالة PlanA (LibraryCard, LibraryPicker, LibraryItem "Created By"). PlanA is our own company. | Organisation A · الجهة أ (display text only) |
| NOMA (CardGrid "NOMA Maturity Model", ChangeElementDialog "From NOMA assessment", SettingsLinkCard "Manage Noma users…", ModalForm helper "from NOMA") | Maturity Model A · نموذج النضج أ; "From assessment" · من التقييم; "Manage users roles and permissions" · إدارة أدوار وصلاحيات المستخدمين; "from Platform A" · من المنصة أ (display text only). NOMA is our own Insights product name. The internal tab key stays `noma`: code names follow Figma, and only display text is replaced (Alaa, 15 Dec) |
| CDO Office (project deliverables) | Digital Office |

## Client strategy text (sports sector)
| In Figma / reference | In code |
|---|---|
| Distinguished Sports Journeys · رحلات رياضية متميزة (mission) | Distinguished Service Journeys · رحلات خدمة متميزة |
| Beacon of athletes, flame of innovation · منارة للرياضيين وشعلة للابتكار (aspiration) | Beacon of service, flame of innovation · منارة للخدمة وشعلة للابتكار |
| …across the sports value chain · …سلسلة القيمة الرياضية | …across the service value chain · …سلسلة قيمة الخدمات |
| Become the digital benchmark for sports authorities in the region by 2030 · …للجهات الرياضية في المنطقة… | Become the digital benchmark for public service providers by 2030 · …لمقدّمي الخدمات العامة… |

Generic public-service samples (e.g. "Modernize how services are delivered across every channel", "Raise customer satisfaction to 90% by 2028", "100% digital licensing by 2028") are **kept**: they name no client. Mustafa F may change that.

## People (invented cast; emails at example.com)
| Figma / reference | Code |
|---|---|
| Ahmed Hassan · أحمد حسن (ahmed.hassan@) | Sara Ali · سارة علي (sara.ali@) |
| Sarah Chen · سارة تشين | Rana Youssef · رنا يوسف |
| Sarah Bin Saud · سارة بن سعود (sarah.binsaud@) | Dana Kamal · دانة كمال (dana.kamal@) |
| Layla Mansour · ليلى منصور | Hadi Karim · هادي كريم |
| Khalid Nasser · خالد ناصر | Ziad Amin · زياد أمين |
| Ahmed Khalil · أحمد خليل (ahmed.khalil@) | Omar Nabil · عمر نبيل (omar.nabil@) |
| Sara Ahmed · سارة أحمد | Lina Fares · لينا فارس |
| Omar Khalid · عمر خالد | Tarek Wael · طارق وائل |
| Maya Khaled · مايا خالد | Yasmin Fouad · ياسمين فؤاد |
| Emma Dubois · إيما دوبوا (emma@) | Mona Adly · منى عدلي (mona@) |
| Hana Ali · هناء علي (hana@, HA) | Huda Majid · هدى ماجد (huda@, HM) |
| Omar Saleh · عمر صالح (omar@, OS) | Nadia Samir · نادية سمير (nadia@, NS) |
| Lina Haddad · لينا حداد (lina@, LH) | Rami Sabri · رامي صبري (rami@, RS) |
| Sami Nour · سامي نور (sami@, SN) | Karim Adel · كريم عادل (karim@, KA) |

Why every name, not only the real-looking ones: we can't tell which reference names are real people, some pair with real-domain emails in Figma (F173), and some share first names with the team. The cast avoids team names (Mustafa, Ahmed, Hani, Mohammed, Alaa).

## Rule (Alaa, 15 Dec)
Only **display text** is replaced. Code names (keys, prop values, story and test IDs) stay as they are unless Figma uses another value: code names must match Figma.

## How to keep it clean
- Templates (T1+) take their sample data through this table; new names and organisations get a row here.
- From Batch B, the docs drift check fails on the names in the left columns (S2-5, check 6).

## Machine-readable list (used by `scripts/figma-docs-to-md.mjs` and `scripts/check-docs.mjs`)
The converter applies `replace` (in this order) to everything it exports from Figma, docs text and example content alike. The drift check fails if any `names` entry is still in the exported docs. Update this block together with the tables above.

```json
{
  "replace": [
    ["Ministry of Sport", "Organisation A"], ["وزارة الرياضة", "الجهة أ"],
    ["the Ministry’s", "Organisation A’s"], ["the Ministry's", "Organisation A's"], ["the Ministry", "Organisation A"], ["الوزارة", "الجهة أ"],
    ["PlanA Agency", "Organisation A"], ["وكالة PlanA", "الجهة أ"],
    ["CDO Office", "Digital Office"],
    ["Distinguished Sports Journeys", "Distinguished Service Journeys"], ["رحلات رياضية متميزة", "رحلات خدمة متميزة"],
    ["Beacon of athletes, flame of innovation", "Beacon of service, flame of innovation"], ["منارة للرياضيين وشعلة للابتكار", "منارة للخدمة وشعلة للابتكار"],
    ["sports value chain", "service value chain"], ["سلسلة القيمة الرياضية", "سلسلة قيمة الخدمات"],
    ["sports authorities in the region", "public service providers"], ["للجهات الرياضية في المنطقة", "لمقدّمي الخدمات العامة"],
    ["Ahmed Hassan", "Sara Ali"], ["أحمد حسن", "سارة علي"], ["ahmed.hassan@", "sara.ali@"], ["Ahmed.Hassan@", "sara.ali@"],
    ["Sarah Chen", "Rana Youssef"], ["سارة تشين", "رنا يوسف"],
    ["Sarah Bin Saud", "Dana Kamal"], ["سارة بن سعود", "دانة كمال"], ["sarah.binsaud@", "dana.kamal@"],
    ["Layla Mansour", "Hadi Karim"], ["ليلى منصور", "هادي كريم"], ["layla.mansour@", "hadi.karim@"],
    ["Khalid Nasser", "Ziad Amin"], ["خالد ناصر", "زياد أمين"],
    ["Ahmed Khalil", "Omar Nabil"], ["أحمد خليل", "عمر نبيل"], ["ahmed.khalil@", "omar.nabil@"],
    ["Sara Ahmed", "Lina Fares"], ["سارة أحمد", "لينا فارس"],
    ["Omar Khalid", "Tarek Wael"], ["عمر خالد", "طارق وائل"],
    ["Maya Khaled", "Yasmin Fouad"], ["مايا خالد", "ياسمين فؤاد"],
    ["Emma Dubois", "Mona Adly"], ["إيما دوبوا", "منى عدلي"], ["emma@", "mona@"],
    ["Hana Ali", "Huda Majid"], ["هناء علي", "هدى ماجد"],
    ["Omar Saleh", "Nadia Samir"], ["عمر صالح", "نادية سمير"],
    ["Lina Haddad", "Rami Sabri"], ["لينا حداد", "رامي صبري"],
    ["Sami Nour", "Karim Adel"], ["سامي نور", "كريم عادل"],
    ["L. Saeed", "R. Youssef"], ["Dr. K. Al-Faisal", "Dr. Z. Amin"], ["Morhaf Alwassouf", "Karim Adel"],
    ["NOMA", "Platform A"], ["Noma", "Platform A"],
    ["@mos.gov.sa", "@example.com"], ["@noma.com", "@example.com"]
  ],
  "names": ["Ministry", "وزارة", "Sport", "رياضي", "PlanA", "NOMA", "Noma", "mos.gov.sa", "noma.com", "Ahmed Hassan", "أحمد حسن", "Sarah Chen", "Bin Saud", "Layla Mansour", "Ahmed Khalil", "Khalid Nasser", "Emma Dubois", "L. Saeed", "Al-Faisal", "Alwassouf"]
}
```
