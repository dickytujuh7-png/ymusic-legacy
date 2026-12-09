(function () {
  var history = [];
  var keyInput = document.getElementById('apiKey');
  var modelInput = document.getElementById('model');
  var status = document.getElementById('status');
  var messages = document.getElementById('messages');
  var settings = document.getElementById('settings');

  function savedKey() {
    try { return localStorage.getItem('openai_api_key') || ''; }
    catch (e) { return ''; }
  }
  keyInput.value = savedKey();

  function addMessage(role, text) {
    var node = document.createElement('div');
    node.className = 'message ' + role;
    node.textContent = text;
    messages.appendChild(node);
    messages.scrollTop = messages.scrollHeight;
  }
  function setStatus(text) { status.textContent = text; }

  document.getElementById('settingsBtn').onclick = function () {
    settings.style.display = settings.style.display === 'none' ? 'block' : 'none';
  };
  document.getElementById('saveKey').onclick = function () {
    try {
      localStorage.setItem('openai_api_key', keyInput.value.replace(/^\\s+|\\s+$/g, ''));
      setStatus('API key tersimpan di perangkat.');
    } catch (e) { setStatus('Gagal menyimpan API key: ' + e.message); }
  };

  function requestOpenAI(input, callback) {
    var key = savedKey();
    if (!key) { callback(new Error('Masukkan dan simpan API key terlebih dahulu.')); return; }
    var xhr = new XMLHttpRequest();
    xhr.open('POST', 'https://api.openai.com/v1/responses', true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.setRequestHeader('Authorization', 'Bearer ' + key);
    xhr.onreadystatechange = function () {
      if (xhr.readyState !== 4) return;
      if (xhr.status < 200 || xhr.status >= 300) {
        callback(new Error('HTTP ' + xhr.status + ': ' + (xhr.responseText || 'Permintaan gagal')));
        return;
      }
      try {
        var data = JSON.parse(xhr.responseText);
        var answer = '';
        if (data.output && data.output.length) {
          for (var i = 0; i < data.output.length; i++) {
            var item = data.output[i];
            if (item.content) {
              for (var j = 0; j < item.content.length; j++) {
                if (item.content[j].type === 'output_text') answer += item.content[j].text;
              }
            }
          }
        }
        callback(null, answer || '(Tidak ada teks jawaban dari API)');
      } catch (e) { callback(new Error('Respons API tidak dapat dibaca: ' + e.message)); }
    };
    xhr.send(JSON.stringify({ model: modelInput.value || 'gpt-4.1-mini', input: input }));
  }

  document.getElementById('testKey').onclick = function () {
    setStatus('Menguji koneksi...');
    requestOpenAI('Balas hanya dengan: koneksi berhasil', function (err, answer) {
      setStatus(err ? err.message : 'Berhasil: ' + answer);
    });
  };

  document.getElementById('send').onclick = function () {
    var field = document.getElementById('prompt');
    var text = field.value.replace(/^\\s+|\\s+$/g, '');
    if (!text) return;
    field.value = '';
    addMessage('user', text);
    history.push({ role: 'user', content: text });
    setStatus('Menghubungi OpenAI...');
    requestOpenAI(history, function (err, answer) {
      if (err) {
        addMessage('assistant', 'Gagal: ' + err.message);
        setStatus('Permintaan gagal.');
        return;
      }
      addMessage('assistant', answer);
      history.push({ role: 'assistant', content: answer });
      setStatus('Siap.');
    });
  };

  document.getElementById('prompt').onkeydown = function (e) {
    if (e.keyCode === 13 && !e.shiftKey) {
      e.preventDefault();
      document.getElementById('send').click();
    }
  };
}());
