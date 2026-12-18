/* ============================================================
   Contato — formulário funcional (abre o e-mail padrão já pronto)
   + botão de copiar o endereço + textos sensíveis ao idioma.
   ============================================================ */
(function () {
    'use strict';

    var EMAIL = 'danilochagasfonseca3@gmail.com';
    var S = function () {
        return window.SiteI18n || { t: function (k) { return k; }, getLang: function () { return 'pt'; } };
    };

    function toast(msg) {
        var el = document.createElement('div');
        el.textContent = msg;
        el.setAttribute('role', 'status');
        el.style.cssText = [
            'position:fixed', 'left:50%', 'bottom:30px', 'transform:translateX(-50%)',
            'background:#2a2a2a', 'color:#eaeaea', 'border:1px solid var(--accent)',
            'padding:10px 20px', 'border-radius:24px', 'font-size:14px',
            'z-index:9999', 'opacity:0', 'transition:opacity .3s'
        ].join(';');
        document.body.appendChild(el);
        requestAnimationFrame(function () { el.style.opacity = '1'; });
        setTimeout(function () {
            el.style.opacity = '0';
            setTimeout(function () { el.remove(); }, 300);
        }, 2600);
    }

    function init() {
        var form = document.getElementById('form-contato');
        var inpPara = document.getElementById('contato-para');
        var inpAssunto = document.getElementById('contato-assunto');
        var inpMsg = document.getElementById('contato-mensagem');
        var btnCopiar = document.getElementById('btn-copiar-email');
        if (!form || !inpAssunto) return;

        function atualizarStrings() {
            if (inpAssunto.getAttribute('data-custom') !== '1') {
                inpAssunto.value = S().t('cont.subjectDefault');
            }
            if (inpMsg) inpMsg.setAttribute('placeholder', S().t('cont.bodyPh'));
        }

        inpAssunto.addEventListener('input', function () {
            inpAssunto.setAttribute('data-custom', inpAssunto.value.trim() === '' ? '0' : '1');
        });

        inpAssunto.addEventListener('blur', function () {
            if (inpAssunto.value.trim() === '') {
                inpAssunto.value = S().t('cont.subjectDefault');
                inpAssunto.setAttribute('data-custom', '0');
            }
        });

        form.addEventListener('submit', function (ev) {
            ev.preventDefault();
            var assunto = inpAssunto.value.trim() || S().t('cont.subjectDefault');
            var corpo = inpMsg ? (inpMsg.value || '').trim() : '';
            var url = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(assunto);
            if (corpo) url += '&body=' + encodeURIComponent(corpo);
            window.location.href = url;
            toast(S().t('cont.sentToast'));
        });

        if (btnCopiar) {
            btnCopiar.addEventListener('click', function () {
                function ok() { toast(S().t('cont.copiedToast')); }
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(EMAIL).then(ok).catch(function () { fallback(); });
                } else {
                    fallback();
                }
                function fallback() {
                    var ta = document.createElement('textarea');
                    ta.value = EMAIL;
                    ta.style.position = 'fixed';
                    ta.style.opacity = '0';
                    document.body.appendChild(ta);
                    ta.select();
                    try { if (document.execCommand('copy')) ok(); } catch (e) {}
                    document.body.removeChild(ta);
                }
            });
        }

        document.addEventListener('site:langchange', atualizarStrings);
        atualizarStrings();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
