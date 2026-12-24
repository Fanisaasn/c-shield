(() => {
    /*
     * Lima ronde, satu untuk tiap soal Pre/Post-Assessment. Contohnya sengaja berbeda dari soal.
     * pick : pilih satu   | url : ketuk bagian alamat   | seq : ketuk dua langkah sesuai urutan
     */
    const ROUNDS = [
        {
            kind: 'pick', time: 15, taunt: 'Sandimu kutebak!',
            title: 'Pilih kata sandi buat Rani. Cepat!',
            options: [
                { text: 'Semangat#2027', crack: 18, out: 'Jebol dalam hitungan detik.' },
                { text: 'R4n1_C4nt1k!', crack: 45, out: 'Jebol. Huruf diganti angka itu trik lama.' },
                { text: 'gajah payung mangga sepatu kuning', ok: true, crack: 100, out: 'Si Tipu menyerah!' }
            ],
            late: 'Kelamaan, sandi lamanya keburu ditebak.',
            lesson: 'Yang susah ditebak itu <b>panjang dan acak</b>, bukan yang penuh simbol.'
        },
        {
            kind: 'pick', time: 20, taunt: 'Halo Kak, dari Dompetku...',
            title: 'Telepon masuk',
            scene: '<div class="call"><i></i><b>CS Dompetku</b></div><p class="say">"Kak Rani di Jalan Melati, kan? Dapat cashback! Bacakan saja <b>kode klaim</b> yang baru masuk."</p>',
            options: [
                { text: 'Bacakan kodenya', out: 'Itu kode OTP. Dompet Rani langsung dibuka.' },
                { text: 'Tutup teleponnya', ok: true, out: 'Tut... tut... Si Tipu ditutup!' }
            ],
            late: 'Kelamaan ngobrol, Rani keceplosan menyebut kodenya.',
            lesson: 'Apa pun sebutannya, kode dari SMS itu <b>OTP</b>. Tahu datamu <b>bukan bukti</b> dia petugas. Tutup, lalu hubungi nomor resmi.'
        },
        {
            kind: 'url', time: 20, taunt: 'Ada gemboknya, aman kok!',
            title: 'Siapa pemilik situs ini? Ketuk bagian alamatnya.',
            parts: [
                { text: 'dinaskota.go.id.', out: 'Itu cuma tempelan di depan. Data Rani masuk ke situs palsu.' },
                { text: 'cek-bansos.com', ok: true, out: 'Ketahuan! Ini situs milik cek-bansos.com.' }
            ],
            late: 'Rani keburu mengisi datanya di situs palsu.',
            lesson: 'Pemilik asli ada di <b>ujung alamat</b>. Gembok cuma berarti koneksinya terkunci, <b>penipu juga bisa punya</b>.'
        },
        {
            kind: 'pick', time: 20, taunt: 'Ayo dong, buruan!',
            title: 'Chat dari Dina',
            scene: '<p class="chat">Ran, pinjam 1 juta dong, urgent!</p><p class="chat me">Ini beneran Dina?</p><p class="chat">Iya lah! Kucingmu namanya Moci, kan?</p>',
            options: [
                { text: 'Benar, transfer!', out: 'Uangnya masuk ke rekening Si Tipu.' },
                { text: 'Telepon Dina', ok: true, out: 'Dina: "Hah? Akunku dibajak, Ran!"' }
            ],
            late: 'Didesak terus, Rani akhirnya transfer.',
            lesson: 'Pembajak bisa <b>membaca chat lama</b>, jadi jawabannya pasti benar. Pastikan lewat <b>telepon langsung</b>.'
        },
        {
            kind: 'seq', time: 15, taunt: 'Sandimu sudah di tanganku...',
            title: 'Gawat! Rani telanjur mengisi sandi di situs palsu. Ketuk 2 langkah, yang paling mendesak dulu.',
            options: [
                { text: 'Tunggu dulu, akunnya masih normal', out: 'Si Tipu masuk diam-diam selagi Rani menunggu.' },
                { text: 'Lapor petugas TI', step: 2, out: 'Lapor itu perlu, tapi pintunya masih terbuka. Ganti sandi dulu!' },
                { text: 'Ganti kata sandi', step: 1 },
                { text: 'Scan antivirus', out: 'Antivirus tidak bisa menarik sandi yang sudah dicuri.' }
            ],
            win: 'Si Tipu terkunci di luar!',
            late: 'Si Tipu masuk duluan.',
            lesson: 'Akun kelihatan normal <b>belum tentu aman</b>. Langsung <b>ganti sandi, lalu lapor</b>.'
        }
    ];
    const START = 5000000, LOSS = 1000000;

    const $ = id => document.getElementById(id);
    const game = $('game'), panel = $('panel'), rani = $('rani'), tipu = $('tipu'), taunt = $('taunt'), saldoEl = $('saldo'), dots = $('dots'), coins = $('coins');
    const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
    const SOUND = svg('M4 9v6h4l5 4V5L8 9zM16 8.5a5 5 0 0 1 0 7l-1.2-1.2a3.3 3.3 0 0 0 0-4.6z');
    const SILENT = svg('M4 9v6h4l5 4V5L8 9zM16 9.4 17.4 8 19 9.6 20.6 8 22 9.4 20.4 11 22 12.6 20.6 14 19 12.4 17.4 14 16 12.6 17.6 11z');

    let round = 0, saldo = START, results = [], left = 0, last = 0, ticking = false, muted = false, audio = null, timer = 0;

    /* Suara pendek, tanpa narasi */
    function tone(notes, type = 'triangle', gap = .09) {
        if (muted) return;
        try {
            audio = audio || new (window.AudioContext || window.webkitAudioContext)();
            notes.forEach((f, i) => {
                const o = audio.createOscillator(), g = audio.createGain(), at = audio.currentTime + i * gap;
                o.type = type; o.frequency.value = f;
                g.gain.setValueAtTime(.1, at); g.gain.exponentialRampToValueAtTime(.001, at + .2);
                o.connect(g).connect(audio.destination); o.start(at); o.stop(at + .22);
            });
        } catch (e) { /* suara tidak wajib */ }
    }

    rani.innerHTML = `<svg viewBox="0 0 260 340"><g><path d="M42 340c0-78 30-112 88-112s88 34 88 112z" fill="#f4a950"/><path d="M58 264c18-40 126-40 144 0-10 26-36 40-72 40s-62-14-72-40z" fill="#1c8a99"/></g>
        <g class="head"><path d="M130 44c-54 0-80 40-80 92 0 62 22 118 80 118s80-56 80-118c0-52-26-92-80-92z" fill="#2ab7ca"/><path d="M130 72c-38 0-54 28-54 64 0 42 22 74 54 74s54-32 54-74c0-36-16-64-54-64z" fill="#e8b48c"/><path d="M76 128c4-38 24-58 54-58s50 20 54 58c-10-26-28-38-54-38s-44 12-54 38z" fill="#1c8a99"/>
        <g class="eyes" fill="#22303c"><ellipse cx="109" cy="142" rx="6" ry="8"/><ellipse cx="151" cy="142" rx="6" ry="8"/></g>
        <path class="m happy" d="M112 170q18 22 36 0z" fill="#9c3f3b"/><path class="m tense" d="M118 180q6-7 12 0t12 0" fill="none" stroke="#9c3f3b" stroke-width="5" stroke-linecap="round"/><ellipse class="m shock" cx="130" cy="182" rx="11" ry="15" fill="#9c3f3b"/></g></svg>`;
    tipu.innerHTML = `<svg viewBox="0 0 260 340"><path d="M36 340c0-80 34-116 94-116s94 36 94 116z" fill="#5b3a8c"/><path d="M58 250c-22-70-6-150 72-150s94 80 72 150c-20 20-124 20-144 0z" fill="#6d48a6"/>
        <g class="head"><circle cx="66" cy="96" r="32" fill="#8d97a5"/><circle cx="66" cy="96" r="18" fill="#e7a3ae"/><circle cx="194" cy="96" r="32" fill="#8d97a5"/><circle cx="194" cy="96" r="18" fill="#e7a3ae"/>
        <path d="M130 104c-44 0-60 30-56 66 4 38 30 66 56 66s52-28 56-66c4-36-12-66-56-66z" fill="#a9b3bf"/><path d="M78 142q52-20 104 0v18q-52-16-104 0z" fill="#22202e"/>
        <g class="eyes"><ellipse cx="108" cy="149" rx="9" ry="7" fill="#fff"/><ellipse cx="152" cy="149" rx="9" ry="7" fill="#fff"/><circle cx="110" cy="150" r="4"/><circle cx="150" cy="150" r="4"/></g>
        <ellipse cx="130" cy="184" rx="10" ry="7" fill="#d2647a"/><path d="M96 188l-34-6m34 14-32 6m100-14 34-6m-34 14 32 6" stroke="#5d6673" stroke-width="3"/>
        <path class="m sly" d="M110 202q24 14 40-6" fill="none" stroke="#22202e" stroke-width="5" stroke-linecap="round"/><path class="m laugh" d="M104 198h52q-6 30-26 30t-26-30z" fill="#7c2032"/><path class="m sad" d="M110 214q20-18 40 0" fill="none" stroke="#22202e" stroke-width="5" stroke-linecap="round"/><path class="tear" d="M100 162q-9 16 0 20 9-4 0-20z" fill="#5cc4f0"/></g></svg>`;

    ROUNDS.forEach(() => dots.appendChild(document.createElement('li')));
    const rupiah = n => 'Rp' + n.toLocaleString('id-ID');
    const mood = (r, t) => { rani.dataset.mood = r; tipu.dataset.mood = t; };
    const say = text => { taunt.textContent = text; taunt.classList.remove('pop'); void taunt.offsetWidth; taunt.classList.add('pop'); };

    function drawDots() {
        [...dots.children].forEach((d, i) => { d.className = results[i] === true ? 'win' : results[i] === false ? 'lose' : i === round && ticking ? 'now' : ''; });
    }
    function setSaldo(to) {
        const from = saldo, t0 = performance.now();
        saldo = to;
        saldoEl.textContent = rupiah(to);
        saldoEl.classList.toggle('drop', to < from);
        if (to === from) return;
        const step = () => {
            const k = Math.min((performance.now() - t0) / 900, 1);
            saldoEl.textContent = rupiah(Math.round((from + (to - from) * k) / 1000) * 1000);
            if (k < 1) requestAnimationFrame(step);
        };
        step();
    }

    function cover() {
        mood('happy', 'sly');
        say('Uangmu bakal jadi milikku!');
        panel.innerHTML = '<h1>Rani vs Si Tipu</h1><p>5 ronde. Salah pilih, uang Rani melayang.</p><button type="button" class="go">Main sekarang</button>';
        panel.querySelector('.go').addEventListener('click', () => {
            // Bingkai terlalu pendek (HP): isi seluruh layar supaya teks terbaca.
            if (window.innerHeight < 320 && document.fullscreenEnabled) game.requestFullscreen().catch(() => {});
            start();
        });
    }
    function start() { round = 0; results = []; setSaldo(START); saldoEl.classList.remove('drop'); play(); }

    function play() {
        const r = ROUNDS[round];
        game.dataset.round = round + 1;
        mood('tense', 'sly');
        say(r.taunt);
        const buttons = r.kind === 'url'
            ? `<div class="url"><span class="lock"></span><span class="dim">https://</span>${r.parts.map((p, i) => `<button type="button" data-i="${i}">${p.text}</button>`).join('')}</div>`
            : `<div class="opts">${r.options.map((o, i) => `<button type="button" data-i="${i}">${o.text}</button>`).join('')}</div>`;
        panel.innerHTML = `<div class="time"><i></i></div><h2 tabindex="-1">${r.title}</h2>${r.scene || ''}${buttons}`;
        const list = r.parts || r.options;
        let step = 1;
        panel.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
            if (!ticking) return;
            const o = list[b.dataset.i];
            if (r.kind === 'seq' && o.step === step) {
                b.classList.add('good'); b.disabled = true; tone([660]);
                if (step++ === 2) finish(true, r.win);
                return;
            }
            b.classList.add(o.ok ? 'good' : 'bad');
            if (o.crack) crack(o); else finish(Boolean(o.ok), o.out);
        }));
        panel.querySelector('h2').focus({ preventScroll: true });
        left = r.time;
        last = performance.now();
        ticking = true;
        drawDots();
        clearInterval(timer);
        timer = setInterval(tick, 100);
    }

    function tick() {
        const now = performance.now(), before = Math.ceil(left);
        if (!document.hidden) left -= Math.min((now - last) / 1000, .5);
        last = now;
        const r = ROUNDS[round], bar = panel.querySelector('.time i');
        if (bar) { bar.style.width = `${Math.max(left / r.time, 0) * 100}%`; bar.classList.toggle('hurry', left < 5); }
        if (left < 5 && Math.ceil(left) !== before && left > 0) tone([440], 'square');
        if (left <= 0) finish(false, r.late);
    }
    function stopTimer() { ticking = false; clearInterval(timer); }

    /* Ronde 1: Si Tipu mencoba membobol sandi yang dipilih */
    function crack(o) {
        stopTimer();
        panel.innerHTML = `<h2>Si Tipu mencoba membobol...</h2><p class="pass">${o.text}</p><div class="crack"><i style="--to:${o.ok ? 12 : 100}%;--t:${o.ok ? 1.5 : .5 + o.crack / 60}s"></i></div>`;
        tone([200, 260, 200, 260, 200, 260], 'square', .16);
        setTimeout(() => finish(Boolean(o.ok), o.out), 1700);
    }

    function finish(win, out) {
        stopTimer();
        results[round] = win;
        mood(win ? 'happy' : 'shock', win ? 'sad' : 'laugh');
        say(win ? ['Aaargh!', 'Kok ditutup?!', 'Ketahuan...', 'Yah, ditelepon!', 'Pintunya dikunci!'][round] : 'Hahaha, makasih ya!');
        tone(win ? [523, 659, 784, 1047] : [330, 262, 196], win ? 'triangle' : 'sawtooth');
        if (!win) {
            setSaldo(saldo - LOSS);
            coins.innerHTML = Array.from({ length: 9 }, (_, i) => `<i style="--d:${i * .07}s;--y:${(i % 3) * 9 - 9}%"></i>`).join('');
            game.classList.add('shake');
            setTimeout(() => { game.classList.remove('shake'); coins.innerHTML = ''; }, 1700);
        }
        const lastRound = round === ROUNDS.length - 1;
        panel.innerHTML = `<p class="stamp ${win ? 'win' : 'lose'}">${win ? 'Selamat!' : `-${rupiah(LOSS)}`}</p><h2 tabindex="-1">${out}</h2><p class="lesson">${ROUNDS[round].lesson}</p><button type="button" class="go">${lastRound ? 'Lihat hasil' : 'Ronde berikutnya'}</button>`;
        drawDots();
        panel.querySelector('.go').addEventListener('click', () => { if (lastRound) end(); else { round += 1; play(); } });
        panel.querySelector('h2').focus({ preventScroll: true });
    }

    function end() {
        const wins = results.filter(Boolean).length, embedded = window.parent !== window;
        game.dataset.round = 0;
        mood(wins >= 3 ? 'happy' : 'tense', wins >= 3 ? 'sad' : 'laugh');
        say(wins === 5 ? 'Aku pensiun saja...' : wins >= 3 ? 'Lain kali kubalas!' : 'Besok aku datang lagi!');
        tone([523, 659, 784, 1047]);
        panel.innerHTML = `<h1>${wins} dari 5 ronde menang</h1><p>${rupiah(saldo)} uang Rani selamat.${embedded ? ' Lanjutkan lewat tombol di bawah.' : ''}</p><button type="button" class="go alt">Main lagi</button>`;
        panel.querySelector('.go').addEventListener('click', start);
        // Halaman Materi Belajar menunggu pesan ini untuk membuka tombol lanjut.
        if (embedded) window.parent.postMessage({ type: 'cshield:interactive-complete' }, '*');
    }

    $('mute').innerHTML = SOUND;
    $('mute').addEventListener('click', () => {
        muted = !muted;
        $('mute').innerHTML = muted ? SILENT : SOUND;
        $('mute').setAttribute('aria-pressed', String(muted));
        $('mute').setAttribute('aria-label', muted ? 'Nyalakan suara' : 'Matikan suara');
    });
    $('full').innerHTML = svg('M4 4h6v2H6v4H4zM14 4h6v6h-2V6h-4zM4 14h2v4h4v2H4zM18 14h2v6h-6v-2h4z');
    $('full').addEventListener('click', () => { if (document.fullscreenElement) document.exitFullscreen(); else game.requestFullscreen?.().catch(() => {}); });
    if (!document.fullscreenEnabled) $('full').hidden = true;
    cover();
})();
