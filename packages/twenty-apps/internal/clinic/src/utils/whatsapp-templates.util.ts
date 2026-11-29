export type WhatsAppLanguage = 'EN' | 'MS' | 'ZH' | 'TA';

export type WhatsAppTemplateKey =
  | 'REMINDER_24H'
  | 'REMINDER_2H'
  | 'RECALL';

const TEMPLATES: Record<
  WhatsAppTemplateKey,
  Record<WhatsAppLanguage, string>
> = {
  REMINDER_24H: {
    EN: 'Reminder: you have an appointment at {{branch}} tomorrow at {{time}}. Reply YES to confirm.',
    MS: 'Peringatan: anda ada temujanji di {{branch}} esok pada {{time}}. Balas YA untuk mengesahkan.',
    ZH: '提醒：您明天 {{time}} 在 {{branch}} 有预约。回复“是”以确认。',
    TA: 'நினைவூட்டல்: நாளை {{time}} மணிக்கு {{branch}} இல் உங்கள் சந்திப்பு உள்ளது. உறுதிப்படுத்த "ஆம்" என பதிலளிக்கவும்.',
  },
  REMINDER_2H: {
    EN: 'Your appointment at {{branch}} is in 2 hours, at {{time}}.',
    MS: 'Temujanji anda di {{branch}} dalam 2 jam, pada {{time}}.',
    ZH: '您在 {{branch}} 的预约将在 2 小时后，{{time}} 开始。',
    TA: '{{branch}} இல் உங்கள் சந்திப்பு இன்னும் 2 மணி நேரத்தில், {{time}} க்கு.',
  },
  RECALL: {
    EN: 'It has been a while since your last visit to {{branch}}. Reply BOOK to arrange an appointment.',
    MS: 'Sudah lama sejak lawatan terakhir anda ke {{branch}}. Balas TEMPAH untuk membuat temujanji.',
    ZH: '距离您上次到访 {{branch}} 已有一段时间。回复“预约”以安排时间。',
    TA: '{{branch}} க்கு உங்கள் கடைசி வருகை நீண்ட நாட்களாகிவிட்டது. சந்திப்பை ஏற்பாடு செய்ய "பதிவு" என பதிலளிக்கவும்.',
  },
};

export const renderWhatsAppTemplate = ({
  template,
  language,
  variables,
}: {
  template: WhatsAppTemplateKey;
  language: string | null | undefined;
  variables: Record<string, string>;
}): string => {
  const resolvedLanguage: WhatsAppLanguage =
    language === 'MS' || language === 'ZH' || language === 'TA'
      ? language
      : 'EN';

  return Object.entries(variables).reduce(
    (rendered, [name, value]) =>
      rendered.split(`{{${name}}}`).join(value),
    TEMPLATES[template][resolvedLanguage],
  );
};
