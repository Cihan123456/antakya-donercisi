// Ortak fiyat ve konum tanımları; koordinatlar 928 x 1648 referans görseline göre.
const GROUPS = [
 {id:'avantajli', title:'Avantajlı Menüler', rows:[
 ['antakyaMenu','Antakya Menü',320,790,668,172,59],['zurnaMenu','45 cm Zurna Menü',400,790,848,172,59],['aileMenu','4’lü Aile Menü',1000,790,1021,172,59],['aileZurna','45 cm 4’lü Zurna Menü',1250,790,1198,172,59],['sandvicMenu','Karışık Sandviç Menü',300,790,1383,172,59]]},
 {id:'durum', title:'Dürüm ve Ekmek Arası', rows:[
 ['antakyaDurum','Antakya Dürüm · 80 g',160,752,629,158,58],['zurna','45 cm Zurna · 120 g',230,752,780,158,58],['bazuka','55 cm Bazuka · 130 g',290,752,931,158,58],['yarimEkmek','Yarım Ekmek · 80 g',160,752,1082,158,58],['tombik','Tombik Döner · 80 g',160,752,1226,158,58]]},
 {id:'porsiyon',title:'Porsiyonlar',rows:[
 ['iskenderTek','Tavuk İskender — Tek',300,562,735,157,37,'small'],['iskenderBuyuk','Tavuk İskender — Büyük',380,771,735,157,37,'small'],['pilavTek','Pilav Üstü Döner — Tek',380,562,940,157,37,'small'],['pilavBuyuk','Pilav Üstü Döner — Büyük',425,771,940,157,37,'small'],['beyti','Tavuk Beyti Sarma',400,665,1140,191,56]]},
 {id:'atistirmalik',title:'Atıştırmalıklar ve Tatlı',rows:[
 ['atistirmalik','Atıştırmalık Tabağı',275,750,615,155,54],['sogan5','Soğan Halkası · 5 adet',75,756,762,139,52],['sogan10','Soğan Halkası · 10 adet',150,756,876,139,52],['sogan20','Soğan Halkası · 20 adet',200,756,996,139,52],['porsiyonPatates','Porsiyon Patates',200,756,1124,139,52],['kulahPatates','Külah Patates',120,756,1248,139,52],['tatli','Tatlı',60,756,1382,139,52]]},
 {id:'icecek',title:'İçecekler',rows:[
 ['ayranKucuk','Eker Ayran — Küçük',30,722,612,163,64,'dark'],['ayranBuyuk','Eker Ayran — Büyük',50,722,744,163,64,'dark'],['kolaSise','Coca-Cola Şişe · 200 ml',50,722,878,163,64,'dark'],['kutu','Kutu İçecekler · 330 ml',70,722,1010,163,64,'dark'],['litre','İçecekler · 1 L',100,722,1144,163,64,'dark'],['sadeSoda','Sade Soda',25,722,1276,163,64,'dark'],['meyveliSoda','Meyveli Soda',30,722,1409,163,64,'dark']]}
];
const DEFAULT_PRICES=Object.fromEntries(GROUPS.flatMap(g=>g.rows.map(r=>[r[0],r[2]])));
const money=n=>new Intl.NumberFormat('tr-TR',{maximumFractionDigits:2}).format(n)+' TL';
const validPrice=n=>typeof n==='number'&&Number.isFinite(n)&&n>=0&&n<=99999&&Math.round(n*100)/100===n;
const normalizeData=d=>({ga4:/^G-[A-Z0-9]+$/.test(d?.ga4||'')?d.ga4:'',updatedAt:typeof d?.updatedAt==='string'?d.updatedAt:'',prices:Object.fromEntries(Object.entries(DEFAULT_PRICES).map(([k,v])=>[k,validPrice(d?.prices?.[k])?d.prices[k]:v]))});
