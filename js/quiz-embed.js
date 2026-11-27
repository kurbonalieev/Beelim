/* Embed the original 100-term philosophy quiz in its dedicated BeeLIM lesson. */
(function(){
  function mountOriginalQuiz(){
    const match=location.hash.match(/^#\/lesson\/([^/?]+)/);
    if(!match)return;
    const lesson=window.BEELIM_DATA?.lessons.find(item=>item.id===decodeURIComponent(match[1]));
    if(!lesson||!lesson.externalQuizUrl)return;
    const container=document.getElementById('lessonQuiz');
    if(!container||container.dataset.originalQuizMounted==='true')return;
    container.dataset.originalQuizMounted='true';
    container.innerHTML='<h2>100 ta falsafiy atama</h2><p>Atamani ta’rifi bilan moslang. Javoblar va natijalar ushbu qurilmada, ro‘yxatdan o‘tmasdan ishlaydi.</p><iframe title="100 ta falsafiy atama interaktiv testi" src="'+lesson.externalQuizUrl+'" loading="lazy" style="display:block;width:100%;height:min(1100px,140vh);min-height:760px;border:0;border-radius:16px;background:#f4f6fa" allow="fullscreen"></iframe>';
  }
  window.addEventListener('hashchange',()=>setTimeout(mountOriginalQuiz,0));
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(mountOriginalQuiz,0));
  else setTimeout(mountOriginalQuiz,0);
})();
