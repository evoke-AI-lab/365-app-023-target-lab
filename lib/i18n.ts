import type { KeptButton, KeptState } from './kept-work'

// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  back: '返回 {brand}',
  loading: '正在準備課堂材料…',
  needsJs: '請啟用 JavaScript，再重新載入。',
  loadFailed: '課堂材料未能載入。請檢查連線或重新由入口網站開啟。',
  retry: '重新載入',
  starter: '這是開發範本。請先完成實際活動及測試，再加入課堂目錄。',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  creditExhausted: '免費額度已用完',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  aiCheck: 'AI 可能會出錯，使用前請先核對。',
  noCredit: '你現在沒有可用的 AI 額度',
  creditPage: '查看你的額度和原因',
  aiOff: '這裏尚未開通 AI。',
  answerUnusable: 'AI 的回應不完整或不合用，請再試一次。',
  checkInput: '請檢查你輸入的內容：可能沒有填寫，或者太長。',
  filesLabel: '附加檔案（可以不加）',
  filesKinds: '圖片、PDF、Word、PowerPoint 和 Excel（新舊版本）、RTF、OpenDocument、Pages、Keynote、Numbers、影片、文字檔，或整個資料夾。大小和數目不限。影片只看畫面，不聽聲音。',
  filesPrivacy: '檔案內容會傳送到 AI 服務。請先遮蓋學生的姓名和其他個人資料。',
  chooseFiles: '選擇檔案',
  chooseFolder: '選擇資料夾',
  dropFiles: '也可以把檔案或資料夾拖到這裏。',
  filesChosen: '已選 {count} 個檔案。AI 只知道編號，不知道檔案名稱，除非你在問題中寫出名稱。',
  removeFile: '移除 {name}',
  removeAllFiles: '全部移除',
  readingFiles: '正在讀第 {file} 個檔案，共 {files} 個。',
  notesOnFiles: '檔案較多，AI 會分開閱讀，已讀完 {notes} 部分。',
  filesUnreadable: '所選的檔案全部未能讀取，所以沒有問 AI。原因寫在每個檔案旁邊。',
  whyEmpty: '在這個檔案裏找不到可以讀取的文字或圖片。',
  whyUnsupported: '不支援這種檔案。如果是文件，請先存成 PDF；如果是壓縮檔，請先解壓，再加入裏面的檔案。',
  whyOldOffice: '這個檔案用了 1997 年之前的 Office 格式。請先用 Word、Excel 或 PowerPoint 開啟，再另存為新的格式或 PDF。',
  whyPassword: '這個檔案有密碼。請先移除密碼。',
  whyDamaged: '檔案損壞，或未能讀完。',
  whyPicture: '這個瀏覽器打不開這種圖片。請先存成 JPEG 或 PNG。',
  whyVideo: '這個瀏覽器播放不到這段影片。請先轉成 MP4（H.264）。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
  whyNoText: '在這個檔案裏找不到文字，而這種檔案裏的圖片不會讀。如果有圖片，請先存成 PDF。',
  whyOldIwork: '這個檔案用了 2013 年之前的 Pages、Keynote 或 Numbers 格式。請先用較新的版本開啟並儲存，或者存成 PDF。',
  whySound: '這是錄音或音樂。這裏的 AI 只會讀和看，不會聽。',
  whyGoogle: '這只是 Google 文件的連結，裏面沒有內容。請先在 Google 下載為 Word、Excel、PowerPoint 或 PDF。',
  whyGoogleLink: '這只是 Google 服務的連結，裏面沒有內容。請先在 Google 開啟，再把需要的內容存成 PDF 或截圖。',
  whyTooLong: '這個檔案的文字太多，未能讀完。請先分成幾個較小的檔案。',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  back: 'Back to {brand}',
  loading: 'Preparing the activity…',
  needsJs: 'Enable JavaScript and reload the page.',
  loadFailed: 'Could not load the activity. Check the connection or reopen it from the portal.',
  retry: 'Reload',
  starter: 'Development starter. Complete and test the activity before adding it to a class catalogue.',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  creditExhausted: 'Your free AI credit is used up',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  aiCheck: 'AI can be wrong. Check the answer before you use it.',
  noCredit: 'You have no AI credit to use at the moment',
  creditPage: 'See your credit, and why',
  aiOff: 'AI is not switched on here yet.',
  answerUnusable: 'The AI\'s answer was incomplete or could not be used. Please try again.',
  checkInput: 'Please check what you entered: something is missing or too long.',
  filesLabel: 'Add files (optional)',
  filesKinds: 'Pictures, PDF, Word, PowerPoint and Excel (old and new), RTF, OpenDocument, Pages, Keynote, Numbers, videos, text files, or a whole folder. Any size and any number. A video is watched, not listened to.',
  filesPrivacy: 'What is in the files is sent to the AI service. Cover the names and other personal details of pupils first.',
  chooseFiles: 'Choose files',
  chooseFolder: 'Choose a folder',
  dropFiles: 'You can also drop files or a folder here.',
  filesChosen: 'Files chosen: {count}. The AI knows them by their numbers, and by name only if you write the name in your question.',
  removeFile: 'Remove {name}',
  removeAllFiles: 'Remove all',
  readingFiles: 'Reading file {file} of {files}.',
  notesOnFiles: 'There is a lot to read, so the AI reads it in parts. Parts read so far: {notes}.',
  filesUnreadable: 'None of the files could be read, so the AI was not asked. The reason is beside each file.',
  whyEmpty: 'No text or picture that can be read was found in this file.',
  whyUnsupported: 'This kind of file cannot be read. If it is a document, save it as a PDF first. If it is a zip or another archive, unpack it first and add the files in it.',
  whyOldOffice: 'This file is in a format of Office from before 1997. Open it in Word, Excel or PowerPoint first, and save it in the new format or as a PDF.',
  whyPassword: 'This file has a password. Remove the password first.',
  whyDamaged: 'The file is damaged, or could not be read to its end.',
  whyPicture: 'This browser cannot open this kind of picture. Save it as JPEG or PNG first.',
  whyVideo: 'This browser cannot play this video. Convert it to MP4 (H.264) first.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
  whyNoText: 'No text was found in this file, and pictures in this kind of file are not read. If it has some, save it as a PDF first.',
  whyOldIwork: 'This file is in a format of Pages, Keynote or Numbers from before 2013. Open and save it in a newer version first, or save it as a PDF.',
  whySound: 'This is a sound recording or music. The AI here reads and looks, but does not listen.',
  whyGoogle: 'This is only a link to a Google file, with nothing in it. Download it from Google as Word, Excel, PowerPoint or PDF first.',
  whyGoogleLink: 'This is only a link to something at Google, with nothing in it. Open it there first, and save what you need as a PDF or a screenshot.',
  whyTooLong: 'There is more text in this file than can be read. Split it into smaller files first.',
}

const messages: Record<Locale, Record<Key, string>> = { 'zh-HK': zhHK, en }

/**
 * The first language in an Accept-Language header (browsers list them by preference) that the app knows, else Chinese.
 * Cantonese, which has a tag of its own (`yue`), is Chinese here.
 */
export function localeFrom(acceptLanguage: string | null): Locale {
  const known = (acceptLanguage ?? '').split(',').map((s) => /^\s*(zh|yue|en)\s*(?:[-;]|$)/i.exec(s)?.[1].toLowerCase())
  return known.find(Boolean) === 'en' ? 'en' : 'zh-HK'
}

/** The text for `key` in `locale`, with `{name}` placeholders filled from `values`. */
export function t(locale: Locale, key: Key, values: Record<string, string> = {}): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (m, name: string) => values[name] ?? m)
}

/**
 * What an app that keeps work (lib/kept-work.ts) says of it: each state, each button with what it asks first, and the two of the choice
 * in `two`. The button is the one that `button()` gives.
 */
export const keptWords: Record<KeptState | KeptButton | `${KeptButton}Ask` | 'elsewhereAsk' | 'chooseHere' | 'chooseAccount', Record<Locale, string>> = {
  off: { 'zh-HK': '作品只留在本頁。離開前請儲存作品檔。', en: 'Work stays on this page. Save a file before leaving.' },
  unseen: {
    'zh-HK': '你的 365 帳戶內有這個 App 的作品，但暫時未能載入，本頁會再嘗試。如已在本頁開始寫，請先儲存作品檔。',
    en: 'Your 365 account has work from this app, but it could not be loaded yet. This page will try again. If you have already started writing here, save a file first.',
  },
  left: {
    'zh-HK': '你的 365 帳戶內仍有這個 App 的作品。本頁之後的更改不再保留，離開前請儲存作品檔。',
    en: 'Your 365 account still has work from this app. Changes on this page are no longer kept. Save a file before leaving.',
  },
  saving: { 'zh-HK': '正在保留…', en: 'Keeping…' },
  kept: { 'zh-HK': '已保留在這部裝置。請不時儲存作品檔作備份。', en: 'Kept on this device. Save a file now and then as a backup.' },
  both: { 'zh-HK': '已保留在這部裝置和你的 365 帳戶。請不時儲存作品檔作備份。', en: 'Kept on this device and in your 365 account. Save a file now and then as a backup.' },
  account: { 'zh-HK': '已保留在你的 365 帳戶，這部裝置沒有副本。', en: 'Kept in your 365 account, with no copy on this device.' },
  two: {
    'zh-HK': '這裏的作品與 365 帳戶內的不同。請選擇繼續使用哪一份；另一份會被取代，請先儲存作品檔。',
    en: 'The work here and the work in your 365 account differ. Choose which one to go on with. It replaces the other, so save a file first.',
  },
  failed: { 'zh-HK': '未能保留。離開前請儲存作品檔。', en: 'Your work could not be kept. Save a file before leaving.' },
  elsewhere: {
    'zh-HK': '保留的作品已在另一個分頁改動，本頁不再自動保留。請儲存作品檔，或重新載入。',
    en: 'The kept work was changed in another tab, so this page keeps no more. Save a file, or reload.',
  },
  elsewhereAsk: {
    'zh-HK': '這個瀏覽器保留的可能是另一分頁較新的作品。要刪除那份作品嗎？請先儲存本頁的作品檔。',
    en: 'This browser may have newer work from another tab. Delete that copy? Save a file of this page first.',
  },
  unreadable: {
    'zh-HK': '未能讀取之前保留的作品。如要重新保留，請先刪除它。',
    en: 'The work that was kept cannot be read. To start again, delete it first.',
  },
  keep: { 'zh-HK': '在這部裝置保留', en: 'Keep on this device' },
  keepAsk: {
    'zh-HK': '請只在自己的裝置上保留。下次在這個瀏覽器開啟時，作品會自動出現。使用同一帳戶的人會看到它，這個網站的其他 App 亦可讀取，所以不要寫下私人資料。瀏覽器可能會清除作品，請另存作品檔作備份。',
    en: 'Only on your own device. Your work will be here the next time you open this page in this browser. Anyone who uses the same account will see it, and other apps on this website can read it, so write nothing private. The browser may clear it: save a file as a backup.',
  },
  keepBoth: { 'zh-HK': '在這部裝置及 365 帳戶保留', en: 'Keep here and in my 365 account' },
  keepBothAsk: {
    'zh-HK': '作品會保留在這部裝置，並存入你的 365 帳戶，讓你在其他裝置繼續。請只在自己的裝置上這樣做。使用同一帳戶的人會看到並可更改它，這個網站的其他 App 亦可讀取，營運 365 的人員技術上亦能讀取，所以不要寫下私人資料。作品會一直保留，直至你在這裏或 365 的「設定」刪除。請另存作品檔作備份。',
    en: 'Your work is kept on this device and in your 365 account, so that you can go on with it on another one. Only on your own device. Anyone who uses the same account can see and change it, other apps on this website can read it, and so can the people who run 365, so write nothing private. It stays until you delete it here or in the settings of 365. Save a file as a backup.',
  },
  forget: { 'zh-HK': '不再保留', en: 'Stop keeping' },
  forgetAsk: {
    'zh-HK': '要刪除這部裝置上保留的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work kept on this device? What is on this page stays. Save a file before leaving.',
  },
  forgetHere: { 'zh-HK': '從這部裝置移除', en: 'Remove from this device' },
  forgetHereAsk: {
    'zh-HK': '要移除這部裝置上的副本嗎？365 帳戶內的作品會保留。',
    en: 'Remove the copy on this device? The work in your 365 account stays.',
  },
  forgetAccount: { 'zh-HK': '從 365 帳戶刪除', en: 'Delete from my 365 account' },
  forgetAccountAsk: {
    'zh-HK': '要刪除 365 帳戶內的作品嗎？本頁的作品不受影響，離開前請儲存作品檔。',
    en: 'Delete the work in your 365 account? What is on this page stays. Save a file before leaving.',
  },
  chooseHere: { 'zh-HK': '用這裏的作品', en: 'Use the work here' },
  chooseAccount: { 'zh-HK': '用 365 帳戶的作品', en: 'Use the one in my account' },
}

// Classroom interface. Question data is in the activity folder.
export const classroomTexts: Record<string,Record<Locale,string>> = {
  "k66e559ab12b0": {
    "zh-HK": "關閉",
    "en": "Close"
  },
  "kdbf2f1a0fb32": {
    "zh-HK": "已建立工作檔，可在本作品重新開啟。",
    "en": "Open the saved file here to resume."
  },
  "k5902114c52bf": {
    "zh-HK": "載入工作檔",
    "en": "Open project"
  },
  "k636f4f38bd61": {
    "zh-HK": "載入後會取代目前的進度。如要保留，請先下載原有工作檔。",
    "en": "Opening this file replaces this session. Save your current work first if you want to keep it."
  },
  "k97dd8d6de73f": {
    "zh-HK": "先儲存",
    "en": "Save first"
  },
  "k1800e4dbf3b7": {
    "zh-HK": "取消",
    "en": "Cancel"
  },
  "k454e67ce328c": {
    "zh-HK": "載入",
    "en": "Open"
  },
  "k4caa36f5d05c": {
    "zh-HK": "已載入工作檔。",
    "en": "Project opened."
  },
  "kdf10c5d6c7b4": {
    "zh-HK": "這份檔案不適用。請選擇本作品匯出的工作檔。",
    "en": "Choose a valid file previously saved from this activity."
  },
  "kc65c933569a5": {
    "zh-HK": "作品與顯示",
    "en": "Work and display"
  },
  "k559de1991d13": {
    "zh-HK": "匯出圖卡",
    "en": "Export a card"
  },
  "k89fa1b6c7de2": {
    "zh-HK": "下載工作檔",
    "en": "Save project"
  },
  "kade0b2af36a6": {
    "zh-HK": "開啟工作檔",
    "en": "Open project"
  },
  "k9901af49ec96": {
    "zh-HK": "教師手記與資料來源",
    "en": "Teaching notes and sources"
  },
  "k8ab674115cc3": {
    "zh-HK": "退出全螢幕",
    "en": "Exit full screen"
  },
  "kf46fc0c3957d": {
    "zh-HK": "全螢幕",
    "en": "Full screen"
  },
  "kf5acf9a9eed1": {
    "zh-HK": "重新開始",
    "en": "Start over"
  },
  "ka09f973fdea4": {
    "zh-HK": "活動內容只在這一頁處理。離開前請另存工作檔，在共用裝置上使用後請關閉分頁。",
    "en": "All activity data stays on this page. Save before leaving. Close the tab on a shared device."
  },
  "k8f3710caaef7": {
    "zh-HK": "教師手記",
    "en": "Teaching notes"
  },
  "k1017c63cd0b2": {
    "zh-HK": "資料來源",
    "en": "References"
  },
  "kfede16efe167": {
    "zh-HK": "作品圖卡",
    "en": "Your card"
  },
  "k46f9544fda95": {
    "zh-HK": "下載圖卡",
    "en": "Save PNG"
  },
  "k62ad7f590e2b": {
    "zh-HK": "列印",
    "en": "Print"
  },
  "k52e42641d4e4": {
    "zh-HK": "分享",
    "en": "Share"
  },
  "k1ab23415058a": {
    "zh-HK": "工作檔",
    "en": "Project"
  },
  "kf380772ecfb4": {
    "zh-HK": "分享前請核對畫面及文字，避免包含個人資料。",
    "en": "Check the picture and text for personal details before sharing."
  },
  "kab10523f10ed": {
    "zh-HK": "可先下載，再傳送圖卡。",
    "en": "Download the card to share it."
  },
  "kfd22e67bd4fb": {
    "zh-HK": "暫時未能匯出，請再試一次。",
    "en": "Could not export. Please try again."
  },
  "kef8921a9b938": {
    "zh-HK": "教師手記",
    "en": "Notes"
  },
  "kabe77e262114": {
    "zh-HK": "活動",
    "en": "Activities"
  },
  "k003afa5c8d12": {
    "zh-HK": "匯出",
    "en": "Export"
  },
  "kdc927c5c41c8": {
    "zh-HK": "更多選項",
    "en": "More"
  },
  "k8955ba2df942": {
    "zh-HK": "此裝置未能切換全螢幕。",
    "en": "Full screen is unavailable."
  },
  "ke9a6c94317f8": {
    "zh-HK": "重新開始？",
    "en": "Start over?"
  },
  "kfe2b2612ed6d": {
    "zh-HK": "這次活動的紀錄將會清除。",
    "en": "This clears the current activity."
  },
  "kf0bcefc0174a": {
    "zh-HK": "請選擇 16 MB 以內的 PNG、JPEG 或 WebP 圖片。",
    "en": "Choose a PNG, JPEG or WebP under 16 MB."
  },
  "k5fd23ae3cbb7": {
    "zh-HK": "文字已複製。",
    "en": "Copied."
  },
  "kd6a93761428f": {
    "zh-HK": "複製文字",
    "en": "Copy text"
  },
  "k46b85989763b": {
    "zh-HK": "請選取文字並使用裝置的複製功能。",
    "en": "Select the text and copy on your device."
  },
  "k49c6666e1c12": {
    "zh-HK": "模擬試驗",
    "en": "Simulated"
  },
  "k52619b49f163": {
    "zh-HK": "示例",
    "en": "Sample"
  },
  "k34a51e5ecdd7": {
    "zh-HK": "相片示例",
    "en": "Photo sample"
  },
  "k87a28ede300c": {
    "zh-HK": "已修改示例",
    "en": "Edited sample"
  },
  "kc77e8d2ce292": {
    "zh-HK": "實測",
    "en": "Measured"
  },
  "k7bbc4413ea51": {
    "zh-HK": "已校正",
    "en": "Rectified"
  },
  "k7cea09991b5b": {
    "zh-HK": "待記錄",
    "en": "Empty"
  },
  "k4fb7aa79efbd": {
    "zh-HK": "改動示例",
    "en": "Trial example"
  },
  "kb1cb3b8b14fc": {
    "zh-HK": "十乘十方格內的落點。詳細座標列於試次紀錄。",
    "en": "Landings in a ten by ten grid. Coordinates are in the trial record."
  },
  "kb5fb9f46e205": {
    "zh-HK": "左上角為原點，向右及向下為正。",
    "en": "Measure right and down from the top left."
  },
  "kaf82ffd19d9c": {
    "zh-HK": "◆ 平均位置　◌ 均方根散布半徑",
    "en": "◆ Mean　◌ RMS spread"
  },
  "k09fa44bae524": {
    "zh-HK": "顯示組別",
    "en": "Show group"
  },
  "kf7e552e153ca": {
    "zh-HK": "離靶心最近",
    "en": "Best miss"
  },
  "kdb4dd553fdb2": {
    "zh-HK": "平均點偏移",
    "en": "Offset"
  },
  "k47589d0c3647": {
    "zh-HK": "分散程度",
    "en": "Spread"
  },
  "k3363fed053ca": {
    "zh-HK": "記錄",
    "en": "Record"
  },
  "kfd125c82e993": {
    "zh-HK": "移靶至此",
    "en": "Aim here"
  },
  "k7dea81055cb6": {
    "zh-HK": "移靶至平均點",
    "en": "Move target to mean"
  },
  "k418d93dd3976": {
    "zh-HK": "記錄落點",
    "en": "Record landings"
  },
  "kadf210224cec": {
    "zh-HK": "再加入一組作比較",
    "en": "Add a second group"
  },
  "k102dd70b768f": {
    "zh-HK": "每組最少記錄兩次，才可比較分散程度。",
    "en": "Record at least two landings per group."
  },
  "k65303759a6f1": {
    "zh-HK": "記錄落點",
    "en": "Record trials"
  },
  "k9cab284f0651": {
    "zh-HK": "偏移",
    "en": "Offset"
  },
  "k44911c184bb1": {
    "zh-HK": "分散程度不變",
    "en": "Spread stays at"
  },
  "kf5f76ea7e39c": {
    "zh-HK": "移靶前後",
    "en": "Before and after"
  },
  "k64b2a815d895": {
    "zh-HK": "比較分散程度",
    "en": "Compare the spread"
  },
  "kcbd893201d73": {
    "zh-HK": "先作預測",
    "en": "Your prediction"
  },
  "k7ba155180066": {
    "zh-HK": "判讀數據",
    "en": "Read the results"
  },
  "kaa9ff3b11804": {
    "zh-HK": "再試",
    "en": "Retry"
  },
  "k133b01340505": {
    "zh-HK": "移動靶心，落點會更集中嗎？",
    "en": "Does moving the target change spread?"
  },
  "k78b504d429b6": {
    "zh-HK": "你的判斷與數據相符。",
    "en": "The data supports your choice."
  },
  "k67d49e054d6f": {
    "zh-HK": "再看看每組的散布圈。",
    "en": "Compare the spread rings."
  },
  "k5a6dd8483873": {
    "zh-HK": "哪一組的落點較集中？",
    "en": "Which group is more consistent?"
  },
  "k1e88a00a283a": {
    "zh-HK": " 組",
    "en": ""
  },
  "k937c46994d7c": {
    "zh-HK": "看過每組最好的一次，再揭開其餘落點。",
    "en": "See one hit, then reveal the rest."
  },
  "ke17c7cbd90bc": {
    "zh-HK": "正中一次，足以代表每次都很穩定嗎？",
    "en": "Does one perfect hit tell the whole story?"
  },
  "k71c3259931d6": {
    "zh-HK": "命中與穩定",
    "en": "Accuracy and precision"
  },
  "k90e49d54d590": {
    "zh-HK": "豆袋落點實驗",
    "en": "Beanbag study"
  },
  "k241cc62fcfae": {
    "zh-HK": "最佳一次",
    "en": "Best hit"
  },
  "ke1616310892b": {
    "zh-HK": "全部落點",
    "en": "All trials"
  },
  "k8c3035ed021f": {
    "zh-HK": "立體",
    "en": "3D"
  },
  "kcf9614a9ec9a": {
    "zh-HK": "俯視",
    "en": "Top"
  },
  "kc1accf9907ee": {
    "zh-HK": "落點實驗台。左右鍵轉動，按空白鍵重播。可在逐次紀錄讀取數值。",
    "en": "Landing table. Arrow keys rotate. Space replays. Use the trial list for numbers."
  },
  "kbea6b44beb78": {
    "zh-HK": "拖動靶心，或點按空白位置",
    "en": "Drag target or tap an empty spot"
  },
  "k4e51e208cc51": {
    "zh-HK": "拖動轉向，點按落點查看距離",
    "en": "Drag to turn. Tap a landing for its distance."
  },
  "k6815d04b7c5b": {
    "zh-HK": "重設視角",
    "en": "Reset view"
  },
  "k28861c97b93a": {
    "zh-HK": "重播十次",
    "en": "Replay trials"
  },
  "k5c1c1ecb253d": {
    "zh-HK": "查看試次",
    "en": "Inspect trial"
  },
  "k3dbcec1e5130": {
    "zh-HK": "顯示全部",
    "en": "Show all"
  },
  "k58a026a06541": {
    "zh-HK": "落點紀錄",
    "en": "Results"
  },
  "k01362284635b": {
    "zh-HK": "格",
    "en": "cells"
  },
  "k696598392b8e": {
    "zh-HK": "顯示數據",
    "en": "Reveal"
  },
  "k1efb1bc49b81": {
    "zh-HK": "遮蓋數據",
    "en": "Hide values"
  },
  "kbe16ec2ea469": {
    "zh-HK": "靶心歸中",
    "en": "Reset target"
  },
  "k893fe2b4d68b": {
    "zh-HK": "逐次紀錄",
    "en": "All distances"
  },
  "kec471a58c6b7": {
    "zh-HK": "校正相片",
    "en": "Align photo"
  },
  "kd6b2bfee9615": {
    "zh-HK": "改動一項再試",
    "en": "Change one thing"
  },
  "ka168d9df69b5": {
    "zh-HK": "畫面上各組的數據，以格為單位",
    "en": "Visible groups, in cells"
  },
  "k8e2fe2e078f1": {
    "zh-HK": "採用次數",
    "en": "Count"
  },
  "k6e2cf1e0ac4f": {
    "zh-HK": "散布半徑",
    "en": "Spread"
  },
  "kd5c4298e2b5d": {
    "zh-HK": "單位為格。兩欄採用相同刻度。",
    "en": "Values in cells on the same scale."
  },
  "k0f7fb4e54e37": {
    "zh-HK": "先決定要改動的條件",
    "en": "Choose what to change first"
  },
  "k85f43da5e746": {
    "zh-HK": "核對十次落點",
    "en": "Check the ten landings"
  },
  "kdf3cb03334cc": {
    "zh-HK": "請先設定 C 組的條件。",
    "en": "Set a condition for group C first."
  },
  "k0ce9dd716877": {
    "zh-HK": "按住方格，用放大鏡對準新位置，放手確認。",
    "en": "Hold and drag to aim. Release to move the point."
  },
  "k1ecd1ad0acf9": {
    "zh-HK": "點按靶上的落點可更正位置或註明排除原因。",
    "en": "Select a point on the target to correct or flag it."
  },
  "kb64338d459fc": {
    "zh-HK": "按住方格，拖動至落點後放手，或輸入座標。",
    "en": "Hold to magnify, drag to aim and release, or type coordinates."
  },
  "ka54f0170f506": {
    "zh-HK": "開始實測",
    "en": "New batch"
  },
  "k698600696112": {
    "zh-HK": "清空本批",
    "en": "Clear batch"
  },
  "k4b2381b74a1c": {
    "zh-HK": "先決定一項改動",
    "en": "Choose one change first"
  },
  "kd52a7275297f": {
    "zh-HK": "校正斜拍相片",
    "en": "Rectify photo"
  },
  "k62cfbd732057": {
    "zh-HK": "試次紀錄",
    "en": "Trial record"
  },
  "k4e07f9735263": {
    "zh-HK": "落點編號",
    "en": "Trial number"
  },
  "k92cc738d7b1d": {
    "zh-HK": "點選編號可更正",
    "en": "Select to correct"
  },
  "kb127a78e2c81": {
    "zh-HK": "更正",
    "en": "Move"
  },
  "kd526c811f509": {
    "zh-HK": "加點",
    "en": "Add"
  },
  "k44456344f612": {
    "zh-HK": "恢復採用",
    "en": "Include"
  },
  "ka8d2d6d45f82": {
    "zh-HK": "標記疑點",
    "en": "Flag trial"
  },
  "kb0b28ebb2fce": {
    "zh-HK": "取消選取",
    "en": "Deselect"
  },
  "k50e31938a25b": {
    "zh-HK": "復原更正",
    "en": "Undo move"
  },
  "k2b3fbcd757e8": {
    "zh-HK": "撤銷末次",
    "en": "Undo last"
  },
  "k940d51a2f046": {
    "zh-HK": "比較",
    "en": "Compare"
  },
  "k432bf617024c": {
    "zh-HK": "原圖只留在這次活動。工作檔只保存座標、改動與理由。",
    "en": "Photos stay in this session. The saved project keeps only points and notes."
  },
  "ka693a23748c0": {
    "zh-HK": "有沒有更集中，還是只移近了靶心？",
    "en": "Less spread, or just closer to the target?"
  },
  "kb5f4ac99e3f6": {
    "zh-HK": "第三批 · 只改一項",
    "en": "C · CHANGE ONE THING"
  },
  "ka4d681c7099c": {
    "zh-HK": "記錄 C 組",
    "en": "Record C"
  },
  "k6babcb4a7485": {
    "zh-HK": "重設 C 組",
    "en": "Reset C"
  },
  "kfcac3262814f": {
    "zh-HK": "預測哪一項改動會改善表現？",
    "en": "Predict one change to improve performance."
  },
  "k2b240444ef41": {
    "zh-HK": "例如把起點向右移兩格",
    "en": "Move the start two cells right"
  },
  "k6b9cadb08c40": {
    "zh-HK": "鎖定改動，實測十次",
    "en": "Lock change and measure"
  },
  "k2d91831ca8b8": {
    "zh-HK": "使用移動起點的示例",
    "en": "Use a shifted-start example"
  },
  "k12233eb06b1f": {
    "zh-HK": "有甚麼證據？請寫下兩個數字。",
    "en": "What changed? Quote two figures."
  },
  "k9e2af7032c49": {
    "zh-HK": "三批疊圖",
    "en": "Compare"
  },
  "k314ff31db281": {
    "zh-HK": "實驗單",
    "en": "Lab sheet"
  },
  "kd11ebfde53bb": {
    "zh-HK": "查看原始座標及排除理由",
    "en": "Raw values and flagged trials"
  },
  "kf21379852d41": {
    "zh-HK": "落點重播 · 軌跡為示意",
    "en": "Illustrative replay"
  },
  "kbb0dabc5dd86": {
    "zh-HK": "離靶距離已遮蓋",
    "en": "Distances hidden"
  },
  "k68b2c409acb6": {
    "zh-HK": "沒有採用這次紀錄",
    "en": "No included trial"
  },
  "k6680c0f56db8": {
    "zh-HK": " 格",
    "en": " cells"
  },
  "k9019de5d4611": {
    "zh-HK": "暫停",
    "en": "Pause"
  },
  "k72f4f2f946eb": {
    "zh-HK": "繼續重播",
    "en": "Resume"
  },
  "k7edf482fd168": {
    "zh-HK": "靶心位置",
    "en": "Target"
  },
  "k8659528f768f": {
    "zh-HK": "請先設定 C 組的條件。",
    "en": "Choose a change before trial C."
  },
  "kbd73a45043fe": {
    "zh-HK": "請先點選落點或編號。",
    "en": "Select a mark or trial number first."
  },
  "k0ccca6226754": {
    "zh-HK": "座標須介乎 0 至 10 格。",
    "en": "Use values from 0 to 10."
  },
  "k44296523e90f": {
    "zh-HK": "請先選擇要更改的編號或重設本批。",
    "en": "Select a trial or reset this batch."
  },
  "kca7725f33308": {
    "zh-HK": "全部試次",
    "en": "All trials"
  },
  "kbe1cbbffd31c": {
    "zh-HK": "採用全部",
    "en": "Include all"
  },
  "k3ffd037c1a90": {
    "zh-HK": "暫不計算已標記試次",
    "en": "Omit flagged trials"
  },
  "k012baf9b9fa2": {
    "zh-HK": "下載 CSV",
    "en": "Save CSV"
  },
  "kf1467d6c2f99": {
    "zh-HK": "由左上角起計，單位為格。原點一直保留，灰色試次有排除理由。",
    "en": "Cells from top left. Flagged observations stay in the original record."
  },
  "kf4c3a3870797": {
    "zh-HK": "四角校正",
    "en": "Align four corners"
  },
  "k4edaa9568ffd": {
    "zh-HK": "選擇方格相片",
    "en": "Choose a board photo"
  },
  "kfb556481179e": {
    "zh-HK": "練習校正",
    "en": "Try the sample"
  },
  "k9e0bec1da021": {
    "zh-HK": "請使用同一平面、正方形的 10 × 10 方格。請勿拍攝人像。按左上、右上、右下、左下次序，拖動四點至四角，或選編號後按新位置。",
    "en": "Use a flat square grid of ten cells per side, without faces. Drag each numbered corner clockwise from the top left or choose its number and tap a position."
  },
  "k955707ed9fbe": {
    "zh-HK": "選取角點後可用方向鍵移動",
    "en": "Use arrow keys to move the selected corner"
  },
  "k37e5f4859c05": {
    "zh-HK": "查看校正結果",
    "en": "Preview correction"
  },
  "ka99f061a9f5e": {
    "zh-HK": "請核對藍色格線與相片是否對齊。",
    "en": "Check the blue lines against your grid."
  },
  "k7ebf47f4be5c": {
    "zh-HK": "角點交叉或距離太近，請調整。",
    "en": "The corners cross or are too close. Adjust the points."
  },
  "kaa316a609b5e": {
    "zh-HK": "核對校正結果",
    "en": "Check rectification"
  },
  "k986dcf2823dc": {
    "zh-HK": "使用這張圖會重設本批舊落點。請在新圖上逐點標示。",
    "en": "This replaces the selected batch. Mark the points on the new board."
  },
  "kf449601e772f": {
    "zh-HK": "調整角點",
    "en": "Adjust"
  },
  "k3b44f3f09ab0": {
    "zh-HK": "採用相片",
    "en": "Use board"
  },
  "kd5b20cc83853": {
    "zh-HK": "至少顯示一批。",
    "en": "Keep a batch visible."
  },
  "ka5c3283757e8": {
    "zh-HK": "這會移除本組的相片、座標和排除理由。其他組別保持不變。",
    "en": "Remove this group’s photo, coordinates and reasons. Keep the other groups."
  },
  "kb1608521c877": {
    "zh-HK": "清空",
    "en": "Clear"
  },
  "kcfb58f52853f": {
    "zh-HK": "請輸入 0 至 10 格的座標。",
    "en": "Enter values from 0 to 10."
  },
  "k725e60668684": {
    "zh-HK": "保留原值，記下理由",
    "en": "Keep the value and record why"
  },
  "kf72d2034d9ed": {
    "zh-HK": "為甚麼需要分開比較？",
    "en": "Why flag this trial?"
  },
  "k082e539e7b7b": {
    "zh-HK": "保留理由並暫不計算",
    "en": "Record and omit"
  },
  "k222f7c14a31f": {
    "zh-HK": "請先填寫原因。",
    "en": "Give a reason."
  },
  "k909b05dd54ca": {
    "zh-HK": "B 組起點向右移 2.1 格，向下移 1 格。",
    "en": "Move the start of B right 2.1 and down 1 cell."
  },
  "ka1a03305e007": {
    "zh-HK": "先寫下一項改動。",
    "en": "Describe one change."
  },
  "k181f704fcec5": {
    "zh-HK": "重新設定改動？",
    "en": "Reset the experiment?"
  },
  "k60ae447754ef": {
    "zh-HK": "C 組的落點及結論會一併清空。",
    "en": "This clears C and the conclusion."
  },
  "k14558989f478": {
    "zh-HK": "重設",
    "en": "Reset"
  },
  "kb1ac4d10c81f": {
    "zh-HK": "請先決定 C 組的改動。",
    "en": "Choose a change for C first."
  },
  "keaba2221218b": {
    "zh-HK": "平均點偏移 ",
    "en": "Offset "
  },
  "k4ba354790634": {
    "zh-HK": " 格　散布 ",
    "en": " · spread "
  },
  "k2e215e96dc9b": {
    "zh-HK": " 格　採用 ",
    "en": " cells · "
  },
  "k22797f19d411": {
    "zh-HK": "全部已標記",
    "en": "All omitted"
  },
  "k165232be6600": {
    "zh-HK": "落點（格）",
    "en": "Locations"
  },
  "kd9a6522bbc95": {
    "zh-HK": "唯一改動",
    "en": "Single change"
  },
  "k033f15139b55": {
    "zh-HK": "結論",
    "en": "Conclusion"
  },
  "k7933583aa362": {
    "zh-HK": "落點實驗單",
    "en": "Landing study"
  },
  "k302077af3b79": {
    "zh-HK": "目標 ",
    "en": "Target "
  },
  "k8a7ff461b403": {
    "zh-HK": "已排除標記試次",
    "en": "Flagged trials omitted"
  },
  "kb88e9c085fcc": {
    "zh-HK": "採用全部試次",
    "en": "All trials included"
  },
  "kffdc455b4c75": {
    "zh-HK": "離靶心距離（格）",
    "en": "Distance to target (cells)"
  },
  "ka567bbb85710": {
    "zh-HK": "座標由左上角起計。散布指各點到平均點的均方根距離。相片不會附在圖卡中。",
    "en": "Coordinates start at top left. Spread is RMS distance to the mean. No source photograph is included."
  },
  "k0aaa6de96084": {
    "zh-HK": "三人分別投放、記錄和檢查。先只看最佳一次，再揭開所有落點，討論「集中」和「接近目標」的差別。",
    "en": "In groups of three, take turns placing, recording and checking. Reveal all landings after judging the best hit."
  },
  "k7197d1b6f842": {
    "zh-HK": "保持同一尺度",
    "en": "Keep the same scale"
  },
  "k714d3eb78d68": {
    "zh-HK": "使用示例或在 10 × 10 方格紙上輕放軟豆袋，標出中心。斜拍時依次點選左上、右上、右下、左下四角，核對格線。",
    "en": "Use the sample or mark soft bag centres on a square 10 × 10 grid. For an angled picture match four corners clockwise from the top left."
  },
  "kf6e60749e4e8": {
    "zh-HK": "平均點偏移是平均位置到靶心的距離。分散程度是各點到平均點距離的平方平均後開平方。移動靶心並不改變分散程度。",
    "en": "Offset is the distance from mean to target. Spread is the square root of the mean squared distance to the mean. Moving the target does not change spread."
  },
  "k1dc6b04ba412": {
    "zh-HK": "只改一項",
    "en": "One change"
  },
  "kcaee24ac11c0": {
    "zh-HK": "先把靶心歸中。鎖定改動後才開始 C。疑點須記錄原因，同時比較保留和排除的結果。",
    "en": "Reset the target. Lock a change before C. Record reasons and compare results with and without flagged trials."
  },
  "k1d2d0ebbe6e9": {
    "zh-HK": "僅供桌上示範。透視校正只適用於同一平面，不能消除鏡頭畸變。不同尺寸的格子不可直接比較。這不是正式比賽評分。",
    "en": "Tabletop investigation only. Rectification assumes a flat surface and cannot correct lens distortion. Keep cell size constant. These are not competition scores."
  },
  "k29656ca6d050": {
    "zh-HK": "三批數值和練習相片均為 DD365 模擬資料。",
    "en": "All sample data and the practice board are synthetic."
  },
  "k4bee118642c6": {
    "zh-HK": "疊圖比較",
    "en": "Compare"
  },
  "k37972a9ff37f": {
    "zh-HK": "記錄",
    "en": "Mark"
  },
  "kf7a6c2a6a560": {
    "zh-HK": "再試一次",
    "en": "Trial C"
  }
}

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    graphics: '繪圖方式',
    flat: '另開輕量版',
    depth: '另開立體版',
    alternate: '從示例開始，本頁保留。立體效果視裝置的圖像處理能力而定。',
    flatOn: '正在使用輕量繪圖。學習任務及計算方式維持不變。',
    chapters: '章節',
    back: '返回作品目錄',
    about: '作品資料',
    native: '顯示原有工具列',
    nativeOff: '收起原有工具列',
    home: '活動',
    common: '課堂工具',
    actions: '學科操作',
    undo: '復原',
    redo: '重做',
    restart: '另開一次活動',
    retry: '重新開始',
    retryBody: '另開一頁由示例開始，本頁的進度會保留至關閉為止。',
    fresh: '開啟新分頁',
    cancel: '取消',
    disabled: '目前沒有可以復原的步驟。',
    original: '原有工具',
    files: '檔案',
    desk: '教學',
    close: '關閉',
    return: '返回活動',
    done: '完成',
    lang: '切換課堂工具語言至英文',
    language: 'EN',
    frameOnly: '課堂工具已切換為繁體中文，原有教材保留原文。',
    fullLang: '已切換至繁體中文。',
    room: '教師桌',
    plan: '備課',
    send: '派題',
    review: '看回應',
    team1: '個人',
    team2: '二人一組',
    team3: '小組',
    length: '課堂時間',
    minutes: '分鐘',
    timed: '建議時間',
    step0: '想一想',
    step1: '動手做',
    step2: '說明發現',
    step: '步驟',
    next: '下一步',
    prev: '上一步',
    board: '投影題目',
    boardNow: '在本頁投影',
    second: '另開投影視窗',
    otherWindow: '投影視窗已開啟。請只分享題目視窗。',
    focus: '顯示投影視窗',
    end: '結束投影',
    hide: '遮蓋題目',
    reveal: '顯示題目',
    covered: '已暫停投影',
    free: '請看老師示範',
    start: '開始計時',
    pause: '暫停計時',
    clearTime: '重新計時',
    timeEnd: '時間到',
    pen: '畫筆',
    rubber: '清除筆畫',
    hideToolbar: '隱藏工具列',
    view: '檢視',
    question: '本節問題',
    penHint: '在題目上畫線，或點選起點和終點。切換步驟後可返回查看。',
    presentHint: '投影只顯示預設題目和課堂筆畫。請在返回教學頁前停止分享螢幕。',
    blocked: '視窗未能開啟。請選「在本頁投影」。',
    onPage: '結束後返回本頁活動。',
    showWork: '示範目前作品',
    showWorkHint: '這會顯示作品現有內容。請先檢查姓名、相片和答案。',
    nativeGuide: '原有教學指引',
    more: '教學提示與資料',
    expected: '學習成果',
    check: '課前留意',
    choose: '選擇開場步驟',
    handout: '下載任務紙',
    print: '列印或另存 PDF',
    assignBody: '學生開啟後會看見所選步驟，然後進入相同的活動示例。',
    link: '複製題目連結',
    qr: '學生題目二維碼',
    noLink: '這個版本只在本機使用。請投影題目或下載任務紙交給學生。',
    noState: '連結只包含預設步驟，不會傳送目前作品、姓名或答案。學生仍須有權使用學校入口。',
    copied: '已複製題目連結。',
    selectLink: '請複製已選取的網址。',
    openTask: '開始活動',
    safety: '不含作答資料',
    taskHint: '活動後，在「檔案」開啟「學習卡」，寫下自己的發現。',
    filesTitle: '作品與學習卡',
    work: '目前作品',
    continue: '繼續編輯',
    save: '下載工作檔',
    open: '開啟工作檔',
    solo: '課堂紀錄',
    card: '學習卡',
    cardHint: '寫下觀察，下載後交給老師。',
    fileHint: '工作檔和學習卡用途不同。離開前請另存所需檔案。',
    noFile: '目前畫面可另存學習卡。',
    tip: '只保留在這個分頁，不會自動交給老師。',
    safe: '毋須填寫姓名。請避免寫入個人資料。',
    a0: '我的想法',
    a1: '我做了甚麼',
    a2: '我的證據',
    ph0: '我原先認為……',
    ph1: '我改動了……',
    ph2: '我觀察到……因此……',
    openCard: '開啟學習卡',
    downloadCard: '下載學習卡',
    printCard: '列印學習卡',
    workCard: '交給老師的檔案為 .dd365card。原有作品請另存工作檔。',
    nothing: '請先寫下一項觀察。',
    wrong: '這份學習卡不適用。請核對作品編號、活動和檔案內容。',
    replace: '用檔案取代現有學習卡？',
    replaceHint: '目前這張學習卡的內容將會被取代，課堂作品維持不變。',
    confirm: '確認取代',
    ready: '已建立下載，請檢查下載資料夾。',
    opened: '已開啟本作品的學習卡。',
    reviewTitle: '比較同一題的回應',
    collect: '開啟學生學習卡',
    moreCards: '加入學習卡',
    how: '請學生從「檔案」下載學習卡，經學校原有渠道交回。可一次選取多份檔案，在本機並排閱讀。',
    accepts: '只讀取本活動的 .dd365card，每次課堂最多 50 份。關閉分頁後清除。',
    loaded: '已讀取',
    omit: '未能加入',
    badGroup: '只接受本活動的有效學習卡。請核對檔案、大小和數量。',
    clearGroup: '清除這批回應',
    areYouSure: '從本頁清除全部回應？',
    stillThere: '原來下載的檔案不會刪除。',
    clear: '清除',
    blank: '未填寫',
    side: '選兩份並排閱讀',
    response: '學習卡',
    prevCard: '上一份',
    nextCard: '下一份',
    error: '這個操作暫時未能使用，請查看原有工具。',
    challenge: '課堂任務紙',
    demo: '放大示範',
    stop: '停止',
    status: '投影中',
    notice: '資料只在本機處理',
    guide: '操作說明',
    shortcuts: '投影時可用左右鍵轉頁、空白鍵計時、P 鍵畫線、Esc 鍵離開。',
    fileClass: '下載及分享',
    report: '學習卡摘要',
    take: '用此步驟開始',
    join: '學生預覽',
    manual: '返回教師桌',
    nativeTip: '學科工具可在原有工作區使用。',
    mode: '顯示選項',
    tag: '課堂',
  },
  en: {
    graphics: 'Rendering',
    flat: 'Open a lighter view',
    depth: 'Open the 3D view',
    alternate: 'The example opens in a new tab. The current tab stays open. 3D depends on device support.',
    flatOn: 'The lighter view keeps the same task and calculations.',
    chapters: 'Chapters',
    back: 'Back to the collection',
    about: 'About this activity',
    native: 'Show original toolbar',
    nativeOff: 'Hide original toolbar',
    home: 'Activity',
    common: 'Class tools',
    actions: 'Activity controls',
    undo: 'Undo',
    redo: 'Redo',
    restart: 'Open a fresh activity',
    retry: 'Start over',
    retryBody: 'A fresh example will open in a new tab. Work in this tab stays here until you close it.',
    fresh: 'Open in a new tab',
    cancel: 'Cancel',
    disabled: 'There is nothing to undo yet.',
    original: 'Original tools',
    files: 'Files',
    desk: 'Teach',
    close: 'Close',
    return: 'Back to activity',
    done: 'Done',
    lang: 'Switch class tools to Traditional Chinese',
    language: '繁',
    frameOnly: 'Class tools are now in English. The lesson retains its original language.',
    fullLang: 'Switched to English.',
    room: 'Teacher desk',
    plan: 'Plan',
    send: 'Assign',
    review: 'Review',
    team1: 'Individual',
    team2: 'Pairs',
    team3: 'Groups',
    length: 'Lesson time',
    minutes: 'min',
    timed: 'Suggested time',
    step0: 'Think',
    step1: 'Try',
    step2: 'Explain',
    step: 'Step',
    next: 'Next',
    prev: 'Back',
    board: 'Present',
    boardNow: 'Present here',
    second: 'Open board window',
    otherWindow: 'Board open. Share only the question window.',
    focus: 'Show board window',
    end: 'End presentation',
    hide: 'Cover',
    reveal: 'Reveal',
    covered: 'Screen covered',
    free: 'Watch the demonstration',
    start: 'Start timer',
    pause: 'Pause timer',
    clearTime: 'Restart timer',
    timeEnd: 'Time is up',
    pen: 'Pen',
    rubber: 'Clear marks',
    hideToolbar: 'Hide tools',
    view: 'View',
    question: 'Lesson question',
    penHint: 'Draw, or tap two endpoints. Your marks stay with this step.',
    presentHint: 'The board shows preset prompts and marks only. Stop sharing before you return to the desk.',
    blocked: 'Window unavailable. Choose Present here.',
    onPage: 'Return to this activity after presenting.',
    showWork: 'Show current work',
    showWorkHint: 'The current work will be visible. Check names, photos and answers first.',
    nativeGuide: 'Activity guide',
    more: 'Notes and sources',
    expected: 'Outcome',
    check: 'Before class',
    choose: 'Start at',
    handout: 'Save task sheet',
    print: 'Print or save PDF',
    assignBody: 'Students see the chosen prompt, then enter the same example.',
    link: 'Copy task link',
    qr: 'Student task QR code',
    noLink: 'This version is local. Present the prompt or give students the task sheet.',
    noState:
      'Links contain a preset step only. No session, names or answers are sent. Students need access to the site.',
    copied: 'Link copied.',
    selectLink: 'Copy the selected address.',
    openTask: 'Start activity',
    safety: 'No responses included',
    taskHint: 'After the activity, open Response card in Files to record a finding.',
    filesTitle: 'Work and responses',
    work: 'Current work',
    continue: 'Keep editing',
    save: 'Save project',
    open: 'Open project',
    solo: 'Class record',
    card: 'Response card',
    cardHint: 'Record a finding and give the file to your teacher.',
    fileHint: 'Projects and response cards are separate. Save what you need before leaving.',
    noFile: 'Save a response card for this activity.',
    tip: 'Kept in this tab only. Nothing is sent automatically.',
    safe: 'No name needed. Leave out personal details.',
    a0: 'My prediction',
    a1: 'What I tried',
    a2: 'My evidence',
    ph0: 'At first I thought…',
    ph1: 'I changed…',
    ph2: 'I noticed… so…',
    openCard: 'Open response',
    downloadCard: 'Save response',
    printCard: 'Print response',
    workCard: 'Give the .dd365card file to your teacher. Save the project separately.',
    nothing: 'Add one observation first.',
    wrong: 'This card cannot be used here. Check the activity and the file.',
    replace: 'Replace this response with the selected file?',
    replaceHint: 'Only the response card will be replaced. Your activity stays intact.',
    confirm: 'Replace',
    ready: 'Download started. Check your Downloads.',
    opened: 'Response card opened.',
    reviewTitle: 'Compare responses',
    collect: 'Open student cards',
    moreCards: 'Add cards',
    how: 'Students save a card in Files and hand it in through your existing channel. Select several files to compare them here.',
    accepts: 'Only .dd365card files for this activity. Up to 50 in this tab. Closing the tab clears the list.',
    loaded: 'Loaded',
    omit: 'Skipped',
    badGroup: 'Check the activity, file size and the 50-card limit.',
    clearGroup: 'Clear these cards',
    areYouSure: 'Remove all responses from this tab?',
    stillThere: 'Your downloaded files will be untouched.',
    clear: 'Clear',
    blank: 'No response',
    side: 'Choose two to compare',
    response: 'Response',
    prevCard: 'Previous card',
    nextCard: 'Next card',
    error: 'This action is unavailable. Check the original toolbar.',
    challenge: 'Task sheet',
    demo: 'Enlarge activity',
    stop: 'Stop',
    status: 'Presenting',
    notice: 'Processed on this device',
    guide: 'Controls',
    shortcuts: 'On the board, use arrows to step, Space for the timer, P to mark and Esc to exit.',
    fileClass: 'Download and share',
    report: 'Response summary',
    take: 'Use this step',
    join: 'Preview as a student',
    manual: 'Return to desk',
    nativeTip: 'Use subject tools on the original stage.',
    mode: 'Display options',
    tag: 'Class',
  },
}
export const dd365Lessons = {
  main: {
    id: '023',
    view: 'main',
    slug: 'target-lab',
    area: 'explore',
    subject: {
      'zh-HK': '科學探究',
      en: 'Investigation',
    },
    team: 2,
    doIt: {
      'zh-HK': '把兩組落點疊在同一個比例的方格上，再移動靶心。',
      en: 'Overlay both sets of hits at the same scale, then move the target centre.',
    },
    explain: {
      'zh-HK': '哪組較集中？哪組更接近靶心？指出兩個答案何時會不同。',
      en: 'Which set is tighter? Which is closer to the centre? Explain when the answers differ.',
    },
    expect: {
      'zh-HK': '一幅分開說明集中程度和偏差的疊圖',
      en: 'An overlay distinguishing spread and offset',
    },
    limit: {
      'zh-HK': '使用相片時先校正比例和拍攝角度，並檢查重複標記。',
      en: 'Calibrate the scale and angle of any photograph and check for duplicated marks.',
    },
    title: {
      'zh-HK': '十次落點',
      en: 'Ten Landings',
    },
    ask: {
      'zh-HK': '只看最接近靶心的一次，你會選錯一組嗎？',
      en: 'Would one perfect throw change your choice?',
    },
    start: '',
    dark: false,
    accent: '#097269',
    feature: false,
  },
}

export const dd365Files = {
  main_primary_1: {
    'zh-HK': '匯出圖卡與列印',
    en: 'Export or print a card',
  },
}

export const keepPanel = {
  title: { 'zh-HK': '保留作品', en: 'Keep work' },
  cancel: { 'zh-HK': '取消', en: 'Cancel' },
  restored: { 'zh-HK': '已取回上次保留的作品。', en: 'Restored your work from last time.' },
  scope: { 'zh-HK': "保留落點、校正後的數據和解釋。原相片請另存。", en: "Keeps the landings, calibrated data and explanations. Keep the original photo separately." },
}
