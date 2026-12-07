/* 新PMVV グループマップの掲載施設 */
(function(rows,businesses){
 const facilities=document.querySelector("[data-division-facilities]");
 if(facilities){
  const list=document.createElement("ul");
  list.className="rev-list division-facilities";
  for(const [region,town,category,name,address,href] of rows){
   if(category!==facilities.dataset.divisionFacilities)continue;
   const item=document.createElement("li");
   const title=document.createElement(href?"a":"strong");
   title.textContent=name;
   if(href)title.href=href;
   const location=document.createElement("span");
   location.textContent=region+town+address;
   item.append(title,location);
   list.append(item);
  }
  facilities.append(list);
 }
 const map=document.querySelector('[data-pmvv-map]');
 if(!map)return;
 const pref=map.querySelector('#pmvv-pref'),city=map.querySelector('#pmvv-city'),business=map.querySelector('#pmvv-business');
 const count=map.querySelector('[data-pmvv-count]'),results=map.querySelector('[data-pmvv-results]');
 const options=(select,values)=>select.replaceChildren(new Option('すべて',''),...values.map(value=>new Option(value,value)));
 const unique=values=>[...new Set(values)];
 const areaLinks={'稲美町':'inami','加古川市':'kakogawa','高砂市':'takasago','天理市':'tenri'};
 const prefs=unique(rows.map(row=>row[0]));
 options(pref,prefs);options(business,businesses);
 const requestedBusiness=new URLSearchParams(location.search).get("mapBusiness");
 if(businesses.includes(requestedBusiness))business.value=requestedBusiness;
 function cities(){
  const previous=city.value;
  const names=unique(rows.filter(row=>!pref.value||row[0]===pref.value).map(row=>row[1]));
  options(city,names);
  if(names.includes(previous))city.value=previous;
 }
 function link(url,label){const a=document.createElement('a');a.href=url;a.textContent=label;return a;}
 function render(){
  const matching=rows.filter(row=>(!pref.value||row[0]===pref.value)&&(!city.value||row[1]===city.value)&&(!business.value||row[2]===business.value));
  count.textContent=matching.length?matching.length+'件の施設':'条件に合う施設はありません。';
  const regionBlocks=prefs.filter(region=>matching.some(row=>row[0]===region)).map(region=>{
   const details=document.createElement('details');
   details.open=!!(pref.value||city.value||business.value);
   const summary=document.createElement('summary'); summary.textContent=region+'の施設';
   details.append(summary);
   const list=document.createElement('ul');
   for(const [area,town,category,name,address,href] of matching.filter(row=>row[0]===region)){
    const item=document.createElement('li');
    const label=document.createElement('small');label.textContent=category;
    const nameLabel=document.createElement('strong');nameLabel.append(href?link(href,name+'の施設案内'):name);
    const location=document.createElement('span');location.textContent=area+town+address;
    item.append(label,nameLabel,location);
    list.append(item);
   }
   details.append(list);
   if(!business.value||business.value==='障がい福祉'){
    const municipal=unique(matching.filter(row=>row[0]===region&&row[2]==='障がい福祉').map(row=>row[1]));
    for(const town of municipal)if(areaLinks[town])details.append(link('welfare.html#'+areaLinks[town],town+'の障がい福祉施設一覧へ'));
   }
   return details;
  });
  results.replaceChildren(...regionBlocks);
 }
 pref.addEventListener('change',()=>{cities();render();});
 city.addEventListener('change',render);business.addEventListener('change',render);
 cities();render();
})([
  ["大阪府","大阪市","美容医療","ミセルクリニック大阪梅田院","北区梅田1-8-17 大阪第一生命ビルディング19階"],
  ["大阪府","大阪市","美容医療","Reviosメンズクリニック大阪梅田院","北区梅田1-8-17 大阪第一生命ビルディング19階"],
  ["大阪府","大阪市","美容医療","アートメイクスタジオ大阪梅田院","北区梅田1-8-17 大阪第一生命ビルディング19階"],
  ["大阪府","大阪市","美容医療","Reviosメンズクリニック心斎橋院","中央区西心斎橋1-1-10 プレリー心斎橋ビル6階"],
  ["大阪府","忠岡町","美容医療","ただおかメディカルクリニック美容医療","忠岡東1丁目39-29"],
  ["大阪府","吹田市","在宅診療","さわらび診療所","片山町1丁目4-15"],
  ["大阪府","忠岡町","外来診療","ただおかメディカルクリニック","忠岡東1丁目39-29","facility.html"],
  ["大阪府","忠岡町","介護","ただおかメディカルクリニック 通所リハビリテーション・介護予防通所リハビリテーション","忠岡東1丁目39-29"],
  ["大阪府","忠岡町","介護","ただおかメディカルクリニック 訪問リハビリテーション・介護予防訪問リハビリテーション","忠岡東1丁目39-29"],
  ["大阪府","忠岡町","介護","ケアプランセンターさつき通り","忠岡東一丁目15-31 勝仁ビル301号"],
  ["大阪府","忠岡町","介護","ヘルパーステーションさつき通り","忠岡東一丁目15-31 勝仁ビル301号"],
  ["大阪府","忠岡町","介護","訪問看護ステーションさつき通り","忠岡東一丁目15-31 勝仁ビル301号"],
  ["大阪府","忠岡町","介護","ナーシングホーム忠岡さつき通り","忠岡東1丁目39-29"],
  ["兵庫県","西宮市","美容医療","たろうメディカルクリニック美容皮膚科","神楽町11-25 STATION BUILDING 3F"],
  ["兵庫県","西宮市","在宅診療","たろうメディカルクリニック在宅診療部","上町5-7 ホワイエ西宮ビル5階"],
  ["兵庫県","尼崎市","在宅診療","尼崎ホームケアクリニック","南武庫之荘1-19-28"],
  ["兵庫県","神戸市","在宅診療","神戸ヒロ在宅クリニック","灘区森後町3丁目3-16 ホヌ森後町2階"],
  ["兵庫県","尼崎市","外来診療","たちばなファミリー耳鼻咽喉科クリニック","七松町1-2-1-302 フェスタ立花北館3F"],
  ["兵庫県","西宮市","外来診療","木内女性クリニック","高松町4番8号の302"],
  ["兵庫県","稲美町","障がい福祉","SORATOいなみ","六分一1362-83","welfare-inami-4.html"],
  ["兵庫県","稲美町","障がい福祉","SORATOいなみ第二教室","六分一1362-83-3","welfare-inami-1.html"],
  ["兵庫県","稲美町","障がい福祉","UMIEいなみ","六分一1362-83","welfare-inami-2.html"],
  ["兵庫県","稲美町","障がい福祉","UMIEいなみ第二教室","六分一1362-83-3","welfare-inami-3.html"],
  ["兵庫県","稲美町","障がい福祉","BLOOMいなみ","六分一1362-83-3","welfare-inami-5.html"],
  ["兵庫県","加古川市","障がい福祉","ジョブカレッジかこがわ","野口町長砂1174-1","welfare-kakogawa-1.html"],
  ["兵庫県","加古川市","障がい福祉","カラダキッズかこがわ","野口町良野112-1","welfare-kakogawa-2.html"],
  ["兵庫県","加古川市","障がい福祉","Hinodeシェアホーム加古川","野口町良野9番1","welfare-kakogawa-5.html"],
  ["兵庫県","加古川市","障がい福祉","相談支援NOAH加古川","野口町良野9番1","welfare-kakogawa-6.html"],
  ["兵庫県","高砂市","障がい福祉","就労継続支援B型 のじぎく高砂","伊保港町2丁目7-13","welfare-takasago-1.html"],
  ["兵庫県","稲美町","障がい福祉","就労継続支援B型 のじぎく稲美","六分一1362-83","welfare-inami-6.html"],
  ["兵庫県","稲美町","障がい福祉","就労継続支援A型 こすもす稲美","六分一1362-83"],
  ["兵庫県","加古川市","障がい福祉","就労継続支援B型 のじぎく加古川","野口町良野7-9","welfare-kakogawa-4.html"],
  ["奈良県","天理市","障がい福祉","SORATOてんり","川原城町812番地1（1階）","welfare-tenri-1.html"],
  ["奈良県","天理市","障がい福祉","UMIEてんり","川原城町812番地1（1階）","welfare-tenri-2.html"],
  ["奈良県","天理市","障がい福祉","BLOOMてんり","川原城町812番地1（1階）","welfare-tenri-3.html"],
  ["奈良県","天理市","障がい福祉","カラダキッズてんり","櫟本町645番地1","welfare-tenri-4.html"],
  ["奈良県","天理市","障がい福祉","Hinodeシェアホーム天理1・2号棟","田部町160-1","welfare-tenri-5.html"],
  ["奈良県","天理市","障がい福祉","Hinodeシェアホーム天理3号棟","田井庄町689番地（プライムヒルズ）","welfare-tenri-6.html"],
  ["奈良県","天理市","介護","エミフル訪問看護ステーションてんり","富堂町223番8"],
  ["東京都","渋谷区","美容医療","CZEN EBISU CLINIC","恵比寿南2-3-14 キュープラザ恵比寿南6F"],
  ["東京都","渋谷区","美容医療","アートメイクラボ恵比寿院","恵比寿南2-3-14 キュープラザ恵比寿南6F"]
], ["外来診療","介護","美容医療","在宅診療","障がい福祉"]);
