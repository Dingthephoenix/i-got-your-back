/* ===== 丁丁&小蜗 · 街道与消息（完整四幕连贯版） ===== */
(() => {
  const IMG = {
    bg_street:         'assets/ep2/bg_street.jpg',
    bg_scenic_street:  'assets/ep2/bg_scenic_street.jpg?v=2',
    dd_front_phone:    'assets/ep2/dd_front_phone.png?v=2',
    dd_front_surprise: 'assets/ep2/dd_front_surprise.png',
    dd_front_stunned:  'assets/ep2/dd_front_stunned.png',
    dd_front_neutral:      'assets/ep2/dd_front_neutral.png',
    dd_front_sigh:         'assets/ep2/dd_front_sigh.png',
    dd_front_calm_forward: 'assets/ep2/dd_front_calm_forward.png?v=2',
    dd_front_walk_ahead:   'assets/ep2/dd_front_walk_ahead.png',
    dd_front_walk_amazed:  'assets/ep2/dd_front_walk_amazed.png',
    dd_front_smile:        'assets/ep2/dd_front_smile.png',
    dd_front_wistful:      'assets/ep2/dd_front_wistful.png?v=3',
    dd_front_lookup:       'assets/ep2/dd_front_lookup.png?v=2',
    dd_front_lookup_smile: 'assets/ep2/dd_front_lookup_smile.png',
    dd_front_relieved:     'assets/ep2/dd_front_relieved.png',
    cg_xw_office:          'assets/ep2/cg_xw_office.jpg?v=2',
    cg_xw_shocked:         'assets/ep2/cg_xw_shocked.jpg',
    cg_xw_tears:           'assets/ep2/cg_xw_tears.jpg?v=2',
    cg_xw_kb_rest:         'assets/ep2/cg_xw_kb_rest.jpg',
    cg_xw_moved:           'assets/ep2/cg_xw_moved.jpg?v=3',
    cg_xw_type1:           'assets/ep2/cg_xw_type1.jpg?v=3',
    cg_xw_type2:           'assets/ep2/cg_xw_type2.jpg?v=3',
    cg_xw_cover_face:      'assets/ep2/cg_xw_cover_face.jpg?v=2',
    cg_letter_bg:          'assets/ep2/cg_letter_bg.jpg?v=2',
    letter_pen:            'assets/ep2/letter_pen.png',
    avatar_dd:             'assets/ep2/avatar_dd.png',
    avatar_xw:             'assets/ep2/avatar_xw.png',
  };
  const NAMES = { dd: '丁丁', xw: '小蜗' };

  /* -------- 完整连贯剧本（片段一 → 二 → 三 → 四 → 信纸） -------- */
  const SCRIPT = [
    // ===== 片段一 =====
    { bg: 'bg_street', walking: true, left: 'dd_front_phone', leftPos: 'center', music: 'calm', fx: 'walk', text: '（傍晚的街道上，小丁一个人沿着路灯慢慢走着。）' },
    { walking: false, fx: 'notify', text: '（手机突然震了一下，他停下脚步，低头看了一眼小蜗发来的微信。）' },
    { fx: 'showWeChat', text: '（手机屏幕上，赫然弹出了一行消息——）' },
    { left: 'dd_front_stunned', leftPos: 'left', fx: 'stun', text: '（小丁愣了一下）' },
    { who: 'dd', text: '……' },
    { left: 'dd_front_neutral', leftPos: 'left', fx: 'typeReply', text: '（沉默片刻后，小丁还是冷静地回复了小蜗）' },
    { who: 'dd', fx: 'sigh', text: '（小蜗在担忧什么呢）' },
    { fx: 'hidePhone', left: 'dd_front_walk_ahead', leftPos: 'center', text: '（小丁收起手机，接着往前走）' },

    // ===== 片段二 =====
    { bg: 'bg_street', walking: false, left: 'dd_front_walk_amazed', leftPos: 'center', music: 'calm', fx: 'spotView', text: '（过了一个转角，忽然小丁被眼前的景色惊呆了）' },
    { left: null, bg: 'bg_scenic_street', walking: true, music: 'warm', fx: 'scenicReveal', text: '（拐过街角，眼前的傍晚街景好漂亮——晚霞和满树暖黄的星星灯一路铺满整条长街。）' },
    { walking: false, left: 'dd_front_smile', leftPos: 'center', text: '（小丁掏出手机，想拍下来发给小蜗）' },
    { fx: 'takePhoto' },
    { fx: 'showPart2Msgs', text: '（可是这时，小丁正在和小蜗聊一些不太开心的话题）' },
    { fx: 'backToFace', left: 'dd_front_wistful', leftPos: 'center', who: 'dd', text: '（一会儿再发给她吧。）' },
    { who: 'dd', left: 'dd_front_lookup', leftPos: 'center', fx: 'lookSky', text: '（小蜗的这段经历感觉真的很难过，好希望她能释怀）' },
    { who: 'dd', text: '（怎么样能让小蜗开心一点呢……）' },
    { who: 'dd', left: 'dd_front_lookup_smile', leftPos: 'center', fx: 'lookupSmile', text: '（虽然我没法帮小蜗释怀她的过往经历，但是我想把我眼中看到的美好都分享给她，希望她能往前看，世界还有太多太多美好）' },
    { who: 'dd', left: 'dd_front_phone', leftPos: 'left', fx: 'sendWarmReply', text: '（希望小蜗能get到我的心）' },

    // ===== 片段三：分镜切换到办公室的小蜗 =====
    { fx: 'cutToXiaowo', music: 'warm', text: '（小蜗在办公室收到了丁丁发来的消息）' },
    { fx: 'xwShocked', text: '（刚刚还在难过的小蜗，看到丁丁的消息，突然被触动了一下）' },
    { cg: 'cg_xw_tears', fx: 'xwTears', text: '（紧接着，眼泪一下子浸润了她的眼眶。）' },
    { fx: 'xwReply', text: '（小蜗有种难言的感动，感觉自己的情绪被深深地看见了）' },
    { cg: 'cg_xw_cover_face', fx: 'xwCoverFace', text: '（这一刻，小蜗觉得自己纠结很久的心结好像瞬间被打开了）' },

    // ===== 片段四：傍晚街头的丁丁 + 钢笔写信收尾 =====
    { fx: 'cutBackToDing', music: 'warm', text: '（看到小蜗的回复，丁丁欣慰地笑了，看来小蜗get到了他眼中的感动）' },
    { who: 'dd', left: 'dd_front_relieved', leftPos: 'left', fx: 'ddSendComfort', text: '（小蜗，我想让你知道，我想永远在你需要的时候，陪着你）' },
    { fx: 'showLetter', music: 'letter', salutation: '致小蜗：', letter: '可能因为我们有着相似的人格底色，所以我感觉我总能看见你心底所需要的东西，我会用我的方式去好好地接住你，希望你的人生有了我以后，可以不用再自己扛着很多的心理负担，我就在你身边，I\u00A0got\u00A0your\u00A0back～' },
    { fx: 'end' },
  ];

  const $ = id => document.getElementById(id);
  const stage = $('stage'), camera = $('camera');
  const bgLayers = [$('bgA'), $('bgB')]; let bgIdx = 0;
  const cgLayers = [$('cgA'), $('cgB')]; let cgIdx = 0;
  const spriteLeft = $('spriteLeft');
  const breathPuff = $('breathPuff');
  const dimmer = $('dimmer');
  const phoneWrap = $('phoneWrap'), phoneFrame = $('phoneFrame');
  const wxScreen = $('wxScreen'), camScreen = $('camScreen'), wxChat = $('wxChat');
  const wxTime1 = $('wxTime1'), msgXw1 = $('msgXw1'), msgDd1 = $('msgDd1');
  const wxTime2 = $('wxTime2'), msgXw2 = $('msgXw2'), msgXw3 = $('msgXw3'), msgXw4 = $('msgXw4');
  const msgDd2 = $('msgDd2'), msgDd3 = $('msgDd3'), msgDdPhoto = $('msgDdPhoto'), msgDd3b = $('msgDd3b'), msgDd3c = $('msgDd3c');
  const msgXw5 = $('msgXw5'), msgXw6 = $('msgXw6'), msgDd4 = $('msgDd4');
  const wxInput = $('wxInput'), wxInputText = $('wxInputText'), wxCursor = $('wxCursor'), wxSend = $('wxSend');
  const pcWxWrap = $('pcWxWrap'), pcWxChat = $('pcWxChat');
  const pcMsgDdPhoto = $('pcMsgDdPhoto'), pcMsgDd1 = $('pcMsgDd1'), pcMsgDd2 = $('pcMsgDd2');
  const pcMsgXw1 = $('pcMsgXw1'), pcMsgXw2 = $('pcMsgXw2');
  const pcWxInputText = $('pcWxInputText'), pcWxCursor = $('pcWxCursor'), pcWxSend = $('pcWxSend');
  const camFocus = $('camFocus'), camFlash = $('camFlash'), camShutter = $('camShutter'), camThumb = $('camThumb');
  const textbox = $('textbox'), nametag = $('nametag'), textEl = $('text'), arrow = $('nextArrow');
  const letterWrap = $('letterWrap'), letterSalText = $('letterSalText'), letterSalAnchor = $('letterSalAnchor'), letterText = $('letterText'), letterPenAnchor = $('letterPenAnchor'), letterPen = $('letterPen'), letterHeart = $('letterHeart');
  const tapHint = $('tapHint');
  const flash = $('flash'), fade = $('fade');

  function fit() {
    const s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    stage.style.transform = `translate(-50%, -50%) scale(${s})`;
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', () => setTimeout(fit, 200));
  fit();

  function preload() {
    const list = Object.entries(IMG);
    let done = 0;
    return new Promise(res => {
      list.forEach(([, src]) => {
        const im = new Image();
        im.onload = im.onerror = () => { if (++done === list.length) res(); };
        im.src = src;
      });
    });
  }

  let idx = -1, busy = false, typing = false, typeTimer = null, fullText = '';
  let letterTyping = false, letterTimer = null, fullSalutation = '', fullLetter = '';
  let started = false;

  const wait = ms => new Promise(r => setTimeout(r, ms));

  function setBg(key, walking = false) {
    const cur = bgLayers[bgIdx];
    if (cur.dataset.key === key && cur.classList.contains('show')) {
      cur.classList.toggle('walking', !!walking);
      return;
    }
    const next = bgLayers[1 - bgIdx];
    next.style.backgroundImage = `url(${IMG[key]})`;
    next.dataset.key = key;
    next.classList.toggle('walking', !!walking);
    next.classList.add('show'); cur.classList.remove('show');
    bgIdx = 1 - bgIdx;
  }
  function setWalking(on) {
    bgLayers[bgIdx].classList.toggle('walking', !!on);
  }

  function setCg(key, zoom = true) {
    const cur = cgLayers[cgIdx];
    if (!key) { cur.classList.remove('show'); cur.dataset.key = ''; return; }
    if (cur.dataset.key === key && cur.classList.contains('show')) return;
    const next = cgLayers[1 - cgIdx];
    next.style.backgroundImage = `url(${IMG[key]})`;
    next.dataset.key = key;
    next.classList.remove('zoom');
    if (zoom) { void next.offsetWidth; next.classList.add('zoom'); }
    next.classList.add('show'); cur.classList.remove('show');
    cgIdx = 1 - cgIdx;
  }

  // 无淡入瞬切 CG（用于像素逐帧敲键盘动画，避免半透明重影）
  function setCgFrame(key) {
    const cur = cgLayers[cgIdx];
    cur.style.backgroundImage = `url(${IMG[key]})`;
    cur.dataset.key = key;
  }

  function setSprite(key, pos) {
    if (pos) {
      spriteLeft.classList.toggle('center', pos === 'center');
      spriteLeft.classList.toggle('left', pos === 'left');
    }
    if (!key) { spriteLeft.classList.remove('show'); return; }
    if (spriteLeft.dataset.key === key && spriteLeft.classList.contains('show')) return;
    if (spriteLeft.classList.contains('show')) {
      spriteLeft.style.transition = 'opacity .16s';
      spriteLeft.style.opacity = '0';
      setTimeout(() => {
        spriteLeft.src = IMG[key]; spriteLeft.dataset.key = key;
        spriteLeft.style.opacity = '';
        setTimeout(() => { spriteLeft.style.transition = ''; }, 180);
      }, 160);
    } else {
      spriteLeft.src = IMG[key]; spriteLeft.dataset.key = key;
      requestAnimationFrame(() => spriteLeft.classList.add('show'));
    }
  }

  function showPhoneMode(mode) {
    wxScreen.classList.toggle('hidden', mode !== 'wx');
    camScreen.classList.toggle('hidden', mode !== 'cam');
  }

  function showMsg(el, container = wxChat) {
    el.classList.remove('hidden', 'appear');
    void el.offsetWidth;
    el.classList.add('appear');
    container.scrollTo({ top: container.scrollHeight, behavior: 'smooth' });
  }

  function resetPhone() {
    phoneWrap.classList.add('hidden');
    phoneWrap.classList.remove('side');
    pcWxWrap.classList.add('hidden');
    dimmer.classList.remove('show');
    showPhoneMode('wx');
    wxTime1.classList.remove('hidden');
    [msgXw1, msgDd1, wxTime2, msgXw2, msgXw3, msgXw4, msgDd2, msgDd3, msgDdPhoto, msgDd3b, msgDd3c, msgXw5, msgXw6, msgDd4, pcMsgDdPhoto, pcMsgDd1, pcMsgDd2, pcMsgXw1, pcMsgXw2].forEach(el => el.classList.add('hidden'));
    wxInputText.textContent = '';
    wxInput.scrollLeft = 0;
    wxCursor.classList.remove('on');
    wxSend.classList.remove('ready', 'pressed');
    pcWxInputText.textContent = '';
    pcWxCursor.classList.remove('on');
    pcWxSend.classList.remove('ready', 'pressed');
    camFocus.classList.remove('lock');
    camThumb.classList.remove('filled');
    camShutter.classList.remove('pressed');
    wxChat.scrollTop = 0;
    pcWxChat.scrollTop = 0;
    clearTimeout(letterTimer); letterTimer = null; letterTyping = false; fullSalutation = ''; fullLetter = '';
    letterWrap.classList.add('hidden');
    letterSalText.textContent = '';
    letterText.textContent = '';
    letterHeart.classList.remove('show');
    letterPen.className = 'resting';
    letterPen.style.transform = 'translate3d(1118px, 512px, 0)';
    tapHint.classList.remove('show');
  }

  function doFlash(el, peak = 0.9, ms = 420) {
    el.style.transition = 'none'; el.style.opacity = peak;
    void el.offsetWidth;
    el.style.transition = `opacity ${ms}ms ease`; el.style.opacity = 0;
  }

  function type(who, text) {
    textbox.classList.remove('hidden');
    textbox.classList.toggle('narration', !who);
    textbox.classList.toggle('long', text.length > 42);
    nametag.textContent = who ? NAMES[who] : '';
    nametag.className = who || '';
    fullText = text; textEl.textContent = '';
    arrow.classList.remove('show');
    typing = true;
    let i = 0;
    clearInterval(typeTimer);
    typeTimer = setInterval(() => {
      i++;
      textEl.textContent = fullText.slice(0, i);
      if (i % 2 === 1 && fullText[i - 1] && !/[，。！？…～（）「」—\s]/.test(fullText[i - 1])) Ep2Audio.blip(who);
      if (i >= fullText.length) finishType();
    }, who ? 95 : 60);
  }
  function finishType() {
    clearInterval(typeTimer);
    textEl.textContent = fullText;
    typing = false;
    arrow.classList.add('show');
  }

  const PEN_REST_X = 1118, PEN_REST_Y = 512;

  function getAnchorStagePos(anchorEl = letterPenAnchor) {
    const sr = stage.getBoundingClientRect();
    const ar = anchorEl.getBoundingClientRect();
    const sx = 1280 / (sr.width || 1280);
    const sy = 720 / (sr.height || 720);
    return {
      x: (ar.left - sr.left) * sx,
      y: (ar.bottom - sr.top) * sy - 6,
    };
  }

  function movePenTo(x, y, mode = '') {
    letterPen.classList.remove('tracking', 'newline', 'resting');
    if (mode) letterPen.classList.add(mode);
    letterPen.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  }

  function parkPen() {
    letterPen.classList.remove('tracking', 'newline', 'writing');
    letterPen.classList.add('resting');
    letterPen.style.transform = `translate3d(${PEN_REST_X}px, ${PEN_REST_Y}px, 0)`;
  }

  function finishLetter() {
    clearTimeout(letterTimer);
    letterTimer = null;
    letterSalText.textContent = fullSalutation;
    letterText.textContent = fullLetter;
    letterTyping = false;
    busy = true;
    letterPen.classList.remove('writing');
    // 先在最后一个字停顿一瞬，再优雅地把钢笔放回右侧木桌
    const endPos = getAnchorStagePos(letterPenAnchor);
    movePenTo(endPos.x, endPos.y, 'tracking');
    letterTimer = setTimeout(() => {
      parkPen();
      letterHeart.classList.add('show');
      Ep2Audio.setMode('emotional', 2.2);
      Ep2Audio.tearShimmer();
      tapHint.classList.add('show');
      busy = false;
    }, 360);
  }

  function startLetterType(sal, str) {
    fullSalutation = sal || '';
    fullLetter = str;
    letterSalText.textContent = '';
    letterText.textContent = '';
    letterHeart.classList.remove('show');
    tapHint.classList.remove('show');
    letterTyping = true;

    // 第一阶段：钢笔先飞到信纸左上方写下称呼「致小蜗：」
    const salStart = getAnchorStagePos(letterSalAnchor);
    movePenTo(salStart.x, salStart.y, '');
    let si = 0, bi = 0, prevY = 0;

    function stepBody() {
      if (!letterTyping) return;
      bi++;
      letterText.textContent = fullLetter.slice(0, bi);
      const pos = getAnchorStagePos(letterPenAnchor);
      const wrapped = Math.abs(pos.y - prevY) > 20;
      prevY = pos.y;
      movePenTo(pos.x, pos.y, wrapped ? 'newline' : 'tracking');
      const ch = fullLetter[bi - 1];
      const isPause = /[，。！？]/.test(ch);
      letterPen.classList.toggle('writing', !isPause);
      if (ch && !/[，。！？…\s\u00A0]/.test(ch)) Ep2Audio.penWrite(!/[A-Za-z～]/.test(ch));
      if (bi >= fullLetter.length) {
        finishLetter();
        return;
      }
      const delay = isPause ? 360 : (/[A-Za-z]/.test(ch) ? 82 : 122);
      letterTimer = setTimeout(stepBody, wrapped ? delay + 90 : delay);
    }

    function stepSal() {
      if (!letterTyping) return;
      if (si < fullSalutation.length) {
        si++;
        letterSalText.textContent = fullSalutation.slice(0, si);
        const pos = getAnchorStagePos(letterSalAnchor);
        movePenTo(pos.x, pos.y, 'tracking');
        const ch = fullSalutation[si - 1];
        const isColon = /[：:]/.test(ch);
        letterPen.classList.toggle('writing', !isColon);
        if (ch && !/[：:\s]/.test(ch)) Ep2Audio.penWrite(true);
        letterTimer = setTimeout(stepSal, isColon ? 320 : 145);
      } else {
        // 称呼写完，钢笔优雅换行落到正文首行缩进起笔处
        letterPen.classList.remove('writing');
        const bodyStart = getAnchorStagePos(letterPenAnchor);
        prevY = bodyStart.y;
        movePenTo(bodyStart.x, bodyStart.y, 'newline');
        letterTimer = setTimeout(() => {
          if (!letterTyping) return;
          letterPen.classList.add('writing');
          stepBody();
        }, 300);
      }
    }

    letterTimer = setTimeout(() => {
      if (!letterTyping) return;
      letterPen.classList.add('writing');
      stepSal();
    }, 700);
  }

  function advance() {
    if (!started || busy) return;
    Ep2Audio.init();
    if (typing) { finishType(); return; }
    if (letterTyping) { finishLetter(); return; }
    Ep2Audio.click();
    next();
  }

  async function next() {
    idx++;
    const st = SCRIPT[idx];
    if (!st) return;
    busy = true;

    if ('bg' in st) setBg(st.bg, st.walking);
    else if ('walking' in st) setWalking(st.walking);
    if ('cg' in st) setCg(st.cg, st.fx !== 'xwTears' && st.fx !== 'xwCoverFace');
    if (st.music) Ep2Audio.startMusic(st.music);
    if ('left' in st) setSprite(st.left, st.leftPos);

    if (st.fx === 'walk') {
      spriteLeft.classList.remove('walk-bob'); void spriteLeft.offsetWidth; spriteLeft.classList.add('walk-bob');
      Ep2Audio.footsteps(4);
      await wait(700);
    } else if (st.fx === 'notify') {
      await wait(450);
      camera.classList.remove('buzz'); void camera.offsetWidth; camera.classList.add('buzz');
      Ep2Audio.wxNotify();
      setSprite('dd_front_surprise', 'center');
      await wait(700);
    } else if (st.fx === 'showWeChat') {
      textbox.classList.add('hidden');
      showPhoneMode('wx');
      dimmer.classList.add('show');
      phoneWrap.classList.remove('side', 'hidden');
      await wait(450);
      phoneFrame.classList.remove('vibrate'); void phoneFrame.offsetWidth; phoneFrame.classList.add('vibrate');
      Ep2Audio.wxNotify();
      showMsg(msgXw1);
      await wait(900);
    } else if (st.fx === 'stun') {
      textbox.classList.add('hidden');
      phoneWrap.classList.add('side');
      dimmer.classList.remove('show');
      Ep2Audio.setMode('hush', 0.8);
      await wait(420);
      Ep2Audio.heartDrop();
      spriteLeft.classList.remove('jolt'); void spriteLeft.offsetWidth; spriteLeft.classList.add('jolt');
      await wait(750);
    } else if (st.fx === 'typeReply') {
      textbox.classList.add('hidden');
      Ep2Audio.setMode('calm', 1.8);
      await wait(450);
      wxCursor.classList.add('on');
      await wait(450);
      wxInputText.textContent = '嗯';
      wxSend.classList.add('ready');
      Ep2Audio.keyTap();
      await wait(380);
      wxInputText.textContent = '嗯嗯';
      Ep2Audio.keyTap();
      await wait(520);
      wxSend.classList.add('pressed');
      await wait(160);
      wxSend.classList.remove('pressed', 'ready');
      wxCursor.classList.remove('on');
      wxInputText.textContent = '';
      showMsg(msgDd1);
      Ep2Audio.wxSend();
      await wait(950);
    } else if (st.fx === 'sigh') {
      textbox.classList.add('hidden');
      setSprite('dd_front_sigh', 'left');
      await wait(240);
      Ep2Audio.sigh();
      spriteLeft.classList.remove('sigh-drop'); void spriteLeft.offsetWidth; spriteLeft.classList.add('sigh-drop');
      breathPuff.classList.remove('go'); void breathPuff.offsetWidth; breathPuff.classList.add('go');
      await wait(1250);
      setSprite('dd_front_calm_forward', 'left');
      await wait(450);
    } else if (st.fx === 'hidePhone') {
      textbox.classList.add('hidden');
      phoneWrap.classList.add('hidden');
      dimmer.classList.remove('show');
      await wait(650);
      setWalking(true);
      Ep2Audio.footsteps(3);
      await wait(450);
    } else if (st.fx === 'spotView') {
      textbox.classList.add('hidden');
      spriteLeft.classList.remove('jolt'); void spriteLeft.offsetWidth; spriteLeft.classList.add('jolt');
      await wait(650);
    } else if (st.fx === 'scenicReveal') {
      textbox.classList.add('hidden');
      await wait(1200);
    } else if (st.fx === 'takePhoto') {
      textbox.classList.add('hidden');
      showPhoneMode('cam');
      camFocus.classList.remove('lock');
      camThumb.classList.remove('filled');
      dimmer.classList.add('show');
      phoneWrap.classList.remove('side', 'hidden');
      await wait(550);
      camFocus.classList.add('lock');
      await wait(550);
      camShutter.classList.add('pressed');
      Ep2Audio.shutter();
      doFlash(camFlash, 1, 360);
      doFlash(flash, 0.35, 360);
      await wait(160);
      camShutter.classList.remove('pressed');
      camThumb.classList.add('filled');
      await wait(950);
    } else if (st.fx === 'showPart2Msgs') {
      textbox.classList.add('hidden');
      // 切到微信聊天特写（只聚焦三条新消息）
      showPhoneMode('wx');
      // 若是从片段一连续过来，清空上半部旧气泡或直接把三条新消息干净居中展示
      wxTime1.classList.add('hidden');
      msgXw1.classList.add('hidden');
      msgDd1.classList.add('hidden');
      wxTime2.classList.remove('hidden');
      wxChat.scrollTop = 0;
      await wait(450);
      phoneFrame.classList.remove('vibrate'); void phoneFrame.offsetWidth; phoneFrame.classList.add('vibrate');
      Ep2Audio.msgPop();
      showMsg(msgXw2);
      Ep2Audio.setMode('hush', 1.2);
      await wait(1050);
      Ep2Audio.msgPop();
      showMsg(msgXw3);
      await wait(1050);
      Ep2Audio.heartDrop();
      Ep2Audio.setMode('hollow', 1.5);
      showMsg(msgXw4);
      await wait(1200);
    } else if (st.fx === 'backToFace') {
      textbox.classList.add('hidden');
      phoneWrap.classList.add('hidden');
      dimmer.classList.remove('show');
      await wait(700);
    } else if (st.fx === 'lookSky') {
      textbox.classList.add('hidden');
      bgLayers[bgIdx].classList.add('sky-pan');
      Ep2Audio.setMode('calm', 2.2);
      await wait(900);
    } else if (st.fx === 'lookupSmile') {
      textbox.classList.add('hidden');
      Ep2Audio.setMode('warm', 2.0);
      Ep2Audio.tearShimmer();
      await wait(800);
    } else if (st.fx === 'sendWarmReply') {
      textbox.classList.add('hidden');
      bgLayers[bgIdx].classList.remove('sky-pan');
      showPhoneMode('wx');
      phoneWrap.classList.add('side');
      phoneWrap.classList.remove('hidden');
      Ep2Audio.setMode('warm', 2.4);
      await wait(600);

      // 逐字敲出并发送回复
      async function typeAndSend(str, targetEl) {
        wxCursor.classList.add('on');
        wxInputText.textContent = '';
        wxInput.scrollLeft = 0;
        await wait(220);
        for (let k = 1; k <= str.length; k++) {
          wxInputText.textContent = str.slice(0, k);
          wxInput.scrollLeft = wxInput.scrollWidth;
          if (k === 1) wxSend.classList.add('ready');
          if (k % 2 === 1 && str[k - 1] !== ' ') Ep2Audio.keyTap();
          await wait(95);
        }
        await wait(260);
        wxSend.classList.add('pressed');
        await wait(140);
        wxSend.classList.remove('pressed', 'ready');
        wxCursor.classList.remove('on');
        wxInputText.textContent = '';
        wxInput.scrollLeft = 0;
        showMsg(targetEl);
        Ep2Audio.wxSend();
      }

      await typeAndSend('希望你能释怀。', msgDd2);
      await wait(600);
      await typeAndSend('然后 仍对人性保持希望。', msgDd3);
      await wait(750);
      // 发送刚刚拍下的美丽街景照片 + 与小蜗电脑端完全呼应的两句话
      showMsg(msgDdPhoto);
      Ep2Audio.wxSend();
      await wait(750);
      await typeAndSend('刚刚出门 拍到这边街道挺好看的。', msgDd3b);
      await wait(550);
      await typeAndSend('想发给你', msgDd3c);
      await wait(1150);
    } else if (st.fx === 'cutToXiaowo') {
      textbox.classList.add('hidden');
      // 柔和黑场转场切去小蜗的办公室分镜
      fade.classList.add('show');
      await wait(900);
      phoneWrap.classList.add('hidden');
      dimmer.classList.remove('show');
      setSprite(null);
      bgLayers.forEach(b => { b.classList.remove('show', 'walking', 'sky-pan'); b.dataset.key = ''; });
      [pcMsgDdPhoto, pcMsgDd1, pcMsgDd2, pcMsgXw1, pcMsgXw2].forEach(el => el.classList.add('hidden'));
      pcWxInputText.textContent = '';
      pcWxCursor.classList.remove('on');
      pcWxSend.classList.remove('ready', 'pressed');
      setCg('cg_xw_office', false);
      await wait(250);
      fade.classList.remove('show');
      await wait(950);
    } else if (st.fx === 'xwShocked') {
      textbox.classList.add('hidden');
      // 红框处弹出电脑微信窗口，逐条显示丁丁发来的街景图和两句话，小蜗先震惊了一下
      pcWxWrap.classList.remove('hidden');
      pcWxChat.scrollTop = 0;
      await wait(450);
      Ep2Audio.wxNotify();
      showMsg(pcMsgDdPhoto, pcWxChat);
      await wait(800);
      Ep2Audio.msgPop();
      showMsg(pcMsgDd1, pcWxChat);
      await wait(800);
      Ep2Audio.msgPop();
      showMsg(pcMsgDd2, pcWxChat);
      await wait(450);
      setCg('cg_xw_shocked', false);
      Ep2Audio.heartDrop();
      await wait(900);
    } else if (st.fx === 'xwTears') {
      textbox.classList.add('hidden');
      Ep2Audio.setMode('emotional', 2.2);
      Ep2Audio.tearShimmer();
      await wait(1150);
    } else if (st.fx === 'xwReply') {
      textbox.classList.add('hidden');
      pcWxWrap.classList.remove('hidden');
      // 双手先落到键盘上方准备打字
      setCg('cg_xw_kb_rest', false);
      await wait(900);

      async function pcTypeAndSend(str, targetEl, onSend) {
        pcWxCursor.classList.add('on');
        pcWxInputText.textContent = '';
        await wait(200);
        let frame = 0;
        for (let k = 1; k <= str.length; k++) {
          // 模拟中文拼音敲键：每个字左右手在键盘上方交替敲两下，再上屏
          for (let tap = 0; tap < 2; tap++) {
            frame = 1 - frame;
            setCgFrame(frame ? 'cg_xw_type1' : 'cg_xw_type2');
            Ep2Audio.kbTap();
            await wait(105);
          }
          pcWxInputText.textContent = str.slice(0, k);
          if (k === 1) pcWxSend.classList.add('ready');
          await wait(45);
        }
        setCgFrame('cg_xw_kb_rest');
        await wait(200);
        // 抬手按回车发送的一下轻敲
        setCgFrame('cg_xw_type2');
        await wait(90);
        setCgFrame('cg_xw_kb_rest');
        Ep2Audio.kbTap();
        pcWxSend.classList.add('pressed');
        await wait(130);
        pcWxSend.classList.remove('pressed', 'ready');
        pcWxCursor.classList.remove('on');
        pcWxInputText.textContent = '';
        showMsg(targetEl, pcWxChat);
        Ep2Audio.wxSend();
        if (onSend) onSend();
      }

      await pcTypeAndSend('哇。', pcMsgXw1);
      await wait(750);
      await pcTypeAndSend('我要哇的一声哭出来了', pcMsgXw2, () => {
        // 发出「我要哇的一声哭出来了」的同时，小蜗脸上浮现出很感动、笑中带泪的表情
        setCg('cg_xw_moved', false);
        Ep2Audio.tearShimmer();
      });
      await wait(1400);
    } else if (st.fx === 'xwCoverFace') {
      textbox.classList.add('hidden');
      pcWxWrap.classList.add('hidden');
      Ep2Audio.tearShimmer();
      await wait(1200);
    } else if (st.fx === 'cutBackToDing') {
      textbox.classList.add('hidden');
      pcWxWrap.classList.add('hidden');
      fade.classList.add('show');
      await wait(850);
      // 清除办公室 CG，切回傍晚灯串街道上的丁丁
      cgLayers.forEach(c => { c.classList.remove('show', 'zoom'); c.dataset.key = ''; });
      dimmer.classList.remove('show');
      setBg('bg_scenic_street', false);
      setSprite('dd_front_phone', 'left');
      // 整理手机聊天记录：保留刚发出的街景照与两句话在顶部，自然衔接小蜗的新回复
      [wxTime1, msgXw1, msgDd1, wxTime2, msgXw2, msgXw3, msgXw4, msgDd2, msgDd3, msgXw5, msgXw6, msgDd4].forEach(el => el.classList.add('hidden'));
      [msgDdPhoto, msgDd3b, msgDd3c].forEach(el => el.classList.remove('hidden', 'appear'));
      showPhoneMode('wx');
      phoneWrap.classList.add('side');
      phoneWrap.classList.remove('hidden');
      wxChat.scrollTop = wxChat.scrollHeight;
      await wait(250);
      fade.classList.remove('show');
      await wait(800);
      // 小蜗的回复接连弹出
      phoneFrame.classList.remove('vibrate'); void phoneFrame.offsetWidth; phoneFrame.classList.add('vibrate');
      Ep2Audio.wxNotify();
      showMsg(msgXw5);
      await wait(820);
      Ep2Audio.msgPop();
      showMsg(msgXw6);
      await wait(450);
      // 看到「我要哇的一声哭出来了」，小丁脸上洋溢起欣慰的笑意
      setSprite('dd_front_relieved', 'left');
      Ep2Audio.tearShimmer();
      await wait(950);
    } else if (st.fx === 'ddSendComfort') {
      textbox.classList.add('hidden');
      Ep2Audio.setMode('emotional', 2.2);
      await wait(450);
      const replyStr = '我想让你知道 我会陪着你 如果你想要诉说的话';
      wxCursor.classList.add('on');
      wxInputText.textContent = '';
      wxInput.scrollLeft = 0;
      await wait(240);
      for (let k = 1; k <= replyStr.length; k++) {
        wxInputText.textContent = replyStr.slice(0, k);
        wxInput.scrollLeft = wxInput.scrollWidth;
        if (k === 1) wxSend.classList.add('ready');
        if (k % 2 === 1 && replyStr[k - 1] !== ' ') Ep2Audio.keyTap();
        await wait(95);
      }
      await wait(360);
      wxSend.classList.add('pressed');
      await wait(160);
      wxSend.classList.remove('pressed', 'ready');
      wxCursor.classList.remove('on');
      wxInputText.textContent = '';
      wxInput.scrollLeft = 0;
      showMsg(msgDd4);
      Ep2Audio.wxSend();
      await wait(1350);
    } else if (st.fx === 'showLetter') {
      textbox.classList.add('hidden');
      tapHint.classList.remove('show');
      fade.classList.add('show');
      await wait(950);
      phoneWrap.classList.add('hidden');
      dimmer.classList.remove('show');
      setSprite(null);
      bgLayers.forEach(b => { b.classList.remove('show', 'walking', 'sky-pan'); b.dataset.key = ''; });
      setCg('cg_letter_bg', false);
      letterSalText.textContent = '';
      letterText.textContent = '';
      letterHeart.classList.remove('show');
      parkPen();
      letterWrap.classList.remove('hidden');
      Ep2Audio.setMode('letter', 2.0);
      await wait(250);
      Ep2Audio.paperOpen();
      fade.classList.remove('show');
      await wait(950);
      startLetterType(st.salutation, st.letter);
      busy = false;
      return;
    } else if (st.fx === 'end') {
      tapHint.classList.remove('show');
      await ending();
      return;
    }

    if (st.text) {
      type(st.who, st.text);
      busy = false;
    } else {
      busy = false;
      next();
    }
  }

  async function ending() {
    textbox.classList.add('hidden');
    tapHint.classList.remove('show');
    $('hud').classList.add('hidden');
    await wait(500);
    fade.classList.add('show');
    letterWrap.classList.add('hidden');
    Ep2Audio.setMode('soft', 2.4);
    await wait(1600);
    $('ending').classList.remove('hidden');
    busy = true;
  }

  function startFrom(startIndex) {
    Ep2Audio.init(); Ep2Audio.click();
    started = true;
    $('title').classList.add('hidden');
    $('ending').classList.add('hidden');
    $('hud').classList.remove('hidden');
    resetPhone();
    cgLayers.forEach(c => { c.classList.remove('show', 'zoom'); c.dataset.key = ''; });
    bgLayers.forEach(b => { b.classList.remove('show', 'walking', 'sky-pan'); b.dataset.key = ''; });
    spriteLeft.classList.remove('show', 'left', 'center'); spriteLeft.dataset.key = '';
    textbox.classList.add('hidden');
    fade.classList.remove('show');
    idx = startIndex - 1;
    busy = false;
    setTimeout(next, 500);
  }

  function replay(startIndex = 0) {
    Ep2Audio.click();
    Ep2Audio.stopMusic(0.9);
    $('ending').classList.add('hidden');
    resetPhone();
    cgLayers.forEach(c => { c.classList.remove('show', 'zoom'); c.dataset.key = ''; });
    bgLayers.forEach(b => { b.classList.remove('show', 'walking', 'sky-pan'); b.dataset.key = ''; });
    spriteLeft.classList.remove('show', 'left', 'center'); spriteLeft.dataset.key = '';
    textbox.classList.add('hidden');
    setTimeout(() => {
      fade.classList.remove('show');
      $('hud').classList.remove('hidden');
      idx = startIndex - 1; busy = false; next();
    }, 1050);
  }

  stage.addEventListener('click', e => {
    if (e.target.closest('button')) return;
    advance();
  });
  window.addEventListener('keydown', e => {
    if (e.code === 'Space' || e.code === 'Enter' || e.code === 'ArrowRight') {
      e.preventDefault();
      if (!started) { $('btnStart').click(); return; }
      advance();
    }
  });

  $('btnStart').addEventListener('click', e => {
    e.stopPropagation();
    if (started || $('btnStart').disabled) return;
    startFrom(0);
  });
  $('btnReplay').addEventListener('click', e => { e.stopPropagation(); replay(0); });
  $('btnMute').addEventListener('click', e => {
    e.stopPropagation();
    Ep2Audio.init();
    const m = Ep2Audio.toggleMute();
    $('btnMute').textContent = m ? '♪ 声音：关' : '♪ 声音：开';
  });
  $('btnRotateOk').addEventListener('click', () => $('rotate').classList.add('dismissed'));

  preload().then(() => {
    const b1 = $('btnStart');
    b1.disabled = false;
    b1.textContent = '开始回忆';
  });
})();
