'use strict';
// Keep the language choice independent of progress and shared across lessons.
let language = new URLSearchParams(location.search).get('lang');
try {
  if(!['en','fa'].includes(language)) language = localStorage.getItem('sharpyar-language');
  else localStorage.setItem('sharpyar-language',language);
} catch {}
const english = language === 'en';
const T = (persian,englishText) => english ? englishText : persian;
document.documentElement.lang = T('fa','en');
document.documentElement.dir = T('rtl','ltr');
function switchLanguage(){
  const url = new URL(location.href);
  url.searchParams.set('lang',T('en','fa'));
  location.replace(url.href);
}
