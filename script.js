const cats = ['Runway / Fashion Shows','Editorial / Fashion Photography','Commercial / Advertising','Beauty / Skincare / Makeup','Jewellery / Accessories','Fragrance / Perfume','Clothing / Fashion Campaigns','E-commerce / Product Modelling','Lifestyle / Fitness','Hair / Hand Modelling','Brand Ambassador / Promotional Work','Acting / Video Campaigns'];

const $ = id => document.getElementById(id);
const f = $('apply');

$('cats').innerHTML = cats
  .map(c => '<label><input type="checkbox" value="' + c + '">' + c + '</label>')
  .join('');

f.elements.Age.oninput = e => $('g').required = +e.target.value < 18;

// Location
const mapsLink = place => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(place);

function search() {
  const text = $('q').value.trim();
  if (!text) return;
  const place = text + ', Kenya';
  $('picker').src = 'https://maps.google.com/maps?q=' + encodeURIComponent(place) + '&output=embed';
  $('loc').value = text;
  $('map').href = mapsLink(place);
}
$('find').onclick = search;
$('q').onkeydown = e => {
  if (e.key === 'Enter') { e.preventDefault(); search(); }
};
$('loc').oninput = () => $('map').href = mapsLink($('loc').value + ', Kenya');

// Application
f.onsubmit = async e => {
  e.preventDefault();
  const lines = ['Eclipse Model Kenya application'];
  new FormData(f).forEach((v, k) => v && lines.push(k + ': ' + v));
  lines.push('Categories: ' + [...f.querySelectorAll(':checked')].map(x => x.value).join(', '));
  lines.push('Map: ' + $('map').href);
  const o = $('out');
  o.value = lines.join('\n');
  o.hidden = false;
  try {
    await navigator.clipboard.writeText(o.value);
    $('msg').textContent = 'Copied. Paste it into a message to Eclipse Model Kenya and attach your photos.';
  } catch (x) {
    o.select();
    $('msg').textContent = 'Select and copy the text below, then send it to Eclipse Model Kenya with your photos.';
  }
};