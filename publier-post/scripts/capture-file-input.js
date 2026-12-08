// À exécuter avec l'outil JavaScript dans l'onglet LinkedIn, AVANT de cliquer sur l'icône photo (« Médias »).
// LinkedIn ouvre la fenêtre de choix de fichiers de l'ordinateur par un champ <input type=file> caché.
// Ce script garde ce champ dans la page : `find` le voit, et `file_upload` peut y déposer la photo.
if (!window.__claudePatched) {
  const keep = (input) => {
    input.setAttribute('data-claude-file', '1');
    if (!input.isConnected) { input.style.display = 'none'; document.body.appendChild(input); }
  };
  const click = HTMLInputElement.prototype.click;
  HTMLInputElement.prototype.click = function () {
    if (this.type === 'file') { keep(this); return; }
    return click.call(this);
  };
  const showPicker = HTMLInputElement.prototype.showPicker;
  if (showPicker) {
    HTMLInputElement.prototype.showPicker = function () {
      if (this.type === 'file') { keep(this); return; }
      return showPicker.call(this);
    };
  }
  window.__claudePatched = true;
}
'ok';
