import { GripVertical, Lock, Plus, Search, Sparkles, Trash2 } from 'lucide-react';
import type { ReactNode } from 'react';
import { Alert } from '../../components/Alert';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { CardMetaItem } from '../../components/CardMetaItem';
import { ChoiceCard } from '../../components/ChoiceCard';
import { ColorSwatch } from '../../components/ColorSwatch';
import { IconButton } from '../../components/IconButton';
import { Link } from '../../components/Link';
import { NumberInput } from '../../components/NumberInput';
import { ProgressBar } from '../../components/ProgressBar';
import { Select } from '../../components/Select';
import { SettingsLinkCard } from '../../components/SettingsLinkCard';
import { StepItem } from '../../components/StepItem';
import { TableCell } from '../../components/TableCell';
import { TableHeaderCell } from '../../components/TableHeaderCell';
import { TextInput } from '../../components/TextInput';
import '../../components/shared/VisuallyHidden.css';
import { Textarea } from '../../components/Textarea';
import { LevelItem } from '../LevelItem';
import { TableField } from '../TableField';
import { QuestionFieldsSample } from '../QuestionFields/QuestionFields.preview';
import { ProgramsToggle } from '../ToggleSection/ToggleSection.preview';
import { ToggleSection } from '../ToggleSection';
import { TipCard } from '../TipCard';
import { FormGroup, ModalFormColumns, StrategySplit } from './ModalForm';
import type { ModalFormVariantProps } from './ModalForm.variants';

type T = (en: string, ar: string) => string;
export type FormConfig = { size: 'md' | 'lg' | 'xl'; title: string; body: ReactNode; submit?: string; split?: boolean };
const ar = (n: number) => String(n); // Latin digits in Arabic too (Mustafa #23)

/** Fields of a simple one-column form. */
const simple = (t: T, title: [string, string], submit: [string, string], fields: ReactNode): FormConfig => ({ size: 'md', title: t(...title), submit: t(...submit), body: fields });

/** Create New Strategy context (the aside). */
function context(t: T, type: [string, string], extra: { label: ReactNode; value: ReactNode }[] = []) {
  return [
    { label: t('Strategy Type', 'نوع الاستراتيجية'), value: <Badge variant="outline">{t(...type)}</Badge> },
    { label: t('License Status', 'حالة الترخيص'), value: <Badge tone="success">{t('Enterprise', 'المؤسسات')}</Badge> },
    { label: t('AI Availability', 'توفر الذكاء الاصطناعي'), value: <CardMetaItem type="status" tone="success" label={t('Available', 'متاح')} /> },
    ...extra,
  ];
}
const draftFound = (t: T) => [
  { label: t('Draft Status', 'حالة المسودة'), value: <Badge tone="warning">{t('Draft Found', 'توجد مسودة')}</Badge> },
  { label: t('Validation', 'التحقق'), value: <Alert tone="info" description={t('We found an existing draft for your department.', 'وجدنا مسودة قائمة لإدارتك.')} /> },
];
const tip = (t: T, en: string, a: string) => <TipCard title={t('Helpful Tip', 'نصيحة مفيدة')} description={t(en, a)} />;
const tipDraft = (t: T) => tip(t, 'Continuing your draft saves time and preserves your previous planning work.', 'متابعة مسودتك توفّر الوقت وتحافظ على عملك السابق في التخطيط.');
const tipAi = (t: T) => tip(t, 'AI generation works best when your organization profile is complete.', 'يعمل التوليد بالذكاء الاصطناعي بأفضل صورة عندما يكون ملف مؤسستك مكتملًا.');
const newWorkshop = (t: T) => <SettingsLinkCard href="#workshop" title={t('Start a New Workshop', 'بدء ورشة جديدة')} description={t('Generate from a blank template', 'التوليد من قالب فارغ')} />;
const stepFooter = (t: T, back = true, cancel = true) => <>{cancel && <Button variant="neutral" size="lg">{t('Cancel', 'إلغاء')}</Button>}{back && <Button variant="secondary" size="lg">{t('Back', 'رجوع')}</Button>}<Button size="lg">{t('Continue', 'متابعة')}</Button></>;

function configuration(t: T, aligned: 'none' | 'goals' | 'programs'): ReactNode {
  const ranges: [string, string][] = [['Strategy Timeline', 'المدى الزمني للاستراتيجية'], ['Missions Count', 'عدد الرسالات'], ['Pillars Count', 'عدد الركائز'], ['Goals Count', 'عدد الأهداف'], ['Initiatives Count', 'عدد المبادرات'], ['Projects per Initiative', 'المشاريع لكل مبادرة']];
  return (
    <>
      <ToggleSection checked={aligned === 'goals'} title={t('Align with Organization Strategy', 'المواءمة مع استراتيجية المؤسسة')} description={t('Anchor this Strategy to organization-level Goals. Each picked Goal carries its parent Pillar and Mission so the alignment chain stays visible.', 'اربط هذه الاستراتيجية بأهداف المؤسسة. يحمل كل هدف مختار ركيزته ورسالته الأم لتبقى سلسلة المواءمة ظاهرة.')}>
        <TableField title={t('Aligned Goals', 'الأهداف المواءمة')} count={t('20', '20')} addLabel={t('Add Goal', 'إضافة هدف')} columnCount={4}
          columns={<><TableHeaderCell>{t('Goal', 'الهدف')}</TableHeaderCell><TableHeaderCell>{t('Pillar', 'الركيزة')}</TableHeaderCell><TableHeaderCell>{t('Mission', 'الرسالة')}</TableHeaderCell><TableHeaderCell><span className="nl-visually-hidden">{t('Actions', 'الإجراءات')}</span></TableHeaderCell></>}>
          {([['G3 Modernize Digital Service Channels', '\u200FG3 تحديث قنوات الخدمات الرقمية', 'P3 Digital Innovation', '\u200FP3 الابتكار الرقمي', 'M1 Distinguished Service Journeys', '\u200FM1 رحلات خدمة متميزة'], ['G8 Deploy Predictive Analytics Platform', '\u200FG8 إطلاق منصة التحليلات التنبؤية', 'P4 Channels & Communications', '\u200FP4 القنوات والاتصال', 'M2 Digital Frameworks', '\u200FM2 الأطر الرقمية']] as const).map(([g, ga, pl, pa, m, ma]) => (
            <tr key={g}><TableCell text={t(g, ga)} /><TableCell type="link"><Link href="#pillar">{t(pl, pa)}</Link></TableCell><TableCell type="link"><Link href="#mission">{t(m, ma)}</Link></TableCell><TableCell type="actions" actions={['delete']} deleteLabel={t(`Remove ${g}`, `إزالة ${ga}`)} /></tr>
          ))}
        </TableField>
      </ToggleSection>
      <ProgramsToggle t={t} checked={aligned === 'programs'} />
      <Select size="lg" label={t('Assessment', 'التقييم')} isRequired placeholder={t('Select Assessment', 'اختر التقييم')} options={[]} hasHelperText helperText={t('Choose the assessment model from Platform A for this workshop (if available)', 'اختر نموذج التقييم من المنصة أ لهذه الورشة (إن وُجد)')} />
      <FormGroup title={t('Current & Target State', 'الوضع الحالي والمستهدف')}>
        <Textarea label={t('Current State', 'الوضع الحالي')} isRequired placeholder={t('Describe the current state of your organization...', 'صف الوضع الحالي لمؤسستك...')} hasHelperText helperText={t('Provide a detailed description of where you are now', 'قدّم وصفًا مفصّلًا لموقعك الحالي')} />
        <Textarea label={t('Target State', 'الوضع المستهدف')} isRequired placeholder={t('Describe the desired future state...', 'صف الوضع المستقبلي المنشود...')} hasHelperText helperText={t('Outline your vision for where you want to be', 'حدّد رؤيتك لما تريد الوصول إليه')} />
      </FormGroup>
      <FormGroup title={t('Strategic Configuration', 'التهيئة الاستراتيجية')}>
        <p className="nl-modal-form__muted">{t('Define the scope and scale of your strategic framework', 'حدّد نطاق إطارك الاستراتيجي وحجمه')}</p>
        {ranges.map(([en, a]) => (
          <div key={en} className="nl-modal-form__range" role="group" aria-label={t(en, a)}>
            <span>{t(en, a)} *</span><span>{t('From', 'من')}</span><NumberInput size="sm" defaultValue={1} min={1} max={20} aria-label={t(`${en} from`, `${a} من`)} /><span>{t('To', 'إلى')}</span><NumberInput size="sm" defaultValue={20} min={1} max={20} aria-label={t(`${en} to`, `${a} إلى`)} />
          </div>
        ))}
      </FormGroup>
    </>
  );
}

function scalePreview(t: T, body: ReactNode, alert: [string, string, string, string]) {
  return (
    <FormGroup title={t('Preview', 'المعاينة')}>
      <div className="nl-modal-form__preview">{body}</div>
      <Alert tone="info" title={t(alert[0], alert[1])} description={t(alert[2], alert[3])} />
    </FormGroup>
  );
}
const sampleQ = (t: T) => <><span className="nl-modal-form__group-title">{t('Sample Question', 'سؤال نموذجي')}</span><p className="nl-modal-form__question">{t('How would you rate the process maturity in your organization?', 'كيف تقيّم نضج العمليات في مؤسستك؟')}</p></>;
const previewInfo: [string, string, string, string] = ['Preview Information', 'معلومات المعاينة', 'This shows how assessors will see and interact with this score scale during assessments.', 'يعرض هذا كيف سيرى المقيّمون مقياس الدرجات هذا ويتفاعلون معه أثناء التقييم.'];
const typeTiles = (t: T, fixed: boolean) => (
  <FormGroup title={t('Type', 'النوع')}>
    <div className="nl-modal-form__tiles" role="radiogroup" aria-label={t('Type', 'النوع')}>
      <ChoiceCard type="tile" name="scale-type" label={t('Range', 'نطاق')} checked={!fixed} />
      <ChoiceCard type="tile" name="scale-type" label={t('Fixed', 'ثابت')} checked={fixed} />
    </div>
  </FormGroup>
);

/** Every Figma ModalForm variant as data. Copy word for word from Figma; Arabic is our own (Figma's RTL text sits in slots), to check with the content owner. */
export function modalFormConfig(form: ModalFormVariantProps['form'], t: T): FormConfig {
  switch (form) {
    case 'item': return simple(t, ['Add Dimension', 'إضافة بُعد'], ['Save', 'حفظ'], <><TextInput size="lg" label={t('Name', 'الاسم')} isRequired placeholder={t('Enter Dimension Name', 'أدخل اسم البُعد')} /><Textarea label={t('Description', 'الوصف')} placeholder={t('Enter Dimension Description', 'أدخل وصف البُعد')} /></>);
    case 'question': return simple(t, ['Add Question', 'إضافة سؤال'], ['Save Question', 'حفظ السؤال'], <QuestionFieldsSample t={t} />);
    case 'createPillar': return simple(t, ['Create New Pillar', 'إنشاء ركيزة جديدة'], ['Create Pillar', 'إنشاء الركيزة'], <><TextInput size="lg" label={t('Pillar Name', 'اسم الركيزة')} isRequired placeholder={t('Pillar Name', 'اسم الركيزة')} /><Textarea label={t('Description', 'الوصف')} placeholder={t('Enter Pillar Description', 'أدخل وصف الركيزة')} /><Select size="lg" label={t('Structure Type', 'نوع الهيكل')} isRequired value="dq" options={[{ value: 'dq', label: t('Dimensions → Questions', 'الأبعاد ← الأسئلة') }]} /></>);
    case 'changePassword': return simple(t, ['Change Password', 'تغيير كلمة المرور'], ['Submit', 'إرسال'], <><TextInput size="lg" type="default" inputMode="text" autoComplete="current-password" label={t('Old Password', 'كلمة المرور القديمة')} isRequired placeholder={t('Enter Old Password', 'أدخل كلمة المرور القديمة')} /><TextInput size="lg" autoComplete="new-password" label={t('New Password', 'كلمة المرور الجديدة')} isRequired placeholder={t('Enter New Password', 'أدخل كلمة المرور الجديدة')} /><TextInput size="lg" autoComplete="new-password" label={t('Confirm New Password', 'تأكيد كلمة المرور الجديدة')} isRequired placeholder={t('Enter New Password to Confirm', 'أدخل كلمة المرور الجديدة للتأكيد')} /></>);
    case 'createList': return simple(t, ['Create New List', 'إنشاء قائمة جديدة'], ['Create List', 'إنشاء القائمة'], <><TextInput size="lg" label={t('List Name', 'اسم القائمة')} isRequired placeholder={t('Enter List Name', 'أدخل اسم القائمة')} /><Textarea label={t('Description', 'الوصف')} placeholder={t('Enter List Description', 'أدخل وصف القائمة')} /></>);
    case 'createContact': return simple(t, ['Create a contact', 'إنشاء جهة اتصال'], ['Create', 'إنشاء'], <><TextInput size="lg" label={t('Full Name', 'الاسم الكامل')} isRequired placeholder={t('Enter Name', 'أدخل الاسم')} /><TextInput size="lg" inputMode="email" label={t('Email', 'البريد الإلكتروني')} isRequired placeholder={t('Enter Email', 'أدخل البريد الإلكتروني')} /><Select size="lg" label={t('Choose List', 'اختر القائمة')} value="m" options={[{ value: 'm', label: t('Marketing Specialists', 'أخصائيو التسويق') }]} /></>);
    case 'createScoreScaleRange':
    case 'createScoreScaleFixed': {
      const fixed = form === 'createScoreScaleFixed';
      const values: [string, string][] = [['Initial', 'مبدئي'], ['Repeatable', 'قابل للتكرار'], ['Defined', 'محدّد'], ['Managed', 'مُدار'], ['Optimized', 'محسَّن']];
      const radios: [string, string][] = [['Initial', 'مبدئي'], ['Repeatable', 'قابل للتكرار'], ['Customizable', 'قابل للتخصيص'], ['Dynamic', 'ديناميكي'], ['Interactive', 'تفاعلي']];
      return { size: 'lg', title: t('Create New Score Scale', 'إنشاء مقياس درجات جديد'), submit: t('Save Scale', 'حفظ المقياس'), body: (
        <ModalFormColumns
          main={<FormGroup title={t('Scale Configuration', 'تهيئة المقياس')}>
            <TextInput size="lg" label={t('Title', 'العنوان')} isRequired placeholder={t('e.g 5-Point', 'مثال: خماسي')} />
            {typeTiles(t, fixed)}
            {fixed ? (
              <FormGroup title={<span className="nl-modal-form__value-row" style={{ display: 'flex', justifyContent: 'space-between' }}>{t('Fixed Values', 'القيم الثابتة')}<Link href="#new-item" hasLeadingIcon leadingIcon={Plus}>{t('Add Value', 'إضافة قيمة')}</Link></span>}>
                {values.map(([en, a], i) => <div key={en} className="nl-modal-form__value-row"><TextInput size="lg" hasLabel={false} aria-label={t(`Value ${i + 1} name`, `اسم القيمة ${ar(i + 1)}`)} defaultValue={t(en, a)} /><TextInput size="lg" hasLabel={false} aria-label={t(`Value ${i + 1} score`, `درجة القيمة ${ar(i + 1)}`)} defaultValue={String(i + 1)} /><IconButton variant="errorSubtle" size="lg" icon={Trash2} aria-label={t(`Remove ${en}`, `إزالة ${a}`)} /></div>)}
              </FormGroup>
            ) : <><TextInput size="lg" label={t('Minimum Value', 'القيمة الدنيا')} defaultValue="1" inputMode="numeric" /><TextInput size="lg" label={t('Maximum Value', 'القيمة العليا')} defaultValue="5" inputMode="numeric" /></>}
          </FormGroup>}
          aside={scalePreview(t, fixed
            ? <>{sampleQ(t)}<span className="nl-modal-form__group-title">{t('Select Level', 'اختر المستوى')}</span><div className="nl-modal-form__choices" role="radiogroup" aria-label={t('Select Level', 'اختر المستوى')}>{radios.map(([en, a]) => <ChoiceCard key={en} type="radio" name="sample-level" label={t(en, a)} />)}</div></>
            : <>{sampleQ(t)}<Select size="lg" label={t('Select Score', 'اختر الدرجة')} placeholder={t('Select', 'اختر')} options={[1, 2, 3, 4, 5].map((n) => ({ value: String(n), label: String(n) }))} /></>, previewInfo)}
        />
      ) };
    }
    case 'createLevelScale': {
      const levels: [string, string, number, 1 | 2 | 3 | 4 | 5][] = [['Initial', 'مبدئي', 0, 1], ['Repeatable', 'قابل للتكرار', 20, 2]];
      const map: [string, string][] = [['Initial', 'مبدئي'], ['Repeatable', 'قابل للتكرار'], ['Defined', 'محدّد'], ['Managed', 'مُدار'], ['Optimized', 'محسَّن']];
      return { size: 'lg', title: t('Create New Level Scale', 'إنشاء مقياس مستويات جديد'), submit: t('Save Scale', 'حفظ المقياس'), body: (
        <ModalFormColumns
          main={<FormGroup title={t('Level Scale Configuration', 'تهيئة مقياس المستويات')}>
            <TextInput size="lg" label={t('Scale Name', 'اسم المقياس')} isRequired placeholder={t('e.g Organizational Maturity Levels', 'مثال: مستويات النضج المؤسسي')} />
            <div className="nl-modal-form__inline"><TextInput size="lg" label={t('From', 'من')} defaultValue="0" inputMode="numeric" /><TextInput size="lg" label={t('To', 'إلى')} defaultValue="100" inputMode="numeric" /></div>
            <FormGroup title={<span style={{ display: 'flex', justifyContent: 'space-between' }}>{t('Maturity Levels *', 'مستويات النضج *')}<Link href="#new-item" hasLeadingIcon leadingIcon={Plus}>{t('Add Level', 'إضافة مستوى')}</Link></span>}>
              {levels.map(([en, a, v, lvl]) => (
                <div key={en} className="nl-modal-form__level-row">
                  <GripVertical className="nl-modal-form__grip" aria-hidden="true" />
                  <TextInput size="lg" label={t('Level Name', 'اسم المستوى')} defaultValue={t(en, a)} />
                  <ColorSwatch level={lvl} label={t('Color', 'اللون')} />
                  <IconButton variant="errorSubtle" size="lg" icon={Trash2} aria-label={t(`Remove ${en}`, `إزالة ${a}`)} />
                  <div className="nl-modal-form__inline"><TextInput size="lg" label={t('Value', 'القيمة')} defaultValue={String(v)} inputMode="numeric" /><TextInput size="lg" label={t('Level Code', 'رمز المستوى')} defaultValue={String(lvl)} /></div>
                </div>
              ))}
            </FormGroup>
          </FormGroup>}
          aside={scalePreview(t, <><span className="nl-modal-form__group-title">{t('Score to Level Mapping', 'تحويل الدرجة إلى مستوى')}</span><ul className="nl-modal-form__mapping">{map.map(([en, a], i) => <LevelItem key={en} level={(i + 1) as 1 | 2 | 3 | 4 | 5} label={<span className="nl-modal-form__mapping-row">{t(en, a)}<span className="nl-modal-form__mapping-code">{i + 1}</span></span>} />)}</ul></>,
            ['Level Scale Usage', 'استخدام مقياس المستويات', 'Scores are automatically converted to levels based on percentage ranges. Each level should have a unique range.', 'تُحوَّل الدرجات تلقائيًا إلى مستويات حسب نطاقات النسب المئوية. يجب أن يكون لكل مستوى نطاق فريد.'])}
        />
      ) };
    }
    case 'createStrategyDraftExists': return { size: 'xl', split: true, title: t('Create New Strategy', 'إنشاء استراتيجية جديدة'), body: (
      <StrategySplit heading={t('A draft strategy already exists', 'توجد مسودة استراتيجية بالفعل')} description={t('We found an in-progress draft. Choose how you would like to proceed.', 'وجدنا مسودة قيد العمل. اختر طريقة المتابعة.')} footer={stepFooter(t)} details={context(t, ['Marketing', 'التسويق'], draftFound(t))} bottom={tipDraft(t)}>
        <Card><span className="nl-modal-form__group-title">{t('2025 Organizational Strategy', 'الاستراتيجية المؤسسية 2025')}</span> <Badge tone="warning">{t('Draft', 'مسودة')}</Badge><p className="nl-modal-form__muted">{t('Last edited 3 days ago.', 'آخر تعديل قبل 3 أيام.')}</p></Card>
        <div className="nl-modal-form__choices" role="radiogroup" aria-label={t('How to proceed', 'طريقة المتابعة')}>
          <ChoiceCard type="radio" name="draft" checked label={t('Continue Draft', 'متابعة المسودة')} description={t('Resume the existing draft. All previous work is preserved, and you will be redirected to the draft.', 'استأنف المسودة القائمة. يُحفظ كل العمل السابق وستنتقل إلى المسودة.')} />
          <ChoiceCard type="radio" name="draft" label={t('Create New Draft', 'إنشاء مسودة جديدة')} description={t('Permanently delete the existing draft and start a new draft from scratch.', 'احذف المسودة القائمة نهائيًا وابدأ مسودة جديدة من البداية.')} />
        </div>
      </StrategySplit>
    ) };
    case 'createStrategySelectWorkshop': {
      const ws: [string, string, string, string, number, boolean][] = [['Q4 Strategy Retreat 2024', 'ملتقى استراتيجية الربع الرابع 2024', 'Dec 12, 2023', '12 ديسمبر 2023', 12, true], ['Annual Planning Workshop', 'ورشة التخطيط السنوي', 'Jan 05, 2024', '5 يناير 2024', 24, false], ['Product Vision Workshop', 'ورشة رؤية المنتج', 'Nov 20, 2023', '20 نوفمبر 2023', 8, false]];
      return { size: 'xl', split: true, title: t('Create New Strategy', 'إنشاء استراتيجية جديدة'), body: (
        <StrategySplit heading={t('Select Workshop To Continue', 'اختر ورشة للمتابعة')} description={t('Choose your workshop to make the AI build your strategy', 'اختر ورشتك ليبني الذكاء الاصطناعي استراتيجيتك')} footer={stepFooter(t)} details={context(t, ['Marketing', 'التسويق'])} bottom={<>{newWorkshop(t)}{tipAi(t)}</>}>
          <TextInput size="lg" type="iconInside" hasLabel={false} aria-label={t('Search workshops', 'ابحث في الورش')} hasLeadingIcon leadingIcon={Search} placeholder={t('Search workshops...', 'ابحث في الورش...')} />
          <div className="nl-modal-form__choices" role="radiogroup" aria-label={t('Workshops', 'الورش')}>{ws.map(([en, a, d, da, n, on]) => <ChoiceCard key={en} type="radio" name="ws" checked={on} label={t(en, a)} description={t(`Completed ${d}`, `اكتملت ${da}`)} hasBadge badge={<Badge variant="outline">{t(`${n} Participants`, `${ar(n)} مشاركًا`)}</Badge>} />)}</div>
        </StrategySplit>
      ) };
    }
    case 'createStrategyNoWorkshop': return { size: 'xl', split: true, title: t('Create New Strategy', 'إنشاء استراتيجية جديدة'), body: (
      <StrategySplit heading={t('There Is No Workshop To Select', 'لا توجد ورشة للاختيار')} description={t('Create your workshop to make the AI build your strategy', 'أنشئ ورشتك ليبني الذكاء الاصطناعي استراتيجيتك')} footer={<Button variant="secondary" size="lg">{t('Back', 'رجوع')}</Button>} details={context(t, ['Marketing', 'التسويق'])} bottom={tipAi(t)}>
        {newWorkshop(t)}
      </StrategySplit>
    ) };
    case 'createStrategyGenerating': {
      const steps: [string, string, 'complete' | 'current' | 'upcoming'][] = [['Analyzed workshop participants (24)', 'تحليل المشاركين في الورشة (24)', 'complete'], ['Extracted 8 strategic themes', 'استخراج 8 محاور استراتيجية', 'complete'], ['Synthesizing pillar structure...', 'تركيب هيكل الركائز...', 'current'], ['Generating goal cascade', 'توليد تسلسل الأهداف', 'upcoming']];
      return { size: 'xl', split: true, title: t('Create New Strategy', 'إنشاء استراتيجية جديدة'), body: (
        <StrategySplit details={context(t, ['Marketing', 'التسويق'], [{ label: t('AI Status', 'حالة الذكاء الاصطناعي'), value: <Badge tone="info">{t('Running', 'قيد التشغيل')}</Badge> }])} bottom={tip(t, 'Generation typically takes 30–60 seconds depending on workshop size.', 'يستغرق التوليد عادة من 30 إلى 60 ثانية حسب حجم الورشة.')}>
          <div className="nl-modal-form__generating" role="status" aria-live="polite">
            <Sparkles aria-hidden="true" />
            <div className="nl-modal-form__heading"><h3>{t('Generating Your Strategy', 'جارٍ توليد استراتيجيتك')}</h3><p>{t('AI is analyzing your workshop content and organization context to synthesize a strategic draft.', 'يحلّل الذكاء الاصطناعي محتوى ورشتك وسياق مؤسستك لتركيب مسودة استراتيجية.')}</p></div>
            <div className="nl-modal-form__progress"><ProgressBar value={65} hasLabel={false} aria-label={t('Generation progress', 'تقدّم التوليد')} /><span>65%</span></div>
            <span className="nl-modal-form__group-title">{t('AI Reasoning', 'منطق الذكاء الاصطناعي')}</span>
            <ol className="nl-modal-form__steps">{steps.map(([en, a, s], i) => <StepItem key={en} layout="inline" state={s} number={s === 'complete' ? undefined : t(String(i + 1), ar(i + 1))} label={t(en, a)} />)}</ol>
            <div className="nl-modal-form__locked"><Lock aria-hidden="true" /><span className="nl-modal-form__group-title">{t('Generated Content Preview', 'معاينة المحتوى المولّد')}</span><span>{t('Preview unlocks when generation completes...', 'تُتاح المعاينة عند اكتمال التوليد...')}</span></div>
          </div>
        </StrategySplit>
      ) };
    }
    case 'createStrategyConfiguration':
    case 'createStrategyConfigurationAligned':
    case 'createStrategyConfigurationPrograms': {
      const which = form === 'createStrategyConfigurationAligned' ? 'goals' : form === 'createStrategyConfigurationPrograms' ? 'programs' : 'none';
      const org = which !== 'none';
      return { size: 'xl', split: true, title: t('Create New Strategy', 'إنشاء استراتيجية جديدة'), body: (
        <StrategySplit heading={t('Workshop Strategic Configuration', 'التهيئة الاستراتيجية للورشة')} description={t('The strategic configurations for the selected workshop are available below. You can proceed with the current configuration or modify it before proceeding', 'التهيئات الاستراتيجية للورشة المختارة متاحة أدناه. يمكنك المتابعة بالتهيئة الحالية أو تعديلها قبل المتابعة')} footer={stepFooter(t)} details={context(t, org ? ['Organization', 'المؤسسة'] : ['Marketing', 'التسويق'], org ? draftFound(t) : [])} bottom={tipDraft(t)}>
          {configuration(t, which)}
        </StrategySplit>
      ) };
    }
    case 'createStrategy': return { size: 'xl', split: true, title: t('Create New Strategy', 'إنشاء استراتيجية جديدة'), body: (
      <StrategySplit footer={stepFooter(t, false)} details={context(t, ['–', '–'])} bottom={tipAi(t)}>
        <FormGroup title={t('How would you like to create your strategy?', 'كيف تريد إنشاء استراتيجيتك؟')}>
          <p className="nl-modal-form__muted">{t('Choose your preferred method. You can edit any generated content manually.', 'اختر الطريقة المفضّلة. يمكنك تعديل أي محتوى مولّد يدويًا.')}</p>
          <div className="nl-modal-form__tiles" role="radiogroup" aria-label={t('Method', 'الطريقة')}><ChoiceCard type="tile" name="method" label={t('Manual Strategy', 'استراتيجية يدوية')} description={t('Build your strategy step-by-step using our structured workspace. Full control over every element.', 'ابنِ استراتيجيتك خطوة بخطوة في مساحة عمل منظّمة، مع تحكم كامل في كل عنصر.')} /><ChoiceCard type="tile" name="method" checked label={t('Generate with AI', 'التوليد بالذكاء الاصطناعي')} description={t('Let our AI analyze your workshops and organizational context to generate a strategic framework.', 'دع الذكاء الاصطناعي يحلّل ورشك وسياق مؤسستك لتوليد إطار استراتيجي.')} /></div>
        </FormGroup>
        <FormGroup title={t('What level is this strategy?', 'ما مستوى هذه الاستراتيجية؟')}>
          <p className="nl-modal-form__muted">{t('The strategy type determines its scope, governance model, and alignment requirements.', 'يحدّد نوع الاستراتيجية نطاقها ونموذج حوكمتها ومتطلبات المواءمة.')}</p>
          <div className="nl-modal-form__tiles" role="radiogroup" aria-label={t('Level', 'المستوى')}><ChoiceCard type="tile" name="level" label={t('Organizational Strategy', 'استراتيجية مؤسسية')} description={t('Company-wide strategic framework covering mission, vision, pillars, and goals for the entire organization.', 'إطار استراتيجي على مستوى المؤسسة يغطي الرسالة والرؤية والركائز والأهداف.')} /><ChoiceCard type="tile" name="level" checked label={t('Department Strategy', 'استراتيجية إدارة')} description={t('Focused strategy for a specific department or business unit, with optional alignment to organizational goals.', 'استراتيجية مركّزة لإدارة أو وحدة عمل محددة، مع مواءمة اختيارية مع أهداف المؤسسة.')} /></div>
        </FormGroup>
        <FormGroup title={t('Select Department To Continue', 'اختر إدارة للمتابعة')}>
          <p className="nl-modal-form__muted">{t('Choose Department to build your strategy', 'اختر الإدارة لبناء استراتيجيتك')}</p>
          <Select size="lg" hasLabel={false} aria-label={t('Department', 'الإدارة')} value="op" options={[{ value: 'op', label: t('Operational', 'التشغيلية') }]} />
        </FormGroup>
      </StrategySplit>
    ) };
  }
}
