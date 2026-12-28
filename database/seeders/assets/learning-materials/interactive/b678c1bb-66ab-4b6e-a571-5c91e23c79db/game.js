(() => {
    /*
     * 20 ronde, satu untuk tiap soal Pre/Post-Assessment (nomornya di `soal`), dibagi 5 babak berisi 4 ronde.
     * Contohnya sengaja berbeda dari soal. Sumber: Keamanan Internet untuk Awam, Onno W. Purbo, 2026.
     * pick : pilih satu | url : ketuk bagian alamat/nama file | seq : dua langkah berurutan | multi : pilih semua yang ok
     */
    const ROUNDS = [
        {
            soal: 1, cry: 'Aaargh!',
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
            soal: 6, kind: 'pick', time: 20, taunt: 'Tinggal masuk, nih!',
            title: 'Rani mau menambah pengaman Instagram. Pilih satu.',
            options: [
            { text: 'Ganti nama pengguna', out: 'Si Tipu tetap masuk pakai sandi curian.' },
            { text: 'Nyalakan kode aplikasi autentikator', ok: true, out: 'Sandinya benar, tapi Si Tipu tertahan di kode kedua!' },
            { text: 'Kunci profil jadi privat', out: 'Profilnya privat, tapi pintu masuknya tetap terbuka.' }
            ],
            late: 'Akunnya keburu dimasuki.',
            lesson: '<b>Verifikasi dua langkah</b> meminta bukti kedua selain sandi. Nyalakan di email, bank, media sosial, dan marketplace.'
        },
        {
            soal: 7, kind: 'multi', time: 30, taunt: 'Satu sandi, banyak pintu!',
            title: 'Data aplikasi ojek Rani bocor, dan sandinya sama dengan Instagram. Pilih 2 yang harus segera diganti.',
            options: [
            { text: 'Sandi aplikasi ojek', ok: true },
            { text: 'PIN layar HP', out: 'PIN layar tidak ikut bocor.' },
            { text: 'Sandi Instagram', ok: true },
            { text: 'Nama Wi-Fi rumah', out: 'Nama Wi-Fi tidak ada hubungannya.' }
            ],
            win: 'Semua pintunya sudah berganti kunci!',
            late: 'Si Tipu sudah mencoba sandinya di mana-mana.',
            lesson: 'Sandi bocor akan dicoba ke layanan lain. <b>Satu akun, satu sandi</b>. Jangan menunggu pengumuman, dan menghapus aplikasi <b>tidak</b> menghapus data yang bocor.'
        },
        {
            soal: 8, kind: 'pick', time: 20, taunt: 'Catat yang rapi, ya!',
            title: 'Sekarang sandi Rani banyak. Simpan di mana?',
            options: [
            { text: 'Draf email', out: 'Emailnya dibuka, semua sandi ikut terbaca.' },
            { text: 'Kertas di balik casing HP', out: 'HP-nya hilang, semua sandinya ikut hilang.' },
            { text: 'Aplikasi pengelola sandi', ok: true, out: 'Terkunci rapat. Rani cukup ingat satu sandi utama!' }
            ],
            late: 'Rani bingung, akhirnya pakai satu sandi lagi.',
            lesson: '<b>Pengelola sandi</b> (password manager) menyimpan sandi dalam bentuk terenkripsi. Chat, foto, dan spreadsheet bisa dibaca siapa pun yang membukanya.'
        },
        {
            soal: 3, cry: 'Ketahuan...',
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
            soal: 9, kind: 'url', time: 20, taunt: 'Cuma foto, kok!',
            title: '"Kurir" mengirim file. Ketuk bagian yang menunjukkan jenis aslinya.',
            file: true,
            parts: [
            { text: 'Foto_Paket', out: 'Itu cuma namanya. Rani malah memasang aplikasi Si Tipu.' },
            { text: '.jpg', out: 'Itu cuma tempelan. Rani malah memasang aplikasi Si Tipu.' },
            { text: '.apk', ok: true, out: 'Betul! Itu aplikasi, bukan foto.' }
            ],
            late: 'Rani penasaran dan telanjur membukanya.',
            lesson: 'Lihat <b>akhiran paling belakang</b>. <b>.apk</b> itu aplikasi, bukan foto atau undangan. Kiriman teman pun bisa berasal dari akun yang dibajak.'
        },
        {
            soal: 10, kind: 'pick', time: 20, taunt: 'Cepat, nanti hangus!',
            title: 'Pesan berlogo ekspedisi',
            scene: '<p class="chat">Paket Anda tertahan! Bayar bea Rp15.000 dalam 1 jam: bit.ly/...</p>',
            options: [
            { text: 'Klik, cuma lihat-lihat', out: 'Situs palsunya langsung meminta data kartu Rani.' },
            { text: 'Balas, minta penjelasan', out: 'Si Tipu jago menjelaskan. Rani jadi percaya.' },
            { text: 'Buka situs resminya sendiri', ok: true, out: 'Di situs resmi, tidak ada paket tertahan!' }
            ],
            late: 'Takut paketnya hangus, Rani membayar.',
            lesson: 'Logo <b>mudah ditiru</b> dan link pendek menyembunyikan tujuannya. Pesan tilang atau paket yang <b>memburu-buru</b>? Cek lewat situs resmi yang kamu buka sendiri.'
        },
        {
            soal: 18, kind: 'pick', time: 20, taunt: 'Klik saja tombolnya!',
            title: 'File Excel dari pengirim asing',
            scene: '<p class="say">"Tabel tidak tampil. Klik <b>Enable Macro</b> untuk melihat daftar pemenang."</p>',
            options: [
            { text: 'Klik Enable Macro', out: 'Kode jahat di dalam file langsung berjalan.' },
            { text: 'Tutup filenya', ok: true, out: 'Kode jahatnya tidak sempat jalan!' },
            { text: 'Minta teman yang membuka', out: 'Sekarang laptop temannya yang kena.' }
            ],
            late: 'Rani penasaran, tombolnya diklik.',
            lesson: '<b>Macro</b> bisa menjalankan kode berbahaya di Word dan Excel. Sekali diklik sudah terlambat, walau filenya langsung ditutup.'
        },
        {
            soal: 2, cry: 'Kok ditutup?!',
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
            soal: 11, kind: 'pick', time: 20, taunt: 'Scan stikerku, dong!',
            title: 'Rani scan QRIS di Kopi Senja. Ini yang muncul.',
            scene: '<p class="say">Penerima: <b>TIPU CELL</b><br>Nominal: Rp25.000</p>',
            options: [
            { text: 'Bayar, kodenya terbaca', out: 'Terbaca, tapi uangnya masuk ke Si Tipu.' },
            { text: 'Batalkan, tanya kasir', ok: true, out: 'Kasir: "Lho, stiker kami ditempel orang!"' }
            ],
            late: 'Antrean panjang, Rani buru-buru membayar.',
            lesson: 'QRIS asli bisa <b>ditutup stiker palsu</b>. Cocokkan <b>nama penerima</b> dan nominalnya sebelum membayar.'
        },
        {
            soal: 12, kind: 'pick', time: 20, taunt: 'Lewat aku lebih murah!',
            title: 'Chat penjual sepatu',
            scene: '<p class="chat">Kak, lanjut di WA saja. Ada diskon khusus!</p>',
            options: [
            { text: 'Pindah ke WA', out: 'Uang dikirim, penjualnya hilang.' },
            { text: 'Tetap di aplikasi', ok: true, out: 'Penjualnya kabur. Uang Rani aman!' }
            ],
            late: 'Tergoda diskon, Rani pindah ke WA.',
            lesson: 'Sistem marketplace <b>hanya melindungi transaksi di dalamnya</b>. Jangan bayar lewat transfer langsung atau chat pribadi.'
        },
        {
            soal: 13, kind: 'multi', time: 30, taunt: 'Dijamin cuan!',
            title: 'Brosur investasi. Ketuk 2 kalimat yang mencurigakan.',
            options: [
            { text: 'Pasti untung 50% per bulan', ok: true },
            { text: 'Anda bisa mengalami rugi', out: 'Menjelaskan risiko justru wajar.' },
            { text: 'Silakan periksa izin kami', out: 'Izin yang bisa diperiksa justru wajar.' },
            { text: 'Ajak 3 teman, dapat Rp1 juta', ok: true }
            ],
            win: 'Brosurnya masuk tempat sampah!',
            late: 'Rani tergiur dan menyetor uang.',
            lesson: 'Waspadai <b>untung pasti tanpa risiko</b> dan <b>bonus merekrut orang</b>. Investasi yang sah selalu punya risiko.'
        },
        {
            soal: 4, cry: 'Yah, ditelepon!',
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
            soal: 14, kind: 'pick', time: 20, taunt: 'Mirip aslinya, kan?',
            title: 'Video viral: artis idola Rani bagi-bagi HP gratis!',
            scene: '<p class="say">"Wajahnya sama, suaranya sama. Tinggal isi data!"</p>',
            options: [
            { text: 'Isi data sekarang', out: 'Videonya buatan AI. Data Rani diambil.' },
            { text: 'Cek akun resmi artisnya', ok: true, out: 'Artisnya: "Itu bukan saya!"' },
            { text: 'Bagikan ke grup dulu', out: 'Sekarang satu grup ikut tertipu.' }
            ],
            late: 'Takut kehabisan, Rani mengisi datanya.',
            lesson: 'Wajah dan suara bisa <b>dipalsukan AI</b> (deepfake). Jumlah penonton <b>bukan bukti</b>. Cari konfirmasi di sumber resmi.'
        },
        {
            soal: 16, kind: 'multi', time: 30, taunt: 'Kapan rumahmu kosong?',
            title: 'Rani mudik seminggu. Pilih 3 unggahan yang sebaiknya ditahan.',
            options: [
            { text: 'Peta posisi Rani sekarang', ok: true },
            { text: 'Kartu ucapan Lebaran', out: 'Kartu ucapan aman diunggah.' },
            { text: 'Foto boarding pass', ok: true },
            { text: '"Rumah kosong sampai Minggu!"', ok: true },
            { text: 'Foto sawah, minggu depan', out: 'Foto yang diunggah setelah pulang lebih aman.' }
            ],
            win: 'Si Tipu tidak tahu rumahnya kosong!',
            late: 'Semuanya terunggah. Si Tipu tahu rumahnya kosong.',
            lesson: '<b>Lokasi, tiket, dan jadwal pulang</b> memberi tahu orang kapan rumahmu kosong. Unggah fotonya <b>setelah pulang</b>.'
        },
        {
            soal: 19, kind: 'multi', time: 30, taunt: 'Aku teman barumu!',
            title: 'Adik Rani dapat teman baru di gim. Ketuk 3 pesan yang berbahaya.',
            options: [
            { text: '"Level kamu berapa?"', out: 'Bertanya level itu obrolan gim biasa.' },
            { text: '"Jangan bilang mamamu, ya"', ok: true },
            { text: '"Kirim fotomu, dong"', ok: true },
            { text: '"Mainmu bagus!"', out: 'Pujian soal permainan masih wajar.' },
            { text: '"Besok ketemuan, yuk"', ok: true }
            ],
            win: 'Adik cerita ke Rani. Akunnya diblokir!',
            late: 'Adik keburu membalas pesannya.',
            lesson: 'Minta <b>dirahasiakan</b>, minta <b>foto pribadi</b>, atau mengajak <b>bertemu</b> adalah tanda bahaya. Simpan buktinya dan cerita ke orang tua.'
        },
        {
            soal: 5, cry: 'Pintunya dikunci!',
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
        },
        {
            soal: 15, kind: 'pick', time: 20, taunt: 'Nanti filemu kukunci!',
            title: 'Skripsi Rani cuma ada di laptop. Malam ini sebaiknya...',
            options: [
            { text: 'Ganti nama filenya', out: 'Semua file dikunci, apa pun namanya.' },
            { text: 'Salin ke hard disk lain', ok: true, out: 'Besoknya laptop dikunci, tapi skripsinya selamat!' },
            { text: 'Siapkan uang tebusan', out: 'Tebusan dibayar, filenya tetap terkunci.' }
            ],
            late: 'Ditunda terus, laptopnya keburu dikunci.',
            lesson: '<b>Ransomware</b> mengunci data dan meminta tebusan. Membayar <b>tidak menjamin</b> data kembali. Buat <b>cadangan rutin</b>.'
        },
        {
            soal: 17, kind: 'multi', time: 30, taunt: 'Aku ada di HP-mu...',
            title: 'HP Rani penuh iklan sejak memasang "Penguat Sinyal". Pilih 2 langkah pertama.',
            options: [
            { text: 'Cek saldo di m-banking', out: 'Si Tipu ikut melihat PIN-nya.' },
            { text: 'Putuskan internetnya', ok: true },
            { text: 'Pasang 3 antivirus', out: 'HP-nya makin kacau.' },
            { text: 'Catat gejala dan aplikasinya', ok: true }
            ],
            win: 'Si Tipu terputus dari HP Rani!',
            late: 'Datanya terus terkirim ke Si Tipu.',
            lesson: '<b>Putuskan internet</b> (Wi-Fi dan data seluler), lalu <b>catat gejalanya</b>. Jangan bertransaksi atau mengetik sandi baru di HP itu.'
        },
        {
            soal: 20, kind: 'multi', time: 30, taunt: 'Aku masih login, lho!',
            title: 'Email Rani sempat dibajak, sandinya sudah diganti. Pilih 3 langkah lanjutannya.',
            options: [
            { text: 'Keluarkan HP asing yang login', ok: true },
            { text: 'Diam saja, malu', out: 'Teman-temannya jadi korban berikutnya.' },
            { text: 'Cek nomor pemulihannya', ok: true },
            { text: 'Kabari teman dan keluarga', ok: true },
            { text: 'Pasang foto profil baru', out: 'Foto baru tidak mengusir Si Tipu.' }
            ],
            win: 'Si Tipu benar-benar terusir!',
            late: 'Si Tipu masuk lagi lewat perangkat lama.',
            lesson: 'Ganti sandi saja belum cukup. <b>Keluarkan semua perangkat</b>, periksa <b>email dan nomor pemulihan</b>, lalu <b>beri tahu orang terdekat</b>.'
        }
    ];
    const BABAK = ['Kunci akun', 'Kiriman palsu', 'Jaga uang', 'Kenal orangnya', 'Keadaan darurat'], PER = 4;
    const START = 5000000, LOSS = START / ROUNDS.length, PASS = Math.ceil(ROUNDS.length * .7);

    const $ = id => document.getElementById(id);
    const game = $('game'), panel = $('panel'), rani = $('rani'), tipu = $('tipu'), taunt = $('taunt'), saldoEl = $('saldo'), dots = $('dots'), babakEl = $('babak'), coins = $('coins');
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

    for (let i = 0; i < PER; i++) dots.appendChild(document.createElement('li'));
    const rupiah = n => 'Rp' + n.toLocaleString('id-ID');
    const mood = (r, t) => { rani.dataset.mood = r; tipu.dataset.mood = t; };
    const say = text => { taunt.textContent = text; taunt.classList.remove('pop'); void taunt.offsetWidth; taunt.classList.add('pop'); };

    function drawDots() {
        const babak = Math.floor(round / PER);
        babakEl.textContent = `Babak ${babak + 1}/${BABAK.length}: ${BABAK[babak]}`;
        [...dots.children].forEach((d, n) => {
            const i = babak * PER + n;
            d.className = results[i] === true ? 'win' : results[i] === false ? 'lose' : i === round && ticking ? 'now' : '';
        });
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
        panel.innerHTML = '<h1>Rani vs Si Tipu</h1><p>5 babak, 20 ronde. Salah pilih, uang Rani melayang.</p><button type="button" class="go">Main sekarang</button><p class="src">Materi dari buku Keamanan Internet untuk Awam, Onno W. Purbo (2026)</p>';
        panel.querySelector('.go').addEventListener('click', () => {
            // Bingkai terlalu pendek (HP): isi seluruh layar supaya teks terbaca.
            if (window.innerHeight < 320 && document.fullscreenEnabled) game.requestFullscreen().catch(() => {});
            start();
        });
    }
    function start() { round = 0; results = []; setSaldo(START); saldoEl.classList.remove('drop'); play(); }

    function play() {
        const r = ROUNDS[round];
        game.dataset.round = Math.floor(round / PER) + 1;
        mood('tense', 'sly');
        say(r.taunt);
        const buttons = r.kind === 'url'
            ? `<div class="url">${r.file ? '' : '<span class="lock"></span><span class="dim">https://</span>'}${r.parts.map((p, i) => `<button type="button" data-i="${i}">${p.text}</button>`).join('')}</div>`
            : `<div class="opts${r.kind === 'multi' ? ' multi' : ''}">${r.options.map((o, i) => `<button type="button" data-i="${i}"${r.kind === 'multi' ? ' aria-pressed="false"' : ''}>${o.text}</button>`).join('')}</div>${r.kind === 'multi' ? '<button type="button" class="go check" disabled>Periksa</button>' : ''}`;
        panel.innerHTML = `<div class="time"><i></i></div><h2 tabindex="-1">${r.title}</h2>${r.scene || ''}${buttons}`;
        const list = r.parts || r.options;
        let step = 1;
        if (r.kind === 'multi') chooseMany(r);
        else panel.querySelectorAll('button').forEach(b => b.addEventListener('click', () => {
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

    /* Pilih beberapa jawaban sekaligus, lalu periksa. Benar hanya jika semuanya tepat, sama seperti soalnya. */
    function chooseMany(r) {
        const need = r.options.filter(o => o.ok).length, check = panel.querySelector('.check');
        const buttons = [...panel.querySelectorAll('.opts button')], picked = () => buttons.filter(b => b.getAttribute('aria-pressed') === 'true');
        const refresh = () => {
            const n = picked().length;
            check.disabled = n !== need;
            check.textContent = n === need ? 'Periksa' : `${n} dari ${need} dipilih`;
            buttons.forEach(b => { b.disabled = n === need && b.getAttribute('aria-pressed') !== 'true'; });
        };
        buttons.forEach(b => b.addEventListener('click', () => {
            if (!ticking) return;
            b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
            tone([520]);
            refresh();
        }));
        check.addEventListener('click', () => {
            if (!ticking) return;
            const wrong = picked().map(b => r.options[b.dataset.i]).find(o => !o.ok);
            finish(!wrong, wrong ? wrong.out : r.win);
        });
        refresh();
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
        say(win ? ROUNDS[round].cry || ['Aaargh!', 'Kok tahu, sih?!', 'Gagal lagi...'][round % 3] : 'Hahaha, makasih ya!');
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
        const wins = results.filter(Boolean).length, all = ROUNDS.length, good = wins >= PASS, embedded = window.parent !== window;
        game.dataset.round = 0;
        mood(good ? 'happy' : 'tense', good ? 'sad' : 'laugh');
        say(wins === all ? 'Aku pensiun saja...' : good ? 'Lain kali kubalas!' : 'Besok aku datang lagi!');
        tone([523, 659, 784, 1047]);
        panel.innerHTML = `<h1>${wins} dari ${all} ronde menang</h1><ul class="recap">${BABAK.map((name, b) => `<li><span>${name}</span><b>${results.slice(b * PER, (b + 1) * PER).filter(Boolean).length}/${PER}</b></li>`).join('')}</ul><p>${rupiah(saldo)} uang Rani selamat.${embedded ? ' Lanjutkan lewat tombol di bawah.' : ''}</p><button type="button" class="go alt">Main lagi</button>`;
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
