/* Đoạn mã render-seek.mjs chèn vào index.html của bundle tạm (không ảnh hưởng bản render bằng Remotion).
   1. seek2mp4 0.2.x coi composition đã mount khi window.remotion_setFrame đổi sang hàm khác; Remotion 4.0.535
      giữ nguyên một hàm cho cả hai chế độ nên luôn báo "did not mount within 30 s". Getter dưới đây trả hàm bọc mới
      ngay khi composition xuất hiện trong #remotion-canvas.
   2. seek2mp4 không có --scale: khi SCALE khác 1, báo kích thước đã phóng cho seek2mp4, trả kích thước gốc cho
      Remotion, phóng khung bằng CSS và nâng devicePixelRatio để canvas WebGL dựng đúng độ phân giải. */
(function (SCALE) {
  var realMode, realCalc, realFrame, mode, cache, cacheKey;
  var up = function (n) { return Math.round(n * SCALE); };

  Object.defineProperty(window, 'remotion_setBundleMode', {
    configurable: true,
    set: function (v) { realMode = v; },
    get: function () {
      return realMode && function (state) {
        mode = state.type;
        if (SCALE !== 1 && mode === 'composition') {
          state = Object.assign({}, state, {
            compositionWidth: Math.round(state.compositionWidth / SCALE),
            compositionHeight: Math.round(state.compositionHeight / SCALE),
          });
          // Khung chứa phải giữ kích thước gốc: để rộng theo cửa sổ đã phóng thì phần tử canh giữa bị lệch
          var box = document.getElementById('video-container');
          box.style.width = state.compositionWidth + 'px';
          box.style.height = state.compositionHeight + 'px';
        }
        return realMode(state);
      };
    },
  });

  Object.defineProperty(window, 'remotion_setFrame', {
    configurable: true,
    set: function (v) { realFrame = v; cache = undefined; },
    get: function () {
      if (typeof realFrame !== 'function') return realFrame;
      var canvas = document.getElementById('remotion-canvas');
      var mounted = mode === 'composition' && !!canvas && canvas.childElementCount > 0;
      if (!cache || mounted !== cacheKey) {
        cacheKey = mounted;
        cache = function () { return realFrame.apply(this, arguments); };
      }
      return cache;
    },
  });

  if (SCALE === 1) return;
  Object.defineProperty(window, 'devicePixelRatio', {configurable: true, get: function () { return SCALE; }});
  Object.defineProperty(window, 'remotion_calculateComposition', {
    configurable: true,
    set: function (v) { realCalc = v; },
    get: function () {
      return realCalc && function () {
        return Promise.resolve(realCalc.apply(this, arguments)).then(function (m) {
          return Object.assign({}, m, {width: up(m.width), height: up(m.height)});
        });
      };
    },
  });
  document.addEventListener('DOMContentLoaded', function () {
    var style = document.createElement('style');
    style.textContent = '#video-container{transform:scale(' + SCALE + ');transform-origin:0 0}html,body{width:100%;height:100%;overflow:hidden}';
    document.head.appendChild(style);
  });
})(__SCALE__);
