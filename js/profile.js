/* Optional local-only profile. No account, password, network request, or access gate. */
(function(){
  'use strict';
  const STORAGE_KEY='beelim-local-profile-v1';
  const actions=document.querySelector('.top-actions');
  if(!actions)return;

  function readProfile(){
    try{
      const value=JSON.parse(localStorage.getItem(STORAGE_KEY)||'null');
      if(value&&typeof value.firstName==='string'&&typeof value.lastName==='string')return value;
    }catch(_){/* localStorage may be unavailable; learning remains usable. */}
    return null;
  }
  function saveProfile(profile){
    try{localStorage.setItem(STORAGE_KEY,JSON.stringify(profile));return true;}catch(_){return false;}
  }

  const registerButton=document.createElement('button');
  registerButton.type='button';
  registerButton.className='profile-register button button-primary button-small';
  registerButton.textContent='Ro‘yxatdan o‘tish';
  registerButton.setAttribute('aria-haspopup','dialog');
  const identity=document.createElement('div');
  identity.className='profile-identity';
  identity.setAttribute('aria-live','polite');
  const name=document.createElement('span');
  name.className='profile-name';
  const logoutButton=document.createElement('button');
  logoutButton.type='button';
  logoutButton.className='profile-logout';
  logoutButton.textContent='Chiqish';
  logoutButton.setAttribute('aria-label','Mahalliy profildan chiqish');
  identity.append(name,logoutButton);
  actions.append(registerButton,identity);

  const dialog=document.createElement('dialog');
  dialog.className='profile-dialog';
  dialog.setAttribute('aria-labelledby','profileTitle');
  dialog.innerHTML='<form class="profile-form"><div class="profile-dialog-head"><span class="eyebrow">BeeLIM mahalliy profil</span><h2 id="profileTitle">Ro‘yxatdan o‘tish</h2><p>Bu faqat ushbu brauzerda saqlanadigan mahalliy profil. Bu haqiqiy onlayn hisob emas.</p></div><label for="profileFirstName">Ism</label><input id="profileFirstName" name="firstName" type="text" autocomplete="given-name" maxlength="60" required><label for="profileLastName">Familiya</label><input id="profileLastName" name="lastName" type="text" autocomplete="family-name" maxlength="60" required><p class="profile-error" role="status" aria-live="polite"></p><div class="profile-form-actions"><button class="button button-primary" type="submit">Ro‘yxatdan o‘tish</button><button class="button button-light" type="button" data-profile-cancel>Bekor qilish</button></div></form>';
  document.body.appendChild(dialog);
  const form=dialog.querySelector('form');
  const firstInput=dialog.querySelector('#profileFirstName');
  const lastInput=dialog.querySelector('#profileLastName');
  const error=dialog.querySelector('.profile-error');
  const cancel=dialog.querySelector('[data-profile-cancel]');
  const toast=document.getElementById('toast');

  function notify(message){
    if(toast){toast.textContent=message;toast.classList.add('show');window.setTimeout(()=>toast.classList.remove('show'),3500);}
  }
  function renderProfile(){
    const profile=readProfile();
    registerButton.hidden=!!profile;
    identity.hidden=!profile;
    if(profile)name.textContent=profile.firstName+' '+profile.lastName;
  }
  registerButton.addEventListener('click',()=>{
    error.textContent='';form.reset();
    if(typeof dialog.showModal==='function')dialog.showModal();
    else dialog.setAttribute('open','');
    firstInput.focus();
  });
  cancel.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const firstName=firstInput.value.trim();
    const lastName=lastInput.value.trim();
    if(!firstName){firstInput.setCustomValidity('Ismingizni kiriting.');firstInput.reportValidity();firstInput.setCustomValidity('');return;}
    if(!lastName){lastInput.setCustomValidity('Familiyangizni kiriting.');lastInput.reportValidity();lastInput.setCustomValidity('');return;}
    const profile={firstName,lastName};
    if(!saveProfile(profile)){error.textContent='Profilni saqlab bo‘lmadi. Brauzeringizda mahalliy xotira yoqilganini tekshiring.';return;}
    renderProfile();dialog.close();notify('Xush kelibsiz, '+firstName+' '+lastName+'!');
  });
  logoutButton.addEventListener('click',()=>{
    try{localStorage.removeItem(STORAGE_KEY);}catch(_){}
    renderProfile();notify('Mahalliy profil o‘chirildi. Fanlar va darslardan foydalanishda davom etishingiz mumkin.');
  });
  renderProfile();
})();
