// Bound to the Google Form "Snobi｜業務用サンプル・先行卸のご登録" (owner rogutore@gmail.com).
// Sends every new response to info@tokyocoffee.jp with all answers; Reply-To is the enquirer.
// Installed 2026-12-07 by running installNotifyInfo() once (Noah: "We need them to go to info@tokyocoffee.jp").
// 2026-12-10 (Noah: "yes tag"): tasting-bean requests get 【試飲希望】 in the subject. snobi.jp shows the choice as
// 「試飲用の豆（無償）」 and posts it as this form's 「発売前サンプル請求」.
const NOTIFY_TO = 'info@tokyocoffee.jp';
const TASTING_ANSWER = '発売前サンプル請求';

function notifyInfo(e) {
  const answers = e.response.getItemResponses();
  let shop = '';
  let email = '';
  let tasting = false;
  const blocks = answers.map(function (ir) {
    const title = ir.getItem().getTitle();
    const raw = ir.getResponse();
    const value = Array.isArray(raw) ? raw.join('、') : String(raw);
    if (Array.isArray(raw) ? raw.indexOf(TASTING_ANSWER) >= 0 : raw === TASTING_ANSWER) tasting = true;
    if (title === '会社名・店舗名') shop = value;
    if (title === 'メールアドレス') email = value;
    return '■ ' + title + '\n' + value;
  });
  const options = {
    to: NOTIFY_TO,
    subject: (tasting ? '【試飲希望】' : '') + '【SNöBI ホールセール】' + (shop || '新しいお問い合わせ'),
    body: blocks.join('\n\n') + '\n\n――\n受付：' + e.response.getTimestamp() + '\nこのメールに返信すると、お問い合わせ者に届きます。',
    name: 'SNöBI ホールセールフォーム',
  };
  if (/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) options.replyTo = email;
  MailApp.sendEmail(options);
}

function installNotifyInfo() {
  const form = FormApp.getActiveForm();
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === 'notifyInfo') ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger('notifyInfo').forForm(form).onFormSubmit().create();
}
