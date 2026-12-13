import { useState } from 'react';
import { Checkbox } from '../../components/Checkbox';
import { Select } from '../../components/Select';
import { Textarea } from '../../components/Textarea';
import { Toggle } from '../../components/Toggle';
import { EvidenceRow, QuestionFields } from './QuestionFields';

type T = (en: string, ar: string) => string;
/** Figma sample (Arabic from Figma for the evidence label and "مطلوب"; the rest our own). */
export function QuestionFieldsSample({ t }: { t: T }) {
  const [a, setA] = useState(true);
  const [ar, setAr] = useState(true);
  const [b, setB] = useState(false);
  const [br, setBr] = useState(false);
  const req = t('Required', 'مطلوب');
  return (
    <QuestionFields
      question={<Textarea label={t('Question Text', 'نص السؤال')} isRequired defaultValue={t('Are policies regularly reviewed?', 'هل تُراجَع السياسات بانتظام؟')} />}
      helpText={<Textarea label={t('Help Text', 'نص المساعدة')} placeholder={t('Optional guidance for respondents', 'إرشادات اختيارية للمستجيبين')} />}
      answerType={<Select size="lg" label={t('Answer Type', 'نوع الإجابة')} isRequired value="scale" options={[{ value: 'scale', label: t('Scale-based (Uses Score Scale)', 'قائم على مقياس (يستخدم مقياس الدرجات)') }]} />}
      evidenceLabel={t('Evidence Settings', 'إعدادات الأدلة')}
      evidence={<>
        <EvidenceRow show={<Checkbox label={t('Show Evidence Attachment', 'إظهار مرفق الدليل')} checked={a} onChange={(e) => setA(e.currentTarget.checked)} />} required={<Toggle label={req} aria-label={t('Evidence attachment required', 'مرفق الدليل مطلوب')} checked={ar} disabled={!a} onChange={(e) => setAr(e.currentTarget.checked)} />} />
        <EvidenceRow show={<Checkbox label={t('Show Evidence Text', 'إظهار نص الدليل')} checked={b} onChange={(e) => setB(e.currentTarget.checked)} />} required={<Toggle label={req} aria-label={t('Evidence text required', 'نص الدليل مطلوب')} checked={br} disabled={!b} onChange={(e) => setBr(e.currentTarget.checked)} />} />
      </>}
    />
  );
}
