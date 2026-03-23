document.addEventListener('DOMContentLoaded', () => {

    // 1. LÓGICA DE LA FLAMA "HADES" (MODO PUNK)
    const fireBtn = document.getElementById('main-fire');
    const body = document.body;
    const ctaTitle = document.getElementById('cta-title');
    const fireInst = document.querySelector('.fire-instruction');
    let isPunkMode = false;

    if (fireBtn) {
        fireBtn.addEventListener('click', () => {
            if (!isPunkMode) {
                // Activar Modo Punk (Fondo Rojo, Texto Negro)
                body.classList.add('modo-punk');
                ctaTitle.innerText = "NO HAY VUELTA ATRÁS_BACK";
                fireInst.innerText = "ESTÁS ADVERTIDA";
                
                if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
                isPunkMode = true;
            } else {
                // Revertir (Modo Black)
                body.classList.remove('modo-punk');
                ctaTitle.innerText = "// ¿ENCENDEMOS LA CHISPA?";
                fireInst.innerText = "DALE CLICK//PRESS FLAME";
                isPunkMode = false;
            }
        });
    }

    // 2. LOG PARA CONFIRMAR CARGA (Estilo Lo-Fi)
    console.log(">> PERFIL_CÉSAR_DARK_LOADED..._v1.0");
});