/* ==========================================================================
   ToolBoxPro / I love tools - Video Tools (4 Tools)
   All processing happens locally in the browser via HTML5 Video & Canvas.
   ========================================================================== */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    const id = document.body.getAttribute('data-tool');
    if (id === 'video-to-frame') initVideoToFrame();
    else if (id === 'video-info') initVideoInfo();
    else if (id === 'video-mute') initVideoMute();
    else if (id === 'video-speed-player') initVideoSpeed();
  });

  // 1. Video to Frame / Screenshot
  function initVideoToFrame() {
    const fileEl = document.getElementById('vfFile');
    const video = document.getElementById('vfVideo');
    const canvas = document.getElementById('vfCanvas');
    const dl = document.getElementById('vfDownload');

    fileEl.addEventListener('change', function () {
      const f = this.files[0];
      if (!f) return;
      video.src = URL.createObjectURL(f);
      video.style.display = 'block';
    });

    document.getElementById('vfCapture').addEventListener('click', function () {
      if (!video.videoWidth) {
        window.ToolBox.showAlert('toolAlert', 'Please load a video first.', 'error');
        return;
      }
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext('2d').drawImage(video, 0, 0);
      dl.href = canvas.toDataURL('image/png');
      dl.style.display = 'inline-flex';
      window.ToolBox.showAlert('toolAlert', 'Captured frame (' + canvas.width + 'x' + canvas.height + ').', 'success');
    });
  }

  // 2. Video Metadata & Info
  function initVideoInfo() {
    const fileEl = document.getElementById('viFile');
    const video = document.createElement('video');
    fileEl.addEventListener('change', function () {
      const f = this.files[0];
      if (!f) return;
      video.preload = 'metadata';
      video.onloadedmetadata = function () {
        document.getElementById('viRes').textContent = video.videoWidth + ' x ' + video.videoHeight;
        document.getElementById('viDur').textContent = video.duration.toFixed(2) + ' s';
        document.getElementById('viSize').textContent = (f.size / (1024 * 1024)).toFixed(2) + ' MB';
        document.getElementById('viType').textContent = f.type || 'video/*';
        URL.revokeObjectURL(video.src);
      };
      video.src = URL.createObjectURL(f);
    });
  }

  // 3. Video Mute (Record muted WebM via Canvas)
  function initVideoMute() {
    const fileEl = document.getElementById('vmFile');
    const video = document.getElementById('vmVideo');
    const dl = document.getElementById('vmDownload');

    fileEl.addEventListener('change', function () {
      const f = this.files[0];
      if (!f) return;
      video.src = URL.createObjectURL(f);
      video.muted = true;
    });

    document.getElementById('vmBtn').addEventListener('click', function () {
      if (!video.src) {
        window.ToolBox.showAlert('toolAlert', 'Please upload a video first.', 'error');
        return;
      }
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 360;
      const ctx = canvas.getContext('2d');
      const stream = canvas.captureStream(30);
      const rec = new MediaRecorder(stream, { mimeType: 'video/webm' });
      const chunks = [];
      rec.ondataavailable = function (e) { if (e.data.size) chunks.push(e.data); };
      rec.onstop = function () {
        const blob = new Blob(chunks, { type: 'video/webm' });
        dl.href = URL.createObjectURL(blob);
        dl.style.display = 'inline-flex';
        window.ToolBox.showAlert('toolAlert', 'Muted WebM ready to download!', 'success');
      };

      video.currentTime = 0;
      video.play();
      rec.start();
      window.ToolBox.showAlert('toolAlert', 'Processing muted video...', 'success');

      function draw() {
        if (!video.paused && !video.ended) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          requestAnimationFrame(draw);
        } else if (rec.state === 'recording') {
          rec.stop();
        }
      }
      draw();
    });
  }

  // 4. Video Speed & Loop Player
  function initVideoSpeed() {
    const fileEl = document.getElementById('vsFile');
    const video = document.getElementById('vsVideo');
    const speedEl = document.getElementById('vsSpeed');
    const loopEl = document.getElementById('vsLoop');

    fileEl.addEventListener('change', function () {
      const f = this.files[0];
      if (!f) return;
      video.src = URL.createObjectURL(f);
      video.style.display = 'block';
    });
    speedEl.addEventListener('change', function () { video.playbackRate = parseFloat(this.value); });
    loopEl.addEventListener('change', function () { video.loop = this.checked; });
  }
})();
