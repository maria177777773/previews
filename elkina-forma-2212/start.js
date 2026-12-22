// номер варианта ставится до отрисовки, чтобы не мелькал чужой экран
(()=>{const v=new URLSearchParams(location.search).get('v');const n=/^[1-4]$/.test(v)?v:'1';document.documentElement.dataset.v=n;window.fonS=[0,2.35,3.3,4.55,5.3][n];})();
