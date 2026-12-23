// Sans Spam: the module that reads the score out of the font.
// Experimental, not ready for production.
// SPDX-License-Identifier: MIT

/** Texts shorter than this get no verdict: too few characters to judge. */
export const MIN_CHARS = 200;

/** A text reads like spam when `spamWidth` is above this. */
export const CUTOFF = 1647;

/** A text the font always widens, by `PROBE_GAIN` font units. */
export const PROBE = ' !!!! ';
export const PROBE_GAIN = 997;

const MAX_CHARS = 4000;
const OTHER = '\u00a4';
const SPACE =
  '\\t\\n\\v\\f\\r \\u00a0\\u1680\\u2000-\\u200a\\u2028\\u2029\\u202f\\u205f\\u3000\\ufeff';
const SPACES = new RegExp(`[${SPACE}]+`, 'g');
// Letters outside ASCII that an address can hold. By range and below U+10000,
// so Python's `re` reads and counts them the same way.
const LETTERS =
  '\\u00c0-\\u00d6\\u00d8-\\u00f6\\u00f8-\\u052f\\u05d0-\\u05ea\\u0620-\\u064a\\u0900-\\u0e7f\\u1e00-\\u1fff\\u212a\\u212b\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7a3';
// Spelled out, without `i`, `\w` or `\d`, so Python's `re` reads it the same way.
const LINK = new RegExp(
  `(?:[Hh][Tt][Tt][Pp][Ss]?://|[Ww][Ww][Ww]\\.)[^${SPACE}]+|[A-Za-z0-9_.+${LETTERS}-]{1,64}@[A-Za-z0-9_${LETTERS}-]+\\.[A-Za-z0-9_.${LETTERS}-]+`,
  'g',
);
/**
 * Words the font learned nothing from: countries, nationalities and large
 * cities, and what entered everyday mail after 2018. The same pattern as in
 * `data/hidden.json`, which the training run reads.
 */
export const HIDDEN =
  /\b(?:(?:afghan|africa|albania|algeria|america|andorra|angola|arab|argentin|armenia|asia|austral|austria|azerbaijan|bahamas|bahrain|bangladesh|barbados|belarus|belgi|bolivia|bosnia|botswana|brazil|britain|british|bulgaria|burkina|burm|burundi|cambodia|cameroon|canad|chinese|colombia|congo|costa ric|croat|cypr|czech|denmark|danish|dominican|dubai|dutch|ecuador|egypt|emirat|england|english|estonia|ethiopia|europe|filipin|finland|finnish|france|french|gabon|gambia|georgia|german|ghana|greece|greek|guatemala|guinea|haiti|holland|honduras|hong kong|hungar|iceland|india|indonesia|iran|iraq|ireland|irish|israel|ital(?:y|ian)|ivoire|ivorian|ivory coast|jamaica|japan|jordan|kazakh|kenya|korea|kosovo|kuwait|kyrgyz|latin[ao]|latvia|leban|liberia|libya|liechtenstein|lithuania|luxembourg|macedonia|madagascar|malawi|malay|mauritius|mexic|moldova|monaco|mongolia|montenegro|morocc|mozambi|myanmar|namibia|nepal|netherlands|new zealand|nicaragua|nigeria|norw(?:ay|egian)|pakistan|palestin|panama|papua|paraguay|philippin|poland|polish|portug|puerto ric|qatar|romania|russia|rwanda|salvador|samoa|saudi|scotland|scottish|senegal|serbia|seychelles|sierra leone|singapore|slovak|sloven|somali|spain|spanish|sri lanka|sudan|swed(?:en|ish)|swiss|switzerland|syria|taiwan|tajik|tanzania|thai|trinidad|tunisia|turk(?:ey|ish)|turkmen|uganda|ukrain|united kingdom|united states|uruguay|uzbek|venezuela|vietnam|wales|welsh|yemen|zambia|zimbabwe|abidjan|abu dhabi|abuja|amsterdam|baghdad|bangkok|beijing|berlin|cairo|cotonou|delhi|dhaka|istanbul|jakarta|johannesburg|kabul|karachi|london|madrid|manila|moscow|mumbai|nairobi|riyadh|seoul|shanghai|sydney|tehran|tokyo|toronto)[a-z]*|benin(?:ese)?|chad(?:ian)?|chile(?:an)?|china|cuban?|faso|fiji(?:an)?|laos|mali(?:an)?|maltese|malta|niger|oman(?:i)?|peru(?:vian)?|togo(?:lese)?|tonga|accra|dakar|doha|kiev|kyiv|lagos|lome|paris|rome)\b|\b(?:USA|UK|UAE)\b|\b(?:corona(?:virus)?|covid[a-z0-9-]*|pandemic|lockdown|quarantin[a-z]*|vaccin[a-z]*)\b/gi;
const EVERYDAY = new Set(
  'the and of you your with this that for are have from our will can not'.split(
    ' ',
  ),
);

/**
 * The string the font is asked to measure. Its weights were learned on text
 * prepared the same way: a link, an address and anything outside ASCII become
 * one symbol, every digit becomes 0, and white space collapses.
 *
 * @param {string} text
 */
export function normalize(text) {
  return text
    .replace(LINK, OTHER)
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(SPACES, ' ')
    .replace(/^ | $/g, '')
    .replace(/[0-9]/g, '0')
    .replace(/[^\x20-\x7e]+/g, OTHER)
    .slice(0, MAX_CHARS);
}

/**
 * Whether a text is running English: one word in 25 is an everyday English
 * word. The font learned from such text only, so it judges nothing else.
 *
 * @param {string} normalized What `normalize` returned.
 */
export function english(normalized) {
  const words = normalized.toLowerCase().match(/[a-z]+|\u00a4/g) ?? [];
  const everyday = words.filter((word) => EVERYDAY.has(word)).length;
  return words.length > 0 && words.length <= 25 * everyday;
}

/**
 * The text the font is asked to measure, without the words in `HIDDEN`: where
 * an email is about says nothing about how it is written.
 *
 * @param {string} normalized What `normalize` returned.
 */
export function hide(normalized) {
  return normalized.replace(HIDDEN, OTHER).replace(/\u00a4+/g, OTHER);
}

/**
 * @param {string} text
 * @param {string} fontFamily
 */
function gain(text, fontFamily) {
  // In a closed shadow root, the page's CSS and its observers do not reach the meter.
  const host = document.createElement('span');
  const meter = document.createElement('span');
  host.attachShadow({ mode: 'closed' }).append(meter);
  // `forced-color-adjust`: in a forced colours mode, digits would leave a colour font.
  meter.style.cssText =
    'all:initial;direction:ltr;position:fixed;top:0;left:0;visibility:hidden;white-space:pre;font-size:2048px;line-height:1;font-kerning:none;forced-color-adjust:none';
  meter.style.fontFamily = fontFamily;
  meter.textContent = text;
  document.body.append(host);
  /** @param {0 | 1} on */
  const width = (on) => {
    // The underline features swap glyphs the `SPAM` rules do not know, so they stay off.
    meter.style.fontFeatureSettings = `"calt" 0, "rclt" 0, "SPAM" ${on}`;
    return meter.getBoundingClientRect().width;
  };
  const gained = width(1) - width(0);
  host.remove();
  return gained;
}

/**
 * What the font makes of a text: how many font units wider it gets with the
 * `SPAM` feature on, or why there is no verdict. The font adds a learned weight
 * for every character run it knows, so the sum is its judgement of the whole
 * text: above `CUTOFF`, the text reads like spam.
 *
 * No verdict is `'short'` under `MIN_CHARS` characters, `'not-english'` when
 * the text is not running English (see `english`), and `'no-font'` when the
 * font is not loaded.
 *
 * @param {string} text
 * @param {string} fontFamily A CSS `font-family` value that names the loaded font.
 * @returns {number | 'short' | 'not-english' | 'no-font'}
 */
export function readSpam(text, fontFamily) {
  const normalized = normalize(text);
  if (text.trim().length < MIN_CHARS) return 'short';
  if (!english(normalized)) return 'not-english';
  // A link becomes one symbol, so a long text can leave too little to judge.
  if (normalized.length < MIN_CHARS) return 'short';
  // What the probe gains says how many pixels a font unit is at this zoom, and
  // it gains nothing when the font is missing.
  const pixels = gain(PROBE, fontFamily) / PROBE_GAIN;
  return pixels > 0
    ? Math.round(gain(` ${hide(normalized)} `, fontFamily) / pixels)
    : 'no-font';
}

/**
 * `readSpam` as a number only: null when there is no verdict.
 *
 * @param {string} text
 * @param {string} fontFamily A CSS `font-family` value that names the loaded font.
 */
export function spamWidth(text, fontFamily) {
  const reading = readSpam(text, fontFamily);
  return typeof reading === 'number' ? reading : null;
}
