'use strict';

/* =========================================================
   Генератор иллюстраций слов

   Этот файл не подключается к странице. Его вызывает tools/export-images.js,
   чтобы сохранить готовые SVG-картинки в assets/images/words/.
   После изменения рисунков выполни: node tools/export-images.js
   ========================================================= */

const ART = {
  green: '#58cc02', greenDark: '#46a302', greenSoft: '#d7ffb8',
  blue: '#1cb0f6', blueDark: '#1687c2', blueSoft: '#d8f3ff',
  yellow: '#ffc800', yellowDark: '#e4ac00', yellowSoft: '#fff1b8',
  orange: '#ff9600', orangeDark: '#df8200', orangeSoft: '#ffe1ba',
  red: '#ff4b4b', redDark: '#d33131', redSoft: '#ffd9dd',
  purple: '#ce82ff', purpleDark: '#a568cc', purpleSoft: '#ead7ff',
  pink: '#ff86b3', pinkDark: '#d96490', pinkSoft: '#ffdbe8',
  teal: '#20c7c2', tealDark: '#119a9c', tealSoft: '#c9f5f0',
  navy: '#314b67', ink: '#34454d', cream: '#fff8e9', white: '#ffffff',
  skin1: '#f6c9a5', skin1s: '#dca27d', skin2: '#e9af83', skin2s: '#c98a63',
  skin3: '#c8875d', skin3s: '#a96845', skin4: '#8f5b43', skin4s: '#744632',
  hairDark: '#3e302d', hairBrown: '#6b4632', hairGold: '#d89a45', hairBlack: '#272a31',
  hairRed: '#b95435', hairGray: '#a8b0b5'
};

function artSpark(x, y, size, fill) {
  return '<path d="M0-10 2.8-2.8 10-1 4 3 5.5 10 0 6.2-5.5 10-4 3-10-1-2.8-2.8Z" transform="translate(' + x + ' ' + y + ') scale(' + (size / 20) + ')" fill="' + fill + '"/>';
}
function artHeart(x, y, size, fill, rotate) {
  return '<path d="M0 9C-2 5-12 1-12-6C-12-12-4-14 0-8C4-14 12-12 12-6C12 1 2 5 0 9Z" transform="translate(' + x + ' ' + y + ') rotate(' + (rotate || 0) + ') scale(' + (size / 24) + ')" fill="' + fill + '"/>';
}
function artStar5(x, y, size, fill, stroke, strokeWidth, rotate) {
  return '<path d="M0-10 2.7-3.7 9.5-3.1 4.4 1.4 5.9 8.1 0 4.6-5.9 8.1-4.4 1.4-9.5-3.1-2.7-3.7Z" transform="translate(' + x + ' ' + y + ') rotate(' + (rotate || 0) + ') scale(' + (size / 20) + ')" fill="' + fill + '"' +
    (stroke ? ' stroke="' + stroke + '" stroke-width="' + (strokeWidth || 1.5) + '" stroke-linejoin="round"' : '') + '/>';
}
function artFish(x, y, scale, flip, body, dark) {
  const sx = flip ? -scale : scale;
  return '<g transform="translate(' + x + ' ' + y + ') scale(' + sx + ' ' + scale + ')">' +
    '<path d="M-14 0Q-6-10 6-8Q14-6 16 0Q14 6 6 8Q-6 10-14 0Z" fill="' + body + '" stroke="' + dark + '" stroke-width="1.7" stroke-linejoin="round"/>' +
    '<path d="M-12 0-23-8-23 8Z" fill="' + dark + '" stroke="' + dark + '" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<path d="M-1-8Q2-14 6-8Z" fill="' + dark + '"/>' +
    '<circle cx="8" cy="-2" r="2.2" fill="#fff"/><circle cx="8.8" cy="-2" r="1.1" fill="#34454d"/>' +
    '<path d="M12 2Q10 4 8 4" fill="none" stroke="' + dark + '" stroke-width="1.4" stroke-linecap="round"/>' +
  '</g>';
}
function artFrame(bg, deco, inner) {
  return '<rect width="96" height="96" rx="24" fill="' + bg + '"/>' +
    '<circle cx="80" cy="17" r="23" fill="' + deco + '" opacity=".72"/>' +
    '<circle cx="14" cy="83" r="21" fill="' + deco + '" opacity=".48"/>' +
    '<circle cx="14" cy="18" r="3" fill="' + deco + '" opacity=".8"/>' +
    '<circle cx="83" cy="72" r="4" fill="' + deco + '" opacity=".7"/>' +
    '<path d="M18 33 20 38 25 40 20 42 18 47 16 42 11 40 16 38Z" fill="' + deco + '" opacity=".78"/>' +
    inner;
}

function artHairBack(style, color) {
  if (style === 'bob') return '<path d="M28 32C26 15 69 14 69 37L68 52C63 56 58 54 57 47H39C38 54 33 56 28 52Z" fill="' + color + '"/>';
  if (style === 'long') return '<path d="M28 31C27 14 69 14 69 35L70 61C66 68 58 65 57 54H39C38 65 30 68 26 61Z" fill="' + color + '"/>';
  if (style === 'bun') return '<circle cx="48" cy="15" r="8" fill="' + color + '"/>';
  if (style === 'curly') return '<g fill="' + color + '"><circle cx="33" cy="27" r="8"/><circle cx="41" cy="19" r="9"/><circle cx="52" cy="18" r="9"/><circle cx="62" cy="24" r="8"/><circle cx="67" cy="33" r="7"/><circle cx="29" cy="36" r="7"/></g>';
  return '';
}
function artHairFront(style, color) {
  if (style === 'bald') return '';
  if (style === 'curly') return '<path d="M31 34C31 22 39 17 48 17C57 17 65 22 65 34C60 29 55 27 49 28C43 27 37 29 31 34Z" fill="' + color + '"/>';
  if (style === 'long') return '<path d="M30 35C31 18 64 15 66 36C61 30 57 26 51 25C48 31 40 32 34 38Z" fill="' + color + '"/>';
  if (style === 'bob') return '<path d="M30 35C31 18 64 16 66 36C61 30 58 28 53 29C48 24 40 27 35 33Z" fill="' + color + '"/>';
  return '<path d="M30 35C29 20 40 16 48 16C58 16 67 22 66 36C61 29 56 26 49 27C43 26 36 29 30 35Z" fill="' + color + '"/>';
}
function artHat(kind, color) {
  if (!kind) return '';
  if (kind === 'straw') return '<ellipse cx="48" cy="27" rx="27" ry="6" fill="'+ART.yellow+'"/><path d="M34 27Q35 12 48 12Q61 12 62 27Z" fill="#fff1bd"/><path d="M35 23Q48 27 61 23L62 27Q48 31 34 27Z" fill="'+ART.orange+'"/>';
  if (kind === 'hard') return '<path d="M31 29Q32 13 48 13Q64 13 65 29Z" fill="'+color+'"/><path d="M44 14H52V28H44Z" fill="#fff" opacity=".45"/><rect x="26" y="26" width="44" height="7" rx="3.5" fill="'+color+'"/><path d="M31 25Q48 18 65 25" fill="none" stroke="#fff" stroke-width="1.5" opacity=".55"/>';
  if (kind === 'chef') return '<g fill="#fff"><circle cx="37" cy="18" r="8"/><circle cx="48" cy="14" r="9"/><circle cx="59" cy="18" r="8"/><rect x="34" y="19" width="28" height="11" rx="3"/></g><path d="M38 22V29M44 22V29M52 22V29M58 22V29" stroke="#dce6ec" stroke-width="1.5"/>';
  if (kind === 'fedora') return '<ellipse cx="48" cy="28" rx="28" ry="6" fill="'+color+'"/><path d="M34 28 37 13Q48 8 59 13L62 28Z" fill="'+color+'"/><path d="M35 23Q48 27 61 23" fill="none" stroke="#1f2b34" stroke-width="4"/>';
  if (kind === 'pilot') return '<path d="M31 29Q32 14 48 14Q64 14 65 29Z" fill="'+color+'"/><path d="M28 28Q48 33 68 28Q62 36 48 35Q34 36 28 28Z" fill="#1f2b34"/><path d="M48 15 51 20 48 25 45 20Z" fill="'+ART.yellow+'"/><path d="M36 23 41 22M60 23 55 22" stroke="'+ART.yellow+'" stroke-width="2" stroke-linecap="round"/>';
  if (kind === 'police') return '<path d="M32 28Q33 14 48 14Q63 14 64 28Z" fill="'+color+'"/><path d="M27 28Q48 33 69 28Q64 35 48 34Q32 35 27 28Z" fill="#26394e"/><path d="M48 13 50 19 56 20 51.5 23.5 53 29 48 26 43 29 44.5 23.5 40 20 46 19Z" fill="'+ART.yellow+'"/>';
  if (kind === 'welder') return '<path d="M28 24Q48 8 68 24L66 51Q48 59 30 51Z" fill="#2d3d45"/><rect x="35" y="31" width="26" height="12" rx="4" fill="#3ba7be"/><path d="M39 34 47 34" stroke="#c8f6ff" stroke-width="2" stroke-linecap="round"/><path d="M31 26Q48 15 65 26" fill="none" stroke="#506670" stroke-width="2"/>';
  if (kind === 'nurse') return '<path d="M34 25Q34 12 48 12Q62 12 62 25Z" fill="#fff"/><path d="M44 16H52V21H57V28H52V33H44V28H39V21H44Z" fill="'+ART.red+'" transform="translate(-2 -4) scale(.86) translate(8 6)"/>';
  if (kind === 'beret') return '<ellipse cx="47" cy="22" rx="22" ry="10" fill="'+color+'" transform="rotate(-8 47 22)"/><path d="M48 12Q50 8 54 8" fill="none" stroke="'+color+'" stroke-width="3" stroke-linecap="round"/>';
  return '<path d="M31 28Q32 14 48 14Q64 14 65 28Z" fill="'+color+'"/><path d="M28 28Q48 32 68 28L72 32Q50 37 27 32Z" fill="'+color+'"/>';
}
function artFace(expr) {
  const ink = '#34454d';
  let out = '<circle cx="42" cy="39" r="2.15" fill="'+ink+'"/><circle cx="54" cy="39" r="2.15" fill="'+ink+'"/>' +
    '<circle cx="41.2" cy="38.2" r=".7" fill="#fff"/><circle cx="53.2" cy="38.2" r=".7" fill="#fff"/>' +
    '<path d="M42 46Q48 50.5 54 46" fill="none" stroke="'+ink+'" stroke-width="2" stroke-linecap="round"/>';
  if (expr === 'quiet') return '<path d="M39 39Q42 41 45 39M51 39Q54 41 57 39" fill="none" stroke="'+ink+'" stroke-width="2" stroke-linecap="round"/><ellipse cx="48" cy="47" rx="2.2" ry="2.7" fill="'+ink+'"/>';
  if (expr === 'worried') return '<path d="M38 35Q42 32 45 34M58 35Q54 32 51 34" fill="none" stroke="'+ink+'" stroke-width="1.7" stroke-linecap="round"/><circle cx="42" cy="39" r="2.2" fill="'+ink+'"/><circle cx="54" cy="39" r="2.2" fill="'+ink+'"/><path d="M43 48Q46 45 48 47Q50 49 53 46" fill="none" stroke="'+ink+'" stroke-width="1.8" stroke-linecap="round"/>';
  if (expr === 'stern') return '<path d="M38 35 45 37M58 35 51 37" fill="none" stroke="'+ink+'" stroke-width="2" stroke-linecap="round"/><circle cx="42" cy="39" r="2" fill="'+ink+'"/><circle cx="54" cy="39" r="2" fill="'+ink+'"/><path d="M43 47H53" stroke="'+ink+'" stroke-width="2" stroke-linecap="round"/>';
  if (expr === 'proud' || expr === 'smug') return '<path d="M38 36 45 38M51 36Q55 34 58 37" fill="none" stroke="'+ink+'" stroke-width="1.8" stroke-linecap="round"/><circle cx="42" cy="40" r="1.8" fill="'+ink+'"/><circle cx="54" cy="40" r="1.8" fill="'+ink+'"/><path d="M42 47Q48 52 55 44" fill="none" stroke="'+ink+'" stroke-width="2" stroke-linecap="round"/>';
  if (expr === 'sad') return '<path d="M38 34 45 37M58 34 51 37" fill="none" stroke="'+ink+'" stroke-width="1.8" stroke-linecap="round"/><path d="M43 50Q48 45 53 50" fill="none" stroke="'+ink+'" stroke-width="2" stroke-linecap="round"/><circle cx="42" cy="40" r="2.1" fill="'+ink+'"/><circle cx="54" cy="40" r="2.1" fill="'+ink+'"/>';
  if (expr === 'laugh') return '<path d="M39 39Q42 35 45 39M51 39Q54 35 57 39" fill="none" stroke="'+ink+'" stroke-width="2" stroke-linecap="round"/><path d="M40 45Q48 57 56 45Z" fill="#6c3a35"/><path d="M43 46Q48 49 53 46" fill="none" stroke="#fff" stroke-width="2"/>';
  if (expr === 'surprised') return '<circle cx="42" cy="39" r="3.1" fill="#fff" stroke="'+ink+'" stroke-width="1.5"/><circle cx="54" cy="39" r="3.1" fill="#fff" stroke="'+ink+'" stroke-width="1.5"/><circle cx="42" cy="39" r="1.25" fill="'+ink+'"/><circle cx="54" cy="39" r="1.25" fill="'+ink+'"/><ellipse cx="48" cy="48" rx="3" ry="4" fill="#6c3a35"/>';
  if (expr === 'shy') return '<path d="M39 40Q42 43 45 40M51 40Q54 43 57 40" fill="none" stroke="'+ink+'" stroke-width="2" stroke-linecap="round"/><path d="M44 48Q48 51 52 48" fill="none" stroke="'+ink+'" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="37" cy="45" rx="4" ry="2.5" fill="'+ART.pink+'" opacity=".72"/><ellipse cx="59" cy="45" rx="4" ry="2.5" fill="'+ART.pink+'" opacity=".72"/>';
  if (expr === 'calm') return '<path d="M39 40Q42 37 45 40M51 40Q54 37 57 40" fill="none" stroke="'+ink+'" stroke-width="2" stroke-linecap="round"/><path d="M43 46Q48 50 53 46" fill="none" stroke="'+ink+'" stroke-width="1.8" stroke-linecap="round"/>';
  if (expr === 'kind') return out + '<ellipse cx="37" cy="45" rx="4" ry="2.5" fill="'+ART.pink+'" opacity=".62"/><ellipse cx="59" cy="45" rx="4" ry="2.5" fill="'+ART.pink+'" opacity=".62"/>';
  return out;
}

function personArt(spec) {
  const skin = spec.skin || ART.skin1;
  const skinShade = spec.shade || ART.skin1s;
  const hair = spec.hair || ART.hairBrown;
  const style = spec.style || 'short';
  const shirt = spec.shirt || ART.green;
  const outfit = spec.outfit || 'shirt';
  const sleeve = spec.sleeve || (outfit === 'vest' ? '#f4f8fb' : outfit === 'coat' || outfit === 'chef' ? '#f4f8fb' : shirt);
  let torso = '';
  if (outfit === 'coat') {
    torso = '<path d="M26 84C27 67 35 59 48 59C61 59 69 67 70 84Z" fill="#f4f8fb"/><path d="M40 59 48 76 56 59Z" fill="'+shirt+'"/><path d="M39 60 44 77M57 60 52 77" stroke="#d4e0e6" stroke-width="2"/><circle cx="58" cy="76" r="1.7" fill="#b8c9d2"/><circle cx="58" cy="82" r="1.7" fill="#b8c9d2"/>';
  } else if (outfit === 'suit') {
    torso = '<path d="M26 84C27 67 35 59 48 59C61 59 69 67 70 84Z" fill="'+shirt+'"/><path d="M40 59 48 76 56 59Z" fill="#f5f8fb"/><path d="M45 63H51L53 78 48 84 43 78Z" fill="'+((spec.tie) || ART.red)+'"/><path d="M39 60 45 82M57 60 51 82" stroke="#20354d" stroke-width="2"/>';
  } else if (outfit === 'apron') {
    torso = '<path d="M26 84C27 67 35 59 48 59C61 59 69 67 70 84Z" fill="'+shirt+'"/><path d="M37 64H59V85H37Z" fill="#fff9ee"/><path d="M39 64 42 59M57 64 54 59" stroke="#fff9ee" stroke-width="4" stroke-linecap="round"/><path d="M44 72H52V80H44Z" fill="none" stroke="#d6cdbc" stroke-width="1.5" stroke-linejoin="round"/>';
  } else if (outfit === 'uniform') {
    torso = '<path d="M26 84C27 67 35 59 48 59C61 59 69 67 70 84Z" fill="'+shirt+'"/><path d="M38 59 48 66 58 59" fill="none" stroke="#f4f8fb" stroke-width="3"/><path d="M34 76H62" stroke="#263b50" stroke-width="5"/><rect x="51" y="72" width="6" height="8" rx="1.5" fill="'+ART.yellow+'"/><circle cx="40" cy="68" r="2" fill="'+ART.yellow+'"/><circle cx="57" cy="68" r="2" fill="'+ART.yellow+'"/>';
  } else if (outfit === 'hoodie') {
    torso = '<path d="M26 84C27 67 35 59 48 59C61 59 69 67 70 84Z" fill="'+shirt+'"/><path d="M37 61Q48 71 59 61" fill="none" stroke="'+shirt+'" stroke-width="8" stroke-linecap="round"/><path d="M43 68V76M53 68V76" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M38 78Q48 75 58 78V84H38Z" fill="#000" opacity=".09"/>';
  } else if (outfit === 'chef') {
    torso = '<path d="M26 84C27 67 35 59 48 59C61 59 69 67 70 84Z" fill="#f7fafb"/><path d="M39 59 48 67 57 59" fill="none" stroke="'+ART.red+'" stroke-width="4" stroke-linecap="round"/><circle cx="42" cy="70" r="1.6" fill="#9fb2bc"/><circle cx="54" cy="70" r="1.6" fill="#9fb2bc"/><circle cx="42" cy="77" r="1.6" fill="#9fb2bc"/><circle cx="54" cy="77" r="1.6" fill="#9fb2bc"/>';
  } else if (outfit === 'dress') {
    torso = '<path d="M31 84C33 68 37 60 48 59C59 60 63 68 65 84Z" fill="'+shirt+'"/><path d="M40 59Q48 67 56 59" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>';
  } else if (outfit === 'scrubs') {
    torso = '<path d="M26 84C27 67 35 59 48 59C61 59 69 67 70 84Z" fill="'+shirt+'"/><path d="M40 59 48 68 56 59" fill="none" stroke="#f4f8fb" stroke-width="3"/><rect x="55" y="73" width="8" height="7" rx="1.5" fill="#fff" opacity=".35"/>';
  } else if (outfit === 'vest') {
    torso = '<path d="M26 84C27 67 35 59 48 59C61 59 69 67 70 84Z" fill="'+shirt+'"/><path d="M40 59 45 68 48 84 51 68 56 59" fill="none" stroke="#f4f8fb" stroke-width="4"/><circle cx="48" cy="72" r="1.7" fill="#d0dce2"/><circle cx="48" cy="79" r="1.7" fill="#d0dce2"/>';
  } else {
    torso = '<path d="M26 84C27 67 35 59 48 59C61 59 69 67 70 84Z" fill="'+shirt+'"/><path d="M39 59Q48 66 57 59" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  }
  let accessory = '';
  if (spec.acc === 'glasses') accessory += '<g fill="none" stroke="#31424b" stroke-width="2"><circle cx="42" cy="39" r="6.2"/><circle cx="54" cy="39" r="6.2"/><path d="M48.2 39H47.8M35.8 38 31 36M60.2 38 65 36"/></g>';
  if (spec.acc === 'beard') accessory += '<path d="M35 43Q37 56 48 58Q59 56 61 43Q55 48 48 48Q41 48 35 43Z" fill="'+hair+'" opacity=".96"/>';
  if (spec.acc === 'moustache') accessory += '<path d="M48 44Q43 40 39 44Q43 48 48 45Q53 48 57 44Q53 40 48 44Z" fill="'+hair+'"/>';
  if (spec.acc === 'bowtie') accessory += '<path d="M48 61 39 57V65ZM48 61 57 57V65Z" fill="'+((spec.accColor) || ART.red)+'"/><circle cx="48" cy="61" r="2.3" fill="'+((spec.accColor) || ART.red)+'"/>';
  if (spec.acc === 'scarf') accessory += '<path d="M38 58Q48 64 58 58L59 64Q48 69 37 64Z" fill="'+((spec.accColor) || ART.blue)+'"/><path d="M55 62 61 71 55 74 52 65Z" fill="'+((spec.accColor) || ART.blue)+'"/>';
  if (spec.acc === 'headset') accessory += '<path d="M29 39Q28 18 48 18Q68 18 67 39" fill="none" stroke="#34454d" stroke-width="3"/><rect x="26" y="34" width="7" height="13" rx="3" fill="#34454d"/><rect x="63" y="34" width="7" height="13" rx="3" fill="#34454d"/><path d="M65 46Q62 54 54 54" fill="none" stroke="#34454d" stroke-width="2" stroke-linecap="round"/><circle cx="53" cy="54" r="2.5" fill="#34454d"/>';
  if (spec.acc === 'goggles') accessory += '<path d="M30 30Q48 16 66 30L65 43Q48 48 31 43Z" fill="#2d3d45"/><rect x="35" y="30" width="26" height="11" rx="4" fill="#3ba7be"/><path d="M39 33H47" stroke="#c8f6ff" stroke-width="2" stroke-linecap="round"/>';

  return artFrame(spec.bg || ART.greenSoft, spec.deco || '#b5ed91',
    '<ellipse cx="48" cy="87" rx="28" ry="4" fill="#263b45" opacity=".14"/>' +
    artHairBack(style, hair) +
    '<path d="M29 66Q21 72 20 82" fill="none" stroke="'+sleeve+'" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M67 66Q75 72 76 82" fill="none" stroke="'+sleeve+'" stroke-width="9" stroke-linecap="round"/>' +
    '<circle cx="20" cy="84" r="5" fill="'+skin+'"/><circle cx="76" cy="84" r="5" fill="'+skin+'"/>' +
    torso +
    '<rect x="43" y="51" width="10" height="13" rx="4" fill="'+skinShade+'"/>' +
    '<circle cx="31" cy="40" r="4.5" fill="'+skin+'"/><circle cx="65" cy="40" r="4.5" fill="'+skin+'"/>' +
    '<circle cx="48" cy="38" r="18" fill="'+skin+'"/>' +
    artHairFront(style, hair) + artFace(spec.expr || 'smile') + accessory + artHat(spec.hat, spec.hatColor || ART.navy) + personProp(spec.prop || 'none', spec, skin)
  );
}

const PEOPLE_SPECS = {
  accountant: { bg: ART.blueSoft, deco: '#9fdcff', style: 'bun', outfit: 'suit', shirt: ART.navy, tie: ART.blue, prop: 'accountant', acc: 'glasses' },
  actor: { bg: ART.purpleSoft, deco: '#dcb6ff', style: 'curly', hair: ART.hairDark, outfit: 'shirt', shirt: ART.purple, prop: 'actor', expr: 'proud' },
  agronomist: { bg: ART.greenSoft, deco: '#b2ed85', style: 'bun', hair: ART.hairGold, skin: ART.skin3, shade: ART.skin3s, outfit: 'shirt', shirt: ART.green, hat: 'straw', prop: 'agronomist' },
  artist: { bg: ART.yellowSoft, deco: '#ffe17b', style: 'bob', hair: ART.hairDark, outfit: 'shirt', shirt: ART.orange, hat: 'beret', hatColor: ART.purpleDark, prop: 'artist', expr: 'calm' },
  banker: { bg: ART.blueSoft, deco: '#a9ddff', skin: ART.skin4, shade: ART.skin4s, style: 'short', hair: ART.hairBlack, outfit: 'suit', shirt: '#253d59', tie: ART.yellow, prop: 'banker' },
  barman: { bg: ART.yellowSoft, deco: '#ffe27a', style: 'short', hair: ART.hairDark, outfit: 'vest', shirt: '#253d59', prop: 'barman', acc: 'bowtie', accColor: ART.red, skin: ART.skin2, shade: ART.skin2s },
  builder: { bg: ART.orangeSoft, deco: '#ffd08c', skin: ART.skin3, shade: ART.skin3s, style: 'short', hair: ART.hairDark, outfit: 'uniform', shirt: ART.blue, hat: 'hard', hatColor: ART.yellow, prop: 'builder' },
  businessman: { bg: ART.blueSoft, deco: '#9fdcff', style: 'short', hair: ART.hairBrown, outfit: 'suit', shirt: '#304966', tie: ART.red, prop: 'businessman' },
  carpenter: { bg: ART.orangeSoft, deco: '#ffd08c', skin: ART.skin2, shade: ART.skin2s, style: 'short', hair: ART.hairBrown, outfit: 'apron', shirt: ART.blue, hat: 'cap', hatColor: ART.orange, prop: 'carpenter', acc: 'beard' },
  cleaner: { bg: ART.tealSoft, deco: '#9ce8e2', style: 'bun', hair: ART.hairGold, outfit: 'apron', shirt: ART.blue, hat: 'cap', hatColor: ART.teal, prop: 'cleaner', expr: 'happy' },
  clown: { bg: ART.yellowSoft, deco: '#ffdb66', style: 'curly', hair: ART.hairRed, outfit: 'shirt', shirt: ART.yellow, prop: 'clown', expr: 'laugh' },
  cook: { bg: ART.greenSoft, deco: '#b2ed85', skin: ART.skin2, shade: ART.skin2s, style: 'curly', hair: ART.hairBrown, outfit: 'chef', shirt: '#f7fafb', hat: 'chef', prop: 'cook' },
  dentist: { bg: ART.blueSoft, deco: '#a9ddff', style: 'long', hair: ART.hairBlack, skin: ART.skin4, shade: ART.skin4s, outfit: 'coat', shirt: ART.pink, prop: 'dentist' },
  designer: { bg: ART.pinkSoft, deco: '#ffbdd5', style: 'bob', hair: ART.hairRed, outfit: 'dress', shirt: ART.purple, hat: 'beret', hatColor: ART.pinkDark, prop: 'designer' },
  detective: { bg: ART.orangeSoft, deco: '#ffd08c', style: 'short', hair: ART.hairBrown, outfit: 'coat', shirt: '#b98548', hat: 'fedora', hatColor: '#796149', acc: 'moustache', prop: 'detective' },
  doctor: { bg: ART.blueSoft, deco: '#a9ddff', style: 'short', hair: ART.hairBlack, skin: ART.skin4, shade: ART.skin4s, outfit: 'coat', shirt: ART.blue, prop: 'doctor', expr: 'kind' },
  driver: { bg: ART.yellowSoft, deco: '#ffe27a', style: 'short', hair: ART.hairBrown, outfit: 'uniform', shirt: ART.blue, hat: 'cap', hatColor: ART.navy, prop: 'driver' },
  economist: { bg: ART.greenSoft, deco: '#b2ed85', style: 'bob', hair: ART.hairGold, outfit: 'suit', shirt: ART.navy, tie: ART.green, prop: 'economist', acc: 'glasses' },
  electrician: { bg: ART.yellowSoft, deco: '#ffe27a', style: 'short', hair: ART.hairBrown, outfit: 'uniform', shirt: ART.blue, hat: 'hard', hatColor: ART.yellow, prop: 'electrician' },
  engineer: { bg: ART.orangeSoft, deco: '#ffd08c', skin: ART.skin3, shade: ART.skin3s, style: 'short', hair: ART.hairBlack, outfit: 'uniform', shirt: ART.blue, hat: 'hard', hatColor: ART.orange, prop: 'engineer' },
  farmer: { bg: ART.greenSoft, deco: '#b2ed85', style: 'short', hair: ART.hairGold, outfit: 'shirt', shirt: ART.orange, hat: 'straw', acc: 'beard', prop: 'farmer' },
  firefighter: { bg: ART.redSoft, deco: '#ffabb4', style: 'short', hair: ART.hairDark, outfit: 'uniform', shirt: ART.red, hat: 'hard', hatColor: ART.red, prop: 'firefighter' },
  fitter: { bg: ART.tealSoft, deco: '#9ce8e2', style: 'short', hair: ART.hairBrown, outfit: 'apron', shirt: ART.blue, hat: 'cap', hatColor: ART.teal, prop: 'fitter' },
  hairdresser: { bg: ART.pinkSoft, deco: '#ffbdd5', style: 'bob', hair: ART.hairRed, outfit: 'dress', shirt: ART.pinkDark, prop: 'hairdresser', expr: 'kind' },
  receptionist: { bg: ART.purpleSoft, deco: '#dcb6ff', style: 'bun', hair: ART.hairDark, outfit: 'uniform', shirt: ART.purpleDark, acc: 'scarf', accColor: ART.pink, prop: 'receptionist' },
  journalist: { bg: ART.tealSoft, deco: '#9ce8e2', style: 'short', hair: ART.hairBlack, skin: ART.skin4, shade: ART.skin4s, outfit: 'shirt', shirt: ART.teal, prop: 'journalist' },
  librarian: { bg: ART.purpleSoft, deco: '#dcb6ff', style: 'bun', hair: ART.hairGray, outfit: 'dress', shirt: ART.purpleDark, acc: 'glasses', prop: 'librarian', expr: 'calm' },
  mechanic: { bg: ART.blueSoft, deco: '#a9ddff', style: 'short', hair: ART.hairBrown, outfit: 'uniform', shirt: ART.blue, hat: 'cap', hatColor: ART.blueDark, prop: 'mechanic' },
  militiaman: { bg: ART.blueSoft, deco: '#a9ddff', style: 'short', hair: ART.hairDark, outfit: 'uniform', shirt: ART.navy, hat: 'police', hatColor: ART.navy, prop: 'militiaman' },
  nurse: { bg: ART.pinkSoft, deco: '#ffbdd5', style: 'bun', hair: ART.hairBrown, outfit: 'scrubs', shirt: ART.pink, hat: 'nurse', prop: 'nurse', expr: 'kind' },
  operator: { bg: ART.tealSoft, deco: '#9ce8e2', style: 'long', hair: ART.hairBlack, skin: ART.skin3, shade: ART.skin3s, outfit: 'uniform', shirt: ART.teal, acc: 'headset', prop: 'operator' },
  pilot: { bg: ART.blueSoft, deco: '#a9ddff', style: 'short', hair: ART.hairBrown, outfit: 'uniform', shirt: ART.navy, hat: 'pilot', hatColor: ART.navy, tie: ART.yellow, prop: 'pilot' },
  plumber: { bg: ART.blueSoft, deco: '#a9ddff', style: 'short', hair: ART.hairDark, outfit: 'apron', shirt: ART.blue, hat: 'cap', hatColor: ART.blueDark, acc: 'moustache', prop: 'plumber' },
  postman: { bg: ART.blueSoft, deco: '#a9ddff', style: 'short', hair: ART.hairBrown, outfit: 'uniform', shirt: ART.blue, hat: 'cap', hatColor: ART.blueDark, prop: 'postman' },
  programmer: { bg: ART.greenSoft, deco: '#b2ed85', style: 'curly', hair: ART.hairDark, outfit: 'hoodie', shirt: ART.green, acc: 'glasses', prop: 'programmer' },
  scientist: { bg: ART.tealSoft, deco: '#9ce8e2', style: 'curly', hair: ART.hairGray, outfit: 'coat', shirt: ART.teal, acc: 'glasses', prop: 'scientist', expr: 'happy' },
  secretary: { bg: ART.purpleSoft, deco: '#dcb6ff', style: 'bob', hair: ART.hairBrown, outfit: 'vest', shirt: ART.purple, prop: 'secretary' },
  shoemaker: { bg: ART.orangeSoft, deco: '#ffd08c', style: 'short', hair: ART.hairBrown, outfit: 'apron', shirt: ART.orangeDark, hat: 'cap', hatColor: '#8b5b37', acc: 'moustache', prop: 'shoemaker' },
  shopassistant: { bg: ART.pinkSoft, deco: '#ffbdd5', style: 'bob', hair: ART.hairGold, outfit: 'apron', shirt: ART.pinkDark, prop: 'shopassistant', expr: 'kind' },
  stewardess: { bg: ART.blueSoft, deco: '#a9ddff', style: 'bun', hair: ART.hairDark, skin: ART.skin2, shade: ART.skin2s, outfit: 'uniform', shirt: ART.blueDark, hat: 'cap', hatColor: ART.navy, acc: 'scarf', accColor: ART.red, prop: 'stewardess' },
  teacher: { bg: ART.greenSoft, deco: '#b2ed85', style: 'bun', hair: ART.hairBrown, outfit: 'dress', shirt: ART.green, acc: 'glasses', prop: 'teacher' },
  turner: { bg: ART.blueSoft, deco: '#a9ddff', style: 'short', hair: ART.hairBlack, skin: ART.skin3, shade: ART.skin3s, outfit: 'uniform', shirt: ART.blue, hat: 'cap', hatColor: ART.navy, prop: 'turner' },
  vet: { bg: ART.greenSoft, deco: '#b2ed85', style: 'bob', hair: ART.hairGold, outfit: 'coat', shirt: ART.green, prop: 'vet', expr: 'kind' },
  waiter: { bg: ART.yellowSoft, deco: '#ffe27a', style: 'short', hair: ART.hairBrown, outfit: 'vest', shirt: ART.yellow, acc: 'bowtie', accColor: ART.red, prop: 'waiter' },
  writer: { bg: ART.purpleSoft, deco: '#dcb6ff', style: 'long', hair: ART.hairBrown, outfit: 'shirt', shirt: ART.teal, hat: 'beret', hatColor: ART.purpleDark, acc: 'glasses', prop: 'writer' },
  bookkeeper: { bg: ART.yellowSoft, deco: '#ffe27a', style: 'bun', hair: ART.hairRed, outfit: 'suit', shirt: ART.navy, tie: ART.orange, acc: 'glasses', prop: 'bookkeeper' },
  barber: { bg: ART.redSoft, deco: '#ffabb4', style: 'short', hair: ART.hairBlack, outfit: 'vest', shirt: '#243a52', acc: 'moustache', prop: 'barber' },
  welder: { bg: ART.orangeSoft, deco: '#ffd08c', style: 'short', hair: ART.hairDark, outfit: 'uniform', shirt: '#4b5964', hat: 'welder', prop: 'welder' },
  developer: { bg: ART.purpleSoft, deco: '#dcb6ff', style: 'short', hair: ART.hairDark, skin: ART.skin3, shade: ART.skin3s, outfit: 'hoodie', shirt: ART.purpleDark, acc: 'glasses', prop: 'developer' },
  lawyer: { bg: ART.blueSoft, deco: '#a9ddff', style: 'bob', hair: ART.hairBlack, skin: ART.skin4, shade: ART.skin4s, outfit: 'suit', shirt: ART.navy, tie: ART.purple, prop: 'lawyer', expr: 'serious' },

  quiet: { bg: '#e6eef2', deco: '#c3d3dc', style: 'short', hair: ART.hairBrown, outfit: 'hoodie', shirt: '#7c9bab', prop: 'quiet', expr: 'quiet' },
  humiliating: { bg: ART.redSoft, deco: '#ffabb4', style: 'bob', hair: ART.hairDark, outfit: 'shirt', shirt: ART.pinkDark, prop: 'humiliating', expr: 'sad' },
  confident: { bg: ART.greenSoft, deco: '#b2ed85', style: 'short', hair: ART.hairDark, outfit: 'shirt', shirt: ART.green, prop: 'confident', expr: 'happy' },
  criticising: { bg: ART.orangeSoft, deco: '#ffd08c', style: 'bun', hair: ART.hairBrown, outfit: 'vest', shirt: ART.orange, prop: 'criticising', expr: 'stern' },
  kindhearted: { bg: ART.pinkSoft, deco: '#ffbdd5', style: 'bob', hair: ART.hairRed, outfit: 'shirt', shirt: ART.pink, prop: 'kindhearted', expr: 'kind' },
  sentimental: { bg: ART.purpleSoft, deco: '#dcb6ff', style: 'long', hair: ART.hairBrown, outfit: 'shirt', shirt: ART.purple, prop: 'sentimental', expr: 'shy' },
  outgoing: { bg: ART.yellowSoft, deco: '#ffe27a', style: 'curly', hair: ART.hairDark, outfit: 'shirt', shirt: ART.orange, prop: 'outgoing', expr: 'laugh' },
  funky: { bg: ART.purpleSoft, deco: '#dcb6ff', style: 'curly', hair: ART.hairRed, outfit: 'shirt', shirt: ART.teal, acc: 'glasses', prop: 'funky', expr: 'proud' },
  outspoken: { bg: ART.orangeSoft, deco: '#ffd08c', style: 'short', hair: ART.hairBlack, skin: ART.skin4, shade: ART.skin4s, outfit: 'shirt', shirt: ART.orange, prop: 'outspoken', expr: 'happy' },
  reasonable: { bg: ART.blueSoft, deco: '#a9ddff', style: 'bob', hair: ART.hairBrown, outfit: 'shirt', shirt: ART.blue, prop: 'reasonable', expr: 'calm' },
  stubborn: { bg: ART.orangeSoft, deco: '#ffd08c', style: 'short', hair: ART.hairRed, outfit: 'shirt', shirt: ART.orangeDark, prop: 'stubborn', expr: 'stern' },
  biased: { bg: ART.purpleSoft, deco: '#dcb6ff', style: 'bun', hair: ART.hairDark, outfit: 'shirt', shirt: ART.purple, prop: 'biased', expr: 'smug' },
  fair: { bg: ART.blueSoft, deco: '#a9ddff', style: 'long', hair: ART.hairGold, outfit: 'shirt', shirt: ART.blue, prop: 'fair', expr: 'calm' },
  protective: { bg: ART.tealSoft, deco: '#9ce8e2', style: 'short', hair: ART.hairBrown, outfit: 'hoodie', shirt: ART.teal, prop: 'protective', expr: 'determined' },
  pushy: { bg: ART.orangeSoft, deco: '#ffd08c', style: 'short', hair: ART.hairDark, outfit: 'shirt', shirt: ART.orange, prop: 'pushy', expr: 'determined' },
  rude: { bg: ART.redSoft, deco: '#ffabb4', style: 'short', hair: ART.hairBlack, outfit: 'hoodie', shirt: ART.red, prop: 'rude', expr: 'smug' },
  strict: { bg: ART.redSoft, deco: '#ffabb4', style: 'bun', hair: ART.hairGray, outfit: 'vest', shirt: ART.red, acc: 'glasses', prop: 'strict', expr: 'stern' },
  thankful: { bg: ART.yellowSoft, deco: '#ffe27a', style: 'bun', hair: ART.hairBrown, outfit: 'dress', shirt: ART.yellowDark, prop: 'thankful', expr: 'happy' },
  dull: { bg: '#e8edf0', deco: '#cbd6dc', style: 'short', hair: ART.hairBrown, outfit: 'hoodie', shirt: '#8497a2', prop: 'dull', expr: 'calm' },
  arrogant: { bg: ART.purpleSoft, deco: '#dcb6ff', style: 'short', hair: ART.hairGold, outfit: 'vest', shirt: ART.purpleDark, prop: 'arrogant', expr: 'proud' },
  ambitious: { bg: ART.greenSoft, deco: '#b2ed85', style: 'short', hair: ART.hairDark, outfit: 'shirt', shirt: ART.green, prop: 'ambitious', expr: 'determined' },
  anxious: { bg: ART.purpleSoft, deco: '#dcb6ff', style: 'long', hair: ART.hairRed, outfit: 'hoodie', shirt: ART.purple, prop: 'anxious', expr: 'worried' },
  assertive: { bg: ART.orangeSoft, deco: '#ffd08c', style: 'short', hair: ART.hairBlack, skin: ART.skin3, shade: ART.skin3s, outfit: 'suit', shirt: ART.navy, tie: ART.orange, prop: 'assertive', expr: 'determined' },
  caring: { bg: ART.pinkSoft, deco: '#ffbdd5', style: 'bun', hair: ART.hairBrown, outfit: 'scrubs', shirt: ART.pink, prop: 'caring', expr: 'kind' },
  honest: { bg: ART.tealSoft, deco: '#9ce8e2', style: 'short', hair: ART.hairGold, outfit: 'shirt', shirt: ART.teal, prop: 'honest', expr: 'kind' },
  impulsive: { bg: ART.yellowSoft, deco: '#ffe27a', style: 'curly', hair: ART.hairRed, outfit: 'hoodie', shirt: ART.yellow, prop: 'impulsive', expr: 'surprised' },
  inventive: { bg: ART.tealSoft, deco: '#9ce8e2', style: 'curly', hair: ART.hairBrown, outfit: 'shirt', shirt: ART.teal, acc: 'glasses', prop: 'inventive', expr: 'happy' },
  lawful: { bg: ART.blueSoft, deco: '#a9ddff', style: 'short', hair: ART.hairDark, outfit: 'suit', shirt: ART.navy, tie: ART.blue, prop: 'lawful', expr: 'calm' },
  modest: { bg: ART.pinkSoft, deco: '#ffbdd5', style: 'long', hair: ART.hairBrown, outfit: 'dress', shirt: ART.pink, prop: 'modest', expr: 'shy' },
  openminded: { bg: ART.purpleSoft, deco: '#dcb6ff', style: 'curly', hair: ART.hairGold, outfit: 'shirt', shirt: ART.purple, prop: 'openminded', expr: 'happy' },
  passive: { bg: '#e8edf0', deco: '#cbd6dc', style: 'short', hair: ART.hairBrown, outfit: 'hoodie', shirt: '#8ca1ad', prop: 'passive', expr: 'calm' },
  respectful: { bg: ART.greenSoft, deco: '#b2ed85', style: 'short', hair: ART.hairBlack, outfit: 'shirt', shirt: ART.green, prop: 'respectful', expr: 'kind' },
  shallow: { bg: ART.blueSoft, deco: '#a9ddff', style: 'bob', hair: ART.hairGold, outfit: 'dress', shirt: ART.blue, prop: 'shallow', expr: 'smug' },
  straightforward: { bg: ART.orangeSoft, deco: '#ffd08c', style: 'short', hair: ART.hairDark, outfit: 'shirt', shirt: ART.orange, prop: 'straightforward', expr: 'determined' },
  submissive: { bg: '#e8edf0', deco: '#cbd6dc', style: 'bob', hair: ART.hairBrown, outfit: 'shirt', shirt: '#8ca1ad', prop: 'submissive', expr: 'shy' },
  tolerant: { bg: ART.tealSoft, deco: '#9ce8e2', style: 'bun', hair: ART.hairRed, outfit: 'shirt', shirt: ART.teal, prop: 'tolerant', expr: 'kind' },
  talkative: { bg: ART.yellowSoft, deco: '#ffe27a', style: 'curly', hair: ART.hairRed, outfit: 'shirt', shirt: ART.yellowDark, prop: 'talkative', expr: 'laugh' },
  humorous: { bg: ART.orangeSoft, deco: '#ffd08c', style: 'short', hair: ART.hairDark, outfit: 'shirt', shirt: ART.orange, prop: 'humorous', expr: 'laugh' },
  flexible: { bg: ART.greenSoft, deco: '#b2ed85', style: 'bun', hair: ART.hairGold, outfit: 'shirt', shirt: ART.green, prop: 'flexible', expr: 'calm' },
  controlled: { bg: ART.blueSoft, deco: '#a9ddff', style: 'short', hair: ART.hairBlack, outfit: 'vest', shirt: ART.blue, prop: 'controlled', expr: 'calm' },
  generous: { bg: ART.pinkSoft, deco: '#ffbdd5', style: 'short', hair: ART.hairBrown, outfit: 'suit', shirt: ART.purpleDark, tie: ART.yellow, prop: 'generous', expr: 'kind' },
  humble: { bg: ART.greenSoft, deco: '#b2ed85', style: 'bob', hair: ART.hairBrown, outfit: 'shirt', shirt: ART.green, prop: 'humble', expr: 'shy' },
  organised: { bg: ART.blueSoft, deco: '#a9ddff', style: 'bun', hair: ART.hairBlack, outfit: 'shirt', shirt: ART.blue, acc: 'glasses', prop: 'organised', expr: 'happy' },
  amusing: { bg: ART.yellowSoft, deco: '#ffe27a', style: 'curly', hair: ART.hairDark, outfit: 'shirt', shirt: ART.pinkDark, prop: 'amusing', expr: 'laugh' },
  polite: { bg: ART.pinkSoft, deco: '#ffbdd5', style: 'bun', hair: ART.hairGold, outfit: 'dress', shirt: ART.pinkDark, prop: 'polite', expr: 'kind' }
};
function personProp(prop, spec, skin) {
  if (prop === 'accountant') return '<g transform="translate(62 58)"><rect width="24" height="28" rx="5" fill="#304966"/><rect x="4" y="5" width="16" height="7" rx="2" fill="#d8f3ff"/><g fill="#8fa8b8"><circle cx="6" cy="17" r="2"/><circle cx="12" cy="17" r="2"/><circle cx="18" cy="17" r="2"/><circle cx="6" cy="23" r="2"/><circle cx="12" cy="23" r="2"/></g><circle cx="18" cy="23" r="2" fill="'+ART.yellow+'"/></g><circle cx="20" cy="74" r="8" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2"/><path d="M20 69V79M17 72Q20 68 23 72Q23 74 20 74Q17 74 17 77Q20 81 23 77" fill="none" stroke="'+ART.yellowDark+'" stroke-width="1.7" stroke-linecap="round"/>';
  if (prop === 'actor') return artSpark(76, 21, 21, ART.yellow) + '<g transform="translate(66 53)"><path d="M0 2Q10-5 20 2V13Q18 25 10 27Q2 25 0 13Z" fill="#fff8e9" stroke="'+ART.purpleDark+'" stroke-width="2"/><path d="M4 10Q10 15 16 10" fill="none" stroke="'+ART.purpleDark+'" stroke-width="2" stroke-linecap="round"/><path d="M5 6H8M12 6H15" stroke="'+ART.purpleDark+'" stroke-width="2" stroke-linecap="round"/></g>';
  if (prop === 'agronomist') return '<g transform="translate(72 47)"><path d="M5 38V5" stroke="'+ART.greenDark+'" stroke-width="3" stroke-linecap="round"/><g fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="1"><ellipse cx="0" cy="9" rx="4" ry="7" transform="rotate(28 0 9)"/><ellipse cx="10" cy="9" rx="4" ry="7" transform="rotate(-28 10 9)"/><ellipse cx="0" cy="20" rx="4" ry="7" transform="rotate(28 0 20)"/><ellipse cx="10" cy="20" rx="4" ry="7" transform="rotate(-28 10 20)"/><ellipse cx="0" cy="31" rx="4" ry="7" transform="rotate(28 0 31)"/><ellipse cx="10" cy="31" rx="4" ry="7" transform="rotate(-28 10 31)"/></g></g><path d="M13 84Q14 73 23 73Q23 84 13 84Z" fill="'+ART.green+'"/><path d="M23 84Q24 75 31 76Q30 84 23 84Z" fill="'+ART.greenDark+'"/>';
  if (prop === 'artist') return '<g transform="translate(63 55)"><path d="M2 13Q0 1 13 0Q25 0 26 11Q26 17 20 16Q16 15 15 20Q14 27 7 24Q1 21 2 13Z" fill="#fff8e9" stroke="'+ART.orangeDark+'" stroke-width="1.8"/><circle cx="8" cy="9" r="3" fill="'+ART.red+'"/><circle cx="15" cy="6" r="3" fill="'+ART.blue+'"/><circle cx="21" cy="11" r="3" fill="'+ART.green+'"/><circle cx="8" cy="18" r="3" fill="'+ART.yellow+'"/></g><path d="M27 72 39 46" stroke="'+ART.orangeDark+'" stroke-width="3" stroke-linecap="round"/><path d="M39 46Q41 39 46 42Q43 46 39 46Z" fill="'+ART.purpleDark+'"/>';
  if (prop === 'banker') return '<g transform="translate(63 58)"><path d="M3 17Q0 9 7 6Q12 3 16 8Q18 1 25 3Q33 8 28 17Q26 24 28 30H3Q6 23 3 17Z" fill="'+ART.yellow+'"/><path d="M8 17Q10 11 15 10" fill="none" stroke="'+ART.yellowDark+'" stroke-width="2" stroke-linecap="round"/><path d="M4 22H27" stroke="'+ART.yellowDark+'" stroke-width="3"/><path d="M15 20 18 22 15 25 12 22Z" fill="#fff"/></g>';
  if (prop === 'barman') return '<g transform="translate(66 55)"><path d="M2 2H22L12 15Z" fill="'+ART.blueSoft+'" stroke="'+ART.blueDark+'" stroke-width="2" stroke-linejoin="round"/><path d="M12 15V29M6 30H18" stroke="'+ART.blueDark+'" stroke-width="2.5" stroke-linecap="round"/><path d="M3 5H21L12 15Z" fill="none" stroke="#8be8ff" stroke-width="1.5"/><circle cx="15" cy="8" r="2.6" fill="'+ART.green+'"/></g>';
  if (prop === 'builder') return '<g transform="translate(62 64)"><rect x="0" y="10" width="16" height="8" rx="2" fill="'+ART.red+'"/><rect x="16" y="10" width="16" height="8" rx="2" fill="'+ART.orange+'"/><rect x="8" y="2" width="16" height="8" rx="2" fill="'+ART.redDark+'"/><path d="M1 11H31M17 11V18M9 3H23" stroke="#fff" stroke-width="1" opacity=".35"/></g><path d="M17 82 32 60" stroke="'+ART.orangeDark+'" stroke-width="3" stroke-linecap="round"/><path d="M12 84 19 77 24 82 17 89Z" fill="#8c9aa3"/>';
  if (prop === 'businessman') return '<g transform="translate(62 65)"><rect width="28" height="20" rx="4" fill="#b36a39"/><path d="M2 5Q14 0 26 5" fill="none" stroke="#6f4225" stroke-width="3"/><rect x="11" y="7" width="6" height="6" rx="1.5" fill="'+ART.yellow+'"/><path d="M1 19H27" stroke="#7d4a2d" stroke-width="2"/></g>';
  if (prop === 'carpenter') return '<g transform="translate(62 55)"><rect x="0" y="22" width="31" height="8" rx="2" fill="#d6a06a" transform="rotate(-8 16 26)"/><path d="M3 12 18 1 28 10 13 21Z" fill="#b9c6ce"/><path d="M7 14 20 5 24 8 11 17Z" fill="'+ART.orange+'"/><path d="M27 15 36 30" stroke="#8b5b37" stroke-width="5" stroke-linecap="round"/></g>';
  if (prop === 'cleaner') return '<g transform="translate(70 49)"><path d="M7 35 10 6" stroke="#a66b3f" stroke-width="3" stroke-linecap="round"/><path d="M1 7Q10-1 20 4L15 25Q8 20 3 24Z" fill="'+ART.yellow+'"/><path d="M4 12 17 11M4 17 16 16" stroke="'+ART.orangeDark+'" stroke-width="1.5"/></g><g fill="#fff" stroke="'+ART.blue+'" stroke-width="1.5"><circle cx="19" cy="55" r="7"/><circle cx="30" cy="42" r="5"/><circle cx="14" cy="38" r="4"/></g>';
  if (prop === 'clown') return '<circle cx="48" cy="44" r="4" fill="'+ART.red+'"/><g transform="translate(63 13)"><path d="M14 1Q23 1 23 10Q23 19 14 24Q5 19 5 10Q5 1 14 1Z" fill="'+ART.red+'"/><path d="M14 24 11 31M14 24 17 31" stroke="'+ART.yellowDark+'" stroke-width="2"/></g>'+artSpark(75, 58, 19, ART.blue)+artSpark(21, 40, 14, ART.yellow);
  if (prop === 'cook') return '<g transform="translate(62 61)"><path d="M1 14H28" stroke="#3c4d56" stroke-width="6" stroke-linecap="round"/><path d="M29 14 38 10" stroke="#8b5b37" stroke-width="4" stroke-linecap="round"/><circle cx="15" cy="14" r="10" fill="#3c4d56"/><circle cx="46" cy="12" r="7" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2"/><path d="M42 11Q46 7 50 11" fill="none" stroke="#fff" stroke-width="1.5"/></g>';
  if (prop === 'dentist') return '<g transform="translate(63 58)"><path d="M13 1Q7 5 2 2Q-2 8 1 18L5 30Q8 34 10 25L13 19L16 25Q18 34 21 30L25 18Q28 8 24 2Q19 5 13 1Z" fill="#fff" stroke="'+ART.blueDark+'" stroke-width="2"/><path d="M19 6 23 2M22 10 28 8" stroke="'+ART.blue+'" stroke-width="3" stroke-linecap="round"/></g>'+artSpark(81, 54, 15, ART.blue);
  if (prop === 'designer') return '<path d="M32 58Q48 66 64 58" fill="none" stroke="'+ART.yellow+'" stroke-width="4" stroke-dasharray="3 3"/><g transform="translate(66 58)"><rect width="21" height="27" rx="3" fill="#fff8e9" stroke="'+ART.pinkDark+'" stroke-width="1.8"/><path d="M5 7H16M5 12H16M5 17H13" stroke="'+ART.pinkDark+'" stroke-width="2" stroke-linecap="round"/><path d="M19 31 30 12" stroke="'+ART.purpleDark+'" stroke-width="3" stroke-linecap="round"/><path d="M30 12 33 7 29 8Z" fill="'+ART.yellow+'"/></g>';
  if (prop === 'detective') return '<g transform="translate(64 51)" stroke="#34454d" stroke-linecap="round"><circle cx="12" cy="11" r="10" fill="#bfefff" fill-opacity=".48" stroke-width="3"/><path d="M19 18 31 31" stroke-width="5"/><path d="M6 7Q10 3 15 5" fill="none" stroke="#fff" stroke-width="2"/></g>';
  if (prop === 'doctor') return '<path d="M39 59Q37 72 47 74Q57 72 55 59" fill="none" stroke="#34454d" stroke-width="2.2"/><path d="M55 73Q62 79 61 86" fill="none" stroke="#34454d" stroke-width="2.2" stroke-linecap="round"/><circle cx="61" cy="86" r="4.5" fill="#8d9fa8" stroke="#34454d" stroke-width="1.5"/><g transform="translate(68 55)"><rect width="19" height="19" rx="5" fill="'+ART.red+'"/><path d="M7 4H12V7H15V12H12V15H7V12H4V7H7Z" fill="#fff"/></g>';
  if (prop === 'driver') return '<g transform="translate(62 61)"><circle cx="14" cy="14" r="13" fill="#34454d"/><circle cx="14" cy="14" r="7" fill="#dce6ec"/><circle cx="14" cy="14" r="3" fill="'+ART.orange+'"/><path d="M14 2V6M3 20 7 17M25 20 21 17" stroke="#34454d" stroke-width="3" stroke-linecap="round"/></g>';
  if (prop === 'economist') return '<g transform="translate(61 56)"><rect width="28" height="29" rx="5" fill="#fff" stroke="'+ART.greenDark+'" stroke-width="1.8"/><path d="M5 22H23" stroke="#b6c9d2" stroke-width="2"/><rect x="6" y="15" width="4" height="7" rx="1.5" fill="'+ART.blue+'"/><rect x="12" y="11" width="4" height="11" rx="1.5" fill="'+ART.green+'"/><rect x="18" y="6" width="4" height="16" rx="1.5" fill="'+ART.yellow+'"/><path d="M5 10 11 6 17 8" fill="none" stroke="'+ART.greenDark+'" stroke-width="1.8" stroke-linecap="round"/></g>';
  if (prop === 'electrician') return '<path d="M73 48 57 68H68L62 86 82 61H71L78 48Z" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2" stroke-linejoin="round"/>' + artSpark(81, 48, 15, '#fff');
  if (prop === 'engineer') return '<g transform="translate(63 57)"><path d="M15 0Q18 0 19 3L20 7Q23 8 25 10L29 9Q32 12 30 15L27 17Q28 20 27 23L30 26Q28 30 24 29L21 26Q18 27 15 26L12 30Q8 29 8 25L11 22Q10 19 11 16L8 13Q10 9 14 10L16 7Q15 4 18 3Z" fill="'+ART.orange+'"/><circle cx="19" cy="18" r="5" fill="#fff2d7"/><circle cx="19" cy="18" r="2" fill="'+ART.orangeDark+'"/></g><path d="M16 83 27 58" stroke="#708692" stroke-width="5" stroke-linecap="round"/><path d="M25 61 30 52" stroke="#708692" stroke-width="8" stroke-linecap="round"/>';
  if (prop === 'farmer') return '<g transform="translate(72 48)"><path d="M6 39V3M2 8 6 1 10 8M0 15H12M0 24H12M0 33H12" stroke="'+ART.orangeDark+'" stroke-width="2.5" stroke-linecap="round"/></g><path d="M14 84Q15 75 22 74Q24 82 17 86Z" fill="'+ART.green+'"/><path d="M17 84Q20 76 27 77Q26 84 17 84Z" fill="'+ART.greenDark+'"/>';
  if (prop === 'firefighter') return '<path d="M70 84Q56 70 67 61Q67 67 72 65Q69 51 80 43Q79 52 84 55Q89 67 84 77Q81 84 70 84Z" fill="'+ART.red+'"/><path d="M74 81Q69 72 76 66Q79 72 80 77Q80 82 74 81Z" fill="'+ART.yellow+'"/><path d="M12 83Q18 71 10 61H23Q19 72 25 83Z" fill="#526772"/>';
  if (prop === 'fitter') return '<path d="M70 83 82 59" stroke="#7b929f" stroke-width="6" stroke-linecap="round"/><path d="M76 62Q70 56 74 50L78 54 82 50 86 54 82 58 86 61" fill="#9fb3bd" stroke="#617986" stroke-width="2" stroke-linejoin="round"/><g transform="translate(61 68)"><circle cx="8" cy="8" r="8" fill="'+ART.blue+'"/><circle cx="8" cy="8" r="3" fill="#d8f3ff"/></g>';
  if (prop === 'hairdresser') return '<g transform="translate(64 55)"><circle cx="7" cy="15" r="6" fill="none" stroke="'+ART.pinkDark+'" stroke-width="2.5"/><circle cx="23" cy="15" r="6" fill="none" stroke="'+ART.pinkDark+'" stroke-width="2.5"/><path d="M5 32 20 4M25 32 10 4" stroke="#627680" stroke-width="3" stroke-linecap="round"/><circle cx="7" cy="15" r="2" fill="'+ART.pinkDark+'"/><circle cx="23" cy="15" r="2" fill="'+ART.pinkDark+'"/></g>';
  if (prop === 'receptionist') return '<g transform="translate(64 66)"><path d="M1 18Q2 2 15 2Q28 2 29 18Z" fill="'+ART.yellow+'"/><path d="M1 18H29" stroke="'+ART.yellowDark+'" stroke-width="4" stroke-linecap="round"/><circle cx="15" cy="2" r="3" fill="'+ART.orange+'"/><path d="M9 24H21" stroke="'+ART.yellowDark+'" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(14 61)"><rect width="24" height="17" rx="4" fill="#fff" stroke="'+ART.purpleDark+'" stroke-width="1.8" transform="rotate(-10 12 8)"/><circle cx="7" cy="8" r="3" fill="'+ART.purple+'"/><path d="M13 6H19M13 10H17" stroke="'+ART.purpleDark+'" stroke-width="1.5"/></g>';
  if (prop === 'journalist') return '<g transform="translate(67 49)"><rect x="4" y="0" width="11" height="20" rx="5.5" fill="#34454d"/><rect x="5" y="2" width="9" height="14" rx="4.5" fill="#6f8794"/><path d="M9 20V34" stroke="#34454d" stroke-width="3" stroke-linecap="round"/><path d="M9 34Q10 39 15 38" fill="none" stroke="#34454d" stroke-width="2"/><g transform="translate(-11 19) rotate(-8)"><rect width="22" height="27" rx="3" fill="#fff"/><path d="M5 7H17M5 12H17M5 17H14" stroke="'+ART.blue+'"/><path d="M4 3V26" stroke="'+ART.red+'" stroke-width="3"/></g></g>';
  if (prop === 'librarian') return '<g transform="translate(63 64)"><rect x="0" y="14" width="29" height="7" rx="2" fill="'+ART.red+'"/><rect x="2" y="7" width="26" height="7" rx="2" fill="'+ART.yellow+'"/><rect x="4" y="0" width="23" height="7" rx="2" fill="'+ART.blue+'"/><path d="M6 17H9M8 10H11M10 3H13" stroke="#fff" stroke-width="1.5" opacity=".55"/></g>';
  if (prop === 'mechanic') return '<g transform="translate(63 52)"><path d="M3 22 23 2" stroke="#8298a4" stroke-width="7" stroke-linecap="round"/><path d="M1 24Q-2 15 5 12L10 18 16 12 23 19Q19 27 11 27L5 23Z" fill="#a7bac3" stroke="#5d7582" stroke-width="2"/><path d="M10 18 16 12" stroke="#5d7582" stroke-width="2"/></g><circle cx="22" cy="73" r="9" fill="'+ART.blue+'"/><circle cx="22" cy="73" r="3.5" fill="#d8f3ff"/>';
  if (prop === 'militiaman') return '<circle cx="57" cy="70" r="3.2" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="1"/><path d="M45 80 61 73" stroke="#22384f" stroke-width="5" stroke-linecap="round"/><path d="M69 66Q81 65 82 76Q83 85 72 85" fill="none" stroke="#34454d" stroke-width="2"/><circle cx="72" cy="85" r="4" fill="'+ART.yellow+'"/>';
  if (prop === 'nurse') return '<path d="M39 59Q36 73 47 75Q58 73 55 59" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="56" cy="74" r="4" fill="#d8f3ff" stroke="#8fa8b8" stroke-width="1.5"/><g transform="translate(66 57)"><rect width="20" height="20" rx="6" fill="'+ART.pinkDark+'"/><path d="M7 4H13V7H16V13H13V16H7V13H4V7H7Z" fill="#fff"/></g>';
  if (prop === 'operator') return '<g transform="translate(59 64)"><rect width="31" height="20" rx="4" fill="#263e50"/><rect x="3" y="3" width="25" height="13" rx="2" fill="'+ART.teal+'"/><path d="M9 12 13 8 17 11 21 6" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/><path d="M10 24H22M16 20V24" stroke="#263e50" stroke-width="2.5" stroke-linecap="round"/></g>';
  if (prop === 'pilot') return '<g transform="translate(62 57)"><path d="M15 2C8 8 1 10-3 11L4 16 13 12 21 28 28 28 23 10 33 5 23 2 20 6Z" fill="#fff" stroke="'+ART.blueDark+'" stroke-width="1.7" stroke-linejoin="round"/><circle cx="17" cy="9" r="2" fill="'+ART.blue+'"/></g>'+artSpark(24, 67, 16, ART.yellow);
  if (prop === 'plumber') return '<g transform="translate(64 52)"><path d="M3 4H22V10H15V20H9V10H3Z" fill="#9eb2bd" stroke="#4f6876" stroke-width="2" stroke-linejoin="round"/><path d="M12 20V31" stroke="#4f6876" stroke-width="5"/><path d="M7 7H19" stroke="#dce6ec" stroke-width="2"/></g><path d="M24 74Q23 80 24 84Q27 90 30 84Q31 80 28 74Z" fill="'+ART.blue+'"/><path d="M67 80Q60 72 68 65Q68 70 72 69Q71 59 79 55Q79 62 82 65Q85 76 78 82Q72 86 67 80Z" fill="'+ART.blue+'"/>';
  if (prop === 'postman') return '<g transform="translate(60 63)"><rect width="34" height="23" rx="4" fill="#fff8e9" stroke="'+ART.blueDark+'" stroke-width="2"/><path d="M2 4 17 15 32 4" fill="none" stroke="'+ART.blueDark+'" stroke-width="2" stroke-linejoin="round"/><circle cx="17" cy="15" r="3" fill="'+ART.red+'"/></g>';
  if (prop === 'programmer') return '<g transform="translate(58 66)"><rect width="31" height="20" rx="4" fill="#263e50"/><rect x="3" y="3" width="25" height="13" rx="2" fill="'+ART.green+'"/><path d="M10 7 7 9.5 10 12M17 7 20 9.5 17 12M15 6 13 13" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 24H22" stroke="#263e50" stroke-width="3" stroke-linecap="round"/></g>';
  if (prop === 'scientist') return '<g transform="translate(68 52)"><path d="M8 2H19M10 2V12L2 29Q1 33 5 34H22Q26 33 25 29L17 12V2" fill="#fff" stroke="'+ART.tealDark+'" stroke-width="2" stroke-linejoin="round" fill-opacity=".78"/><path d="M6 23Q11 19 15 23T22 23L25 29Q25 32 22 32H5Q2 32 3 29Z" fill="'+ART.green+'"/><circle cx="14" cy="10" r="2" fill="'+ART.blue+'"/><circle cx="20" cy="4" r="2.5" fill="'+ART.blue+'"/></g>';
  if (prop === 'secretary') return '<g transform="translate(61 62)"><rect width="29" height="25" rx="4" fill="'+ART.yellow+'"/><path d="M0 7H29" stroke="'+ART.yellowDark+'" stroke-width="3"/><rect x="5" y="12" width="8" height="8" rx="1.5" fill="#fff" stroke="'+ART.yellowDark+'" stroke-width="1.2"/><path d="M17 13H24M17 18H24" stroke="'+ART.yellowDark+'" stroke-width="2" stroke-linecap="round"/><path d="M23 32 28 20" stroke="'+ART.blueDark+'" stroke-width="3" stroke-linecap="round"/><path d="M28 20 30 16" stroke="'+ART.yellowDark+'" stroke-width="2"/></g>';
  if (prop === 'shoemaker') return '<g transform="translate(61 66)"><path d="M2 13Q2 5 9 5H15Q20 5 22 11L32 15Q36 17 35 23H1Z" fill="#9a5c38" stroke="#693b24" stroke-width="2"/><path d="M2 21H35" stroke="#4d2e20" stroke-width="4" stroke-linecap="round"/><path d="M12 8Q17 11 17 16M20 10Q24 12 24 16" fill="none" stroke="#f7dcb8" stroke-width="1.5"/></g><path d="M16 83 25 63" stroke="#8b5b37" stroke-width="3" stroke-linecap="round"/><circle cx="26" cy="60" r="4" fill="#8fa2ad"/>';
  if (prop === 'shopassistant') return '<g transform="translate(62 61)"><path d="M3 9H28L26 32H5Z" fill="'+ART.pink+'"/><path d="M9 11Q9-1 15.5-1Q22-1 22 11" fill="none" stroke="'+ART.pinkDark+'" stroke-width="3"/><path d="M11 18H21M11 23H18" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g><g transform="translate(79 57) rotate(18)"><path d="M0 0H10L14 5 10 10H0Z" fill="'+ART.yellow+'"/><circle cx="3" cy="5" r="1.5" fill="#fff"/></g>';
  if (prop === 'stewardess') return '<g transform="translate(64 53)"><path d="M15 2C8 8 1 10-3 11L4 16 13 12 21 28 28 28 23 10 33 5 23 2 20 6Z" fill="#fff" stroke="'+ART.blueDark+'" stroke-width="1.7" stroke-linejoin="round"/><circle cx="17" cy="9" r="2" fill="'+ART.blue+'"/></g><g transform="translate(13 65)"><rect width="25" height="5" rx="2.5" fill="#8fa2ad"/><path d="M5 0Q12-8 20 0" fill="#fff" stroke="#8fa2ad" stroke-width="1.5"/><path d="M12-6V-12" stroke="'+ART.red+'" stroke-width="2"/></g>';
  if (prop === 'teacher') return '<g transform="translate(63 61)"><path d="M0 5Q7 1 15 5Q23 1 30 5V28Q23 24 15 28Q7 24 0 28Z" fill="#fff" stroke="'+ART.greenDark+'" stroke-width="2" stroke-linejoin="round"/><path d="M15 5V28" stroke="'+ART.greenDark+'" stroke-width="2"/><path d="M4 11Q8 9 11 11M19 11Q23 9 26 11M4 16Q8 14 11 16M19 16Q23 14 26 16" fill="none" stroke="'+ART.green+'" stroke-width="1.5" stroke-linecap="round"/></g><path d="M27 77 21 56" stroke="'+ART.orangeDark+'" stroke-width="3" stroke-linecap="round"/>';
  if (prop === 'turner') return '<g transform="translate(62 58)"><circle cx="14" cy="14" r="19" fill="none" stroke="'+ART.blueDark+'" stroke-width="5" stroke-dasharray="8 5"/><circle cx="14" cy="14" r="11" fill="#8ca4b2"/><circle cx="14" cy="14" r="5" fill="#fff"/><rect x="26" y="11" width="11" height="6" rx="2" fill="'+ART.yellow+'"/></g><path d="M19 82 20 68M15 70H25" stroke="#667d8a" stroke-width="3" stroke-linecap="round"/>';
  if (prop === 'vet') return '<g transform="translate(63 59)"><ellipse cx="7" cy="8" rx="4" ry="5" fill="'+ART.pinkDark+'"/><ellipse cx="17" cy="8" rx="4" ry="5" fill="'+ART.pinkDark+'"/><ellipse cx="1.5" cy="15" rx="3.5" ry="4.5" fill="'+ART.pinkDark+'"/><ellipse cx="22.5" cy="15" rx="3.5" ry="4.5" fill="'+ART.pinkDark+'"/><path d="M12 13Q7 19 4 23Q2 29 8 30Q12 29 12 26Q12 29 16 30Q22 29 20 23Q17 19 12 13Z" fill="'+ART.pinkDark+'"/></g><g transform="translate(12 65)"><rect width="21" height="17" rx="5" fill="'+ART.red+'"/><path d="M8 4H13V7H16V12H13V15H8V12H5V7H8Z" fill="#fff"/></g>';
  if (prop === 'waiter') return '<g transform="translate(58 50)"><ellipse cx="18" cy="15" rx="22" ry="5" fill="#c3d0d7"/><path d="M4 13Q18-7 32 13Z" fill="#fff8e9" stroke="#9eb0ba" stroke-width="2"/><circle cx="18" cy="1" r="3" fill="'+ART.yellow+'"/><path d="M4 23H32" stroke="#8ca0ab" stroke-width="3" stroke-linecap="round"/></g>';
  if (prop === 'writer') return '<g transform="translate(64 49)"><path d="M21 3Q7 8 5 31Q4 36 2 39Q10 35 15 25Q12 21 15 14Q17 9 21 3Z" fill="'+ART.blue+'"/><path d="M5 31 31 1" stroke="'+ART.blueDark+'" stroke-width="2" stroke-linecap="round"/><g fill="none" stroke="'+ART.blueDark+'" stroke-width="1.5"><path d="M9 24 15 26M11 19 17 21M14 13 20 15"/></g></g><g transform="translate(14 70) rotate(-5)"><rect width="27" height="17" rx="3" fill="#fff"/><path d="M5 5H22M5 9H19M5 13H15" stroke="#9fb0b9" stroke-width="1.5"/></g>';
  if (prop === 'bookkeeper') return '<g transform="translate(62 56)"><rect width="29" height="10" rx="2" fill="'+ART.orange+'"/><rect x="2" y="12" width="27" height="7" rx="1.5" fill="#ffd694"/><g stroke="#8a5a31" stroke-width="1.2"><path d="M6 0V22M11 0V22M16 0V22M21 0V22M26 0V22"/><path d="M3 5H29M3 15H29"/></g><circle cx="7" cy="5" r="2.3" fill="'+ART.red+'"/><circle cx="17" cy="5" r="2.3" fill="'+ART.blue+'"/><circle cx="12" cy="15" r="2.3" fill="'+ART.green+'"/><circle cx="22" cy="15" r="2.3" fill="'+ART.purple+'"/></g><g transform="translate(64 70)"><rect width="24" height="15" rx="3" fill="#fff" stroke="'+ART.orangeDark+'" stroke-width="1.5"/><path d="M5 5H19M5 9H15" stroke="'+ART.orangeDark+'" stroke-width="1.5"/></g>';
  if (prop === 'barber') return '<g transform="translate(76 43)"><rect x="0" y="0" width="9" height="41" rx="4.5" fill="#fff" stroke="#b7c9d2" stroke-width="1.5"/><path d="M1 6 8 2V15L1 19ZM1 25 8 21V34L1 38Z" fill="'+ART.red+'"/><path d="M4 2V39" stroke="'+ART.blue+'" stroke-width="2"/><circle cx="4.5" cy="-2" r="4.5" fill="#8fa2ad"/></g><g transform="translate(62 58)"><circle cx="7" cy="14" r="6" fill="none" stroke="#34454d" stroke-width="2.5"/><circle cx="23" cy="14" r="6" fill="none" stroke="#34454d" stroke-width="2.5"/><path d="M5 31 20 3M25 31 10 3" stroke="#34454d" stroke-width="3" stroke-linecap="round"/></g>';
  if (prop === 'welder') return '<g transform="translate(63 57)"><path d="M1 17 21 8 28 15 8 25Z" fill="#566b77"/><path d="M23 13 31 8" stroke="#ffb84d" stroke-width="4" stroke-linecap="round"/></g>'+artSpark(86, 56, 18, ART.yellow)+artSpark(81, 72, 12, '#fff')+artSpark(30, 64, 11, ART.orange);
  if (prop === 'developer') return '<g transform="translate(58 66)"><rect width="31" height="20" rx="4" fill="#263e50"/><rect x="3" y="3" width="25" height="13" rx="2" fill="'+ART.purple+'"/><path d="M11 7 7 9.5 11 12M17 7 21 9.5 17 12M16 6 13 13" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 24H22" stroke="#263e50" stroke-width="3" stroke-linecap="round"/></g>';
  if (prop === 'lawyer') return '<g transform="translate(60 51)"><path d="M15 3V31M7 31H23M4 9H26" stroke="#34454d" stroke-width="2.2" stroke-linecap="round"/><path d="M4 9 0 18H8ZM26 9 22 18H30Z" fill="'+ART.purple+'" stroke="'+ART.purpleDark+'" stroke-width="1.5" stroke-linejoin="round"/><circle cx="15" cy="3" r="3" fill="'+ART.yellow+'"/></g><g transform="translate(14 62)"><rect width="24" height="27" rx="3" fill="#fff8e9" stroke="'+ART.purpleDark+'" stroke-width="1.8"/><path d="M5 8H19M5 13H19M5 18H15" stroke="#8497a3" stroke-width="2" stroke-linecap="round"/><path d="M13 25 20 18" stroke="'+ART.purpleDark+'" stroke-width="3" stroke-linecap="round"/></g>';
  if (prop === 'quiet') return '<g transform="translate(41 44)"><path d="M2 10Q7 13 12 8L8 4Q9-2 5-3Q1-2 3 4L2 10Z" fill="'+skin+'"/><path d="M7 1 10 13" stroke="'+skin+'" stroke-width="3.2" stroke-linecap="round"/></g><g transform="translate(67 17)"><path d="M7 1Q1 6 4 13Q7 18 13 16Q9 10 12 4Z" fill="'+ART.navy+'"/><path d="M13 6 17 4M14 10 19 10" stroke="'+ART.navy+'" stroke-width="2" stroke-linecap="round"/></g>';
  if (prop === 'humiliating') return '<g fill="'+ART.pink+'" opacity=".75"><ellipse cx="37" cy="45" rx="5" ry="3"/><ellipse cx="59" cy="45" rx="5" ry="3"/></g><g transform="translate(68 18)"><path d="M9 1Q21 1 21 11H27L19 16H1Q1 8 9 1Z" fill="#91a4ae"/><path d="M5 23 3 29M12 23 10 31M19 23 17 29" stroke="'+ART.blue+'"/></g>';
  if (prop === 'confident') return artSpark(16, 28, 19, ART.yellow) + artSpark(79, 22, 23, ART.yellow) + artHeart(77, 65, 21, ART.green);
  if (prop === 'criticising') return '<g transform="translate(63 20)"><path d="M0 4Q0 0 5 0H31Q36 0 36 5V20Q36 25 31 25H17L8 33 10 25H5Q0 25 0 20Z" fill="'+ART.red+'"/><path d="M11 9 17 15M17 9 11 15M23 9H28M23 15H28" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g><path d="M16 82 27 60" stroke="'+ART.orangeDark+'" stroke-width="4" stroke-linecap="round"/>';
  if (prop === 'kindhearted') return artHeart(70, 68, 37, ART.red) + artSpark(84, 47, 16, ART.yellow) + artSpark(19, 66, 16, ART.yellow) + artHeart(16, 31, 16, ART.pink);
  if (prop === 'sentimental') return artHeart(68, 63, 35, ART.red) + '<path d="M77 75Q73 81 77 85Q81 81 77 75Z" fill="'+ART.blue+'"/>' + '<g transform="translate(13 65)"><rect width="25" height="18" rx="4" fill="#fff"/><path d="M5 4Q12-3 19 4" fill="#b5efff" stroke="'+ART.blue+'"/></g>';
  if (prop === 'outgoing') return '<g transform="translate(63 16)"><path d="M0 5Q0 0 5 0H30Q35 0 35 5V19Q35 24 30 24H14L6 31 8 24H5Q0 24 0 19Z" fill="'+ART.green+'"/><circle cx="9" cy="12" r="2.2" fill="#fff"/><circle cx="17" cy="12" r="2.2" fill="#fff"/><circle cx="25" cy="12" r="2.2" fill="#fff"/></g><g transform="translate(11 27) rotate(-8)"><path d="M17 0Q0 5 0 19Q8 16 17 0Z" fill="'+ART.yellow+'"/><path d="M17 0Q21 9 27 11Q25 3 17 0Z" fill="'+ART.orange+'"/></g>'+artSpark(80, 54, 18, ART.pink)+artSpark(16, 70, 14, ART.blue);
  if (prop === 'funky') return '<g transform="translate(63 16)" fill="'+ART.purpleDark+'"><path d="M7 25V2L15 0V20" fill="none" stroke="'+ART.purpleDark+'" stroke-width="3"/><ellipse cx="4" cy="26" rx="5" ry="4"/><ellipse cx="12" cy="22" rx="5" ry="4"/></g>'+artSpark(79, 56, 22, ART.yellow)+artSpark(17, 63, 16, ART.teal)+'<path d="M67 77Q74 66 81 77" fill="none" stroke="'+ART.teal+'" stroke-width="3" stroke-linecap="round"/><path d="M16 31Q21 24 26 31" fill="none" stroke="'+ART.pinkDark+'" stroke-width="3" stroke-linecap="round"/>';
  if (prop === 'outspoken') return '<g transform="translate(61 47)"><path d="M0 8Q0 3 5 3H15L23 0V31L15 25H5Q0 25 0 20Z" fill="'+ART.orange+'"/><path d="M9 29 7 39H13L16 29Z" fill="'+ART.orangeDark+'"/><path d="M24 8Q22 15 24 22M30 4Q26 15 30 27M36 1Q30 15 36 31" fill="none" stroke="'+ART.orangeDark+'" stroke-width="3" stroke-linecap="round"/></g>';
  if (prop === 'reasonable') return '<g transform="translate(62 52)"><path d="M16 2V33M8 33H24M3 9H29" stroke="#34454d" stroke-width="2.2" stroke-linecap="round"/><path d="M3 9 0 19H7ZM29 9 25 19H33Z" fill="'+ART.blue+'" stroke="'+ART.blueDark+'" stroke-width="1.5"/><path d="M5 32Q16 26 27 32Z" fill="'+ART.blueDark+'"/></g><circle cx="21" cy="67" r="10" fill="'+ART.green+'"/><path d="M16 67 20 71 27 63" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  if (prop === 'stubborn') return '<g transform="translate(63 60)"><rect width="30" height="11" rx="1" fill="'+ART.orangeDark+'"/><rect x="2" y="-11" width="13" height="10" rx="1" fill="'+ART.red+'"/><rect x="16" y="-11" width="13" height="10" rx="1" fill="'+ART.redDark+'"/><rect x="8" y="-22" width="15" height="10" rx="1" fill="'+ART.red+'"/><path d="M16-10V0M2-4H32M9-21H22" stroke="#fff" stroke-width="1" opacity=".38"/></g><path d="M21 75 34 61M75 75 62 61" stroke="'+ART.orangeDark+'" stroke-width="8" stroke-linecap="round"/>';
  if (prop === 'biased') return '<g transform="translate(62 53) rotate(16 16 17)"><path d="M16 2V33M8 33H24M3 9H29" stroke="#34454d" stroke-width="2.2" stroke-linecap="round"/><path d="M3 9 0 21H7Z" fill="'+ART.purple+'" stroke="'+ART.purpleDark+'" stroke-width="1.5"/><path d="M29 9 24 15H34Z" fill="'+ART.red+'"/></g><path d="M80 40 87 30" stroke="'+ART.purpleDark+'" stroke-width="4" stroke-linecap="round"/>';
  if (prop === 'fair') return '<g transform="translate(62 52)"><path d="M16 2V33M8 33H24M3 9H29" stroke="#34454d" stroke-width="2.2" stroke-linecap="round"/><path d="M3 9 0 19H7ZM29 9 25 19H33Z" fill="'+ART.green+'"/><path d="M0 20Q3.5 25 7 20M25 20Q29 25 33 20" fill="none" stroke="'+ART.greenDark+'" stroke-width="2"/></g><circle cx="21" cy="65" r="10" fill="'+ART.green+'"/><path d="M16 65 20 69 27 61" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  if (prop === 'protective') return '<g transform="translate(61 49)"><path d="M17 0Q24 5 33 6V20Q32 32 17 40Q2 32 1 20V6Q10 5 17 0Z" fill="'+ART.blue+'" stroke="'+ART.blueDark+'" stroke-width="2.5"/><path d="M17 8Q23 12 27 12V21Q26 28 17 33Q8 28 7 21V12Q11 12 17 8Z" fill="#c9f2ff"/><path d="M12 21 16 25 23 16" fill="none" stroke="'+ART.greenDark+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>';
  if (prop === 'pushy') return '<g transform="translate(61 57)"><rect width="29" height="29" rx="6" fill="'+ART.orange+'"/><path d="M7 14H21M16 8 22 14 16 20" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M15 84 25 70M75 84 67 71" stroke="'+ART.orangeDark+'" stroke-width="8" stroke-linecap="round"/>';
  if (prop === 'rude') return '<g transform="translate(64 17)"><path d="M0 2 8 7 6 1 15 5 14 0 25 6 22 2 35 9 28 13 34 17 23 17 25 23 15 19 16 26 7 20 8 27 0 20Z" fill="'+ART.red+'"/><path d="M9 9 13 12M21 10 17 12" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></g><path d="M48 45Q50 48 52 45" fill="none" stroke="'+ART.red+'" stroke-width="3" stroke-linecap="round"/>';
  if (prop === 'strict') return '<g transform="translate(64 52) rotate(20)"><rect width="11" height="36" rx="3" fill="'+ART.yellow+'"/><path d="M2 5V2H9V5M2 30H9M5 7V29" stroke="'+ART.orangeDark+'" stroke-width="1.5"/></g><circle cx="81" cy="24" r="11" fill="'+ART.red+'"/><path d="M81 17V25M81 29V31" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  if (prop === 'thankful') return artHeart(78, 72, 34, ART.red)+'<g transform="translate(60 52)"><path d="M4 23Q8 13 18 18L24 24 17 33Q9 34 4 23Z" fill="'+ART.skin1+'"/><path d="M32 23Q28 13 18 18L12 24 19 33Q27 34 32 23Z" fill="'+ART.skin2+'"/></g>'+artSpark(82, 44, 16, ART.yellow);
  if (prop === 'dull') return '<g transform="translate(66 15)"><path d="M8 3Q18-2 27 5Q35 10 30 18H1Q-3 10 8 3Z" fill="#aebbc2"/><path d="M8 23 10 30M17 23V32M26 23 24 30" stroke="'+ART.blue+'" stroke-width="2" stroke-linecap="round"/></g><path d="M13 78Q20 72 27 78" fill="none" stroke="#91a4ad" stroke-width="3" stroke-linecap="round"/>';
  if (prop === 'arrogant') return '<g transform="translate(62 18)"><path d="M0 26 3 4 11 13 17 0 23 13 31 4 34 26Z" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2" stroke-linejoin="round"/><circle cx="3" cy="4" r="3" fill="'+ART.red+'"/><circle cx="17" cy="0" r="3" fill="'+ART.blue+'"/><circle cx="31" cy="4" r="3" fill="'+ART.green+'"/><path d="M3 21H31" stroke="'+ART.yellowDark+'" stroke-width="3"/></g><path d="M11 79Q18 72 25 79" fill="none" stroke="'+ART.purpleDark+'" stroke-width="3" stroke-linecap="round"/>';
  if (prop === 'ambitious') return '<g transform="translate(62 55)"><path d="M0 30H10V20H20V10H30V0H37V37H0Z" fill="'+ART.greenDark+'"/><path d="M10 20H20M20 10H30" stroke="#fff" stroke-width="1.5" opacity=".4"/><path d="M31 1V18" stroke="#34454d" stroke-width="2.5"/><path d="M32 2 45 6 32 11Z" fill="'+ART.red+'"/></g>'+artSpark(78, 47, 14, ART.yellow);
  if (prop === 'anxious') return '<g transform="translate(64 14)"><path d="M4 17Q-3 8 8 6Q8-3 18 5Q27-3 28 8Q38 10 30 18Z" fill="#9aaeb8"/><path d="M10 22Q15 27 20 22Q25 17 29 22" fill="none" stroke="'+ART.blue+'" stroke-width="2.5" stroke-linecap="round"/><path d="M8 29 6 35M18 29V37M27 29 30 35" stroke="'+ART.blue+'"/></g><g transform="translate(14 66)" fill="none" stroke="'+ART.purpleDark+'" stroke-width="2"><path d="M2 3Q10-3 9 5Q8 10 2 8Q12 2 18 7Q25 12 14 12"/></g>';
  if (prop === 'assertive') return '<g transform="translate(62 52)"><path d="M2 32 29 4" stroke="'+ART.orangeDark+'" stroke-width="6" stroke-linecap="round"/><path d="M17 4H30V17" fill="none" stroke="'+ART.orangeDark+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><path d="M15 83 24 70" stroke="'+ART.orangeDark+'" stroke-width="8" stroke-linecap="round"/>';
  if (prop === 'caring') return artHeart(79, 70, 34, ART.red)+'<g transform="translate(60 54)"><path d="M2 21Q7 13 18 18L25 27 17 37Q8 36 2 21Z" fill="'+ART.skin1+'"/><path d="M36 21Q31 13 20 18L13 27 21 37Q30 36 36 21Z" fill="'+ART.skin2+'"/><path d="M13 29H25V33H13ZM17 25H21V37H17Z" fill="#fff"/></g>'+artSpark(83, 45, 16, ART.yellow);
  if (prop === 'honest') return '<g transform="translate(63 51)"><circle cx="17" cy="17" r="17" fill="'+ART.teal+'"/><circle cx="17" cy="17" r="12" fill="#c9f5f0"/><path d="M11 17 15 22 24 12" fill="none" stroke="'+ART.tealDark+'" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>'+artSpark(83, 72, 15, ART.yellow);
  if (prop === 'impulsive') return '<path d="M74 43 58 64H69L63 84 84 58H72L80 43Z" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2" stroke-linejoin="round"/><g transform="translate(14 57) rotate(-12)"><rect width="23" height="23" rx="5" fill="#fff" stroke="'+ART.orangeDark+'" stroke-width="2"/><g fill="'+ART.red+'"><circle cx="7" cy="7" r="2"/><circle cx="16" cy="7" r="2"/><circle cx="11" cy="12" r="2"/><circle cx="7" cy="16" r="2"/><circle cx="16" cy="16" r="2"/></g></g>';
  if (prop === 'inventive') return '<g transform="translate(64 44)"><path d="M12 0Q0 0 0 11Q0 18 7 22V28H17V22Q24 18 24 11Q24 0 12 0Z" fill="'+ART.yellow+'" stroke="'+ART.orangeDark+'" stroke-width="2"/><path d="M7 32H17M8 36H16" stroke="#657b87" stroke-width="2.5" stroke-linecap="round"/><path d="M8 11Q10 6 15 7" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>'+artSpark(83, 53, 15, ART.yellow)+'<circle cx="20" cy="72" r="9" fill="none" stroke="'+ART.tealDark+'" stroke-width="4" stroke-dasharray="5 3"/>';
  if (prop === 'lawful') return '<g transform="translate(62 51)"><path d="M16 2V34M8 34H24M3 9H29" stroke="#34454d" stroke-width="2.3" stroke-linecap="round"/><path d="M3 9 0 19H7ZM29 9 25 19H33Z" fill="'+ART.blue+'"/><path d="M34 5H44V31H34" fill="'+ART.blueSoft+'" stroke="'+ART.blueDark+'" stroke-width="2"/></g><circle cx="21" cy="67" r="10" fill="'+ART.green+'"/><path d="M16 67 20 71 27 63" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
  if (prop === 'modest') return '<g transform="translate(64 65)"><path d="M10 28V8" stroke="'+ART.greenDark+'" stroke-width="3"/><g fill="'+ART.pink+'"><ellipse cx="2" cy="9" rx="6" ry="8" transform="rotate(-28 2 9)"/><ellipse cx="18" cy="9" rx="6" ry="8" transform="rotate(28 18 9)"/><ellipse cx="4" cy="0" rx="6" ry="8" transform="rotate(-5 4 0)"/><ellipse cx="16" cy="0" rx="6" ry="8" transform="rotate(5 16 0)"/></g><circle cx="10" cy="8" r="5" fill="'+ART.yellow+'"/></g>'+artSpark(16, 62, 14, ART.yellow);
  if (prop === 'openminded') return '<g transform="translate(60 18)">'+artHeart(8, 14, 20, ART.pink)+artHeart(28, 9, 20, ART.yellow)+artHeart(21, 29, 20, ART.blue)+'<g fill="'+ART.purpleDark+'"><ellipse cx="2" cy="25" rx="5" ry="3" transform="rotate(-30 2 25)"/><ellipse cx="14" cy="25" rx="5" ry="3" transform="rotate(30 14 25)"/></g></g><g transform="translate(66 62)"><path d="M0 2H14V22H0" fill="#fff8e9" stroke="'+ART.purpleDark+'" stroke-width="2"/><circle cx="13" cy="12" r="2" fill="'+ART.yellow+'"/></g>';
  if (prop === 'passive') return '<g transform="translate(60 68)"><path d="M0 2Q14-8 31 2V18Q18 24 0 18Z" fill="'+ART.blue+'"/><path d="M2 15Q17 20 29 15" fill="none" stroke="#a8e4ff" stroke-width="2"/></g><g transform="translate(67 15)" fill="'+ART.blueDark+'"><path d="M0 8H19L13 1H23L13 17H3L9 8Z"/><path d="M24 11H35L31 6H40L32 19H24L28 13Z" opacity=".7"/></g>';
  if (prop === 'respectful') return '<g transform="translate(61 60)">'+artHeart(18, 2, 23, ART.red)+'<path d="M2 24 10 16 16 21 24 13 35 20 28 30 13 33Z" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="1.5"/><path d="M10 16 17 22M18 20 24 13" stroke="'+ART.skin1s+'" stroke-width="1.5"/></g>'+artSpark(78, 44, 16, ART.yellow);
  if (prop === 'shallow') return '<g transform="translate(60 65)"><ellipse cx="18" cy="13" rx="18" ry="8" fill="'+ART.blue+'"/><ellipse cx="18" cy="10" rx="18" ry="8" fill="#8be3ff"/><path d="M7 10Q13 5 19 9T30 8" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M18 18V31M13 26 18 32 23 26" fill="none" stroke="'+ART.red+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>';
  if (prop === 'straightforward') return '<g transform="translate(59 57)"><path d="M1 26 30 3" stroke="'+ART.orangeDark+'" stroke-width="6" stroke-linecap="round"/><path d="M18 3H31V16" fill="none" stroke="'+ART.orangeDark+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M2 6Q8-1 11 6M30 28Q35 21 38 28" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/></g>';
  if (prop === 'submissive') return '<g transform="translate(63 53)"><path d="M4 30 32 4" stroke="#788e9a" stroke-width="6" stroke-linecap="round"/><path d="M18 4H32V18" fill="none" stroke="#788e9a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M1 27Q7 25 11 31" fill="none" stroke="'+ART.skin1+'" stroke-width="5" stroke-linecap="round"/></g>';
  if (prop === 'tolerant') return '<g transform="translate(60 40)"><path d="M2 18Q18-8 34 18Z" fill="'+ART.teal+'"/><path d="M18 18V36Q18 42 13 42" fill="none" stroke="#34454d" stroke-width="3" stroke-linecap="round"/><path d="M2 18Q18 12 34 18" fill="none" stroke="'+ART.tealDark+'" stroke-width="2.5"/><circle cx="8" cy="25" r="4" fill="'+ART.pink+'"/><circle cx="18" cy="28" r="4" fill="'+ART.yellow+'"/><circle cx="28" cy="24" r="4" fill="'+ART.purple+'"/></g>';
  if (prop === 'talkative') return '<g transform="translate(62 15)"><path d="M0 4Q0 0 4 0H28Q32 0 32 4V16Q32 20 28 20H14L7 26 9 20H4Q0 20 0 16Z" fill="'+ART.yellow+'"/><circle cx="8" cy="10" r="2" fill="'+ART.orangeDark+'"/><circle cx="16" cy="10" r="2" fill="'+ART.orangeDark+'"/><circle cx="24" cy="10" r="2" fill="'+ART.orangeDark+'"/></g><g transform="translate(62 46)"><path d="M0 4Q0 0 4 0H26Q30 0 30 4V14Q30 18 26 18H16L9 24 11 18H4Q0 18 0 14Z" fill="'+ART.blue+'"/><path d="M6 8H24M6 12H19" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g><g transform="translate(15 30)"><path d="M13 0Q0 5 0 17Q8 14 13 0Z" fill="'+ART.pink+'"/><path d="M13 0Q16 8 23 9Q20 2 13 0Z" fill="'+ART.red+'"/></g>';
  if (prop === 'humorous') return '<g transform="translate(63 48)"><circle cx="16" cy="17" r="17" fill="'+ART.yellow+'"/><path d="M8 13Q11 9 14 13M18 13Q21 9 24 13" fill="none" stroke="#34454d" stroke-width="2.2" stroke-linecap="round"/><path d="M7 19Q16 34 25 19Z" fill="#6c3a35"/><path d="M10 20Q16 23 22 20" fill="none" stroke="#fff" stroke-width="2.5"/><path d="M30 4Q38 9 32 15M-1 4Q-7 10 0 16" fill="none" stroke="'+ART.blue+'" stroke-width="3" stroke-linecap="round"/></g>';
  if (prop === 'flexible') return '<g transform="translate(61 48)"><path d="M29 4Q40 13 28 19Q11 25 11 38" fill="none" stroke="'+ART.greenDark+'" stroke-width="7" stroke-linecap="round"/><path d="M3 5Q7 1 13 3" fill="none" stroke="'+ART.greenDark+'" stroke-width="4" stroke-linecap="round"/><path d="M26 31 11 40 9 24" fill="none" stroke="'+ART.green+'"/><path d="M1 32H23M1 32 7 26M1 32 7 38" fill="none" stroke="'+ART.blueDark+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>';
  if (prop === 'controlled') return '<g transform="translate(62 57)"><circle cx="15" cy="15" r="15" fill="#34454d"/><path d="M6 22A11 11 0 1 1 24 22" fill="none" stroke="#dce6ec" stroke-width="3" stroke-linecap="round"/><path d="M15 15 21 8" stroke="'+ART.blue+'" stroke-width="3" stroke-linecap="round"/><circle cx="15" cy="15" r="3" fill="'+ART.blue+'"/><path d="M15 1V4M3 7 5 9M27 7 25 9M0 15H3M27 15H30" stroke="#34454d" stroke-width="2" stroke-linecap="round"/></g><path d="M14 81Q20 74 28 81" fill="none" stroke="'+ART.blueDark+'" stroke-width="3" stroke-linecap="round"/>';
  if (prop === 'generous') return '<g transform="translate(60 57)"><rect x="1" y="11" width="32" height="25" rx="4" fill="'+ART.purple+'"/><rect x="-2" y="7" width="38" height="9" rx="3" fill="'+ART.purpleDark+'"/><path d="M17 7V36" stroke="'+ART.yellow+'"/><path d="M17 8Q5-4 4 3Q4 8 17 8Q29-4 30 3Q30 8 17 8Z" fill="'+ART.yellow+'"/></g>'+artSpark(82, 48, 16, ART.yellow);
  if (prop === 'humble') return '<g transform="translate(65 63)"><path d="M10 29V9" stroke="'+ART.greenDark+'" stroke-width="3"/><path d="M10 18Q1 19 0 10Q8 9 10 18ZM10 14Q18 15 20 6Q12 6 10 14Z" fill="'+ART.green+'"/><circle cx="10" cy="6" r="6" fill="'+ART.pink+'"/><circle cx="10" cy="6" r="2.5" fill="'+ART.yellow+'"/></g>'+artHeart(17, 44, 17, ART.red);
  if (prop === 'organised') return '<g transform="translate(63 51)"><rect width="28" height="37" rx="5" fill="#fff8e9" stroke="'+ART.blueDark+'" stroke-width="2"/><rect x="8" y="-3" width="12" height="8" rx="3" fill="'+ART.blue+'"/><g fill="'+ART.green+'"><circle cx="7" cy="12" r="2.5"/><circle cx="7" cy="20" r="2.5"/><circle cx="7" cy="28" r="2.5"/></g><path d="M12 12H22M12 20H22M12 28H19" stroke="#8fa3ad" stroke-width="2" stroke-linecap="round"/><path d="M4 12 6 14 9 10M4 20 6 22 9 18M4 28 6 30 9 26" fill="none" stroke="'+ART.green+'"/></g>';
  if (prop === 'amusing') return '<g transform="translate(59 52)"><path d="M2 33 13 0 30 18Z" fill="'+ART.yellow+'" stroke="'+ART.orangeDark+'" stroke-width="2" stroke-linejoin="round"/><path d="M13 0 9 15 17 13Z" fill="'+ART.red+'"/><path d="M5 28Q11 19 17 24T26 20" fill="none" stroke="'+ART.purpleDark+'" stroke-width="3" stroke-linecap="round"/></g>'+artSpark(82, 44, 21, ART.pink)+artSpark(60, 42, 14, ART.blue)+'<circle cx="84" cy="67" r="4" fill="'+ART.green+'"/><circle cx="67" cy="69" r="3" fill="'+ART.orange+'"/>';
  if (prop === 'polite') return artHeart(79, 61, 21, ART.red)+'<g transform="translate(63 57)"><g fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="1.4"><path d="M0 21Q7 13 16 16L24 27 11 34 2 29Z"/><path d="M32 21Q25 13 16 16L8 27 21 34 30 29Z"/></g></g><g transform="translate(14 65)"><path d="M10 29V8" stroke="'+ART.greenDark+'" stroke-width="3"/><circle cx="10" cy="6" r="6" fill="'+ART.pink+'"/><ellipse cx="3" cy="11" rx="6" ry="4" fill="'+ART.pink+'" transform="rotate(-25 3 11)"/><ellipse cx="17" cy="11" rx="6" ry="4" fill="'+ART.pink+'" transform="rotate(25 17 11)"/><circle cx="10" cy="6" r="2.5" fill="'+ART.yellow+'"/></g>';
  /* ART_PROPS_CONTINUE */
  return '';
}
function miniBust(x, y, scale, opts) {
  const o = opts || {};
  const skin = o.skin || ART.skin1;
  const hair = o.hair || ART.hairBrown;
  const shirt = o.shirt || ART.green;
  const baby = o.baby ? '<path d="M-5-11Q0-19 5-11" fill="none" stroke="'+hair+'" stroke-width="4" stroke-linecap="round"/>' : '';
  const hairCap = o.bald ? '' : '<path d="M-10-10Q-11-22 0-22Q11-22 10-10Q6-15 0-14Q-5-15-10-10Z" fill="'+hair+'"/>';
  const longHair = o.long ? '<path d="M-11-11Q-12 1-15 8L-8 7-7-10ZM11-11Q12 1 15 8L8 7 7-10Z" fill="'+hair+'"/>' : '';
  const glasses = o.glasses ? '<g fill="none" stroke="#34454d" stroke-width="1.5"><circle cx="-4" cy="-8" r="4"/><circle cx="4" cy="-8" r="4"/><path d="M0-8H-.5"/></g>' : '<circle cx="-4" cy="-8" r="1.4" fill="#34454d"/><circle cx="4" cy="-8" r="1.4" fill="#34454d"/>';
  const detail = o.dress ? '<path d="M-16 25Q-12 8 0 8Q12 8 16 25Z" fill="'+shirt+'"/>' : '<path d="M-16 25Q-13 10 0 9Q13 10 16 25Z" fill="'+shirt+'"/><path d="M-4 10 0 16 4 10" fill="none" stroke="#fff" stroke-width="2" opacity=".65"/>';
  return '<g transform="translate('+x+' '+y+') scale('+scale+')">' + longHair + detail +
    '<path d="M-8 10Q0 15 8 10L8 18Q0 21-8 18Z" fill="'+shirt+'"/>' +
    '<circle cx="0" cy="-8" r="11" fill="'+skin+'"/>' + hairCap + baby + glasses +
    '<path d="M-3 0Q0 3 3 0" fill="none" stroke="#34454d" stroke-width="1.7" stroke-linecap="round"/>' +
    (o.cap ? '<path d="M-12-17Q0-28 12-17L17-15H-12Z" fill="'+(o.capColor || ART.blue)+'"/>' : '') + '</g>';
}
const CONCEPT_ART = {};
CONCEPT_ART.wellpaid = function () {
  return artFrame(ART.greenSoft, '#aee981', '<ellipse cx="48" cy="85" rx="31" ry="5" fill="#263b45" opacity=".12"/><g transform="translate(11 59)"><rect width="48" height="25" rx="7" fill="#a95f31"/><path d="M3 5Q24-2 45 5" fill="none" stroke="#6f3e24" stroke-width="4"/><rect x="31" y="9" width="12" height="8" rx="3" fill="'+ART.yellow+'"/></g><g fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2"><ellipse cx="67" cy="39" rx="16" ry="6"/><path d="M51 39V48Q67 55 83 48V39"/><path d="M51 48V57Q67 64 83 57V48"/><ellipse cx="67" cy="57" rx="16" ry="6" fill="#ffd94a"/></g><path d="M48 59V22M39 22H57M41 31Q55 23 57 31Q57 37 48 37M41 44Q55 52 57 44Q57 38 48 38" fill="none" stroke="'+ART.yellowDark+'" stroke-width="3.5" stroke-linecap="round"/><path d="M64 28 70 34 82 19" fill="none" stroke="'+ART.greenDark+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>');
};
CONCEPT_ART.badlypaid = function () {
  return artFrame(ART.redSoft, '#ffadb6', '<ellipse cx="48" cy="84" rx="30" ry="5" fill="#263b45" opacity=".12"/><g transform="translate(17 50)"><path d="M0 9Q0 0 9 0H45Q55 0 55 9V29Q55 36 47 36H8Q0 36 0 28Z" fill="#8d624e"/><rect x="30" y="10" width="19" height="13" rx="4" fill="#6f4a3b"/><path d="M2 10Q27 3 53 10" fill="none" stroke="#56382d" stroke-width="3"/><path d="M8 24H21" stroke="#c89c84" stroke-width="3" stroke-linecap="round"/></g><circle cx="70" cy="36" r="11" fill="#d9c8a7" stroke="#ad9a7b" stroke-width="2"/><path d="M70 29V43M66 33Q70 28 74 32Q74 35 70 36Q66 37 66 40Q70 44 74 40" fill="none" stroke="#988568" stroke-width="2" stroke-linecap="round"/><path d="M69 14V27M61 20 69 12 77 20" fill="none" stroke="'+ART.red+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18 69Q25 74 32 69" fill="none" stroke="'+ART.redDark+'" stroke-width="3" stroke-linecap="round"/>');
};
CONCEPT_ART.qualified = function () {
  return artFrame(ART.blueSoft, '#9fdcff', '<g transform="translate(20 12) rotate(-4 28 35)"><rect width="56" height="62" rx="7" fill="#fff8e9" stroke="'+ART.blueDark+'" stroke-width="3"/><rect x="7" y="8" width="42" height="35" rx="3" fill="'+ART.blueSoft+'"/><circle cx="28" cy="22" r="8" fill="'+ART.blue+'"/><path d="M14 39Q16 28 28 28Q40 28 42 39Z" fill="'+ART.blueDark+'"/><path d="M9 51H36M9 56H29" stroke="#9bb0bb" stroke-width="3" stroke-linecap="round"/><circle cx="45" cy="54" r="10" fill="'+ART.green+'"/><path d="M40 54 44 58 51 49" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>'+artSpark(83, 18, 19, ART.yellow));
};
CONCEPT_ART.highdemand = function () {
  return artFrame(ART.orangeSoft, '#ffd08c', '<g transform="translate(10 31) rotate(-8 35 18)"><path d="M0 10Q0 4 6 4H27L39 0V39L27 32H6Q0 32 0 25Z" fill="'+ART.orange+'" stroke="'+ART.orangeDark+'" stroke-width="2"/><path d="M12 38 9 51H17L22 38Z" fill="'+ART.orangeDark+'"/><path d="M45 8Q41 18 45 29M53 3Q48 18 53 34M61 0Q54 18 61 38" fill="none" stroke="'+ART.orangeDark+'" stroke-width="4" stroke-linecap="round"/></g>'+artSpark(35, 15, 22, ART.yellow)+artSpark(65, 15, 18, ART.yellow)+artSpark(80, 24, 14, ART.yellow)+'<path d="M61 81V61M53 68 61 60 69 68" fill="none" stroke="'+ART.greenDark+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>');
};
CONCEPT_ART.jobsecurity = function () {
  return artFrame(ART.greenSoft, '#aee981', '<g transform="translate(20 10)"><path d="M28 0Q40 8 56 10V34Q54 56 28 70Q2 56 0 34V10Q16 8 28 0Z" fill="'+ART.green+'" stroke="'+ART.greenDark+'" stroke-width="3"/><path d="M28 11Q37 17 47 18V34Q45 47 28 57Q11 47 9 34V18Q19 17 28 11Z" fill="#eaffdb"/><rect x="18" y="30" width="20" height="17" rx="4" fill="'+ART.navy+'"/><path d="M22 30V26Q22 18 28 18Q34 18 34 26V30" fill="none" stroke="'+ART.navy+'" stroke-width="4"/><circle cx="28" cy="38" r="2.5" fill="'+ART.yellow+'"/></g>'+artSpark(80, 26, 17, ART.yellow));
};
CONCEPT_ART.require = function () {
  return artFrame(ART.yellowSoft, '#ffe27a', '<g transform="translate(22 10) rotate(-3 25 37)"><rect width="50" height="68" rx="7" fill="#fff8e9" stroke="'+ART.orangeDark+'" stroke-width="3"/><rect x="14" y="-5" width="22" height="12" rx="4" fill="'+ART.orange+'"/><g stroke="'+ART.orangeDark+'" stroke-width="3" stroke-linecap="round"><path d="M10 23H21M10 36H21M10 49H21"/><path d="M31 23H39M31 36H39M31 49H37"/></g><path d="M13 21 16 24 21 18M13 34 16 37 21 31M13 47 16 50 21 44" fill="none" stroke="'+ART.green+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g><circle cx="77" cy="25" r="14" fill="'+ART.red+'"/><path d="M77 16V27M77 32V34" stroke="#fff" stroke-width="4" stroke-linecap="round"/>');
};
CONCEPT_ART.benefit = function () {
  return artFrame(ART.pinkSoft, '#ffbdd5', '<g transform="translate(17 27)"><rect x="3" y="21" width="56" height="39" rx="7" fill="'+ART.pinkDark+'"/><rect x="0" y="14" width="62" height="15" rx="5" fill="'+ART.pink+'"/><rect x="26" y="14" width="10" height="46" fill="'+ART.yellow+'"/><path d="M31 15Q10-7 9 6Q9 15 31 15Q52-7 53 6Q53 15 31 15Z" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2"/><circle cx="31" cy="42" r="7" fill="#fff" opacity=".4"/></g>'+artSpark(82, 20, 20, ART.yellow)+artSpark(14, 78, 15, ART.pink));
};
CONCEPT_ART.skill = function () {
  return artFrame(ART.tealSoft, '#9ce8e2', '<g transform="translate(11 25)"><circle cx="33" cy="33" r="26" fill="#fff" stroke="'+ART.blueDark+'" stroke-width="4"/><circle cx="33" cy="33" r="18" fill="'+ART.blue+'"/><circle cx="33" cy="33" r="11" fill="#fff"/><circle cx="33" cy="33" r="6" fill="'+ART.red+'"/><path d="M50 19 61 19 61 8Q54 7 50 11Z" fill="'+ART.navy+'"/></g><path d="M70 55 77 63 88 49" fill="none" stroke="'+ART.greenDark+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'+artSpark(80, 21, 20, ART.yellow));
};
CONCEPT_ART.experience = function () {
  return artFrame(ART.purpleSoft, '#dcb6ff', '<g transform="translate(13 62)"><rect x="0" y="0" width="66" height="15" rx="5" fill="'+ART.purpleDark+'"/><path d="M9 0V-17H24V0M32 0V-32H48V0M55 0V-48H75V0" fill="none" stroke="'+ART.purple+'" stroke-width="8" stroke-linejoin="round"/></g><g transform="translate(58 18) rotate(9 14 19)"><rect width="28" height="38" rx="7" fill="#fff" stroke="'+ART.blueDark+'" stroke-width="2"/><path d="M3 7H25M3 32H25" stroke="'+ART.blueDark+'" stroke-width="3"/><path d="M6 9Q14 5 20 11L14 25Z" fill="'+ART.yellow+'"/><path d="M20 31Q14 35 8 29L14 15Z" fill="'+ART.yellow+'"/></g>'+artSpark(79, 69, 17, ART.yellow));
};
CONCEPT_ART.highlyskilled = function () {
  return artFrame(ART.yellowSoft, '#ffe27a', artSpark(17, 24, 20, ART.yellow)+artSpark(81, 20, 18, ART.yellow)+'<g transform="translate(23 23)"><path d="M3 5H19V18Q19 29 11 33Q3 29 3 18Z" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2.5"/><path d="M3 8Q-8 6-6 17Q-4 23 3 19M19 8Q30 6 28 17Q26 23 19 19" fill="none" stroke="'+ART.yellowDark+'" stroke-width="4" stroke-linecap="round"/><circle cx="11" cy="23" r="12" fill="'+ART.orange+'" stroke="'+ART.yellowDark+'" stroke-width="3"/><path d="M11 17 13 21 17 22 14 25 15 29 11 27 7 29 8 25 5 22 9 21Z" fill="#fff"/><path d="M6 34 3 49 11 44 19 49 16 34" fill="'+ART.red+'" stroke="'+ART.redDark+'" stroke-width="2" stroke-linejoin="round"/></g>');
};
CONCEPT_ART.cv = function () {
  return artFrame(ART.blueSoft, '#9fdcff', '<g transform="translate(23 9) rotate(-3 25 39)"><rect width="50" height="76" rx="7" fill="#fff8e9" stroke="'+ART.blueDark+'" stroke-width="3"/><rect x="10" y="10" width="20" height="23" rx="6" fill="'+ART.blueSoft+'"/><circle cx="20" cy="18" r="5" fill="'+ART.blue+'"/><path d="M13 29Q14 23 20 23Q26 23 27 29Z" fill="'+ART.blueDark+'"/><path d="M9 40H36M9 47H40M9 54H35M9 61H29" stroke="#8fa6b3" stroke-width="3" stroke-linecap="round"/><path d="M34 24H43M34 31H40" stroke="'+ART.green+'" stroke-width="3" stroke-linecap="round"/></g><g transform="translate(65 57)"><rect width="23" height="23" rx="6" fill="'+ART.green+'"/><path d="M6 12 10 16 17 7" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>');
};
CONCEPT_ART.salary = function () {
  return artFrame(ART.greenSoft, '#aee981', '<g transform="translate(12 16) rotate(-4 28 32)"><rect width="48" height="61" rx="6" fill="#fff8e9" stroke="'+ART.greenDark+'" stroke-width="3"/><path d="M8 11H34M8 19H39" stroke="#94a8b2" stroke-width="3" stroke-linecap="round"/><text x="8" y="47" font-family="Arial,sans-serif" font-size="24" font-weight="900" fill="'+ART.greenDark+'">₽</text></g><g transform="translate(49 52)"><rect width="36" height="27" rx="7" fill="'+ART.orange+'"/><path d="M38 10H45V18H38" fill="'+ART.yellow+'" stroke="'+ART.orangeDark+'" stroke-width="2"/><circle cx="8" cy="14" r="6" fill="'+ART.yellow+'"/></g><g fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2"><ellipse cx="72" cy="25" rx="13" ry="5"/><path d="M59 25V32Q72 38 85 32V25"/><ellipse cx="72" cy="32" rx="13" ry="5"/></g>');
};
CONCEPT_ART.earn = function () {
  return artFrame(ART.yellowSoft, '#ffe27a', '<g transform="translate(13 63)"><path d="M0 5Q12-2 23 3L48 14Q55 17 52 23Q49 28 41 25L23 18 12 23Z" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="2.5"/><path d="M12 7Q20 5 26 11M35 18 44 22" fill="none" stroke="'+ART.skin1s+'" stroke-width="2"/></g><g transform="translate(55 17)"><circle cx="16" cy="16" r="15" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2.5"/><path d="M16 8V24M11 13Q16 6 21 12Q21 16 16 17Q11 18 11 22Q16 27 21 21" fill="none" stroke="'+ART.yellowDark+'" stroke-width="3" stroke-linecap="round"/></g>'+artSpark(21, 27, 20, ART.yellow)+artSpark(80, 59, 15, ART.orange));
};
CONCEPT_ART.prefer = function () {
  return artFrame(ART.purpleSoft, '#dcb6ff', '<g transform="translate(9 25) rotate(-7 19 24)"><rect width="38" height="48" rx="8" fill="#fff8e9" stroke="'+ART.purpleDark+'" stroke-width="2.5"/><rect x="6" y="7" width="26" height="23" rx="5" fill="'+ART.purpleSoft+'"/><path d="M11 17H27M11 23H22" stroke="'+ART.purpleDark+'" stroke-width="2.5" stroke-linecap="round"/></g><g transform="translate(47 19) rotate(6 19 26)"><rect width="39" height="52" rx="8" fill="#fff8e9" stroke="'+ART.blueDark+'" stroke-width="2.5"/><rect x="6" y="7" width="27" height="26" rx="5" fill="'+ART.blueSoft+'"/>'+artHeart(19.5, 20, 22, ART.red)+'<path d="M9 40H30" stroke="'+ART.blueDark+'" stroke-width="3" stroke-linecap="round"/><circle cx="31" cy="44" r="9" fill="'+ART.green+'" stroke="#fff" stroke-width="2"/><path d="M27 44 30 47 35 41" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></g>');
};
CONCEPT_ART.workas = function () {
  return artFrame(ART.orangeSoft, '#ffd08c', miniBust(30, 43, 1.45, { shirt: ART.blue, hair: ART.hairDark }) + '<g transform="translate(49 24) rotate(5 19 27)"><rect width="36" height="53" rx="7" fill="#fff8e9" stroke="'+ART.orangeDark+'" stroke-width="2.5"/><rect x="8" y="7" width="20" height="9" rx="3" fill="'+ART.orange+'"/><rect x="9" y="23" width="18" height="19" rx="5" fill="'+ART.orangeSoft+'"/><circle cx="18" cy="30" r="4" fill="'+ART.orange+'"/><path d="M12 39Q18 34 24 39" fill="none" stroke="'+ART.orangeDark+'" stroke-width="3"/><path d="M9 48H27" stroke="'+ART.orangeDark+'" stroke-width="2.5" stroke-linecap="round"/></g>'+artSpark(82, 19, 17, ART.yellow));
};
CONCEPT_ART.workfor = function () {
  return artFrame(ART.greenSoft, '#aee981', '<g transform="translate(39 11)"><rect x="5" y="12" width="38" height="54" rx="4" fill="'+ART.blueDark+'"/><rect x="0" y="6" width="48" height="12" rx="3" fill="'+ART.blue+'"/><g fill="#d8f3ff"><rect x="10" y="25" width="8" height="8" rx="2"/><rect x="22" y="25" width="8" height="8" rx="2"/><rect x="34" y="25" width="8" height="8" rx="2"/><rect x="10" y="38" width="8" height="8" rx="2"/><rect x="22" y="38" width="8" height="8" rx="2"/><rect x="34" y="38" width="8" height="8" rx="2"/></g><rect x="19" y="51" width="10" height="15" rx="2" fill="'+ART.navy+'"/><path d="M18 20H30" stroke="'+ART.yellow+'" stroke-width="4"/></g>'+miniBust(22, 53, .95, { shirt: ART.orange, hair: ART.hairBrown })+'<path d="M31 63H47M41 57 47 63 41 69" fill="none" stroke="'+ART.greenDark+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>');
};
CONCEPT_ART.immediatefamily = function () {
  return artFrame(ART.greenSoft, '#aee981', '<path d="M12 43 48 13 84 43" fill="none" stroke="'+ART.orangeDark+'" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 42V78H76V42" fill="#fff8e9" opacity=".8"/>'+miniBust(34, 47, 1.05, { shirt: ART.blue, hair: ART.hairDark }) + miniBust(63, 47, 1.05, { long: true, shirt: ART.pinkDark, hair: ART.hairRed }) + miniBust(48, 68, .67, { shirt: ART.yellowDark, hair: ART.hairBrown, baby: true }) + artHeart(48, 24, 20, ART.red));
};
CONCEPT_ART.extendedfamily = function () {
  return artFrame(ART.orangeSoft, '#ffd08c', '<path d="M48 31V44M25 44H71M25 44V55M48 44V55M71 44V55M17 63Q35 60 48 45M79 63Q61 60 48 45M48 63V59" fill="none" stroke="'+ART.orangeDark+'" stroke-width="3" stroke-linecap="round"/>' + miniBust(48, 23, .78, { bald: true, shirt: ART.purple, hair: ART.hairGray }) + miniBust(23, 61, .68, { shirt: ART.blue, hair: ART.hairDark }) + miniBust(47, 68, .62, { long: true, shirt: ART.pinkDark, hair: ART.hairBrown }) + miniBust(72, 61, .68, { shirt: ART.green, hair: ART.hairGold }) + miniBust(16, 43, .54, { shirt: ART.orange, hair: ART.hairBlack }) + miniBust(80, 43, .54, { long: true, shirt: ART.purple, hair: ART.hairRed }) + artHeart(48, 48, 15, ART.red));
};
CONCEPT_ART.singleparentfamily = function () {
  return artFrame(ART.pinkSoft, '#ffbdd5', '<circle cx="48" cy="46" r="35" fill="none" stroke="'+ART.pinkDark+'" stroke-width="3" stroke-dasharray="5 5" opacity=".65"/>' + miniBust(37, 43, 1.35, { long: true, shirt: ART.purpleDark, hair: ART.hairBrown }) + miniBust(64, 61, .78, { dress: true, shirt: ART.pinkDark, hair: ART.hairGold }) + '<path d="M51 64Q55 69 60 66" fill="none" stroke="'+ART.skin1s+'" stroke-width="5" stroke-linecap="round"/>' + artHeart(20, 23, 22, ART.red) + artSpark(79, 23, 18, ART.yellow));
};
CONCEPT_ART.relative = function () {
  return artFrame(ART.blueSoft, '#9fdcff', '<path d="M29 63Q35 42 48 30Q61 42 67 63M48 30V46M33 48H63" fill="none" stroke="'+ART.blueDark+'" stroke-width="3.5" stroke-linecap="round"/>' + miniBust(30, 64, 1, { shirt: ART.green, hair: ART.hairBrown }) + miniBust(66, 64, 1, { long: true, shirt: ART.pinkDark, hair: ART.hairDark }) + '<circle cx="48" cy="29" r="11" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2.5"/><path d="M48 21V37M42 26Q48 21 54 26Q54 30 48 30Q42 30 42 34Q48 39 54 34" fill="none" stroke="'+ART.yellowDark+'" stroke-width="2" stroke-linecap="round"/>' + artHeart(48, 47, 16, ART.red));
};
CONCEPT_ART.distant = function () {
  return artFrame(ART.tealSoft, '#9ce8e2', '<path d="M27 40Q45 17 68 31" fill="none" stroke="'+ART.tealDark+'" stroke-width="3" stroke-dasharray="3 6" stroke-linecap="round"/><path d="M65 27 77 32 67 39 67 34 60 36Z" fill="#fff" stroke="'+ART.tealDark+'" stroke-width="1.8" stroke-linejoin="round"/>' + miniBust(20, 63, .86, { shirt: ART.blue, hair: ART.hairDark }) + miniBust(78, 70, .66, { long: true, shirt: ART.orange, hair: ART.hairGold }) + '<path d="M11 79Q20 66 30 76M65 82Q77 68 87 79" fill="none" stroke="'+ART.tealDark+'" stroke-width="2.5" opacity=".6"/>');
};
CONCEPT_ART.closeperson = function () {
  return artFrame(ART.pinkSoft, '#ffbdd5', miniBust(38, 47, 1.25, { shirt: ART.blue, hair: ART.hairDark }) + miniBust(59, 48, 1.22, { long: true, shirt: ART.pinkDark, hair: ART.hairRed }) + '<path d="M23 66Q36 74 47 65M73 66Q62 74 50 65" fill="none" stroke="'+ART.blue+'" stroke-width="8" stroke-linecap="round"/><path d="M25 62Q36 70 46 62M71 62Q61 70 51 62" fill="none" stroke="'+ART.pinkDark+'" stroke-width="8" stroke-linecap="round"/>' + artHeart(48, 36, 27, ART.red) + artSpark(18, 22, 18, ART.yellow));
};
CONCEPT_ART.daughter = function () {
  return artFrame(ART.pinkSoft, '#ffbdd5', miniBust(34, 42, 1.28, { long: true, shirt: ART.purple, hair: ART.hairBrown }) + miniBust(64, 56, .96, { dress: true, shirt: ART.pinkDark, hair: ART.hairGold, baby: true }) + '<path d="M46 59Q56 73 68 70" fill="none" stroke="'+ART.pinkDark+'" stroke-width="5" stroke-linecap="round"/><g transform="translate(66 24)"><path d="M0 8Q8-2 16 8 8 14 0 8ZM16 8Q8-2 0 8 8 14 16 8Z" fill="'+ART.purple+'"/><circle cx="8" cy="8" r="4" fill="'+ART.yellow+'"/></g>' + artHeart(19, 25, 22, ART.red));
};
CONCEPT_ART.sibling = function () {
  return artFrame(ART.yellowSoft, '#ffe27a', miniBust(35, 46, 1.17, { shirt: ART.blue, hair: ART.hairBrown }) + miniBust(63, 51, 1.05, { long: true, dress: true, shirt: ART.pinkDark, hair: ART.hairGold }) + '<path d="M46 66Q49 72 54 68" fill="none" stroke="'+ART.skin1s+'" stroke-width="5" stroke-linecap="round"/><g transform="translate(48 22)"><circle cx="0" cy="0" r="11" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2"/><path d="M-4-4Q-1-8 3-6M-6 2Q-3-2 0 1M3-1Q6-4 8-1" fill="none" stroke="'+ART.orangeDark+'" stroke-width="2" stroke-linecap="round"/></g>'+artSpark(19, 29, 16, ART.orange)+artSpark(81, 28, 16, ART.blue));
};
CONCEPT_ART.stepfamily = function () {
  return artFrame(ART.purpleSoft, '#dcb6ff', '<g transform="translate(9 19)"><path d="M0 21 19 4 38 21" fill="none" stroke="'+ART.orangeDark+'" stroke-width="5" stroke-linecap="round"/><rect x="5" y="20" width="28" height="24" rx="2" fill="#fff8e9" stroke="'+ART.orangeDark+'" stroke-width="2"/><rect x="11" y="25" width="6" height="6" rx="1" fill="'+ART.blue+'"/><rect x="22" y="30" width="7" height="14" rx="2" fill="'+ART.orange+'"/></g><g transform="translate(48 19)"><path d="M0 21 19 4 38 21" fill="none" stroke="'+ART.purpleDark+'" stroke-width="5" stroke-linecap="round"/><rect x="5" y="20" width="28" height="24" rx="2" fill="#fff8e9" stroke="'+ART.purpleDark+'" stroke-width="2"/><rect x="21" y="25" width="6" height="6" rx="1" fill="'+ART.green+'"/><rect x="9" y="30" width="7" height="14" rx="2" fill="'+ART.purple+'"/></g><path d="M15 48Q29 72 48 70Q67 72 81 48" fill="none" stroke="'+ART.purpleDark+'" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/>'+miniBust(48, 66, .75, { shirt: ART.pinkDark, hair: ART.hairBrown, baby: true })+artHeart(48, 37, 20, ART.red));
};
CONCEPT_ART.inlaw = function () {
  return artFrame(ART.orangeSoft, '#ffd08c', '<g transform="translate(10 26)"><path d="M0 20 19 4 38 20" fill="none" stroke="'+ART.orangeDark+'" stroke-width="5" stroke-linecap="round"/><rect x="6" y="20" width="26" height="21" rx="3" fill="#fff8e9" stroke="'+ART.orangeDark+'" stroke-width="2"/></g><g transform="translate(48 26)"><path d="M0 20 19 4 38 20" fill="none" stroke="'+ART.blueDark+'" stroke-width="5" stroke-linecap="round"/><rect x="6" y="20" width="26" height="21" rx="3" fill="#fff8e9" stroke="'+ART.blueDark+'" stroke-width="2"/></g>' + miniBust(29, 68, .68, { long: true, shirt: ART.orange, hair: ART.hairDark }) + miniBust(67, 68, .68, { shirt: ART.blue, hair: ART.hairBrown }) + '<circle cx="41" cy="56" r="9" fill="none" stroke="'+ART.yellowDark+'" stroke-width="4"/><circle cx="54" cy="56" r="9" fill="none" stroke="'+ART.yellowDark+'" stroke-width="4"/>' + artHeart(48, 23, 22, ART.red));
};
CONCEPT_ART.aunt = function () {
  return artFrame(ART.pinkSoft, '#ffbdd5', miniBust(37, 43, 1.32, { long: true, shirt: ART.purpleDark, hair: ART.hairRed }) + miniBust(67, 63, .78, { dress: true, shirt: ART.pinkDark, hair: ART.hairGold }) + '<g transform="translate(12 58)"><rect width="27" height="25" rx="5" fill="'+ART.yellow+'"/><path d="M13 0V25" stroke="'+ART.orangeDark+'" stroke-width="3"/><path d="M13 2Q4-7 4 1Q4 6 13 3Q22-7 22 1Q22 6 13 3Z" fill="'+ART.red+'"/></g>'+artHeart(74, 26, 21, ART.red)+artSpark(20, 28, 17, ART.yellow));
};
CONCEPT_ART.uncle = function () {
  return artFrame(ART.blueSoft, '#9fdcff', miniBust(35, 43, 1.32, { shirt: ART.green, hair: ART.hairDark, cap: true, capColor: ART.navy }) + miniBust(67, 63, .8, { shirt: ART.orange, hair: ART.hairBrown }) + '<circle cx="77" cy="70" r="12" fill="#fff" stroke="'+ART.orangeDark+'" stroke-width="2.5"/><path d="M68 66 86 73M72 60Q77 70 82 60M77 58V82" fill="none" stroke="'+ART.orangeDark+'" stroke-width="2.5"/><path d="M15 34Q10 43 13 55M10 39H18" stroke="'+ART.blueDark+'" stroke-width="3" stroke-linecap="round"/>'+artSpark(18, 25, 18, ART.yellow));
};
CONCEPT_ART.cousin = function () {
  return artFrame(ART.yellowSoft, '#ffe27a', '<path d="M48 27V43M25 47Q36 44 48 43Q60 44 71 47M25 47V53M71 47V53" fill="none" stroke="'+ART.orangeDark+'" stroke-width="3" stroke-linecap="round"/>' + miniBust(25, 66, 1.02, { shirt: ART.blue, hair: ART.hairBrown }) + miniBust(71, 66, 1.02, { long: true, shirt: ART.pinkDark, hair: ART.hairRed }) + '<circle cx="48" cy="24" r="10" fill="'+ART.orange+'" stroke="'+ART.orangeDark+'" stroke-width="2"/><path d="M44 24H52M48 20V28" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>' + artSpark(48, 53, 17, ART.yellow));
};
CONCEPT_ART.niece = function () {
  return artFrame(ART.pinkSoft, '#ffbdd5', miniBust(34, 43, 1.28, { long: true, shirt: ART.teal, hair: ART.hairBrown }) + miniBust(66, 58, .9, { dress: true, shirt: ART.pinkDark, hair: ART.hairGold, baby: true }) + '<path d="M45 65Q54 72 63 67" fill="none" stroke="'+ART.pinkDark+'" stroke-width="5" stroke-linecap="round"/><g transform="translate(71 34)"><path d="M10 28V8" stroke="'+ART.greenDark+'" stroke-width="3"/><g fill="'+ART.pink+'"><ellipse cx="3" cy="10" rx="5" ry="7" transform="rotate(-25 3 10)"/><ellipse cx="17" cy="10" rx="5" ry="7" transform="rotate(25 17 10)"/><ellipse cx="10" cy="2" rx="5" ry="7"/></g><circle cx="10" cy="9" r="4" fill="'+ART.yellow+'"/></g><path d="M17 27Q23 16 29 23Q24 32 17 27Z" fill="'+ART.teal+'"/>');
};
CONCEPT_ART.nephew = function () {
  return artFrame(ART.blueSoft, '#9fdcff', miniBust(33, 43, 1.28, { shirt: ART.orange, hair: ART.hairDark }) + miniBust(66, 60, .87, { shirt: ART.green, hair: ART.hairBrown, baby: true }) + '<path d="M43 67Q54 76 63 67" fill="none" stroke="'+ART.greenDark+'" stroke-width="5" stroke-linecap="round"/><g transform="translate(62 15) rotate(20 12 15)"><path d="M12 0 24 16 11 30 0 16Z" fill="'+ART.red+'"/><path d="M12 0V30M0 16H24" stroke="'+ART.redDark+'" stroke-width="1.5"/><path d="M12 30Q17 36 11 41Q6 44 5 38" fill="none" stroke="#34454d" stroke-width="2" stroke-linecap="round"/></g>'+artSpark(18, 26, 19, ART.yellow));
};
CONCEPT_ART.twins = function () {
  return artFrame(ART.purpleSoft, '#dcb6ff', miniBust(34, 43, 1.13, { shirt: ART.blue, hair: ART.hairBrown, baby: true }) + miniBust(62, 43, 1.13, { shirt: ART.pinkDark, hair: ART.hairBrown, baby: true, long: true }) + '<path d="M24 67Q48 81 72 67" fill="none" stroke="'+ART.purpleDark+'" stroke-width="4" stroke-linecap="round"/><g transform="translate(39 15)"><circle cx="0" cy="0" r="8" fill="'+ART.yellow+'"/><path d="M0-4V4M-4 0H4" stroke="'+ART.orangeDark+'" stroke-width="2"/></g><g transform="translate(57 15)"><circle cx="0" cy="0" r="8" fill="'+ART.yellow+'"/><path d="M0-4V4M-4 0H4" stroke="'+ART.orangeDark+'" stroke-width="2"/></g>'+artSpark(48, 27, 16, ART.pink));
};
CONCEPT_ART.husband = function () {
  return artFrame(ART.blueSoft, '#9fdcff', miniBust(43, 42, 1.48, { shirt: ART.navy, hair: ART.hairDark }) + '<path d="M40 45Q44 58 48 64L52 45" fill="#fff"/><path d="M47 48H51L53 64 48 72 43 64Z" fill="'+ART.red+'"/>' + artHeart(76, 25, 22, ART.red) + '<g transform="translate(70 62)"><circle cx="8" cy="8" r="8" fill="none" stroke="'+ART.yellowDark+'" stroke-width="4"/><path d="M8 0 5-6H11Z" fill="'+ART.blue+'"/></g>'+artSpark(18, 25, 18, ART.yellow));
};
CONCEPT_ART.wife = function () {
  return artFrame(ART.pinkSoft, '#ffbdd5', '<path d="M25 26Q48-2 72 26L69 57Q48 63 29 57Z" fill="#fff" opacity=".72"/><path d="M29 20Q48 1 68 20" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="3 4"/>'+miniBust(46, 43, 1.42, { long: true, dress: true, shirt: ART.cream, hair: ART.hairGold }) + '<path d="M31 56Q46 72 62 56" fill="none" stroke="'+ART.pink+'" stroke-width="6" stroke-linecap="round"/>' + artHeart(77, 26, 22, ART.red) + '<g transform="translate(70 64)"><circle cx="8" cy="8" r="8" fill="none" stroke="'+ART.yellowDark+'" stroke-width="4"/><path d="M8 1 11-5H5Z" fill="'+ART.pink+'"/></g>'+artSpark(17, 27, 18, ART.yellow));
};
CONCEPT_ART.bachelor = function () {
  return artFrame(ART.orangeSoft, '#ffd08c', '<g transform="translate(12 55)"><path d="M0 21V5Q0 0 5 0H15V21M45 21V5Q45 0 50 0H60V21" fill="'+ART.blueDark+'"/><rect x="3" y="16" width="54" height="22" rx="6" fill="'+ART.blue+'"/><rect x="0" y="31" width="60" height="12" rx="4" fill="'+ART.navy+'"/><rect x="-3" y="18" width="9" height="25" rx="4" fill="'+ART.blueDark+'"/><rect x="54" y="18" width="9" height="25" rx="4" fill="'+ART.blueDark+'"/></g>' + miniBust(40, 48, 1.05, { shirt: ART.yellow, hair: ART.hairDark, glasses: true }) + '<g transform="translate(67 17)"><path d="M0 13Q13 0 27 13Z" fill="'+ART.yellow+'"/><path d="M14 14V27M6 27H22" stroke="'+ART.yellowDark+'" stroke-width="3" stroke-linecap="round"/></g>'+artSpark(18, 22, 16, ART.yellow));
};
CONCEPT_ART.spinster = function () {
  return artFrame(ART.purpleSoft, '#dcb6ff', '<g transform="translate(11 55)"><rect width="35" height="26" rx="5" fill="'+ART.pink+'"/><path d="M35 10H42V18H35" fill="none" stroke="'+ART.pinkDark+'" stroke-width="4"/><path d="M5 33Q18 26 30 33" fill="none" stroke="'+ART.pinkDark+'" stroke-width="3"/></g>' + miniBust(56, 45, 1.23, { long: true, shirt: ART.purpleDark, hair: ART.hairRed, glasses: true }) + '<g transform="translate(10 20)"><path d="M8 22V8M8 22Q0 24 0 15Q7 14 8 22Z" fill="'+ART.green+'"/><path d="M8 18Q16 19 17 10Q10 10 8 18Z" fill="'+ART.greenDark+'"/><circle cx="8" cy="7" r="5" fill="'+ART.yellow+'"/></g><path d="M61 72Q66 67 70 72Q66 76 61 72Z" fill="'+ART.cream+'"/><path d="M68 73Q73 69 76 74Q71 78 68 73Z" fill="'+ART.cream+'"/>'+artSpark(80, 23, 18, ART.yellow));
};
CONCEPT_ART.besingle = function () {
  return artFrame(ART.tealSoft, '#9ce8e2', miniBust(43, 44, 1.42, { shirt: ART.teal, hair: ART.hairBrown }) + '<g transform="translate(66 59)"><circle cx="14" cy="14" r="12" fill="#fff" stroke="'+ART.tealDark+'" stroke-width="3" stroke-dasharray="4 4"/><path d="M14 6Q9 1 5 6" fill="none" stroke="'+ART.pinkDark+'" stroke-width="2.5" stroke-linecap="round"/></g>'+artSpark(18, 27, 22, ART.yellow)+artSpark(80, 28, 16, ART.pink)+'<path d="M16 76Q22 68 29 76" fill="none" stroke="'+ART.tealDark+'" stroke-width="3" stroke-linecap="round"/>');
};
CONCEPT_ART.bemarried = function () {
  return artFrame(ART.pinkSoft, '#ffbdd5', miniBust(34, 47, 1.15, { shirt: ART.navy, hair: ART.hairDark }) + '<path d="M31 52Q34 60 34 67L38 53" fill="#fff"/><path d="M34 54H38L39 67 36 72 32 67Z" fill="'+ART.red+'"/>' + miniBust(62, 47, 1.15, { long: true, dress: true, shirt: ART.cream, hair: ART.hairGold }) + '<path d="M45 64Q49 70 54 65" fill="none" stroke="'+ART.pinkDark+'" stroke-width="5" stroke-linecap="round"/>' + artHeart(48, 25, 28, ART.red) + '<g transform="translate(65 69)"><circle cx="8" cy="8" r="7" fill="none" stroke="'+ART.yellowDark+'" stroke-width="4"/></g><g transform="translate(17 69)"><circle cx="8" cy="8" r="7" fill="none" stroke="'+ART.yellowDark+'" stroke-width="4"/></g>'+artSpark(80, 26, 15, ART.yellow));
};
CONCEPT_ART.bedivorced = function () {
  return artFrame(ART.blueSoft, '#9fdcff', '<g opacity=".95">' + miniBust(23, 56, .95, { shirt: ART.blue, hair: ART.hairDark }) + miniBust(74, 56, .95, { long: true, shirt: ART.pinkDark, hair: ART.hairRed }) + '</g>' + artHeart(50, 25, 31, ART.red) + '<path d="M48 10 45 21 52 23 46 35 54 31 50 43" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M37 67H61" stroke="#8fa2ad" stroke-width="2.5" stroke-dasharray="4 4"/><g transform="translate(40 61) rotate(-4)"><rect width="26" height="18" rx="4" fill="#fff8e9" stroke="'+ART.blueDark+'" stroke-width="1.8"/><path d="M6 7H20M6 12H16" stroke="#98abb5" stroke-width="2" stroke-linecap="round"/></g>'+artSpark(15, 25, 15, ART.yellow));
};
CONCEPT_ART.generation = function () {
  return artFrame(ART.greenSoft, '#aee981', '<path d="M12 81H31V61H52V41H78" fill="none" stroke="'+ART.greenDark+'" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' + miniBust(24, 61, .76, { shirt: ART.orange, hair: ART.hairBrown, baby: true }) + miniBust(51, 43, .82, { long: true, shirt: ART.blue, hair: ART.hairDark }) + miniBust(77, 34, .76, { bald: true, shirt: ART.purple, hair: ART.hairGray, glasses: true }) + '<path d="M15 25Q22 17 29 23M69 13Q77 8 84 15" fill="none" stroke="'+ART.green+'" stroke-width="3" stroke-linecap="round"/>'+artSpark(48, 18, 19, ART.yellow));
};
CONCEPT_ART.generationgap = function () {
  return artFrame(ART.purpleSoft, '#dcb6ff', miniBust(24, 55, 1.02, { shirt: ART.orange, hair: ART.hairDark, cap: true, capColor: ART.red }) + miniBust(73, 57, 1.02, { long: true, shirt: ART.purpleDark, hair: ART.hairGray, glasses: true }) + '<g transform="translate(37 57) rotate(-8)"><rect width="13" height="23" rx="3" fill="#34454d"/><rect x="2" y="3" width="9" height="15" rx="1.5" fill="'+ART.blue+'"/></g><g transform="translate(53 61) rotate(7)"><rect width="17" height="23" rx="2" fill="#fff8e9" stroke="'+ART.orangeDark+'" stroke-width="2"/><path d="M8 1V22" stroke="'+ART.orangeDark+'" stroke-width="2"/></g><path d="M49 20 43 29 53 35 45 46 54 50" fill="none" stroke="'+ART.red+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'+artSpark(49, 14, 18, ART.yellow));
};
CONCEPT_ART.tightknit = function () {
  return artFrame(ART.redSoft, '#ffabb4', miniBust(32, 53, 1.03, { shirt: ART.blue, hair: ART.hairBrown }) + miniBust(64, 53, 1.03, { long: true, shirt: ART.green, hair: ART.hairGold }) + '<path d="M45 67Q48 73 52 67" fill="none" stroke="'+ART.skin1s+'" stroke-width="6" stroke-linecap="round"/>' + artHeart(48, 28, 39, ART.red) + '<path d="M29 25 36 28 34 34 42 31 48 35 54 31 62 34 60 28 67 25M31 35 40 41 48 39 56 41 65 35" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/><path d="M13 26Q18 18 24 22M73 21Q79 17 84 24" fill="none" stroke="'+ART.red+'" stroke-width="3" stroke-linecap="round"/>');
};
CONCEPT_ART.appreciate = function () {
  return artFrame(ART.yellowSoft, '#ffe27a', '<g transform="translate(17 67)"><path d="M0 8Q10 0 20 5L35 13Q43 17 40 24Q36 29 27 25L17 20 9 24Z" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="2.5"/><path d="M46 8Q36 0 26 5L11 13Q3 17 6 24Q10 29 19 25L29 20 37 24Z" fill="'+ART.skin2+'" stroke="'+ART.skin2s+'" stroke-width="2.5"/></g>' + artHeart(48, 33, 43, ART.red) + artSpark(20, 25, 21, ART.yellow) + artSpark(77, 23, 22, ART.yellow) + artSpark(79, 50, 13, ART.orange) + artHeart(19, 45, 15, ART.pink));
};
CONCEPT_ART.meantheworld = function () {
  return artFrame(ART.blueSoft, '#9fdcff', '<circle cx="48" cy="48" r="29" fill="'+ART.blue+'"/><path d="M24 38Q36 32 46 41T73 37M22 54Q36 46 48 54T74 52M41 20Q31 38 41 76M55 20Q67 39 55 76" fill="none" stroke="'+ART.green+'\" stroke-width="6\" stroke-linecap=\"round\"/>' + artHeart(48, 49, 36, ART.red) + '<path d="M8 57Q15 45 27 48L36 55Q40 61 34 65Q29 68 23 63L17 62 13 74" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="2.5" stroke-linejoin="round"/><path d="M88 57Q81 45 69 48L60 55Q56 61 62 65Q67 68 73 63L79 62 83 74" fill="'+ART.skin2+'" stroke="'+ART.skin2s+'" stroke-width="2.5" stroke-linejoin="round"/>'+artSpark(16, 20, 19, ART.yellow)+artSpark(81, 20, 19, ART.yellow));
};
CONCEPT_ART.getonwell = function () {
  return artFrame(ART.greenSoft, '#aee981', miniBust(31, 52, 1.13, { shirt: ART.blue, hair: ART.hairDark }) + miniBust(65, 52, 1.13, { long: true, shirt: ART.orange, hair: ART.hairRed }) + '<path d="M44 60Q48 56 52 60L50 72 44 76 42 67Z" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="2"/><path d="M8 23Q8 16 15 16H27Q34 16 34 23V32Q34 39 27 39H20L13 45 15 39H15Q8 39 8 32Z" fill="'+ART.yellow+'"/><path d="M15 25Q21 30 27 25" fill="none" stroke="'+ART.orangeDark+'" stroke-width="2.5" stroke-linecap="round"/><g transform="translate(57 15)"><path d="M0 5Q0 0 5 0H27Q32 0 32 5V17Q32 22 27 22H15L8 28 9 22H5Q0 22 0 17Z" fill="'+ART.blue+'"/><circle cx="9" cy="11" r="2" fill="#fff"/><circle cx="16" cy="11" r="2" fill="#fff"/><circle cx="23" cy="11" r="2" fill="#fff"/></g>'+artSpark(48, 24, 20, ART.yellow)+artHeart(48, 72, 17, ART.red));
};
CONCEPT_ART.turntohelp = function () {
  return artFrame(ART.blueSoft, '#9fdcff', '<g transform="translate(48 35)"><circle r="25" fill="'+ART.orange+'"/><circle r="16" fill="#fff"/><circle r="10" fill="'+ART.blue+'"/><path d="M0-25V-16M0 16V25M-25 0H-16M16 0H25M-18-18-11-11M18 18 11 11M18-18 11-11M-18 18-11 11" stroke="#fff" stroke-width="4"/></g>' + miniBust(15, 72, .67, { shirt: ART.green, hair: ART.hairBrown }) + miniBust(81, 72, .67, { long: true, shirt: ART.pinkDark, hair: ART.hairGold }) + '<path d="M25 66Q35 58 40 63M71 66Q61 58 56 63" fill="none" stroke="'+ART.skin1+'" stroke-width="5" stroke-linecap="round"/>'+artSpark(78, 18, 18, ART.yellow));
};
CONCEPT_ART.bethereforme = function () {
  return artFrame(ART.blueSoft, '#9fdcff', '<g transform="translate(27 39)"><path d="M0 13Q0-11 22-11Q44-11 44 13Z" fill="'+ART.green+'" stroke="'+ART.greenDark+'" stroke-width="2.5"/><path d="M22-11V43Q22 49 17 50" fill="none" stroke="#34454d" stroke-width="3" stroke-linecap="round"/><path d="M0 13Q9 6 16 13Q16 5 22 2Q29 5 29 13Q36 6 44 13" fill="none" stroke="'+ART.greenDark+'" stroke-width="2.5"/></g>' + miniBust(63, 56, 1.02, { shirt: ART.purple, hair: ART.hairRed }) + '<path d="M59 66Q57 72 60 77" fill="none" stroke="'+ART.blue+'" stroke-width="3" stroke-linecap="round"/><g fill="'+ART.blue+'"><circle cx="20" cy="66" r="2.5"/><circle cx="32" cy="75" r="2.5"/><circle cx="53" cy="77" r="2"/></g>'+artHeart(48, 23, 19, ART.red));
};
CONCEPT_ART.getintrouble = function () {
  return artFrame(ART.redSoft, '#ffabb4', '<path d="M13 26 48 13 83 26 68 79 29 79Z" fill="#fff8e9" stroke="'+ART.red+'" stroke-width="4" stroke-linejoin="round"/>' + miniBust(48, 49, .95, { shirt: ART.yellow, hair: ART.hairDark }) + '<path d="M12 63Q25 38 48 58Q72 78 84 50M18 29Q40 48 48 47Q59 45 78 34" fill="none" stroke="'+ART.orangeDark+'" stroke-width="3" stroke-dasharray="6 3" stroke-linecap="round"/><path d="M75 64 86 75M86 64 75 75" stroke="'+ART.redDark+'" stroke-width="4" stroke-linecap="round"/>'+artSpark(17, 17, 18, ART.yellow));
};
CONCEPT_ART.greatgrand = function () {
  return artFrame(ART.purpleSoft, '#dcb6ff', '<path d="M24 68Q40 53 60 62T83 43" fill="none" stroke="'+ART.purpleDark+'" stroke-width="3" stroke-linecap="round"/><g transform="translate(23 71)"><path d="M0 0Q8-10 16 0Z" fill="'+ART.yellow+'"/><circle cx="8" cy="-11" r="4" fill="'+ART.green+'"/></g>' + miniBust(79, 47, .76, { bald: true, shirt: ART.purple, hair: ART.hairGray, glasses: true }) + '<path d="M59 51Q64 45 69 51" fill="none" stroke="#34454d" stroke-width="3" stroke-linecap="round"/>' + miniBust(56, 68, .53, { long: true, shirt: ART.pinkDark, hair: ART.hairBrown }) + miniBust(34, 78, .37, { shirt: ART.blue, hair: ART.hairGold, baby: true }) + artHeart(17, 26, 24, ART.red) + artSpark(80, 17, 18, ART.yellow));
};
CONCEPT_ART.relations = function () {
  return artFrame(ART.tealSoft, '#9ce8e2', '<g fill="none" stroke="'+ART.tealDark+'" stroke-width="3" stroke-linecap="round"><path d="M19 24 46 43 76 24M46 43 24 73M46 43 72 73M24 73 72 73M19 24 24 73M76 24 72 73"/></g><g fill="#fff"><circle cx="19" cy="24" r="12"/><circle cx="76" cy="24" r="12"/><circle cx="24" cy="73" r="12"/><circle cx="72" cy="73" r="12"/><circle cx="46" cy="43" r="15"/></g>' + miniBust(19, 25, .44, { shirt: ART.blue, hair: ART.hairDark }) + miniBust(76, 25, .44, { long: true, shirt: ART.pinkDark, hair: ART.hairRed }) + miniBust(24, 74, .44, { shirt: ART.orange, hair: ART.hairBrown }) + miniBust(72, 74, .44, { long: true, shirt: ART.green, hair: ART.hairGold }) + miniBust(46, 43, .55, { shirt: ART.purple, hair: ART.hairDark }) + artHeart(46, 43, 18, ART.red));
};

/* ===== Идиомы и устойчивые выражения ===== */
CONCEPT_ART.bitethebullet = function () {
  return artFrame(ART.yellowSoft, '#ffe27a',
    '<ellipse cx="48" cy="85" rx="32" ry="5" fill="#263b45" opacity=".12"/>' +
    '<g transform="rotate(-26 50 45)">' +
      '<rect x="14" y="38" width="48" height="20" rx="4" fill="#f6be3c" stroke="#b98212" stroke-width="2.5"/>' +
      '<rect x="8" y="36" width="8" height="24" rx="3.5" fill="#e0a11f" stroke="#b98212" stroke-width="2"/>' +
      '<path d="M62 38Q80 38 90 48Q80 58 62 58Z" fill="#e0824c" stroke="#a85a2d" stroke-width="2.5"/>' +
      '<path d="M56 39Q60 48 56 57" fill="none" stroke="#b98212" stroke-width="2"/>' +
      '<path d="M68 43Q74 45 78 48" fill="none" stroke="#ffd3b0" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M20 43H44" stroke="#ffe49a" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M30 37 33 45 37 37 41 45 45 37" fill="#fff8e9" stroke="#b98212" stroke-width="1.6" stroke-linejoin="round"/>' +
    '</g>' +
    '<g transform="translate(10 58)">' +
      '<rect x="0" y="0" width="38" height="25" rx="9" fill="#fff8e9" stroke="'+ART.navy+'" stroke-width="2.5"/>' +
      '<path d="M3 12.5H35" stroke="'+ART.navy+'" stroke-width="2"/>' +
      '<path d="M9 2V10M16 2V10M23 2V10M30 2V10M9 15V23M16 15V23M23 15V23M30 15V23" stroke="#aab7bf" stroke-width="1.7" stroke-linecap="round"/>' +
    '</g>' +
    artSpark(81, 24, 19, ART.yellow) + artSpark(20, 26, 14, ART.yellow)
  );
};

CONCEPT_ART.comfortzone = function () {
  return artFrame(ART.purpleSoft, '#dcb6ff',
    '<circle cx="36" cy="60" r="23" fill="#fff" fill-opacity=".55" stroke="'+ART.purpleDark+'" stroke-width="2.5" stroke-dasharray="5 5"/>' +
    '<g transform="translate(17 56)"><rect x="0" y="6" width="38" height="16" rx="6" fill="'+ART.purple+'"/><rect x="-2" y="-2" width="10" height="20" rx="5" fill="'+ART.purpleDark+'"/><rect x="30" y="-2" width="10" height="20" rx="5" fill="'+ART.purpleDark+'"/><rect x="6" y="-4" width="26" height="12" rx="5" fill="'+ART.blue+'"/><rect x="4" y="20" width="5" height="6" rx="2" fill="#5b6d7a"/><rect x="29" y="20" width="5" height="6" rx="2" fill="#5b6d7a"/></g>' +
    '<path d="M51 43A23 23 0 0 1 58 52" fill="none" stroke="'+ART.purpleSoft+'" stroke-width="6"/>' +
    '<g stroke="'+ART.orange+'" stroke-width="3.5" stroke-linecap="round"><path d="M62 44 70 37"/><path d="M66 52 80 51"/><path d="M57 33 60 24"/></g>' +
    '<path d="M58 64Q66 56 74 52" fill="none" stroke="'+ART.orange+'" stroke-width="3" stroke-dasharray="2 5" stroke-linecap="round"/>' +
    miniBust(68, 33, 0.74, { shirt: ART.orange, hair: ART.hairDark }) +
    artSpark(84, 18, 18, ART.yellow) + artSpark(46, 20, 13, ART.yellow)
  );
};

CONCEPT_ART.brushup = function () {
  return artFrame(ART.greenSoft, '#b2ed85',
    '<g transform="translate(22 16) rotate(-4 26 32)"><rect width="50" height="62" rx="7" fill="#fff8e9" stroke="'+ART.greenDark+'" stroke-width="2.5"/><path d="M9 14H38M9 23H43M9 32H36M9 41H30" stroke="#98abb5" stroke-width="3" stroke-linecap="round"/><rect x="7" y="36" width="34" height="9" rx="4" fill="'+ART.yellow+'" opacity=".85"/></g>' +
    '<g transform="translate(14 64) rotate(-14 28 10)"><rect x="16" y="-8" width="34" height="10" rx="5" fill="'+ART.orange+'" stroke="'+ART.orangeDark+'" stroke-width="2"/><path d="M16 0H50L47 14H19Z" fill="'+ART.yellow+'" stroke="'+ART.orangeDark+'" stroke-width="2" stroke-linejoin="round"/><path d="M22 4V12M28 4V12M34 4V12M40 4V12" stroke="'+ART.orangeDark+'" stroke-width="1.6" stroke-linecap="round"/></g>' +
    '<circle cx="76" cy="24" r="12" fill="'+ART.green+'"/><path d="M76 30V18M70 24 76 17 82 24" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    artSpark(80, 52, 17, ART.yellow) + artSpark(12, 30, 14, ART.yellow)
  );
};

CONCEPT_ART.backontrack = function () {
  return artFrame(ART.orangeSoft, '#ffd08c',
    '<path d="M20 88C24 62 30 42 48 36 62 31 70 24 72 12" fill="none" stroke="#b9c8d1" stroke-width="20" stroke-linecap="round"/>' +
    '<path d="M20 88C24 62 30 42 48 36 62 31 70 24 72 12" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 7"/>' +
    '<path d="M72 28V6" stroke="#34454d" stroke-width="3" stroke-linecap="round"/>' +
    '<g transform="translate(72 6)"><rect width="20" height="14" fill="#fff" stroke="#34454d" stroke-width="1.5"/><rect width="7" height="7" fill="#34454d"/><rect x="14" width="6" height="7" fill="#34454d"/><rect x="7" y="7" width="7" height="7" fill="#34454d"/></g>' +
    '<path d="M10 34Q0 60 22 70Q42 74 42 52" fill="none" stroke="'+ART.red+'" stroke-width="3.5" stroke-dasharray="4 5" stroke-linecap="round"/>' +
    '<path d="M36 56 42 47 48 56" fill="none" stroke="'+ART.red+'" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="30" cy="68" r="11" fill="'+ART.green+'" stroke="#fff" stroke-width="2.5"/><path d="M25 68 29 72 36 63" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
    artSpark(14, 20, 17, ART.yellow) + artSpark(86, 54, 15, ART.yellow)
  );
};

CONCEPT_ART.boost = function () {
  return artFrame(ART.orangeSoft, '#ffd08c',
    '<g stroke="'+ART.orange+'" stroke-width="3" stroke-linecap="round" opacity=".8"><path d="M16 78 24 68M20 88 30 76M76 82 68 72"/></g>' +
    '<g transform="rotate(24 48 46)">' +
      '<path d="M48 8Q62 22 62 46V60H34V46Q34 22 48 8Z" fill="#fff" stroke="'+ART.blueDark+'" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M48 8Q56 16 59 28H37Q40 16 48 8Z" fill="'+ART.red+'"/>' +
      '<circle cx="48" cy="42" r="8" fill="'+ART.blueSoft+'" stroke="'+ART.blueDark+'" stroke-width="2.5"/><circle cx="48" cy="42" r="4" fill="'+ART.blue+'"/>' +
      '<path d="M34 50 22 64 34 62Z" fill="'+ART.red+'" stroke="'+ART.redDark+'" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M62 50 74 64 62 62Z" fill="'+ART.red+'" stroke="'+ART.redDark+'" stroke-width="1.5" stroke-linejoin="round"/>' +
      '<path d="M40 60H56L53 68H43Z" fill="'+ART.navy+'"/>' +
      '<path d="M41 68Q48 92 55 68Z" fill="'+ART.yellow+'"/><path d="M45 68Q48 82 51 68Z" fill="'+ART.orange+'"/>' +
    '</g>' +
    '<path d="M62 26V8M55 15 62 7 69 15" fill="none" stroke="'+ART.greenDark+'" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    artSpark(18, 24, 18, ART.yellow) + artSpark(80, 44, 16, ART.yellow)
  );
};

CONCEPT_ART.thrill = function () {
  return artFrame(ART.yellowSoft, '#ffe27a',
    '<path d="M8 82H88" stroke="#c9d6dd" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M34 69V82M22 82H46" fill="none" stroke="#9fb2bd" stroke-width="3" stroke-linecap="round"/>' +
    '<circle cx="34" cy="54" r="15" fill="none" stroke="'+ART.navy+'" stroke-width="6"/>' +
    '<circle cx="34" cy="54" r="15" fill="none" stroke="#fff" stroke-width="1.5" stroke-dasharray="2 5"/>' +
    '<path d="M5 86Q9 74 20 63" fill="none" stroke="'+ART.navy+'" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M47 47Q64 36 86 26" fill="none" stroke="'+ART.navy+'" stroke-width="6" stroke-linecap="round"/>' +
    '<g transform="translate(48 28) rotate(-24)">' +
      '<rect x="0" y="6" width="24" height="13" rx="4" fill="'+ART.red+'" stroke="'+ART.redDark+'" stroke-width="2"/>' +
      '<rect x="4" y="10" width="16" height="3" rx="1.5" fill="'+ART.yellow+'"/>' +
      '<circle cx="6" cy="20" r="3.5" fill="#34454d"/><circle cx="18" cy="20" r="3.5" fill="#34454d"/>' +
      '<circle cx="12" cy="1" r="6" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="1.5"/>' +
      '<path d="M6-1Q12-9 18-1Q12-4 6-1Z" fill="'+ART.hairDark+'"/>' +
      '<path d="M6 6 0-2M18 6 24-2" stroke="'+ART.skin1+'" stroke-width="3.5" stroke-linecap="round"/>' +
    '</g>' +
    '<path d="M80 50 70 64H78L72 78 88 60H80L86 50Z" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2" stroke-linejoin="round"/>' +
    artSpark(16, 32, 17, ART.yellow) + artSpark(84, 16, 15, ART.yellow) + '<path d="M8 46H20M6 54H16" stroke="'+ART.orange+'" stroke-width="3" stroke-linecap="round"/>'
  );
};

CONCEPT_ART.gobeyond = function () {
  return artFrame(ART.blueSoft, '#9fdcff',
    '<path d="M8 82H88" stroke="#b9c8d1" stroke-width="3" stroke-linecap="round"/>' +
    '<path d="M38 80V58M54 80V58" stroke="#34454d" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M31 60H61" stroke="'+ART.blue+'" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M34 80H42M50 80H58" stroke="#34454d" stroke-width="3.5" stroke-linecap="round"/>' +
    '<path d="M14 74Q26 56 48 46T76 26" fill="none" stroke="'+ART.orange+'" stroke-width="6.5" stroke-linecap="round"/>' +
    '<path d="M62 22 78 24 72 40" fill="none" stroke="'+ART.orange+'" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>' +
    artStar5(82, 56, 20, ART.yellow, ART.yellowDark, 1.8, 12) +
    artSpark(64, 14, 16, ART.yellow) + artSpark(16, 24, 17, ART.yellow)
  );
};

CONCEPT_ART.roughpatch = function () {
  return artFrame(ART.redSoft, '#ffabb4',
    '<g transform="translate(12 12)"><path d="M8 20Q-2 20-2 12Q-2 4 8 4Q10-6 22-4Q30-8 36 0Q48 0 46 12Q52 20 42 20Z" fill="#8fa3ad" stroke="#6b808b" stroke-width="2"/></g>' +
    '<g stroke="'+ART.blue+'" stroke-width="2.5" stroke-linecap="round"><path d="M20 38 17 44M28 40 25 47M37 38 34 45"/></g>' +
    '<path d="M44 34 38 46H45L40 58 52 42H45L50 34Z" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M8 82Q22 72 48 77T88 74V88Q48 92 8 88Z" fill="#c79a6b"/>' +
    '<path d="M12 84Q28 76 50 80T86 77" fill="none" stroke="#a87a4d" stroke-width="2.5" stroke-dasharray="5 4"/>' +
    '<path d="M26 78 32 85 38 79 45 86 52 81" fill="none" stroke="#7d5634" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<ellipse cx="62" cy="84" rx="6" ry="2.4" fill="#8a6039"/><ellipse cx="80" cy="86" rx="4" ry="1.8" fill="#8a6039"/>' +
    '<path d="M56 44Q68 22 80 44Z" fill="'+ART.blue+'" stroke="'+ART.blueDark+'" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M56 44Q62 40 68 44Q74 40 80 44" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/>' +
    '<path d="M68 44V60Q68 64 64 64" fill="none" stroke="#34454d" stroke-width="2.5" stroke-linecap="round"/>' +
    miniBust(66, 62, 0.62, { shirt: ART.orange, hair: ART.hairDark }) +
    artSpark(84, 22, 15, ART.yellow)
  );
};

CONCEPT_ART.headfor = function () {
  return artFrame(ART.tealSoft, '#9ce8e2',
    miniBust(36, 60, 1.22, { shirt: ART.blue, hair: ART.hairDark, glasses: true }) +
    '<circle cx="66" cy="30" r="19" fill="#fff" stroke="'+ART.tealDark+'" stroke-width="2.5"/>' +
    '<circle cx="54" cy="47" r="3" fill="#fff" stroke="'+ART.tealDark+'" stroke-width="1.6"/>' +
    '<g transform="translate(66 30)"><circle r="9" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2.5"/><circle r="3.4" fill="#fff"/><path d="M0-13V-10M0 10V13M-13 0H-10M10 0H13M-9-9-7-7M7 7 9 9M9-9 7-7M-7 7-9 9" stroke="'+ART.yellowDark+'" stroke-width="3.2" stroke-linecap="round"/></g>' +
    artSpark(84, 60, 17, ART.yellow) + artSpark(16, 26, 16, ART.yellow)
  );
};

CONCEPT_ART.immerse = function () {
  return artFrame(ART.blueSoft, '#9fdcff',
    '<circle cx="48" cy="52" r="34" fill="#d8f3ff"/>' +
    miniBust(48, 40, 0.98, { shirt: ART.purple, hair: ART.hairBrown, glasses: true }) +
    '<path d="M15 56Q25 48 35 56T55 56T75 56T84 54V78Q70 88 48 86T14 78Z" fill="'+ART.blue+'" opacity=".82"/>' +
    '<path d="M15 60Q25 52 35 60T55 60T75 60T84 58" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".65"/>' +
    '<g transform="translate(33 54)"><path d="M0 4Q8 0 15 4Q22 0 30 4V20Q22 16 15 20Q8 16 0 20Z" fill="#fff8e9" stroke="'+ART.blueDark+'" stroke-width="2.2" stroke-linejoin="round"/><path d="M15 4V20" stroke="'+ART.blueDark+'" stroke-width="1.6"/><path d="M4 9Q9 7 12 9M18 9Q22 7 26 9M4 13Q9 11 12 13M18 13Q22 11 26 13" fill="none" stroke="'+ART.blue+'" stroke-width="1.5" stroke-linecap="round"/></g>' +
    '<g fill="none" stroke="#7fd3ff" stroke-width="2.2"><circle cx="18" cy="34" r="4"/><circle cx="78" cy="40" r="5"/><circle cx="72" cy="22" r="3"/><circle cx="26" cy="20" r="2.5"/></g>' +
    artSpark(82, 68, 14, ART.yellow)
  );
};

CONCEPT_ART.itinerary = function () {
  return artFrame(ART.yellowSoft, '#ffe27a',
    '<ellipse cx="48" cy="84" rx="33" ry="5" fill="#263b45" opacity=".1"/>' +
    '<path d="M12 28 36 20 58 28 84 20V70L58 78 36 70 12 78Z" fill="#fff8e9" stroke="#b98212" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M12 28 36 20V70L12 78Z" fill="'+ART.green+'" opacity=".18"/>' +
    '<path d="M58 28 84 20V70L58 78Z" fill="'+ART.blue+'" opacity=".16"/>' +
    '<path d="M36 20V70M58 28V78" stroke="#e3d2b4" stroke-width="2"/>' +
    '<path d="M24 62Q30 48 44 50T70 38" fill="none" stroke="'+ART.red+'" stroke-width="3" stroke-dasharray="3 5" stroke-linecap="round"/>' +
    '<g transform="translate(24 48)"><path d="M0 14Q-9 4 -9-1Q-9-10 0-10Q9-10 9-1Q9 4 0 14Z" fill="'+ART.red+'" stroke="'+ART.redDark+'" stroke-width="1.8"/><circle cx="0" cy="-1" r="3.2" fill="#fff"/></g>' +
    '<g transform="translate(70 32)"><path d="M0 14Q-9 4 -9-1Q-9-10 0-10Q9-10 9-1Q9 4 0 14Z" fill="'+ART.blue+'" stroke="'+ART.blueDark+'" stroke-width="1.8"/><circle cx="0" cy="-1" r="3.2" fill="#fff"/></g>' +
    '<g transform="translate(44 18) rotate(-18)"><path d="M0 8 20 0 14 16 10 9Z" fill="#fff" stroke="'+ART.blueDark+'" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 9 20 0" stroke="'+ART.blueDark+'" stroke-width="1.3"/></g>' +
    artSpark(84, 82, 15, ART.yellow)
  );
};

CONCEPT_ART.lastresort = function () {
  return artFrame(ART.blueSoft, '#9fdcff',
    '<path d="M8 78Q20 70 32 78T56 78T80 78T90 76V88Q48 92 8 88Z" fill="'+ART.blue+'" opacity=".6"/>' +
    '<path d="M10 83Q20 76 32 83T56 83T80 83" fill="none" stroke="#fff" stroke-width="2.5" opacity=".7"/>' +
    '<g transform="translate(48 44)">' +
      '<circle r="26" fill="#fff" stroke="#c9d6dd" stroke-width="2"/>' +
      '<circle r="12" fill="'+ART.blueSoft+'" stroke="#c9d6dd" stroke-width="2"/>' +
      '<circle r="19" fill="none" stroke="'+ART.red+'" stroke-width="14" stroke-dasharray="14.92 14.92"/>' +
      '<circle r="26" fill="none" stroke="'+ART.yellow+'" stroke-width="4" stroke-dasharray="7 13.4" stroke-linecap="round"/>' +
    '</g>' +
    '<path d="M70 24Q82 16 78 30Q74 42 86 40" fill="none" stroke="'+ART.orangeDark+'" stroke-width="3" stroke-linecap="round"/>' +
    artSpark(18, 22, 18, ART.yellow) + artSpark(82, 62, 15, ART.yellow)
  );
};

CONCEPT_ART.palecomparison = function () {
  return artFrame(ART.purpleSoft, '#dcb6ff',
    '<g transform="translate(31 42)">' +
      '<path d="M-16-9 -8-18H8L16-9 0 19Z" fill="'+ART.blue+'" stroke="'+ART.blueDark+'" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M-16-9H16M-8-18-3-9 0 19M8-18 3-9 0 19M-3-9H3" fill="none" stroke="#d8f3ff" stroke-width="2" stroke-linejoin="round"/>' +
    '</g>' +
    artSpark(18, 20, 18, ART.yellow) + artSpark(48, 26, 13, ART.yellow) +
    '<g transform="translate(72 62) scale(.62)" opacity=".65">' +
      '<path d="M-16-9 -8-18H8L16-9 0 19Z" fill="#b9c5cc" stroke="#8798a2" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M-16-9H16M-8-18-3-9 0 19M8-18 3-9 0 19M-3-9H3" fill="none" stroke="#eef3f5" stroke-width="2.4" stroke-linejoin="round"/>' +
    '</g>' +
    '<path d="M84 38V52M79 47 84 53 89 47" fill="none" stroke="#8798a2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="56" cy="46" r="10" fill="#fff" stroke="'+ART.purpleDark+'" stroke-width="2"/><text x="56" y="50" text-anchor="middle" font-family="Arial,sans-serif" font-size="10" font-weight="900" fill="'+ART.purpleDark+'">VS</text>'
  );
};

CONCEPT_ART.perk = function () {
  return artFrame(ART.yellowSoft, '#ffe27a',
    '<g transform="translate(8 28) rotate(-7 38 23)">' +
      '<path d="M7 0H69Q75 0 75 6V17Q66 23 75 29V40Q75 46 69 46H7Q1 46 1 40V29Q10 23 1 17V6Q1 0 7 0Z" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M56 4V42" stroke="'+ART.yellowDark+'" stroke-width="2.2" stroke-dasharray="3 4"/>' +
      '<circle cx="65" cy="14" r="2" fill="'+ART.orangeDark+'"/><circle cx="65" cy="23" r="2" fill="'+ART.orangeDark+'"/><circle cx="65" cy="32" r="2" fill="'+ART.orangeDark+'"/>' +
      artStar5(29, 23, 19, '#fff', ART.orangeDark, 1.6, 0) +
      '<path d="M11 14H16M11 33H18" stroke="'+ART.orangeDark+'" stroke-width="2.5" stroke-linecap="round"/>' +
    '</g>' +
    '<circle cx="77" cy="68" r="11" fill="'+ART.green+'"/><path d="M77 62V74M71 68H83" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/>' +
    artSpark(82, 16, 17, ART.yellow) + artSpark(16, 22, 14, ART.yellow)
  );
};

CONCEPT_ART.ploughthrough = function () {
  return artFrame(ART.blueSoft, '#9fdcff',
    '<path d="M8 82Q22 74 38 79T74 77 88 82V88Q48 92 8 88Z" fill="#fff"/>' +
    '<g transform="translate(8 32)">' +
      '<rect x="20" y="4" width="10" height="6" rx="2" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="1.6"/>' +
      '<rect x="4" y="10" width="34" height="28" rx="7" fill="'+ART.orange+'" stroke="'+ART.orangeDark+'" stroke-width="2.5"/>' +
      '<rect x="10" y="15" width="17" height="12" rx="3" fill="#d8f3ff" stroke="'+ART.orangeDark+'" stroke-width="1.6"/>' +
      '<path d="M38 18H52V38H38Z" fill="'+ART.orange+'" stroke="'+ART.orangeDark+'" stroke-width="2.5"/>' +
      '<path d="M52 2Q68 10 72 42L56 42Q56 22 44 14Z" fill="'+ART.blue+'" stroke="'+ART.blueDark+'" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<path d="M56 10Q64 18 66 34" fill="none" stroke="#9fe1ff" stroke-width="2.5" stroke-linecap="round"/>' +
      '<circle cx="16" cy="41" r="8" fill="#34454d"/><circle cx="16" cy="41" r="3" fill="#c8d4da"/>' +
      '<circle cx="44" cy="41" r="8" fill="#34454d"/><circle cx="44" cy="41" r="3" fill="#c8d4da"/>' +
    '</g>' +
    '<g fill="#fff" stroke="#bfe0ef" stroke-width="1.8"><circle cx="82" cy="60" r="6"/><circle cx="86" cy="48" r="4"/><circle cx="76" cy="70" r="4.5"/><circle cx="84" cy="74" r="3"/></g>' +
    '<g fill="#fff"><circle cx="18" cy="22" r="2.5"/><circle cx="76" cy="20" r="2.5"/><circle cx="24" cy="12" r="2"/><circle cx="54" cy="10" r="2"/></g>' +
    artSpark(80, 74, 12, ART.yellow)
  );
};

CONCEPT_ART.swearby = function () {
  return artFrame(ART.yellowSoft, '#ffe27a',
    '<ellipse cx="44" cy="14" rx="17" ry="5" fill="none" stroke="'+ART.yellow+'" stroke-width="4"/>' +
    artHeart(42, 42, 52, ART.red, -4) +
    '<g transform="translate(35 36) rotate(-14)">' +
      '<rect x="5" y="0" width="8" height="20" rx="4" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="1.8"/>' +
      '<rect x="14" y="-3" width="8" height="22" rx="4" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="1.8"/>' +
      '<rect x="23" y="-1" width="8" height="21" rx="4" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="1.8"/>' +
      '<rect x="32" y="3" width="7" height="17" rx="3.5" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="1.8"/>' +
      '<rect x="2" y="12" width="36" height="24" rx="10" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="2"/>' +
      '<rect x="-6" y="17" width="17" height="9" rx="4.5" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="1.8"/>' +
    '</g>' +
    artSpark(16, 26, 20, ART.yellow) + artSpark(80, 28, 18, ART.yellow) + artSpark(78, 70, 15, ART.yellow) + artSpark(14, 70, 13, ART.yellow)
  );
};

/* ===== Путешествия и современная жизнь ===== */
CONCEPT_ART.setoff = function () {
  return artFrame(ART.blueSoft, '#9fdcff',
    '<ellipse cx="46" cy="82" rx="30" ry="4.5" fill="#263b45" opacity=".12"/>' +
    '<g transform="translate(16 34)">' +
      '<rect x="14" y="-9" width="28" height="13" rx="6" fill="none" stroke="'+ART.navy+'" stroke-width="4"/>' +
      '<rect width="56" height="44" rx="9" fill="'+ART.blue+'" stroke="'+ART.blueDark+'" stroke-width="2.5"/>' +
      '<path d="M14 0V44M42 0V44" stroke="'+ART.blueDark+'" stroke-width="3" opacity=".6"/>' +
      '<rect x="20" y="12" width="16" height="12" rx="3" fill="'+ART.yellow+'" transform="rotate(-8 28 18)"/>' +
      '<circle cx="38" cy="28" r="6" fill="'+ART.pink+'"/><path d="M34 34 38 28 42 34" stroke="'+ART.pinkDark+'" stroke-width="2"/>' +
    '</g>' +
    '<path d="M14 86Q30 92 52 86T84 64" fill="none" stroke="'+ART.orange+'" stroke-width="3" stroke-dasharray="2 6" stroke-linecap="round"/>' +
    '<g transform="translate(60 16) rotate(-12)"><path d="M0 13 32 0 21 25 15 15Z" fill="#fff" stroke="'+ART.blueDark+'" stroke-width="2" stroke-linejoin="round"/><path d="M15 15 32 0" stroke="'+ART.blueDark+'" stroke-width="1.6"/><path d="M15 15 12 24 19 20Z" fill="'+ART.blue+'"/></g>' +
    artSpark(84, 46, 16, ART.yellow) + artSpark(14, 20, 16, ART.yellow)
  );
};

CONCEPT_ART.slum = function () {
  return artFrame('#f7e9d4', '#ead3b0',
    '<rect x="14" y="38" width="22" height="32" fill="#c9a583"/><path d="M11 39 25 26 39 39Z" fill="#96745b"/>' +
    '<rect x="58" y="34" width="26" height="36" fill="#d3b594"/><path d="M55 36 71 22 87 36Z" fill="#a98065"/>' +
    '<rect x="21" y="46" width="7" height="8" fill="'+ART.navy+'"/><rect x="68" y="42" width="7" height="8" fill="'+ART.navy+'"/>' +
    '<rect x="32" y="50" width="24" height="22" fill="#e0bd97"/><path d="M29 51 44 40 59 51Z" fill="'+ART.red+'"/>' +
    '<rect x="38" y="58" width="7" height="9" fill="'+ART.navy+'"/>' +
    '<rect x="64" y="52" width="20" height="20" fill="#edd0ad"/><path d="M61 53 74 44 87 53Z" fill="'+ART.blue+'"/>' +
    '<rect x="71" y="58" width="6" height="7" fill="'+ART.navy+'"/>' +
    '<rect x="12" y="54" width="18" height="18" fill="#d6ae86"/><path d="M9 55 21 46 33 55Z" fill="'+ART.yellow+'"/>' +
    '<rect x="8" y="72" width="80" height="8" rx="4" fill="#b08a62"/>' +
    '<path d="M10 30Q48 42 86 26" fill="none" stroke="#7a6654" stroke-width="1.8"/>' +
    '<rect x="34" y="35" width="8" height="9" rx="1.5" fill="'+ART.pink+'"/><rect x="52" y="37" width="8" height="9" rx="1.5" fill="'+ART.teal+'"/><rect x="66" y="36" width="7" height="8" rx="1.5" fill="'+ART.yellow+'"/>' +
    artSpark(82, 18, 14, ART.yellow)
  );
};

CONCEPT_ART.stampinggrounds = function () {
  return artFrame(ART.greenSoft, '#b2ed85',
    '<rect x="12" y="18" width="72" height="58" rx="10" fill="#fff8e9" stroke="'+ART.greenDark+'" stroke-width="2.5"/>' +
    '<path d="M12 38Q30 32 44 40T84 34" fill="none" stroke="#bfe9a8" stroke-width="5" opacity=".8"/>' +
    '<path d="M28 18Q36 40 26 76M62 18Q54 46 68 76" fill="none" stroke="#e3d2b4" stroke-width="2.5" stroke-dasharray="2 4"/>' +
    '<g fill="'+ART.green+'" opacity=".75"><ellipse cx="26" cy="66" rx="3.6" ry="2.4" transform="rotate(-24 26 66)"/><ellipse cx="34" cy="60" rx="3.6" ry="2.4" transform="rotate(-24 34 60)"/><ellipse cx="42" cy="56" rx="3.6" ry="2.4" transform="rotate(-24 42 56)"/></g>' +
    '<g transform="translate(54 40)"><path d="M0 24Q-17 6 -17-4Q-17-19 0-19Q17-19 17-4Q17 6 0 24Z" fill="'+ART.red+'" stroke="'+ART.redDark+'" stroke-width="2.5"/>' + artHeart(0, -4, 19, '#fff') + '</g>' +
    artSpark(82, 24, 16, ART.yellow) + artSpark(18, 26, 15, ART.yellow)
  );
};

CONCEPT_ART.stayontop = function () {
  return artFrame(ART.blueSoft, '#9fdcff',
    '<path d="M6 84 35 28 51 56 61 40 90 84Z" fill="#8ea4b2"/>' +
    '<path d="M35 28 51 56 43 64 35 52 27 58Z" fill="#b6c7d1"/>' +
    '<path d="M35 28 42 41 35 39 30 43Z" fill="#fff"/>' +
    '<path d="M61 40 67 51 61 49 57 53Z" fill="#fff"/>' +
    '<path d="M40 60 46 72M46 72 40 84" stroke="#7a909e" stroke-width="2" stroke-linecap="round"/>' +
    '<path d="M35 28V8" stroke="#34454d" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M35 9Q44 8 52 13Q44 17 35 20Z" fill="'+ART.red+'" stroke="'+ART.redDark+'" stroke-width="1.6" stroke-linejoin="round"/>' +
    '<g fill="#fff" opacity=".95"><circle cx="16" cy="80" r="8"/><circle cx="27" cy="81" r="6"/><circle cx="78" cy="79" r="8"/><circle cx="68" cy="81" r="5"/></g>' +
    '<circle cx="74" cy="26" r="12" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2.5"/>' + artStar5(74, 26, 16, '#fff', ART.yellowDark, 1.3, 0) +
    artSpark(16, 26, 16, ART.yellow)
  );
};

CONCEPT_ART.splitstore = function () {
  return artFrame(ART.tealSoft, '#9ce8e2',
    '<g transform="translate(8 30)"><rect x="3" y="4" width="26" height="42" rx="6" fill="#fff" stroke="'+ART.tealDark+'" stroke-width="2.5"/><rect x="1" y="-4" width="30" height="11" rx="4" fill="'+ART.teal+'" stroke="'+ART.tealDark+'" stroke-width="2"/><g fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="1.6"><ellipse cx="11" cy="39" rx="6" ry="3.2"/><ellipse cx="22" cy="39" rx="6" ry="3.2"/><ellipse cx="16" cy="33" rx="6" ry="3.2"/><ellipse cx="11" cy="28" rx="6" ry="3.2"/><ellipse cx="21" cy="27" rx="6" ry="3.2"/><ellipse cx="16" cy="22" rx="6" ry="3.2"/></g></g>' +
    '<g transform="translate(58 30)"><rect x="3" y="4" width="26" height="42" rx="6" fill="#fff" stroke="'+ART.purpleDark+'" stroke-width="2.5"/><rect x="1" y="-4" width="30" height="11" rx="4" fill="'+ART.purple+'" stroke="'+ART.purpleDark+'" stroke-width="2"/><g fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="1.6"><ellipse cx="11" cy="39" rx="6" ry="3.2"/><ellipse cx="22" cy="39" rx="6" ry="3.2"/><ellipse cx="16" cy="34" rx="6" ry="3.2"/><ellipse cx="16" cy="28" rx="6" ry="3.2"/></g></g>' +
    '<path d="M48 20V82" stroke="'+ART.navy+'" stroke-width="2.5" stroke-dasharray="4 5" stroke-linecap="round"/>' +
    '<path d="M46 48H40M43 45 40 48 43 51M50 48H56M53 45 56 48 53 51" fill="none" stroke="'+ART.orangeDark+'" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    artSpark(48, 12, 17, ART.yellow) + artSpark(86, 30, 13, ART.yellow)
  );
};

CONCEPT_ART.tailormade = function () {
  return artFrame(ART.pinkSoft, '#ffbdd5',
    '<path d="M48 7Q52 7 52 12Q52 16 48 16V22" fill="none" stroke="#6b7c86" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M48 22 14 39M48 22 82 39M14 39H82" fill="none" stroke="#6b7c86" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<path d="M34 36H62L72 48V84H24V48Z" fill="'+ART.blue+'" stroke="'+ART.blueDark+'" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M38 36 48 56 58 36 48 44Z" fill="#fff8e9" stroke="'+ART.blueDark+'" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M48 44 45 62 48 82 51 62Z" fill="'+ART.red+'" stroke="'+ART.redDark+'" stroke-width="1.5" stroke-linejoin="round"/>' +
    '<circle cx="48" cy="66" r="2" fill="'+ART.yellow+'"/><circle cx="48" cy="74" r="2" fill="'+ART.yellow+'"/>' +
    '<path d="M58 60H66V66H58Z" fill="'+ART.yellow+'"/>' +
    '<path d="M8 64Q20 78 36 70" fill="none" stroke="'+ART.yellow+'" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M8 64Q20 78 36 70" fill="none" stroke="'+ART.orangeDark+'" stroke-width="1.6" stroke-dasharray="2 4" stroke-linecap="round"/>' +
    '<g transform="translate(64 62) rotate(18)"><path d="M0 0 12 20M9 0 2 20" stroke="#7a8b94" stroke-width="3" stroke-linecap="round"/><circle cx="-2" cy="23" r="4" fill="none" stroke="'+ART.pinkDark+'" stroke-width="2.2"/><circle cx="10" cy="23" r="4" fill="none" stroke="'+ART.pinkDark+'" stroke-width="2.2"/></g>' +
    artSpark(16, 24, 18, ART.yellow) + artSpark(84, 26, 15, ART.yellow)
  );
};

CONCEPT_ART.techsavvy = function () {
  return artFrame(ART.greenSoft, '#b2ed85',
    miniBust(37, 46, 1.0, { shirt: ART.green, hair: ART.hairDark, glasses: true }) +
    '<g transform="translate(20 58)">' +
      '<rect width="40" height="25" rx="4" fill="#263e50"/>' +
      '<rect x="3" y="3" width="34" height="19" rx="2" fill="'+ART.green+'"/>' +
      '<path d="M12 8 8 12.5 12 17M24 8 28 12.5 24 17M20 7 16 18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="M12 29H28" stroke="#263e50" stroke-width="3" stroke-linecap="round"/>' +
    '</g>' +
    '<g transform="translate(74 24)" fill="none" stroke="'+ART.blueDark+'" stroke-width="3" stroke-linecap="round"><path d="M-10-4Q0-13 10-4"/><path d="M-5 1Q0-4 5 1"/></g><circle cx="74" cy="29" r="2.6" fill="'+ART.blueDark+'"/>' +
    '<g transform="translate(72 58)"><circle r="10" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="2.5"/><circle r="3.6" fill="#fff"/><path d="M0-14V-10M0 10V14M-14 0H-10M10 0H14M-10-10-7-7M7 7 10 10M10-10 7-7M-7 7-10 10" stroke="'+ART.yellowDark+'" stroke-width="3.2" stroke-linecap="round"/></g>' +
    artSpark(15, 22, 17, ART.yellow) + artSpark(85, 78, 12, ART.yellow)
  );
};

CONCEPT_ART.timeconsuming = function () {
  return artFrame(ART.purpleSoft, '#dcb6ff',
    '<g transform="translate(74 24)"><circle r="11" fill="#fff" stroke="'+ART.purpleDark+'" stroke-width="2.5"/><path d="M0-6V0L5 3" fill="none" stroke="'+ART.purpleDark+'" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M0-11V-9M11 0H9M-11 0H-9" stroke="'+ART.purpleDark+'" stroke-width="2" stroke-linecap="round"/></g>' +
    '<rect x="26" y="9" width="44" height="7" rx="3.5" fill="'+ART.blueDark+'"/>' +
    '<rect x="26" y="80" width="44" height="7" rx="3.5" fill="'+ART.blueDark+'"/>' +
    '<path d="M31 16Q31 38 48 48Q65 38 65 16Z" fill="#eaf7ff" stroke="'+ART.blue+'" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M31 80Q31 58 48 48Q65 58 65 80Z" fill="#eaf7ff" stroke="'+ART.blue+'" stroke-width="2.5" stroke-linejoin="round"/>' +
    '<path d="M36 19H60Q58 33 48 41Q38 33 36 19Z" fill="'+ART.yellow+'"/>' +
    '<path d="M48 42V62" stroke="'+ART.orange+'" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M36 77Q42 63 48 59Q54 63 60 77Z" fill="'+ART.yellow+'"/>' +
    '<path d="M44 21Q46 29 48 34" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>' +
    artSpark(16, 30, 18, ART.yellow) + artSpark(80, 60, 15, ART.yellow) + artSpark(18, 72, 13, ART.yellow)
  );
};

CONCEPT_ART.heartstrings = function () {
  return artFrame(ART.pinkSoft, '#ffbdd5',
    '<path d="M26 22Q15 52 48 68Q81 52 70 22" fill="none" stroke="'+ART.orangeDark+'" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M21 20H75" stroke="'+ART.orangeDark+'" stroke-width="8" stroke-linecap="round"/>' +
    '<circle cx="20" cy="20" r="4.5" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="1.5"/><circle cx="76" cy="20" r="4.5" fill="'+ART.yellow+'" stroke="'+ART.yellowDark+'" stroke-width="1.5"/>' +
    '<path d="M36 24V58M42 24V61M48 24V63M54 24V61" stroke="'+ART.cream+'" stroke-width="2.2"/>' +
    artHeart(48, 44, 40, ART.red) +
    '<path d="M36 24V56M42 24V59M48 24V60M54 24V58" stroke="#fff8e9" stroke-width="1.8" opacity=".8"/>' +
    '<path d="M60 24Q60 42 72 52" fill="none" stroke="#fff8e9" stroke-width="2.2"/>' +
    '<g transform="translate(66 44) rotate(24)"><rect x="0" y="1" width="14" height="10" rx="5" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="1.8"/><rect x="10" y="-3" width="13" height="6" rx="3" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="1.8"/><rect x="10" y="8" width="13" height="6" rx="3" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="1.8"/></g>' +
    '<g transform="translate(12 40)" fill="'+ART.purpleDark+'"><ellipse cx="0" cy="8" rx="5" ry="3.6" transform="rotate(-16 0 8)"/><path d="M4 8V-6L14-9V4" fill="none" stroke="'+ART.purpleDark+'" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="10" cy="5" rx="5" ry="3.6" transform="rotate(-16 10 5)"/></g>' +
    artSpark(82, 22, 17, ART.yellow) + artSpark(16, 66, 14, ART.yellow)
  );
};

CONCEPT_ART.voluntourism = function () {
  return artFrame(ART.greenSoft, '#b2ed85',
    '<circle cx="38" cy="44" r="24" fill="#8be3ff" stroke="'+ART.blueDark+'" stroke-width="2.5"/>' +
    '<path d="M22 34Q30 28 38 34Q42 40 36 44Q30 46 32 52Q24 48 22 40Z" fill="'+ART.green+'"/>' +
    '<path d="M48 30Q58 34 56 44Q52 50 46 46Q42 40 48 30Z" fill="'+ART.green+'"/>' +
    '<path d="M36 56Q44 52 50 58Q44 64 38 62Z" fill="'+ART.green+'"/>' +
    '<path d="M38 20V68M14 44H62" fill="none" stroke="#fff" stroke-width="1.5" opacity=".45"/>' +
    '<path d="M10 76Q20 64 34 68L50 70Q58 72 58 78Q54 84 44 82L28 80Q18 82 10 76Z" fill="'+ART.skin1+'" stroke="'+ART.skin1s+'" stroke-width="2.2" stroke-linejoin="round"/>' +
    artHeart(70, 30, 26, ART.red) +
    '<g transform="translate(62 56)"><rect width="24" height="19" rx="4" fill="'+ART.orange+'" stroke="'+ART.orangeDark+'" stroke-width="2"/><path d="M8-1V-5Q8-8 12-8Q16-8 16-5V-1" fill="none" stroke="'+ART.orangeDark+'" stroke-width="2.4"/><circle cx="12" cy="9" r="4.5" fill="#fff"/><path d="M12 7.5Q10 6 9 7.5Q9 9 12 11Q15 9 15 7.5Q14 6 12 7.5Z" fill="'+ART.red+'"/></g>' +
    '<g transform="translate(14 24) rotate(-12)"><path d="M0 8 18 0 12 14 9 8Z" fill="#fff" stroke="'+ART.blueDark+'" stroke-width="1.8" stroke-linejoin="round"/></g>' +
    artSpark(84, 20, 15, ART.yellow) + artSpark(14, 58, 13, ART.yellow)
  );
};

CONCEPT_ART.unconventional = function () {
  return artFrame(ART.blueSoft, '#9fdcff',
    '<g fill="none" stroke="#8ed8ff" stroke-width="2.5" stroke-linecap="round" opacity=".85"><path d="M8 20Q26 12 44 20T84 18"/><path d="M8 48Q22 40 38 48"/><path d="M56 82Q72 74 88 80"/></g>' +
    artFish(28, 28, 0.62, false, '#aebbc3', '#8b9aa4') +
    artFish(44, 44, 0.62, false, '#aebbc3', '#8b9aa4') +
    artFish(24, 58, 0.62, false, '#aebbc3', '#8b9aa4') +
    artFish(62, 60, 1.12, true, ART.orange, ART.orangeDark) +
    '<g fill="#fff" stroke="#7fd3ff" stroke-width="1.6"><circle cx="86" cy="48" r="3"/><circle cx="82" cy="36" r="2"/><circle cx="86" cy="68" r="2.4"/></g>' +
    artSpark(80, 16, 17, ART.yellow) + artSpark(14, 78, 14, ART.yellow)
  );
};

function wordArtBody(artId) {
  if (PEOPLE_SPECS[artId]) return personArt(PEOPLE_SPECS[artId]);
  if (CONCEPT_ART[artId]) return CONCEPT_ART[artId]();
  return artFrame(ART.blueSoft, '#9fdcff', '<circle cx="48" cy="48" r="23" fill="#fff" opacity=".7"/>' + artSpark(48, 48, 34, ART.blue));
}
function wordIllustration(wordOrArt, extraClass) {
  const artId = typeof wordOrArt === 'string' ? wordOrArt : (wordOrArt && wordOrArt.art);
  return '<svg class="' + (extraClass || 'word-art-svg') + '" viewBox="0 0 96 96" aria-hidden="true" focusable="false">' + wordArtBody(artId) + '</svg>';
}
function standaloneSvg(artId) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96">' + wordArtBody(artId) + '</svg>\n';
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    ART: ART,
    PEOPLE_SPECS: PEOPLE_SPECS,
    CONCEPT_ART: CONCEPT_ART,
    wordArtBody: wordArtBody,
    wordIllustration: wordIllustration,
    standaloneSvg: standaloneSvg
  };
}
