(function(){
  const stations = [
    'North Ave.', 'Quezon Ave.', 'GMA', 'Monumento', 'Cubao', 'Santolan', 'Ortigas', 'Buendia', 'Taft', 'Alabang'
  ];

  function qs(id){return document.getElementById(id)}

  function populateSelects(){
    const pickup = qs('pickup');
    const dropoff = qs('dropoff');
    if(!pickup || !dropoff) return;
    stations.forEach(s=>{
      const o1 = document.createElement('option'); o1.value = s; o1.textContent = s; pickup.appendChild(o1);
      const o2 = document.createElement('option'); o2.value = s; o2.textContent = s; dropoff.appendChild(o2);
    });
    pickup.selectedIndex = 0; dropoff.selectedIndex = stations.length-1;
  }

  function fareBetween(a,b,discount){
    const i = stations.indexOf(a);
    const j = stations.indexOf(b);
    if(i<0||j<0) return null;
    const stops = Math.abs(i-j);
    const base = 50;
    const perStop = 18; 
    let fare = base + (stops * perStop);
    if(discount) fare = fare * 0.8; 
    return fare.toFixed(2);
  }

  function setupFarePage(){
    if(!qs('pickup')) return;
    populateSelects();
    const regularBtn = qs('regularBtn');
    const discountBtn = qs('discountBtn');
    const fareAmount = qs('fareAmount');
    function showFare(discount){
      const p = qs('pickup').value; const d = qs('dropoff').value;
      if(p===d){ fareAmount.textContent = '0.00'; return; }
      const f = fareBetween(p,d,discount);
      fareAmount.textContent = f!==null?f:'—';
    }
    regularBtn.addEventListener('click',()=>showFare(false));
    discountBtn.addEventListener('click',()=>showFare(true));
    
    showFare(false);
  }

  function saveUser(user){
    const users = JSON.parse(localStorage.getItem('users')||'[]');
    users.push(user); localStorage.setItem('users',JSON.stringify(users));
    localStorage.setItem('lastCreatedUser', user.username);
  }

  function setupRegisterPage(){
    const form = qs('registerForm'); if(!form) return;
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const user = {
        firstName: qs('firstName').value.trim(),
        lastName: qs('lastName').value.trim(),
        age: qs('age').value,
        contact: qs('contact').value.trim(),
        email: qs('email').value.trim(),
        username: qs('username').value.trim(),
        password: qs('password').value
      };
      if(!user.firstName || !user.lastName || !user.email || !user.username || !user.password){
        alert('Please fill required fields'); return;
      }
     
      saveUser(user);
      
      location.href = 'confirm.html?u=' + encodeURIComponent(user.username);
    });
  }

  function qsParam(name){
    const params = new URLSearchParams(location.search);
    return params.get(name);
  }

  function setupConfirmPage(){
    const el = qs('createdUser'); if(!el) return;
    let u = qsParam('u') || localStorage.getItem('lastCreatedUser');
    if(!u) { el.textContent = 'No user information found.'; return; }
    el.textContent = 'Account for ' + u + ' has been created. A verification email would be sent in a real app.';
    const link = qs('verifyLink'); if(link) link.href = '#verified-' + encodeURIComponent(u);
  }

  document.addEventListener('DOMContentLoaded', function(){
    setupFarePage();
    setupRegisterPage();
    setupConfirmPage();
  });

})();
