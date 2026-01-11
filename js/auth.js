// REGISTER
const reg = document.getElementById('registerForm');
if (reg){
  reg.addEventListener('submit', e=>{
    e.preventDefault();
    localStorage.setItem(
      'edulotim_user',
      JSON.stringify({
        u: reg.regUser.value,
        p: reg.regPass.value
      })
    );
    alert('Register berhasil');
    location.href='login.html';
  });
}

// LOGIN
const log = document.getElementById('loginForm');
if (log){
  log.addEventListener('submit', e=>{
    e.preventDefault();
    const saved = JSON.parse(localStorage.getItem('edulotim_user'));
    if(!saved){alert('Belum ada akun');return;}
    if(saved.u===log.loginUser.value && saved.p===log.loginPass.value){
      localStorage.setItem('edulotim_login','1');
      location.href='home-user.html';
    }else alert('Username / Password salah');
  });
}

// LOGOUT
function logout(){
  localStorage.removeItem('edulotim_login');
  location.href='index.html';
}
