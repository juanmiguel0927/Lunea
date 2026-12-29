async function requestPersistentStorage() {
    if (!navigator.storage || typeof navigator.storage.persist !== 'function') {
        console.info('Este navegador no ofrece almacenamiento persistente.');
        return;
    }
    try {
        const isPersistent = await navigator.storage.persist();
        console.info(isPersistent
            ? 'El navegador concedió almacenamiento persistente.'
            : 'El navegador no concedió almacenamiento persistente; conserva respaldos externos.');
    } catch (error) {
        console.warn('No se pudo solicitar almacenamiento persistente:', error);
    }
}
requestPersistentStorage();

// --- STREAMING_CHUNK:Defining Constants and Icons... ---
        // --- REGISTRO PWA OFFLINE ---
        if ('serviceWorker' in navigator && location.protocol !== 'file:') {
            navigator.serviceWorker.register('./sw.js').catch(() => {});
        }

        // --- ICONOS ---
        const ICONS = {
            heart: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 fill-current" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
            lightbulb: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14a6 6 0 1 0-6.18 0c.52.42.89 1.01 1.05 1.69L10 17h4l.04-1.31c.16-.68.53-1.27 1.05-1.69Z"/></svg>',
            calendar: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
            settings: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>',
            left: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
            right: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
            grid: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
            droplet: '<svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.74 5.88a6 6 0 0 1-8.48 8.48A6 6 0 0 1 5.25 9.56L12 2.69z"/></svg>',
            moon: '<svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
            users: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>',
            trash: '<svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
            edit: '<svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
            plus: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
            close: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
            check: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
            history: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/><path d="M12 7v5l4 2"/></svg>',
            pill: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 10 10 10 10 0 0 1-10 10"/><path d="M12 12 2 12"/></svg>',
            lock: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
            eye: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
            eyeOff: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
            sun: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
            thermometer: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V3.5a2.5 2.5 0 0 0-5 0v11.26a4.5 4.5 0 1 0 5 0z"/></svg>',
            baby: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5"/><path d="M22 12c0 5.5-4.5 10-10 10S2 17.5 2 12 6.5 2 12 2s10 4.5 10 10Z"/></svg>',
            download: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
            upload: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
            fileText: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>',
            activity: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
            footprints: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"/><path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"/><path d="M16 17h4"/><path d="M4 13h4"/></svg>',
            sparkles: '<svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
            shieldCheck: '<svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
            shield: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
            info: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
            bell: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
            share: '<svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
            delete: '<svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"/><line x1="18" y1="9" x2="12" y2="15"/><line x1="12" y1="9" x2="18" y2="15"/></svg>'
        };

        const TIPS = {
            'Menstruación': 'Tu cuerpo necesita energía. Mantente hidratada y descansa lo que necesites hoy.',
            'Folicular': '¡Energía en aumento! Es el momento perfecto para ejercicio y creatividad.',
            'Fértil': 'La ventana fértil es una estimación; puede variar de un ciclo a otro.',
            'Ovulación': 'Tu pico de energía y confianza. ¡Aprovéchalo al máximo!',
            'Lútea': 'Tu energía comienza a bajar. Escucha a tu cuerpo y date momentos de relajación.',
            'Embarazo': 'Cada día estás creando vida. Recuerda tomar tus vitaminas y mimarte mucho.'
        };

        const PHASE_INFO = {
            'Menstruación': { desc: 'El revestimiento uterino se desprende. Buen momento para descansar.', color: 'bg-rose-500', text: 'text-rose-600 dark:text-rose-400', light: 'bg-rose-50 dark:bg-rose-900/30 border-rose-100 dark:border-rose-800' },
            'Folicular': { desc: 'Tu cuerpo se prepara. Estrógeno sube, aumentando tu energía.', color: 'bg-sky-400', text: 'text-sky-700 dark:text-sky-400', light: 'bg-sky-50 dark:bg-sky-900/30 border-sky-200 dark:border-sky-800' },
            'Fértil': { desc: 'Ventana fértil estimada. Las predicciones pueden variar y no confirman ni descartan un embarazo.', color: 'bg-purple-400', text: 'text-purple-600 dark:text-purple-400', light: 'bg-purple-50 dark:bg-purple-900/30 border-purple-100 dark:border-purple-800' },
            'Ovulación': { desc: 'El ovario libera un óvulo. Pico máximo de fertilidad.', color: 'bg-purple-600', text: 'text-purple-700 dark:text-purple-300', light: 'bg-purple-100 dark:bg-purple-900/50 border-purple-200 dark:border-purple-700' },
            'Lútea': { desc: 'La progesterona sube. Puedes sentir síntomas premenstruales (SPM).', color: 'bg-amber-400', text: 'text-amber-600 dark:text-amber-400', light: 'bg-amber-50 dark:bg-amber-900/30 border-amber-100 dark:border-amber-800' }
        };

        const BABY_SIZES = [ { w: 4, s: 'Semilla de amapola 🌑' }, { w: 6, s: 'Guisante dulce 🟢' }, { w: 8, s: 'Frambuesa 🍓' }, { w: 10, s: 'Fresa 🍓' }, { w: 12, s: 'Ciruela 🍑' }, { w: 14, s: 'Limón 🍋' }, { w: 16, s: 'Aguacate 🥑' }, { w: 18, s: 'Pimiento 🫑' }, { w: 20, s: 'Plátano 🍌' }, { w: 24, s: 'Mazorca 🌽' }, { w: 28, s: 'Berenjena 🍆' }, { w: 32, s: 'Calabaza 🎃' }, { w: 36, s: 'Papaya 🍈' }, { w: 40, s: 'Sandía 🍉' } ];

        // --- STREAMING_CHUNK:Initializing State and Data Management... ---
        let tutorialStep = 0; 
        let deferredInstallPrompt = null;
        let isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;
        let logSearchQuery = '';
        let logSymptomFilter = '';
        const DB_KEY = 'lunea_master_db'; 
        const LEGACY_KEYS = ['lunea_v59_pin', 'lunea_v58_pill', 'lunea_v57_final']; 

        let state = {
            view: 'calendar',
            currentMonth: new Date(),
            viewYear: new Date().getFullYear(),
            selectedDate: null,
            users: [{ id: '1', name: 'Yo', config: { theme: 'rose', lastPeriod: new Date().toISOString().split('T')[0], cycleLen: 28, periodLen: 5, pill: false, pregnancyMode: false, perimenopauseMode: false }, periodHistory: [], logs: {}, pregnancyData: { kicks:0, kickStart:null, kickLogs:[], contractions:[], contractionStart:null } }],
            currentUserId: '1',
            showTutorial: true,
            pin: null, 
            inputPin: '',
            isBlurred: false,
            darkMode: false,
            reportMonths: 1 
        };

        try {
            let saved = localStorage.getItem(DB_KEY);
            if (!saved) { for (const key of LEGACY_KEYS) { const legacyData = localStorage.getItem(key); if (legacyData) { saved = legacyData; localStorage.setItem(DB_KEY, saved); break; } } }
            if (saved) {
                const parsed = JSON.parse(saved);
                state = { ...state, ...parsed, currentMonth: new Date(), viewYear: new Date().getFullYear(), selectedDate: null, inputPin: '' };
                if (!state.reportMonths) state.reportMonths = 1;
                state.users.forEach(u => {
                    if (!u.periodHistory) u.periodHistory = [u.config.lastPeriod];
                    if (u.config.pregnancyMode === undefined) u.config.pregnancyMode = false;
                    if (u.config.perimenopauseMode === undefined) u.config.perimenopauseMode = false;
                    if (!u.config.theme) u.config.theme = 'rose';
                    if (!u.config.dailyReminderTime) u.config.dailyReminderTime = '20:00';
                    if (!u.pregnancyData) u.pregnancyData = { kicks:0, kickStart:null, kickLogs:[], contractions:[], contractionStart:null };
                });
                if (state.pin) state.view = 'locked';
            }
        } catch(e) { console.log('Error carga:', e); }

        if (state.darkMode) document.documentElement.classList.add('dark');
        document.getElementById('main-body').className = `transition-colors duration-300 theme-${state.users[0].config.theme || 'rose'}`;

        function save() {
            localStorage.setItem(DB_KEY, JSON.stringify(state));
            if (window.programarGuardadoDrive) window.programarGuardadoDrive();
            render();
        }
        function escapeHtml(value) {
            return String(value ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function getUser() { return state.users.find(u => u.id === state.currentUserId) || state.users[0]; }
        function toKey(d) { const o = d.getTimezoneOffset() * 60000; return new Date(d.getTime() - o).toISOString().split('T')[0]; }
        function cycleLength(user) {
            const length = Number(user.config.cycleLen);
            return Number.isInteger(length) && length >= 15 && length <= 50 ? length : null;
        }

        function recalculateCycleStats(user) {
            const history = (user.periodHistory || []).filter(LuneaCycleUtils.isDateKey).sort();
            if (history.length === 0) return;
            user.config.lastPeriod = history[history.length - 1];
            const averageLength = LuneaCycleUtils.averageCycleLength(history);
            if (averageLength !== null) user.config.cycleLen = averageLength;
        }

        function getCycleDay(dateStr) {
            const user = getUser();
            return LuneaCycleUtils.cycleDay(dateStr, user.config.lastPeriod, user.periodHistory || []);
        }

        function getPhase(dateStr) {
            const user = getUser();
            if (user.config.pregnancyMode) return {l:'Embarazo', bg:'bg-fuchsia-400', t:'text-fuchsia-600 dark:text-fuchsia-400', light:'bg-fuchsia-50 dark:bg-fuchsia-900/30 border-fuchsia-100 dark:border-fuchsia-800', isStart:false};
            const length = cycleLength(user);
            if (!length) return null;
            let cd = getCycleDay(dateStr);
            if (!cd) return null;
            if (cd > length) cd = ((cd - 1) % length) + 1;
            const ov = length - 14;
            const isStart = user.periodHistory?.includes(dateStr);
            
            if (cd <= user.config.periodLen) return { ...PHASE_INFO['Menstruación'], isStart, l: 'Menstruación', risk: 'safe' };
            if (cd >= ov - 5 && cd < ov) return { ...PHASE_INFO['Fértil'], isStart, l: 'Fértil', risk: 'fertile' };
            if (cd === ov) return { ...PHASE_INFO['Ovulación'], isStart, l: 'Ovulación', risk: 'fertile' };
            if (cd > ov + 2) return { ...PHASE_INFO['Lútea'], isStart, l: 'Lútea', risk: 'safe' };
            if (cd > ov && cd <= ov + 2) return { ...PHASE_INFO['Lútea'], isStart, l: 'Lútea', risk: 'fertile' }; 
            return { ...PHASE_INFO['Folicular'], isStart, l: 'Folicular', risk: (cd >= ov - 7 ? 'fertile' : 'safe') };
        }

        window.showToast = (msg, icon = ICONS.check) => {
            const toast = document.createElement('div');
            toast.className = 'fixed top-10 left-1/2 transform -translate-x-1/2 bg-theme-600 text-white px-6 py-3 rounded-full shadow-2xl font-bold text-xs z-[100] fade-in border border-white/20 flex items-center gap-2 w-max max-w-[90vw]';
            toast.innerHTML = `${icon} ${msg}`;
            document.body.appendChild(toast);
            setTimeout(() => { toast.classList.replace('fade-in', 'opacity-0'); setTimeout(() => toast.remove(), 300); }, 4000);
        };

        // --- STREAMING_CHUNK:Generating Predictive Insights... ---
        function generateInsightsHtml(user) {
            if (Object.keys(user.logs).length < 3) return '<div class="text-[10px] text-slate-400 italic text-center py-4 bg-slate-50 dark:bg-darkBg rounded-xl border border-slate-100 dark:border-darkBorder">Registra al menos 3 días de síntomas para desbloquear descubrimientos sobre tu cuerpo.</div>';
            
            let phaseSymptoms = {};
            Object.entries(user.logs).forEach(([dateStr, log]) => {
                if(log.symptoms && log.symptoms.length > 0) {
                    const phase = getPhase(dateStr);
                    if(phase) {
                        if(!phaseSymptoms[phase.l]) phaseSymptoms[phase.l] = {};
                        log.symptoms.forEach(s => { phaseSymptoms[phase.l][s] = (phaseSymptoms[phase.l][s] || 0) + 1; });
                    }
                }
            });

            let insights = [];
            Object.entries(phaseSymptoms).forEach(([phaseName, symps]) => {
                const topSymp = Object.entries(symps).filter(([s, c]) => c >= 2).sort((a, b) => b[1] - a[1])[0];
                if(topSymp) insights.push(`Sueles experimentar <b>${topSymp[0].replace('_', ' ')}</b> durante tu fase <b>${phaseName}</b>.`);
            });

            if(insights.length === 0) return '<div class="text-[10px] text-slate-400 italic text-center py-4 bg-slate-50 dark:bg-darkBg rounded-xl border border-slate-100 dark:border-darkBorder">El motor está aprendiendo tus patrones. Continúa registrando tus síntomas diarios.</div>';
            
            return insights.map(i => `<div class="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-xl border border-indigo-100 dark:border-indigo-800/50 text-[11px] text-indigo-700 dark:text-indigo-300 mb-2 flex items-start gap-3 shadow-sm"><div class="text-indigo-500 mt-0.5 bg-white dark:bg-darkBg p-1.5 rounded-full shadow-sm">${ICONS.lightbulb}</div><div class="leading-relaxed">${i}</div></div>`).join('');
        }

        // --- ACCIONES ---
        function normalizeMainTab(v) {
            if (v === 'year' || v === 'anio') return 'anio';
            if (v === 'salud') return 'salud';
            if (v === 'settings' || v === 'mas') return 'mas';
            return 'inicio';
        }
        window.setView = (v) => {
            if (['locked', 'setup_pin', 'pdf', 'pregnancy_tools'].includes(v)) {
                state.view = v;
                render();
                window.scrollTo({ top: 0, behavior: 'auto' });
                return;
            }
            const tab = normalizeMainTab(v);
            state.view = tab;
            render();
            if (window.innerWidth >= 1024) {
                const target = document.getElementById(`section-${tab}`);
                if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else {
                window.scrollTo({ top: 0, behavior: 'auto' });
            }
        };
        window.setYear = (delta) => { state.viewYear += delta; render(); };
        window.toggleDarkMode = () => { state.darkMode = !state.darkMode; document.documentElement.classList.toggle('dark'); save(); };
        window.toggleBlur = () => { state.isBlurred = !state.isBlurred; render(); };
        window.selectDate = (k) => { state.selectedDate = k; render(); };
        window.closeModal = () => { state.selectedDate = null; render(); };
        window.setMonth = (delta) => { state.currentMonth.setMonth(state.currentMonth.getMonth() + delta); render(); };
        window.updateConfig = (field, val) => {
            const u = getUser();
            if (field === 'theme') { u.config.theme = val; document.getElementById('main-body').className = `theme-${val}`; }
            else if (field === 'cycleLen') {
                val = Number(val);
                if (!Number.isInteger(val) || val < 15 || val > 50) {
                    window.showToast('El ciclo debe estar entre 15 y 50 días.', ICONS.info);
                    render();
                    return;
                }
            } else if (field === 'periodLen') {
                val = Number(val);
                if (!Number.isInteger(val) || val < 1 || val > 15) {
                    window.showToast('El sangrado debe estar entre 1 y 15 días.', ICONS.info);
                    render();
                    return;
                }
            } else if (field === 'lastPeriod' && !LuneaCycleUtils.isDateKey(val)) {
                window.showToast('Selecciona una fecha válida.', ICONS.info);
                render();
                return;
            }
            else if (['pill', 'pregnancyMode', 'perimenopauseMode', 'dailyReminder'].includes(field)) val = val === 'true';
            else if (field === 'dailyReminderTime') {
                if (!/^\d{2}:\d{2}$/.test(val)) {
                    window.showToast('Selecciona una hora válida.', ICONS.info);
                    render();
                    return;
                }
            }

            if (field === 'dailyReminder' && val === true) {
                if (!('Notification' in window)) {
                    u.config.dailyReminder = false;
                    window.showToast('Tu navegador no soporta notificaciones locales.', ICONS.info);
                    save();
                    return;
                }
                if (Notification.permission === 'denied') {
                    u.config.dailyReminder = false;
                    window.showToast('Notificaciones bloqueadas. Habilítalas en el navegador.', ICONS.info);
                    save();
                    return;
                }
                if (Notification.permission !== 'granted') {
                    Notification.requestPermission().then(permission => {
                        const current = getUser();
                        if (permission === 'granted') {
                            current.config.dailyReminder = true;
                            if (!current.config.dailyReminderTime) current.config.dailyReminderTime = '20:00';
                            window.showToast('Recordatorio diario activado.', ICONS.bell);
                        } else {
                            current.config.dailyReminder = false;
                            window.showToast(permission === 'denied'
                                ? 'Permiso bloqueado. Actívalo en los ajustes del navegador.'
                                : 'Permiso de notificaciones no concedido.', ICONS.info);
                        }
                        save();
                    }).catch(() => {
                        getUser().config.dailyReminder = false;
                        window.showToast('No se pudo solicitar permiso de notificaciones.', ICONS.info);
                        save();
                    });
                    return;
                }
                if (!u.config.dailyReminderTime) u.config.dailyReminderTime = '20:00';
                window.showToast('Recordatorio diario activado.', ICONS.bell);
            }

            // Lógica de exclusión mutua
            if (field === 'pregnancyMode' && val === true) u.config.perimenopauseMode = false;
            if (field === 'perimenopauseMode' && val === true) u.config.pregnancyMode = false;

            if (field !== 'theme') u.config[field] = val;
            if (field === 'lastPeriod' && !u.periodHistory.includes(val)) { u.periodHistory.push(val); recalculateCycleStats(u); }
            save();
        };
        window.handlePeriodToggle = (dateStr) => {
            const u = getUser();
            if (!u.periodHistory) u.periodHistory = [];
            u.periodHistory = u.periodHistory.includes(dateStr) ? u.periodHistory.filter(d => d !== dateStr) : [...u.periodHistory, dateStr];
            recalculateCycleStats(u);
            save();
        };
        window.updateLog = (key, field, val) => {
            const u = getUser();
            if (!u.logs[key]) u.logs[key] = {};
            if (field === 'sleep') {
                const cur = Number(u.logs[key].sleep) || 0;
                u.logs[key].sleep = val === 'inc' ? Math.min(24, cur + 1) : Math.max(0, cur - 1);
            } else if (field === 'water') {
                const cur = Number(u.logs[key].water) || 0;
                u.logs[key].water = val === 'inc' ? Math.min(20, cur + 1) : Math.max(0, cur - 1);
            } else if (field === 'pill') {
                u.logs[key].pill = !u.logs[key].pill;
            } else if (field === 'pregnancyTest') {
                if (u.logs[key].pregnancyTest === val) delete u.logs[key].pregnancyTest; else u.logs[key].pregnancyTest = val;
            } else if (field === 'symptoms') {
                let cur = u.logs[key].symptoms || [];
                u.logs[key].symptoms = cur.includes(val) ? cur.filter(s => s !== val) : [...cur, val];
            } else if (field === 'intimacy') {
                let cur = u.logs[key].intimacy || [];
                u.logs[key].intimacy = cur.includes(val) ? cur.filter(s => s !== val) : [...cur, val];
            } else { u.logs[key][field] = val; }
            save();
        };
        window.updateReportMonths = (v) => { state.reportMonths = parseInt(v); save(); };
        window.downloadPDF = async () => {
            const el = document.getElementById('report-content');
            if (!el) return;
            window.scrollTo(0, 0);
            try {
                if (typeof html2pdf === 'function') {
                    const opt = { margin: 10, filename: 'Lunea_Reporte.pdf', image: { type: 'jpeg', quality: 0.98 }, html2canvas: { scale: 2, scrollY: 0 }, jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' } };
                    html2pdf().set(opt).from(el).save();
                    return;
                }
                if (typeof html2canvas === 'function' && window.jspdf && window.jspdf.jsPDF) {
                    const canvas = await html2canvas(el, { scale: 2, useCORS: true, backgroundColor: '#ffffff' });
                    const imgData = canvas.toDataURL('image/jpeg', 0.96);
                    const pdf = new window.jspdf.jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
                    const margin = 10;
                    const pageWidth = pdf.internal.pageSize.getWidth() - margin * 2;
                    const pageHeight = pdf.internal.pageSize.getHeight() - margin * 2;
                    const imgHeight = (canvas.height * pageWidth) / canvas.width;
                    let remainingHeight = imgHeight;
                    let position = margin;

                    pdf.addImage(imgData, 'JPEG', margin, position, pageWidth, imgHeight);
                    remainingHeight -= pageHeight;
                    while (remainingHeight > 0) {
                        position = remainingHeight - imgHeight + margin;
                        pdf.addPage();
                        pdf.addImage(imgData, 'JPEG', margin, position, pageWidth, imgHeight);
                        remainingHeight -= pageHeight;
                    }
                    pdf.save('Lunea_Reporte.pdf');
                    return;
                }
                window.print();
            } catch (err) {
                console.error('Error al generar PDF:', err);
                window.showToast('No se pudo generar el PDF; intenta imprimir.', ICONS.info);
            }
        };

        window.goToToday = () => {
            state.view = 'inicio';
            state.selectedDate = null;
            state.currentMonth = new Date();
            state.viewYear = new Date().getFullYear();
            render();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        };
        window.deleteHistoryItem = (dateStr) => { if(confirm('¿Borrar este inicio de periodo?')) { const u = getUser(); u.periodHistory = u.periodHistory.filter(d => d !== dateStr); recalculateCycleStats(u); save(); } };
        window.exportData = async () => {
            const encryptCheckbox = document.getElementById('encryptManualExport');
            const shouldEncrypt = Boolean(encryptCheckbox && encryptCheckbox.checked);
            const rawJson = JSON.stringify(state);
            const dateStamp = new Date().toISOString().split('T')[0];
            let payload = rawJson;
            let filename = `lunea_backup_${dateStamp}.json`;

            if (shouldEncrypt) {
                const passphrase = prompt('Introduce una contraseña para cifrar el respaldo (mínimo 12 caracteres):');
                if (passphrase === null) return;
                if (passphrase.length < 12) {
                    alert('La contraseña de cifrado debe tener al menos 12 caracteres.');
                    return;
                }
                const confirmPassphrase = prompt('Confirma la contraseña de cifrado:');
                if (confirmPassphrase === null) return;
                if (passphrase !== confirmPassphrase) {
                    alert('Las contraseñas no coinciden. Exportación cancelada.');
                    return;
                }
                try {
                    payload = await LuneaBackupCrypto.encrypt(rawJson, passphrase);
                    filename = `lunea_backup_cifrado_${dateStamp}.json`;
                } catch (err) {
                    alert(err.message || 'No se pudo cifrar el respaldo.');
                    return;
                }
            }

            const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            setTimeout(() => URL.revokeObjectURL(url), 1000);
            window.showToast(shouldEncrypt ? 'Respaldo cifrado exportado.' : 'Respaldo exportado.', ICONS.check);
        };
        window.triggerImport = () => document.getElementById('importFile').click();
        window.importData = (input) => {
            const file = input.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = async (e) => {
                try {
                    let contents = e.target.result;
                    if (LuneaBackupCrypto.isEncryptedBackup(contents)) {
                        const passphrase = prompt('Este respaldo está cifrado. Introduce la contraseña para descifrarlo:');
                        if (passphrase === null) return;
                        contents = await LuneaBackupCrypto.decrypt(contents, passphrase);
                    }
                    const loadedState = LuneaBackupCrypto.parseDatabase(contents);
                    if (confirm("¿Restaurar copia? Se reemplazarán los datos actuales.")) {
                        state = { ...state, ...loadedState, view: 'calendar', selectedDate: null, inputPin: '', currentMonth: new Date() };
                        save();
                        location.reload();
                    }
                } catch (err) {
                    alert(err.message || "Error al importar el archivo.");
                }
            };
            reader.readAsText(file);
            input.value = '';
        };

        window.typePin = (num) => {
            if (state.inputPin.length < 4) {
                state.inputPin += num; render();
                if (state.inputPin.length === 4) {
                    setTimeout(() => {
                        if (state.view === 'locked') {
                            if (state.inputPin === state.pin) { state.view = 'calendar'; state.inputPin = ''; } else { alert('PIN Incorrecto'); state.inputPin = ''; }
                        } else if (state.view === 'setup_pin') { state.pin = state.inputPin; state.view = 'settings'; state.inputPin = ''; alert('PIN Configurado'); }
                        render(); save();   
                    }, 200); 
                }
            }
        };
        window.deletePinDigit = () => { state.inputPin = state.inputPin.slice(0, -1); render(); };
        window.startPinSetup = () => { state.inputPin = ''; state.view = 'setup_pin'; render(); };
        window.removePin = () => { if(confirm('¿Eliminar el bloqueo por PIN?')) { state.pin = null; save(); } };
        document.addEventListener('keydown', (e) => { if (state.view === 'locked' || state.view === 'setup_pin') { if (e.key >= '0' && e.key <= '9') window.typePin(e.key); else if (e.key === 'Backspace') window.deletePinDigit(); } });

        window.hardReset = () => { localStorage.clear(); location.reload(); };
        window.resetCurrentProfileData = () => {
            const u = getUser();
            if (!confirm(`¿Seguro que deseas borrar los registros e historial del perfil "${u.name}"?`)) return;
            if (!confirm('Esta acción no se puede deshacer (salvo que tengas un respaldo). ¿Continuar?')) return;
            u.periodHistory = [];
            u.logs = {};
            u.pregnancyData = { kicks: 0, kickStart: null, kickLogs: [], contractions: [], contractionStart: null };
            save();
            window.showToast('Datos del perfil limpiados.', ICONS.check);
        };
        window.confirmHardReset = () => {
            if (!confirm('¿Deseas reiniciar toda la aplicación y borrar todos los perfiles locales?')) return;
            const verification = prompt('Escribe REINICIAR para confirmar el borrado completo:');
            if (verification !== 'REINICIAR') {
                window.showToast('Reinicio cancelado.', ICONS.info);
                return;
            }
            window.hardReset();
        };

        function buildLogSearchResultsHtml(user) {
            const q = (logSearchQuery || '').trim().toLowerCase();
            const sym = logSymptomFilter || '';
            const entries = Object.entries(user.logs || {})
                .filter(([k, l]) => l && (l.notes || (l.symptoms && l.symptoms.length > 0) || (l.intimacy && l.intimacy.length > 0)))
                .sort((a, b) => b[0].localeCompare(a[0]));

            const matches = entries.filter(([k, l]) => {
                const symptoms = l.symptoms || [];
                const notes = (l.notes || '').toLowerCase();
                const matchesSym = !sym || symptoms.includes(sym);
                const matchesText = !q || notes.includes(q) || k.includes(q) || symptoms.some(s => s.replace('_', ' ').toLowerCase().includes(q));
                return matchesSym && matchesText;
            });

            if (entries.length === 0) {
                return '<div class="text-center py-4 text-xs text-slate-400 italic">Aún no hay notas ni síntomas registrados para buscar.</div>';
            }
            if (matches.length === 0) {
                return '<div class="text-center py-4 text-xs text-slate-400 italic">No se encontraron días que coincidan con tu búsqueda.</div>';
            }

            return matches.slice(0, 20).map(([k, l]) => {
                const phase = getPhase(k);
                const symBadges = (l.symptoms || []).map(s => `<span class="px-1.5 py-0.5 rounded-md bg-theme-50 dark:bg-theme-900/30 text-theme-700 dark:text-theme-300 text-[10px] font-bold capitalize">${escapeHtml(s.replace('_', ' '))}</span>`).join('');
                const notePreview = l.notes ? `<p class="text-xs text-slate-600 dark:text-darkTextMuted mt-1 line-clamp-2">${escapeHtml(l.notes)}</p>` : '';
                return `<button type="button" onclick="selectDate('${k}')" class="w-full text-left p-3 rounded-xl bg-slate-50 dark:bg-darkBg border border-slate-100 dark:border-darkBorder hover:border-theme-300 transition mb-2 last:mb-0">
                    <div class="flex justify-between items-center gap-2">
                        <span class="font-mono text-xs font-bold text-slate-700 dark:text-darkText">${k}</span>
                        ${phase ? `<span class="text-[10px] font-bold ${phase.text || 'text-theme-500'}">${escapeHtml(phase.l)}</span>` : ''}
                    </div>
                    ${symBadges ? `<div class="flex flex-wrap gap-1 mt-1.5">${symBadges}</div>` : ''}
                    ${notePreview}
                </button>`;
            }).join('');
        }

        window.updateLogSearch = (val) => {
            logSearchQuery = val || '';
            const container = document.getElementById('logSearchResults');
            if (container) container.innerHTML = buildLogSearchResultsHtml(getUser());
        };
        window.setLogSymptomFilter = (sym) => {
            logSymptomFilter = logSymptomFilter === sym ? '' : sym;
            render();
        };
        window.addUser = () => { const n = prompt("Nombre:"); if (n) { const id = Date.now().toString(); state.users.push({ id, name: n, config: {...getUser().config}, periodHistory: [], logs: {}, pregnancyData: { kicks:0, kickStart:null, kickLogs:[], contractions:[], contractionStart:null } }); state.currentUserId = id; save(); } };
        window.switchUser = (id) => { state.currentUserId = id; document.getElementById('main-body').className = `transition-colors duration-300 theme-${getUser().config.theme || 'rose'}`; save(); };
        window.deleteUser = (id) => { if(state.users.length <= 1) return alert("Mínimo un usuario"); if(confirm("¿Borrar?")) { state.users = state.users.filter(u => u.id !== id); state.currentUserId = state.users[0].id; save(); } };
        window.editUser = (id) => { const u = state.users.find(u => u.id === id); const n = prompt("Nuevo nombre:", u.name); if (n) { u.name = n; save(); } };
        window.nextSlide = () => { tutorialStep++; render(); };
        window.endTutorial = () => { state.showTutorial = false; tutorialStep = 0; save(); };
        window.openTutorial = () => { state.showTutorial = true; tutorialStep = 0; render(); };

        window.addKick = () => {
            const u = getUser();
            if(u.pregnancyData.kicks === 0) u.pregnancyData.kickStart = Date.now();
            u.pregnancyData.kicks++;
            if(u.pregnancyData.kicks >= 10) {
                const mins = Math.round((Date.now() - u.pregnancyData.kickStart)/60000);
                u.pregnancyData.kickLogs.unshift({ date: new Date().toLocaleString('es-ES', {day:'numeric', month:'short', hour:'2-digit', minute:'2-digit'}), duration: mins });
                u.pregnancyData.kicks = 0; u.pregnancyData.kickStart = null;
                alert(`¡Excelente! 10 pataditas registradas en ${mins} minutos.`);
            }
            save();
        };
        window.resetKicks = () => { const u = getUser(); u.pregnancyData.kicks = 0; u.pregnancyData.kickStart = null; save(); };
        window.toggleContraction = () => {
            const u = getUser();
            if (u.pregnancyData.contractionStart) {
                const start = u.pregnancyData.contractionStart;
                const end = Date.now();
                const secs = Math.max(1, Math.round((end - start) / 1000));
                u.pregnancyData.contractions.unshift({
                    start,
                    end,
                    duration: secs,
                    timeStr: new Date(start).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })
                });
                u.pregnancyData.contractionStart = null;
            } else {
                u.pregnancyData.contractionStart = Date.now();
            }
            save();
        };
        window.clearContractions = () => { if(confirm('¿Limpiar historial?')) { getUser().pregnancyData.contractions = []; save(); } };

        window.shareStatus = async () => {
            const todayK = toKey(new Date());
            const phase = getPhase(todayK);
            let text = '';
            if (getUser().config.pregnancyMode) {
                text = `👶 ¡Hola! Hoy sigo creando vida. Estoy en Modo Embarazo. ✨ (Vía Lunea)`;
            } else if (phase) {
                const tips = {
                    'Menstruación': 'hoy necesito mimos, descanso y algo calentito. ❤️',
                    'Folicular': 'tengo la energía en aumento, ¡lista para planes geniales! ✨',
                    'Fértil': 'estoy radiante y magnética. 🔥',
                    'Ovulación': 'estoy en mi pico de energía y confianza. ¡Aprovéchame! 🌟',
                    'Lútea': 'mi energía comienza a bajar, necesito un poco de paciencia, mimos y relajación. 🧘‍♀️'
                };
                text = `🌙 ¡Hola! Mi ciclo me dice que hoy estoy en mi fase ${phase.l}, así que ${tips[phase.l]} (Vía Lunea)`;
            } else {
                text = `🌙 ¡Hola! Estoy conociendo mi ciclo de forma natural con Lunea.`;
            }

            if (navigator.share) {
                try {
                    await navigator.share({ title: 'Lunea - Tu Guía', text });
                    window.showToast('¡Estado compartido!', ICONS.check);
                    return;
                } catch (err) {
                    if (err && err.name === 'AbortError') return;
                }
            }

            if (navigator.clipboard && navigator.clipboard.writeText) {
                try {
                    await navigator.clipboard.writeText(text);
                    window.showToast('¡Estado copiado para compartir!', ICONS.check);
                    return;
                } catch {}
            }

            const el = document.createElement('textarea');
            el.value = text;
            document.body.appendChild(el);
            el.select();
            document.execCommand('copy');
            document.body.removeChild(el);

            window.showToast('¡Estado copiado para compartir!', ICONS.check);
        };

        window.installPwaApp = async () => {
            if (!deferredInstallPrompt) return;
            try {
                deferredInstallPrompt.prompt();
                const choice = await deferredInstallPrompt.userChoice;
                deferredInstallPrompt = null;
                if (choice && choice.outcome === 'accepted') {
                    window.showToast('Instalando Lunea en tu dispositivo...', ICONS.check);
                }
                render();
            } catch {
                deferredInstallPrompt = null;
                render();
            }
        };

        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredInstallPrompt = e;
            render();
        });
        window.addEventListener('appinstalled', () => {
            deferredInstallPrompt = null;
            window.showToast('¡Lunea instalada correctamente!', ICONS.check);
            render();
        });
        window.addEventListener('online', () => {
            isOffline = false;
            window.showToast('Conexión restaurada.', ICONS.check);
            render();
        });
        window.addEventListener('offline', () => {
            isOffline = true;
            window.showToast('Modo sin conexión activo.', ICONS.info);
            render();
        });

        window.updatePregnancyNotes = (val) => { const u = getUser(); u.pregnancyData.doctorNotes = val; save(); };

        // --- RENDERIZADO PRINCIPAL ---
        function render() {
            const app = document.getElementById('app');
            let html = '';
            const user = getUser();
            document.body.className = `theme-${user.config.theme || 'rose'} transition-colors duration-300 ${state.darkMode ? 'dark' : ''}`;

            if (state.view === 'locked' || state.view === 'setup_pin') {
                const isSetup = state.view === 'setup_pin';
                const dots = [0,1,2,3].map(i => `<div class="w-4 h-4 rounded-full border-2 border-slate-400 dark:border-slate-600 ${i < state.inputPin.length ? 'bg-theme-500 border-theme-500' : 'bg-transparent'} transition-all duration-200"></div>`).join('');
                const keys = [1,2,3,4,5,6,7,8,9].map(n => `<button onclick="typePin('${n}')" class="key-btn w-16 h-16 rounded-full bg-slate-50 dark:bg-darkCard text-xl font-bold text-slate-700 dark:text-darkText shadow-sm border border-slate-200 dark:border-darkBorder flex items-center justify-center mx-auto">${n}</button>`).join('');
                app.innerHTML = `<div class="fixed inset-0 bg-white dark:bg-darkBg z-[100] flex flex-col items-center justify-center p-8"><div class="mb-8 p-4 bg-theme-50 text-theme-500 rounded-full">${ICONS.lock}</div><h2 class="text-2xl font-bold dark:text-darkText">${isSetup ? 'Crea tu PIN' : 'Lunea Bloqueado'}</h2><p class="text-slate-400 dark:text-darkTextMuted mb-8 text-sm">${isSetup ? 'Introduce 4 dígitos' : 'Ingresa tu PIN'}</p><div class="flex gap-4 mb-10">${dots}</div><div class="grid grid-cols-3 gap-6 mb-8 w-full max-w-xs">${keys}<div></div><button onclick="typePin('0')" class="key-btn w-16 h-16 rounded-full bg-slate-50 dark:bg-darkCard text-xl font-bold dark:text-darkText mx-auto">0</button><button onclick="deletePinDigit()" class="key-btn w-16 h-16 rounded-full bg-transparent text-slate-400 dark:text-darkTextMuted flex items-center justify-center mx-auto hover:text-theme-500 transition">${ICONS.delete}</button></div>${isSetup ? `<button onclick="setView('settings')" class="text-slate-400 dark:text-darkTextMuted text-sm underline mt-4">Cancelar</button>` : ''}</div>`;
                return;
            }

            if (state.showTutorial) {
                const slides = [
                    { t: "Bienvenida a Lunea", d: "Tu espacio privado para conocer tu ciclo. 100% seguro.", i: ICONS.heart, c: "text-theme-500 bg-theme-100" },
                    { t: "Seguridad y Privacidad", d: "Protege tu app con PIN y el botón de Ojo.", i: ICONS.lock, c: "text-slate-700 bg-slate-100" },
                    { t: "Historial Inteligente", d: "Lunea calculará tu promedio real automáticamente.", i: ICONS.history, c: "text-indigo-500 bg-indigo-100" },
                    { t: "Herramientas de Salud", d: "Gráficos BBT, recordatorio de pastillas, modo embarazo y más.", i: ICONS.activity, c: "text-theme-500 bg-theme-100" },
                    { t: "Salud Íntima", d: "Registra tu deseo y descubre cómo tus hormonas guían tu ritmo natural.", i: ICONS.sparkles, c: "text-rose-500 bg-rose-100" },
                    { t: "¡Empezar!", d: "Todo listo.", i: ICONS.check, c: "text-emerald-500 bg-emerald-100" }
                ];
                const slide = slides[tutorialStep];
                const slideMedia = tutorialStep === 0
                    ? `<div class="w-28 h-28 rounded-2xl p-1 mb-6 bg-gradient-to-br from-amber-200 via-violet-400 to-rose-400 shadow-lg"><img src="ICO.jpeg" alt="Lunea" class="w-full h-full object-cover rounded-xl"></div>`
                    : `<div class="p-6 rounded-full mb-6 ${slide.c.split(' ')[1]} ${slide.c.split(' ')[0]}">${slide.i}</div>`;
                app.innerHTML = `<div class="fixed inset-0 bg-white dark:bg-darkBg z-50 flex flex-col items-center justify-center p-8 text-center fade-in">${slideMedia}<h2 class="text-2xl font-bold mb-4 text-slate-800 dark:text-darkText">${slide.t}</h2><div class="text-slate-500 dark:text-darkTextMuted mb-8 w-full max-w-xs">${slide.d}</div><button onclick="${tutorialStep < slides.length - 1 ? 'nextSlide()' : 'endTutorial()'}" class="w-full max-w-xs py-3 bg-theme-600 text-white rounded-xl font-bold shadow-lg">${tutorialStep < slides.length - 1 ? 'Siguiente' : 'Empezar'}</button></div>`;
                return;
            }

            // --- VISTA: REPORTE MEDICO EN PDF ---
            if (state.view === 'pdf') {
                const limitDate = new Date(); limitDate.setMonth(limitDate.getMonth() - (state.reportMonths || 1));
                const limitStr = toKey(limitDate);
                const allSortedAsc = [...(user.periodHistory || [])].sort((a, b) => new Date(a) - new Date(b));
                const relevantHistoryDesc = allSortedAsc.filter(d => d >= limitStr).reverse();
                
                let periodSummaryHtml = relevantHistoryDesc.map(startDate => {
                    const myIdx = allSortedAsc.indexOf(startDate);
                    let cycleLen = '-', cycleStyle = "font-weight: bold; color: #0f172a;", cycleLenText = "-";
                    if (myIdx < allSortedAsc.length - 1) {
                        const days = LuneaCycleUtils.daysBetween(startDate, allSortedAsc[myIdx+1]);
                        cycleLenText = days + ' días';
                        if (days < 21 || days > 35) { cycleStyle = "font-weight: bold; color: #ea580c;"; cycleLenText += " (Irregular)"; }
                    }
                    const startDateValue = LuneaCycleUtils.dateFromKey(startDate);
                    const endDateValue = LuneaCycleUtils.dateFromKey(LuneaCycleUtils.addDays(startDate, Number(user.config.periodLen) - 1));
                    return `<tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 4px; font-size: 13px; color: #334155;">${startDateValue.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })} al ${endDateValue.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric' })}</td><td style="padding: 8px 4px; font-size: 13px; color: #334155;">${user.config.periodLen} días</td><td style="padding: 8px 4px; font-size: 13px; ${cycleStyle}">${cycleLenText}</td></tr>`;
                }).join('');
                if(!periodSummaryHtml) periodSummaryHtml = '<tr><td colspan="3" style="text-align:center; padding:15px; font-size:13px; color:#94a3b8; font-style: italic;">No hay periodos menstruales registrados en este lapso.</td></tr>';

                const logs = Object.keys(user.logs).filter(k => k >= limitStr).sort().reverse();
                const symptomCounts = {};
                const rows = logs.map(k => {
                    const l = user.logs[k];
                    const pillText = user.config.pill ? (l.pill ? 'SÍ' : 'NO') : '-';
                    if(l.symptoms) l.symptoms.forEach(s => { symptomCounts[s] = (symptomCounts[s] || 0) + 1; });
                    return `<tr style="border-bottom: 1px solid #e2e8f0;"><td style="padding: 8px 4px; font-size: 12px; color: #334155;">${k}</td><td style="font-size: 12px; color: #334155;">${getCycleDay(k)||'-'}</td><td style="font-size: 12px; color: #334155;">${getPhase(k)?.l||'-'}</td><td style="font-size: 12px; color: #334155;">${l.bbt||'-'}°</td><td style="font-size: 12px; color: #334155;">${pillText}</td><td style="font-size: 12px; color: #64748b; font-style: italic;">${l.notes ? escapeHtml(l.notes) : '-'}</td></tr>`;
                }).join('');

                const symptomSummaryHtml = Object.keys(symptomCounts).length > 0 ? Object.entries(symptomCounts).map(([s, c]) => `<span style="display:inline-block; background:#f1f5f9; padding:4px 8px; border-radius:4px; margin:2px; font-size:12px; text-transform:capitalize; border: 1px solid #e2e8f0; color:#334155;">${s}: ${c} vez/veces</span>`).join('') : '<span style="color:#64748b; font-size:12px; font-style:italic;">Ningún síntoma reportado.</span>';
                
                let oldestDate = new Date();
                if (user.periodHistory && user.periodHistory.length > 0) oldestDate = new Date([...user.periodHistory].sort()[0] + 'T00:00:00');
                let maxAvailableMonths = (new Date().getFullYear() - oldestDate.getFullYear()) * 12 + new Date().getMonth() - oldestDate.getMonth() + 1;
                maxAvailableMonths = Math.max(1, Math.min(6, maxAvailableMonths));
                let selectorOptions = ''; for (let m = 1; m <= maxAvailableMonths; m++) selectorOptions += `<option value="${m}" ${state.reportMonths===m?'selected':''}>Último${m>1?'s '+m:''} mes${m>1?'es':''}</option>`;

                app.innerHTML = `<div class="bg-slate-100 p-4 min-h-screen flex flex-col items-center pb-24"><div class="no-print w-full max-w-[800px] mb-6 flex justify-between bg-white p-4 rounded-xl shadow-sm border"><label class="font-bold text-sm">Rango de tiempo:</label><select onchange="updateReportMonths(this.value)" class="p-1 border rounded">${selectorOptions}</select></div><div id="report-content" style="background:white; color:black; padding:40px; width:100%; max-width:800px; border-radius:4px;"><h1 style="color:#e11d48; border-bottom:2px solid #e11d48; padding-bottom:10px;">Reporte Médico Lunea</h1><p><b>Paciente:</b> ${escapeHtml(user.name)}</p><p>Generado: ${new Date().toLocaleDateString()}</p><h3 style="margin-top:20px; font-size:16px; border-bottom:1px solid #cbd5e1;">Resumen de Ciclos</h3><table style="width:100%; border-collapse:collapse;"><thead><tr style="background:#f8fafc;"><th style="padding:8px; text-align:left;">Fechas</th><th>Duración Sangrado</th><th>Duración Ciclo</th></tr></thead><tbody>${periodSummaryHtml}</tbody></table><h3 style="margin-top:20px; font-size:16px; border-bottom:1px solid #cbd5e1;">Síntomas Frecuentes</h3><div style="margin-bottom:20px;">${symptomSummaryHtml}</div><h3 style="font-size:16px; border-bottom:1px solid #cbd5e1;">Registro Diario</h3><table style="width:100%; border-collapse:collapse;"><thead><tr style="background:#f8fafc;"><th style="padding:8px; text-align:left;">Fecha</th><th>Día</th><th>Fase</th><th>Temp</th><th>Píldora</th><th>Notas</th></tr></thead><tbody>${rows || '<tr><td colspan="6" style="text-align: center; padding: 20px; color: #94a3b8;">Sin registros</td></tr>'}</tbody></table><div style="margin-top:40px; font-size:11px; color:#64748b; text-align:justify; border-top:1px dashed #cbd5e1; padding-top:10px;"><b>Nota:</b> Reporte informativo. No sustituye diagnóstico médico. Visite a su médico de cabecera ante cualquier anomalía.</div><div style="margin-top:20px; text-align:center; font-size:10px; color:#94a3b8;">Desarrollado por Juan Miguel Rios Redondo</div></div><div class="mt-8 flex gap-4 no-print"><button id="btn-descargar-pdf" onclick="downloadPDF()" class="bg-theme-500 text-white px-8 py-3 rounded-xl font-bold">Descargar PDF</button><button onclick="setView('settings')" class="px-8 py-3 border rounded-xl bg-white">Volver</button></div></div>`;
                return;
            }

            // --- STREAMING_CHUNK:Rendering Pregnancy and Calendar Views... ---
            if (state.view === 'pregnancy_tools') {
                const u = getUser(), p = u.pregnancyData;
                const kickBtnText = p.kickStart ? `Patada #${p.kicks + 1}` : 'Empezar a Contar';
                const kicksList = p.kickLogs.map(l => `<div class="flex justify-between items-center py-2 border-b border-slate-100 dark:border-darkBorder text-sm"><span class="text-slate-600 dark:text-darkTextMuted">${l.date}</span><span class="font-bold text-fuchsia-600 dark:text-fuchsia-400">10 mov. en ${l.duration} min</span></div>`).join('') || '<div class="text-sm text-slate-400 py-2">Sin registros aún.</div>';
                
                let contractionStatus = 'Detenido', contractionBtnClass = 'bg-theme-500 hover:bg-theme-600 text-white', contractionBtnText = 'Iniciar Contracción';
                if (p.contractionStart) {
                    const elapsedSec = Math.max(0, Math.floor((Date.now() - p.contractionStart) / 1000));
                    contractionStatus = `🔴 Contracción Activa (<span id="liveContractionTimer">${elapsedSec}</span> seg)...`;
                    contractionBtnClass = 'bg-red-500 hover:bg-red-600 text-white animate-pulse';
                    contractionBtnText = 'Detener Contracción';
                }

                const cList = p.contractions.map((c, i, arr) => {
                    let freq = '-';
                    if (i < arr.length - 1) {
                        const currTs = c.start || c.end;
                        const prevTs = arr[i + 1].start || arr[i + 1].end;
                        const diffMin = currTs && prevTs ? Math.max(0, Math.round((currTs - prevTs) / 60000)) : null;
                        if (diffMin !== null && Number.isFinite(diffMin)) freq = `cada ${diffMin} min`;
                    }
                    return `<div class="flex justify-between items-center py-2 border-b border-slate-100 dark:border-darkBorder text-sm"><div class="flex flex-col"><span class="font-bold text-slate-700 dark:text-darkText">${escapeHtml(c.timeStr)}</span><span class="text-[10px] text-slate-400">Frec: ${freq}</span></div><span class="font-bold text-rose-500 dark:text-rose-400">${c.duration} seg</span></div>`;
                }).join('') || '<div class="text-sm text-slate-400 py-2">Sin registros aún.</div>';

                const weightLogs = Object.entries(u.logs).filter(([k,v]) => v.weight && k >= u.config.lastPeriod).sort().map(entry => entry[1].weight);
                const weightProgression = weightLogs.length > 1 ? `<div class="mt-4"><h3 class="font-bold text-xs text-slate-400 mb-2 uppercase">Progresión de Peso</h3><div class="flex items-end gap-1 h-16 border-b border-slate-100 dark:border-darkBorder pb-1">${weightLogs.slice(-10).map((w, i, arr) => { const minW = Math.min(...arr)-2; const maxW = Math.max(...arr)+2; const h = ((w - minW) / (maxW - minW)) * 100; return `<div class="flex-1 bg-emerald-400 dark:bg-emerald-600 rounded-t-sm relative group" style="height: ${h}%"><span class="absolute -top-5 left-1/2 -translate-x-1/2 text-[8px] font-bold text-emerald-600 dark:text-emerald-300 opacity-0 group-hover:opacity-100 transition">${w}kg</span></div>`; }).join('')}</div></div>` : '<div class="text-[10px] text-slate-400 mt-2">Registra tu peso diariamente para ver tu curva gestacional.</div>';

                app.innerHTML = `<div class="px-6 py-4 flex justify-between items-center bg-white dark:bg-darkCard shadow-sm sticky top-0 z-20"><div class="flex items-center gap-2 text-fuchsia-500">${ICONS.baby} <h1 class="text-xl font-bold dark:text-darkText">Maternidad</h1></div><button onclick="setView('calendar')" class="text-theme-500 font-bold text-sm">Cerrar</button></div><div class="p-6 max-w-md mx-auto animate-in pb-24"><div class="bg-white dark:bg-darkCard p-6 rounded-2xl shadow-sm mb-6 border border-fuchsia-100 text-center"><h2 class="font-bold text-fuchsia-600 text-lg mb-2">${ICONS.footprints} Contador de Pataditas</h2><p class="text-xs text-slate-500 mb-4">Mediremos cuánto tarda en moverse 10 veces.</p><div class="text-5xl font-black text-fuchsia-500 mb-4">${p.kicks} <span class="text-lg text-slate-300">/ 10</span></div><div class="flex gap-2"><button onclick="addKick()" class="flex-1 py-4 bg-fuchsia-500 text-white rounded-xl font-bold shadow-lg">${kickBtnText}</button>${p.kicks > 0 ? `<button onclick="resetKicks()" class="px-4 py-4 bg-slate-100 text-slate-500 rounded-xl font-bold">Reiniciar</button>` : ''}</div><div class="mt-6 text-left border-t border-slate-100 pt-4"><h3 class="font-bold text-xs text-slate-400 mb-2 uppercase">Últimos Registros</h3>${kicksList}</div></div><div class="bg-white dark:bg-darkCard p-6 rounded-2xl shadow-sm mb-6 border border-rose-100 text-center"><h2 class="font-bold text-rose-600 text-lg mb-2">${ICONS.activity} Cronómetro de Contracciones</h2><p class="text-xs text-slate-500 mb-4">Registra duración y frecuencia.</p><div class="text-sm font-bold text-rose-500 mb-4">${contractionStatus}</div><button onclick="toggleContraction()" class="w-full py-4 rounded-xl font-bold shadow-lg ${contractionBtnClass}">${contractionBtnText}</button><div class="mt-6 text-left border-t border-slate-100 pt-4"><div class="flex justify-between items-center mb-2"><h3 class="font-bold text-xs text-slate-400 uppercase">Historial</h3>${p.contractions.length > 0 ? `<button onclick="clearContractions()" class="text-[10px] text-red-500 underline">Limpiar</button>` : ''}</div>${cList}</div></div><div class="bg-emerald-50 dark:bg-emerald-900/20 p-6 rounded-2xl shadow-sm mb-6 border border-emerald-100 dark:border-emerald-900/50"><h2 class="font-bold text-emerald-600 text-lg mb-1 flex items-center gap-2">⚖️ Control de Peso</h2>${weightProgression}</div><div class="bg-white dark:bg-darkCard p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-darkBorder"><h2 class="font-bold text-slate-700 dark:text-darkText text-lg mb-2 flex items-center gap-2">${ICONS.fileText} Notas para el Médico</h2><p class="text-xs text-slate-400 mb-4">Escribe tus dudas, síntomas extraños o preguntas para tu próxima consulta.</p><textarea onchange="updatePregnancyNotes(this.value)" class="w-full p-4 bg-slate-50 dark:bg-darkBg dark:text-darkText border border-slate-200 dark:border-darkBorder rounded-xl focus:outline-none focus:border-fuchsia-500 transition min-h-[120px]" placeholder="Ej. ¿Es normal tener acidez en la noche? Preguntar por vitaminas...">${escapeHtml(p.doctorNotes || '')}</textarea></div></div>`;
                return;
            }

            // VISTA PRINCIPAL (HEADER Y NAV)
            const offlineBadgeHtml = isOffline ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300 border border-amber-200 dark:border-amber-800">Offline</span>` : '';
            const installBtnHtml = deferredInstallPrompt ? `<button onclick="installPwaApp()" class="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-theme-500 text-white shadow-sm hover:bg-theme-600 transition">Instalar</button>` : '';
            html += `<div class="app-header px-6 py-4 flex justify-between items-center bg-white dark:bg-darkCard shadow-sm sticky top-0 z-20"><div class="flex items-center gap-2.5 text-theme-500"><button type="button" onclick="goToToday()" aria-label="Ir a Hoy" class="flex items-center gap-2.5 text-left rounded-lg cursor-pointer hover:opacity-80 active:scale-95 transition"><img src="ICO.jpeg" alt="Lunea" class="w-8 h-8 rounded-lg object-cover shadow-sm ring-1 ring-theme-200 dark:ring-theme-800"><h1 class="text-xl font-bold dark:text-darkText">Lunea</h1></button>${offlineBadgeHtml}</div><div class="flex items-center gap-1">${installBtnHtml}<button onclick="toggleBlur()" class="text-slate-400 p-2" aria-label="Modo privacidad">${state.isBlurred ? ICONS.eyeOff : ICONS.eye}</button><button onclick="toggleDarkMode()" class="text-slate-400 p-2" aria-label="Cambiar modo oscuro">${state.darkMode ? ICONS.sun : ICONS.moon}</button></div></div>`;
            const blurClass = state.isBlurred ? 'privacy-blur' : '';
            const activeTab = normalizeMainTab(state.view);
            html += `<div class="${blurClass} overflow-x-hidden">`;

            // ==================== SECCIÓN 1: INICIO (RESUMEN + CALENDARIO MENSUAL) ====================
            const year = state.currentMonth.getFullYear(), month = state.currentMonth.getMonth();
            const startDay = new Date(year, month, 1).getDay(), daysInM = new Date(year, month + 1, 0).getDate();
            const currentCycleLength = cycleLength(user);
            const todayK = toKey(new Date()), todayAbsCD = getCycleDay(todayK), todayCD = todayAbsCD && currentCycleLength ? ((todayAbsCD - 1) % currentCycleLength) + 1 : null, todayP = getPhase(todayK);
            const isCurrentMonth = todayK.startsWith(`${year}-${String(month+1).padStart(2,'0')}`);

            let alertsHtml = '';
            if (user.config.pregnancyMode) {
                alertsHtml += `<button onclick="setView('pregnancy_tools')" class="w-full bg-fuchsia-500 text-white p-4 rounded-[1.5rem] shadow-lg flex justify-between items-center"><div class="flex items-center gap-3 min-w-0"><div class="bg-white/20 p-2 rounded-full shrink-0">${ICONS.baby}</div><div class="text-left min-w-0"><div class="font-bold text-sm truncate">Herramientas Maternidad</div><div class="text-[10px] text-fuchsia-100 truncate">Pataditas y contracciones</div></div></div>${ICONS.right}</button>`;
            } else {
                if (todayAbsCD && currentCycleLength && todayAbsCD > currentCycleLength) {
                    alertsHtml += `<div class="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-[1.5rem] border border-orange-200 flex items-start gap-4 shadow-sm"><div class="bg-white dark:bg-orange-900 p-3 rounded-full text-orange-500 shadow-sm shrink-0">${ICONS.info}</div><div class="min-w-0"><h4 class="font-bold text-orange-800 dark:text-orange-300 text-sm">Retraso de ${todayAbsCD - currentCycleLength} día(s)</h4><p class="text-[11px] text-orange-600 dark:text-orange-400 mt-0.5">Tu periodo está tardando más de lo habitual.</p></div></div>`;
                }
                if (user.config.pill) {
                    const taken = (user.logs[todayK] || {}).pill;
                    alertsHtml += `<button onclick="updateLog('${todayK}', 'pill')" class="w-full p-3 rounded-[1.5rem] border-2 transition ${taken ? 'bg-theme-500 text-white border-theme-500 shadow-md' : 'bg-white dark:bg-darkCard text-theme-500 border-theme-200 dark:border-theme-800'} flex items-center justify-center gap-2 font-bold">${ICONS.pill} ${taken ? 'Pastilla tomada hoy ✅' : '¿Tomaste tu pastilla hoy?'}</button>`;
                }
            }

            let daysHtml = '';
            for(let i=0; i<startDay; i++) daysHtml += `<div></div>`;
            for(let i=1; i<=daysInM; i++) {
                const k = toKey(new Date(year, month, i)), cd = getCycleDay(k) ? ((getCycleDay(k) - 1) % user.config.cycleLen) + 1 : null, p = getPhase(k), isToday = k === todayK;
                const log = user.logs[k] || {}, isStart = user.periodHistory?.includes(k);
                
                let dots = '';
                if(p && !user.config.pregnancyMode) dots += `<div class="w-1.5 h-1.5 rounded-full ${p.bg}"></div>`;
                if(log.pill) dots += `<div class="w-1.5 h-1.5 rounded-full bg-theme-400"></div>`;
                if(log.pregnancyTest === 'positive') dots += `<div class="w-2 h-2 rounded-full bg-fuchsia-500 border border-white dark:border-darkCard"></div>`;
                if(log.pregnancyTest === 'negative') dots += `<div class="w-1.5 h-1.5 rounded-full bg-slate-400"></div>`;
                if(log.symptoms && log.symptoms.length > 0) dots += `<div class="w-1.5 h-1.5 rounded-full bg-purple-500"></div>`;
                if(log.intimacy && log.intimacy.length > 0) dots += `<div class="w-1.5 h-1.5 rounded-full bg-rose-400 shadow-[0_0_2px_rgba(251,113,133,0.8)]"></div>`;
                if(isStart && !user.config.pregnancyMode) dots = `<div class="w-2 h-2 rounded-full bg-red-600 border border-white dark:border-darkCard ring-1 ring-red-200"></div>` + dots;

                let fertilityIcon = '';
                if(!user.config.pregnancyMode && p) {
                    if(p.risk === 'fertile') fertilityIcon = `<div class="absolute top-1.5 right-1.5 text-fuchsia-400 opacity-80" title="Ventana fértil estimada">${ICONS.sparkles}</div>`;
                    if(p.risk === 'safe') fertilityIcon = `<div class="absolute top-1.5 right-1.5 text-emerald-400 opacity-70" title="Menor probabilidad estimada; no es anticoncepción">${ICONS.shieldCheck}</div>`;
                }

                daysHtml += `<button onclick="selectDate('${k}')" class="h-16 rounded-xl flex flex-col items-center justify-center relative day-cell border ${isToday ? 'border-theme-500 border-2 shadow-md' : (isStart && !user.config.pregnancyMode ? 'border-rose-300 bg-rose-50 dark:bg-rose-900/30' : 'border-slate-100 dark:border-darkBorder')} ${p ? p.light : 'bg-white dark:bg-darkCard'}">${cd && !user.config.pregnancyMode ? `<span class="absolute top-1 left-1.5 text-[9px] font-bold text-slate-300 dark:text-slate-600 font-mono">${cd}</span>` : ''}${fertilityIcon}<span class="text-sm font-bold ${p ? p.t : 'text-slate-600 dark:text-slate-300'}">${i}</span><div class="flex gap-0.5 mt-1 items-center flex-wrap justify-center px-1">${dots}</div></button>`;
            }

            let topCardHtml = '';
            if (user.config.pregnancyMode) {
                const gestationDays = Math.max(0, LuneaCycleUtils.daysBetween(user.config.lastPeriod, todayK) || 0);
                const weeks = Math.floor(gestationDays / 7);
                const days = gestationDays % 7;
                const dueDate = LuneaCycleUtils.dateFromKey(LuneaCycleUtils.addDays(user.config.lastPeriod, 280));
                const dueDateStr = dueDate ? dueDate.toLocaleDateString('es-ES', {day: 'numeric', month: 'long', year: 'numeric'}) : 'Fecha no disponible';
                let babySizeStr = BABY_SIZES[0].s;
                for(let b of BABY_SIZES) if(weeks >= b.w) babySizeStr = b.s;

                topCardHtml = `<div class="rounded-[2rem] p-6 text-center bg-gradient-to-br from-fuchsia-50 to-pink-50 dark:from-fuchsia-900/40 dark:to-pink-900/20 shadow-sm border border-fuchsia-100 relative overflow-hidden"><button onclick="shareStatus()" class="absolute top-4 right-4 bg-white/60 dark:bg-darkBg/60 p-2 rounded-full text-fuchsia-500 hover:text-fuchsia-600 transition z-20 shadow-sm" aria-label="Compartir estado">${ICONS.share}</button><div class="absolute -right-4 -top-4 text-fuchsia-100 opacity-50 transform scale-[4]">${ICONS.baby}</div><h2 class="text-xs font-bold uppercase text-fuchsia-500 mb-2 relative z-10">Modo Embarazo</h2><div class="text-5xl font-black text-fuchsia-600 mb-1 relative z-10">${weeks} <span class="text-xl">sem</span></div><div class="text-sm text-fuchsia-500 mb-3 font-bold relative z-10">y ${days} días de gestación</div><div class="inline-block px-4 py-2 rounded-xl text-xs font-bold bg-white text-fuchsia-600 shadow-sm relative z-10 border border-fuchsia-50 mb-3 w-full">👶 Tamaño aprox: <span class="text-sm block mt-1">${babySizeStr}</span></div><div class="inline-block px-4 py-2 rounded-xl text-xs font-bold bg-fuchsia-600 text-white shadow-sm relative z-10 w-full">📅 Posible parto:<br><span class="text-sm">${dueDateStr}</span></div></div>`;
            } else {
                topCardHtml = `<div class="rounded-[2rem] p-6 text-center bg-white dark:bg-darkCard shadow-sm border border-slate-100 dark:border-darkBorder relative overflow-hidden"><button onclick="shareStatus()" class="absolute top-4 right-4 bg-slate-50 dark:bg-darkBg/60 p-2 rounded-full text-slate-400 hover:text-theme-500 transition z-20 shadow-sm" aria-label="Compartir estado">${ICONS.share}</button>${todayP && todayP.l === 'Menstruación' ? '<div class="absolute top-0 left-0 w-full h-1 bg-rose-500"></div>' : ''}<h2 class="text-xs font-bold uppercase text-slate-400 dark:text-darkTextMuted mb-2">${new Date().toLocaleDateString('es-ES', {weekday:'long', day:'numeric'})}</h2><div class="text-5xl font-black text-slate-800 dark:text-darkText mb-1">${todayCD || '?'}</div><div class="text-sm text-slate-500 dark:text-darkTextMuted mb-4">Día del Ciclo (Promedio: ${user.config.cycleLen} días)</div>${todayCD ? `<div class="inline-block px-4 py-1 rounded-full text-sm font-bold ${todayP.light} ${todayP.t}">${todayP.l}</div>` : `<button onclick="setView('mas')" class="bg-theme-500 text-white px-4 py-2 rounded animate-pulse shadow-md">Configurar</button>`}</div>`;
            }

            const dailyTip = user.config.pregnancyMode ? TIPS['Embarazo'] : TIPS[todayP?.l || 'Folicular'];
            const tipHtml = `<div class="bg-theme-50 dark:bg-theme-900/20 px-4 py-3 rounded-xl border border-theme-100 dark:border-theme-900 flex items-start gap-3"><div class="text-theme-500 mt-0.5 shrink-0">✨</div><div class="text-xs text-theme-700 dark:text-theme-300 font-medium leading-snug min-w-0">${dailyTip}<p class="text-[10px] mt-2">Las fases y fechas son estimaciones, no son un método anticonceptivo ni un diagnóstico médico.</p></div></div>`;

            const inicioSectionHtml = `
                <section id="section-inicio" class="dashboard-section ${activeTab === 'inicio' ? 'is-active' : ''}" aria-label="Inicio y calendario mensual">
                    <div class="section-stack">
                        <div class="calendar-summary">${alertsHtml}${topCardHtml}${tipHtml}</div>
                        <div class="calendar-panel">
                            <div class="calendar-card p-4 bg-white dark:bg-darkCard rounded-3xl shadow-sm border border-slate-50 dark:border-darkBorder">
                                <div class="flex justify-between items-center mb-4 gap-2">
                                    <button onclick="setMonth(-1)" class="p-2 text-slate-400 dark:text-darkTextMuted shrink-0" aria-label="Mes anterior">${ICONS.left}</button>
                                    <div class="text-center min-w-0">
                                        <div class="font-bold capitalize text-lg dark:text-darkText truncate">${state.currentMonth.toLocaleDateString('es-ES', {month:'long', year:'numeric'})}</div>
                                        ${!isCurrentMonth ? `<button onclick="goToToday()" class="mt-1 text-[10px] text-white bg-theme-500 px-3 py-1 rounded-full font-bold shadow-sm">Volver a Hoy</button>` : ''}
                                    </div>
                                    <button onclick="setMonth(1)" class="p-2 text-slate-400 dark:text-darkTextMuted shrink-0" aria-label="Mes siguiente">${ICONS.right}</button>
                                </div>
                                <div class="grid grid-cols-7 text-center text-xs text-slate-400 dark:text-darkTextMuted font-bold mb-2">
                                    <span>D</span><span>L</span><span>M</span><span>M</span><span>J</span><span>V</span><span>S</span>
                                </div>
                                <div class="calendar-days grid grid-cols-7 gap-1">${daysHtml}</div>
                            </div>
                        </div>
                    </div>
                </section>`;

            // ==================== SECCIÓN 2: AÑO (CALENDARIO ANUAL) ====================
            let monthsHtml = '';
            for(let m=0; m<12; m++) {
                const date = new Date(state.viewYear, m, 1), daysInM = new Date(state.viewYear, m+1, 0).getDate(), startDay = date.getDay(); 
                let daysGrid = ''; for(let i=0; i<startDay; i++) daysGrid += `<div></div>`;
                for(let d=1; d<=daysInM; d++) {
                    const k = toKey(new Date(state.viewYear, m, d)), p = getPhase(k), isStart = user.periodHistory.includes(k);
                    let bg = 'bg-slate-100 text-slate-300 dark:bg-slate-800 dark:text-slate-600';
                    if (user.config.pregnancyMode) bg = 'bg-fuchsia-100 text-fuchsia-500 font-bold';
                    else if (isStart) bg = 'bg-red-600 text-white font-bold';
                    else if (p && p.l === 'Menstruación') bg = 'bg-rose-400 text-white';
                    else if (p && p.l === 'Folicular') bg = 'bg-sky-300 text-sky-900'; 
                    else if (p && p.l === 'Fértil') bg = 'bg-purple-300 text-purple-900';
                    else if (p && p.l === 'Ovulación') bg = 'bg-purple-600 text-white font-bold';
                    daysGrid += `<div class="month-day w-full aspect-square rounded-sm text-[6px] flex items-center justify-center ${bg}">${d}</div>`;
                }
                monthsHtml += `<div class="year-month-card bg-white dark:bg-darkCard p-2 rounded-lg border border-slate-100 dark:border-darkBorder shadow-sm"><div class="font-bold text-xs text-center mb-1 capitalize text-slate-700 dark:text-darkText">${date.toLocaleDateString('es-ES',{month:'long'})}</div><div class="month-weekdays grid grid-cols-7 gap-[1px] mb-1">${['D','L','M','M','J','V','S'].map(day => `<div class="text-[6px] text-center text-slate-400 dark:text-darkTextMuted">${day}</div>`).join('')}</div><div class="grid grid-cols-7 gap-[1px]">${daysGrid}</div></div>`;
            }

            const anioSectionHtml = `
                <section id="section-anio" class="dashboard-section ${activeTab === 'anio' ? 'is-active' : ''}" aria-label="Vista anual">
                    <div class="section-stack">
                        <div class="bg-white dark:bg-darkCard p-4 sm:p-5 rounded-3xl shadow-sm border border-slate-50 dark:border-darkBorder">
                            <div class="section-heading mb-4">
                                <h2 class="text-lg font-bold text-slate-800 dark:text-darkText flex items-center gap-2"><span class="text-theme-500">${ICONS.grid}</span> Calendario Anual</h2>
                                <div class="flex gap-2 items-center shrink-0">
                                    <button onclick="setYear(-1)" class="p-2 bg-slate-50 dark:bg-darkBg text-slate-700 dark:text-darkText rounded-full border border-slate-100 dark:border-darkBorder" aria-label="Año anterior">${ICONS.left}</button>
                                    <span class="text-base font-black text-slate-800 dark:text-darkText min-w-[3.2rem] text-center">${state.viewYear}</span>
                                    <button onclick="setYear(1)" class="p-2 bg-slate-50 dark:bg-darkBg text-slate-700 dark:text-darkText rounded-full border border-slate-100 dark:border-darkBorder" aria-label="Año siguiente">${ICONS.right}</button>
                                </div>
                            </div>
                            <div class="months-grid grid gap-3">${monthsHtml}</div>
                        </div>
                    </div>
                </section>`;

            // ==================== SECCIÓN 3: SALUD (ANALÍTICA, PLANIFICACIÓN, BUSCADOR, PDF, GUÍA) ====================
            let bbtLogs = Object.entries(user.logs).filter(([k, v]) => v.bbt).sort((a,b) => a[0].localeCompare(b[0])).slice(-8);
            let bbtChartHtml = '';
            if(bbtLogs.length > 1) {
                const minBbt = Math.min(...bbtLogs.map(l => parseFloat(l[1].bbt))) - 0.2;
                const maxBbt = Math.max(...bbtLogs.map(l => parseFloat(l[1].bbt))) + 0.2;
                const range = maxBbt - minBbt;
                const pts = bbtLogs.map((l, i) => `${(i / (bbtLogs.length - 1)) * 100},${100 - (((parseFloat(l[1].bbt) - minBbt) / range) * 100)}`).join(' ');
                
                const avgBbt = (bbtLogs.reduce((acc, val) => acc + parseFloat(val[1].bbt), 0) / bbtLogs.length).toFixed(1);
                const avgY = 100 - (((avgBbt - minBbt) / range) * 100);

                bbtChartHtml = `<div class="mt-6 border-t border-slate-100 dark:border-darkBorder pt-4"><h4 class="text-xs font-bold text-slate-500 dark:text-darkTextMuted flex items-center gap-1">${ICONS.thermometer} Temperatura Basal (BBT)</h4><p class="text-[10px] text-slate-400 dark:text-darkTextMuted mb-4 leading-tight">Línea base: ${avgBbt}°C. Un aumento sostenido sobre esta línea confirma ovulación.</p><svg viewBox="0 -10 100 120" class="w-full h-24 overflow-visible"><line x1="0" y1="${avgY}" x2="100" y2="${avgY}" stroke="#cbd5e1" stroke-dasharray="2,2" stroke-width="1.5"/><polyline points="${pts}" fill="none" stroke="var(--theme-500)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${bbtLogs.map((l, i) => `<circle cx="${(i / (bbtLogs.length - 1)) * 100}" cy="${100 - (((parseFloat(l[1].bbt) - minBbt) / range) * 100)}" r="4" fill="var(--theme-500)" stroke="white" stroke-width="1.5"/><text x="${(i / (bbtLogs.length - 1)) * 100}" y="${100 - (((parseFloat(l[1].bbt) - minBbt) / range) * 100) - 8}" text-anchor="middle" fill="var(--theme-700)" font-size="7" font-weight="bold">${l[1].bbt}</text>`).join('')}</svg><div class="flex justify-between mt-2 text-[8px] text-slate-400 dark:text-darkTextMuted">${bbtLogs.map(l => `<span>${l[0].split('-').slice(1).join('/')}</span>`).join('')}</div></div>`;
            }

            let chartBarsHtml = '';
            if(user.periodHistory && user.periodHistory.length > 1) {
                const sorted = [...user.periodHistory].sort((a,b) => new Date(a) - new Date(b));
                const lengths = [];
                for(let i=1; i<sorted.length; i++) lengths.push(LuneaCycleUtils.daysBetween(sorted[i-1], sorted[i]));
                const displayLengths = lengths.filter(days => days >= 15 && days <= 60).slice(-8);
                if(displayLengths.length > 0) {
                    const maxLen = Math.max(...displayLengths, 35);
                    chartBarsHtml = displayLengths.map((len, idx) => {
                        const h = (len / maxLen) * 100, isAvg = len >= user.config.cycleLen - 2 && len <= user.config.cycleLen + 2;
                        return `<div class="flex flex-col items-center justify-end h-32 w-8 group"><span class="text-[8px] font-bold text-slate-400 mb-1 opacity-0 group-hover:opacity-100 transition">${len}d</span><div class="w-full rounded-t-md ${isAvg ? 'bg-theme-400' : 'bg-slate-200 dark:bg-slate-700'} bar-grow" style="height: ${h}%; animation-delay: ${idx * 0.1}s"></div><span class="text-[10px] mt-2 font-bold text-slate-500">C${idx+1}</span></div>`;
                    }).join('');
                }
            }
            if(!chartBarsHtml) chartBarsHtml = `<div class="w-full text-center text-sm text-slate-400 dark:text-darkTextMuted py-8">Registra al menos 2 periodos para ver tu gráfica.</div>`;

            let monthlyStats = {};
            let totalPainCount = 0;
            Object.entries(user.logs).forEach(([dKey, lData]) => {
                if (lData.intimacy && lData.intimacy.length > 0) {
                    const monthKey = dKey.substring(0, 7);
                    if (!monthlyStats[monthKey]) monthlyStats[monthKey] = { rhythm: 0, pain: 0, phases: { 'Folicular': 0, 'Fértil': 0, 'Ovulación': 0, 'Lútea': 0, 'Menstruación': 0 } };
                    if (lData.intimacy.some(i => ['protected', 'unprotected', 'solo', 'high_libido'].includes(i))) {
                        monthlyStats[monthKey].rhythm++;
                        const phase = getPhase(dKey);
                        if (phase && monthlyStats[monthKey].phases[phase.l] !== undefined) monthlyStats[monthKey].phases[phase.l]++;
                    }
                    if (lData.intimacy.includes('pain')) { monthlyStats[monthKey].pain++; totalPainCount++; }
                }
            });

            const sortedMonths = Object.keys(monthlyStats).sort().reverse();
            let intimacyHistoryHtml = '';
            if (sortedMonths.length === 0) {
                intimacyHistoryHtml = `<div class="text-center text-xs text-slate-400 py-6 italic border border-dashed border-slate-200 dark:border-darkBorder rounded-xl bg-slate-50 dark:bg-darkBg">Aún no hay registros íntimos.</div>`;
            } else {
                intimacyHistoryHtml = sortedMonths.map(mKey => {
                    const stats = monthlyStats[mKey];
                    const activePhases = Object.entries(stats.phases).filter(([p, count]) => count > 0).sort((a, b) => b[1] - a[1]);
                    let topPhaseText = '-';
                    let phasesBreakdownHtml = '<span class="text-[8px] text-slate-400">Sin desglose</span>';
                    
                    if (activePhases.length > 0) {
                        const maxCount = activePhases[0][1];
                        const tops = activePhases.filter(ap => ap[1] === maxCount).map(ap => ap[0]);
                        topPhaseText = tops.join(', ');

                        phasesBreakdownHtml = activePhases.map(([p, count]) => {
                            let pColor = 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300';
                            if(p==='Menstruación') pColor = 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300';
                            else if(p==='Folicular') pColor = 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300';
                            else if(p==='Fértil' || p==='Ovulación') pColor = 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300';
                            else if(p==='Lútea') pColor = 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300';
                            return `<span class="inline-block ${pColor} px-1.5 py-0.5 rounded-md text-[8px] font-bold mr-1 mb-1 border border-opacity-20 border-current">${p}: ${count}</span>`;
                        }).join('');
                    }

                    const [y, m] = mKey.split('-');
                    const monthName = new Date(y, m - 1).toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
                    let painBadge = stats.pain > 0 ? `<div class="text-[9px] text-amber-600 bg-amber-100 dark:bg-amber-900/40 px-2 py-0.5 rounded-full mt-1 inline-block font-bold">⚠️ ${stats.pain} reporte(s) de dolor</div>` : '';
                    
                    return `<div class="bg-rose-50 dark:bg-rose-900/10 p-3 rounded-xl border border-rose-100 dark:border-rose-900/50 mb-2 last:mb-0">
                                <div class="flex justify-between items-start mb-2 gap-2">
                                    <div class="flex-1 min-w-0">
                                        <div class="text-sm font-bold text-rose-700 dark:text-rose-400 capitalize truncate">${monthName}</div>
                                        ${painBadge}
                                    </div>
                                    <div class="text-right border-l border-rose-200 dark:border-rose-800/50 pl-3 shrink-0">
                                        <div class="text-[10px] text-rose-500 dark:text-rose-400 uppercase font-bold tracking-wider mb-0.5 flex justify-end items-center gap-1">Ritmo: <span class="text-xl font-black text-rose-600 dark:text-rose-300 ml-1">${stats.rhythm}</span></div>
                                        <div class="text-[9px] text-purple-600 dark:text-purple-400 font-bold leading-tight max-w-[80px]">Top: <br>${topPhaseText}</div>
                                    </div>
                                </div>
                                <div class="pt-2 border-t border-rose-100 dark:border-rose-800/50">
                                    <div class="text-[8px] text-rose-400 dark:text-rose-500/70 uppercase tracking-wider mb-1 font-bold">Distribución analítica:</div>
                                    <div class="flex flex-wrap">${phasesBreakdownHtml}</div>
                                </div>
                            </div>`;
                }).join('');
            }

            let extraStats = '';
            if (totalPainCount > 0) extraStats = `<div class="mb-4 p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-800 text-xs text-amber-800 dark:text-amber-300 shadow-sm">⚠️ <b>Alerta Histórica:</b> Tienes ${totalPainCount} registro(s) de dolor íntimo acumulado. Si es frecuente (dispareunia), recuerda consultarlo con un profesional.</div>`;

            let intimacyStatsHtml = `<div class="mt-6 border-t border-slate-100 dark:border-darkBorder pt-4"><h4 class="text-xs font-bold text-slate-500 dark:text-darkTextMuted mb-4 flex items-center gap-1">🔥 Sexualidad y Ciclo (Mensual)</h4>${extraStats}<div class="max-h-60 overflow-y-auto pr-1 custom-scroll mb-3">${intimacyHistoryHtml}</div><div class="bg-slate-50 dark:bg-darkBg p-3 rounded-xl mt-3 border border-slate-100 dark:border-darkBorder space-y-2"><p class="text-[10px] text-slate-600 dark:text-darkTextMuted leading-relaxed">🔍 <b>¿De dónde salen estos datos?</b><br>• <b>Tu Ritmo:</b> Días en el mes con actividad íntima o "Deseo Alto".<br>• <b>Distribución:</b> El desglose exacto de cuántas veces ocurrió esto según tu fase hormonal.</p><div class="border-t border-slate-200 dark:border-darkBorder my-1"></div><p class="text-[10px] text-slate-500 dark:text-darkTextMuted leading-relaxed">💡 <b>Recuerda:</b> Tu ritmo cambia mes a mes por estrés, cansancio o emociones. No hay número "normal", lo importante es tu bienestar.</p></div></div>`;
            
            const insightsHtml = `<div class="mt-6 border-t border-slate-100 dark:border-darkBorder pt-4"><h4 class="text-xs font-bold text-slate-500 dark:text-darkTextMuted mb-4 flex items-center gap-1">${ICONS.lightbulb} Descubrimientos (Insights)</h4>${generateInsightsHtml(user)}</div>`;

            let planningHtml = '';
            if (!user.config.pregnancyMode) {
                const length = cycleLength(user);
                const todayKey = toKey(new Date());
                if (!length || !LuneaCycleUtils.isDateKey(user.config.lastPeriod)) {
                    planningHtml = '<div class="p-4 text-center text-sm text-slate-600 dark:text-darkTextMuted">Configura una fecha válida y un ciclo de 15 a 50 días para ver estimaciones.</div>';
                } else {
                    let currentPeriod = user.config.lastPeriod;
                    while (LuneaCycleUtils.addDays(currentPeriod, length) < todayKey) {
                        currentPeriod = LuneaCycleUtils.addDays(currentPeriod, length);
                    }
                    if (LuneaCycleUtils.addDays(currentPeriod, length - 14) < todayKey) {
                        currentPeriod = LuneaCycleUtils.addDays(currentPeriod, length);
                    }
                    for (let i = 0; i < 3; i++) {
                        const projectedPeriod = LuneaCycleUtils.addDays(currentPeriod, i * length);
                        const projectedOvulation = LuneaCycleUtils.addDays(projectedPeriod, length - 14);
                        const projectedDue = LuneaCycleUtils.addDays(projectedPeriod, 280);
                        const periodDate = LuneaCycleUtils.dateFromKey(projectedPeriod);
                        const ovulationDate = LuneaCycleUtils.dateFromKey(projectedOvulation);
                        const dueDate = LuneaCycleUtils.dateFromKey(projectedDue);
                        planningHtml += `<div class="flex items-center justify-between gap-2 p-3 border-b border-slate-100 dark:border-darkBorder last:border-0"><div class="min-w-0"><div class="text-xs font-bold text-theme-500 capitalize">Ciclo de ${periodDate.toLocaleDateString('es-ES', { month: 'long' })}</div><div class="text-[10px] text-slate-500 mt-0.5">Ovulación estimada: ${ovulationDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}</div></div><div class="text-right shrink-0"><div class="text-[10px] text-slate-400">Parto estimado</div><div class="text-sm font-black text-slate-700 dark:text-darkText">${dueDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}</div></div></div>`;
                    }
                }
            } else { planningHtml = `<div class="text-center py-4 text-sm text-theme-500 font-bold">Estás en Modo Embarazo. 🎉</div>`; }

            const guideHtml = Object.entries(PHASE_INFO).map(([phase, info]) => `<div class="flex gap-3 mb-4 last:mb-0"><div class="w-4 h-4 rounded-full ${info.color} flex-shrink-0 mt-1"></div><div class="min-w-0"><div class="font-bold text-sm text-slate-800 dark:text-darkText">${phase}</div><div class="text-xs text-slate-500 dark:text-darkTextMuted leading-tight">${info.desc}</div></div></div>`).join('');
            
            let usersHtml = state.users.map(u => `<div class="flex justify-between items-center gap-2 py-3 border-b border-slate-50 dark:border-darkBorder last:border-0"><div class="flex items-center gap-3 min-w-0"><div class="w-8 h-8 rounded-full bg-theme-100 text-theme-600 font-bold flex justify-center items-center shrink-0">${escapeHtml((u.name || '?')[0])}</div><div class="min-w-0"><button onclick="switchUser('${u.id}')" class="font-bold truncate max-w-full block ${u.id===state.currentUserId?'text-theme-600':'text-slate-700 dark:text-darkText'}">${escapeHtml(u.name)}</button><div class="text-[10px] text-slate-400">ID: ${escapeHtml(u.id.substr(0,4))}</div></div></div><div class="flex gap-2 shrink-0"><button onclick="editUser('${u.id}')" class="p-2 text-blue-500 bg-blue-50 rounded-lg">${ICONS.edit}</button>${state.users.length>1?`<button onclick="deleteUser('${u.id}')" class="p-2 text-red-500 bg-red-50 rounded-lg">${ICONS.trash}</button>`:''}</div></div>`).join('');
            
            let historyHtml = '<div class="text-center py-4 text-slate-400 italic text-sm">No hay registros aún.</div>';
            if(user.periodHistory?.length > 0) {
                 historyHtml = [...user.periodHistory].sort((a,b) => new Date(b) - new Date(a)).map(d => `<div class="flex justify-between items-center text-sm py-2 border-b border-slate-50 dark:border-darkBorder"><span class="font-mono text-slate-600 dark:text-darkText">${d}</span><div class="flex items-center gap-2"><span class="text-[10px] font-bold text-rose-500 bg-rose-50 px-2 py-1 rounded-full">Inicio</span><button onclick="deleteHistoryItem('${d}')" class="text-slate-400 hover:text-red-500 p-1">${ICONS.trash}</button></div></div>`).join('');
            }

            const sortedUniqueHistory = [...new Set((user.periodHistory || []).filter(LuneaCycleUtils.isDateKey))].sort();
            const validCycleLengths = [];
            for (let idx = 1; idx < sortedUniqueHistory.length; idx++) {
                const diff = LuneaCycleUtils.daysBetween(sortedUniqueHistory[idx - 1], sortedUniqueHistory[idx]);
                if (diff >= 15 && diff <= 50) validCycleLengths.push(diff);
            }
            let regularityHtml = '';
            if (validCycleLengths.length >= 2) {
                const minLen = Math.min(...validCycleLengths);
                const maxLen = Math.max(...validCycleLengths);
                const spread = maxLen - minLen;
                const isRegular = spread <= 7;
                regularityHtml = `<div class="mt-3 pt-3 border-t border-theme-100 dark:border-theme-800/60 flex flex-wrap items-center justify-center gap-2 text-xs">
                    <span class="px-2.5 py-0.5 rounded-full font-bold ${isRegular ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'}">${isRegular ? 'Ciclo Regular' : 'Ciclo Variable'}</span>
                    <span class="text-slate-600 dark:text-darkTextMuted">Rango: <b>${minLen}–${maxLen} días</b> (variación ${spread} d)</span>
                </div>`;
            } else {
                regularityHtml = `<div class="mt-2 text-[11px] text-slate-500 dark:text-darkTextMuted">Registra al menos 3 inicios de periodo para analizar regularidad.</div>`;
            }

            const allLoggedSymptoms = [...new Set(Object.values(user.logs || {}).flatMap(l => l && l.symptoms ? l.symptoms : []))].sort();
            const symptomFilterChipsHtml = allLoggedSymptoms.length > 0
                ? `<div class="flex flex-wrap gap-1.5 mb-3">
                    <button type="button" onclick="setLogSymptomFilter('')" class="px-2.5 py-1 rounded-full text-[10px] font-bold border transition ${!logSymptomFilter ? 'bg-theme-500 text-white border-theme-500' : 'bg-slate-50 dark:bg-darkBg text-slate-600 dark:text-darkTextMuted border-slate-200 dark:border-darkBorder'}">Todos</button>
                    ${allLoggedSymptoms.map(s => `<button type="button" onclick="setLogSymptomFilter('${s}')" class="px-2.5 py-1 rounded-full text-[10px] font-bold border capitalize transition ${logSymptomFilter === s ? 'bg-theme-500 text-white border-theme-500' : 'bg-slate-50 dark:bg-darkBg text-slate-600 dark:text-darkTextMuted border-slate-200 dark:border-darkBorder'}">${escapeHtml(s.replace('_', ' '))}</button>`).join('')}
                </div>`
                : '';

            const saludSectionHtml = `
                <section id="section-salud" class="dashboard-section ${activeTab === 'salud' ? 'is-active' : ''}" aria-label="Salud y análisis">
                    <div class="section-stack">
                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder"><h3 class="font-bold mb-4 text-slate-800 dark:text-darkText text-lg flex gap-2 items-center"><span class="text-theme-500">${ICONS.history}</span> Panel de Salud</h3><div class="bg-theme-50 dark:bg-theme-900/20 p-4 rounded-xl mb-4 text-center"><div class="text-xs text-theme-500 font-bold uppercase tracking-wider">Ciclo Promedio Actual</div><div class="text-3xl font-black text-theme-700 dark:text-theme-300 my-1">${user.config.cycleLen} <span class="text-sm font-normal text-theme-500">días</span></div>${regularityHtml}</div><h4 class="text-xs font-bold text-slate-400 text-center">Variación de ciclos</h4><div class="flex items-end justify-around h-40 border-b border-slate-200 pb-2 gap-2">${chartBarsHtml}</div>${bbtChartHtml}${insightsHtml}${intimacyStatsHtml}</div>

                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder"><h3 class="font-bold mb-2 text-slate-800 dark:text-darkText text-lg flex gap-2 items-center"><span class="text-fuchsia-500">${ICONS.baby}</span> Planificación Familiar</h3><p class="text-xs text-slate-400 mb-4 leading-snug">Posibles fechas de parto si concibes en tus próximos ciclos.</p><div class="bg-slate-50 dark:bg-darkBg rounded-xl border border-slate-100 dark:border-darkBorder">${planningHtml}</div></div>

                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder">
                            <h3 class="font-bold mb-3 text-slate-800 dark:text-darkText text-lg flex gap-2 items-center text-indigo-500">🔎 Buscar en Notas y Síntomas</h3>
                            <input type="search" value="${escapeHtml(logSearchQuery)}" oninput="updateLogSearch(this.value)" placeholder="Buscar por palabra, fecha (YYYY-MM-DD) o síntoma..." class="w-full p-3 mb-3 rounded-xl border border-slate-200 dark:border-darkBorder bg-slate-50 dark:bg-darkBg text-sm text-slate-700 dark:text-darkText focus:outline-none focus:border-theme-500">
                            ${symptomFilterChipsHtml}
                            <div id="logSearchResults" class="max-h-60 overflow-y-auto pr-1 custom-scroll">${buildLogSearchResultsHtml(user)}</div>
                        </div>

                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder"><h3 class="font-bold mb-4 flex gap-2 items-center text-rose-500 text-lg">Historial</h3><div class="max-h-64 overflow-y-auto pr-2 custom-scroll">${historyHtml}</div></div>

                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder"><h3 class="font-bold mb-4 text-slate-800 dark:text-darkText text-lg flex gap-2 items-center"><span class="text-rose-500">${ICONS.fileText}</span> Reporte Médico</h3><button onclick="setView('pdf')" class="w-full py-3 bg-theme-50 text-theme-600 font-bold rounded-xl border border-theme-200 transition shadow-sm">Configurar y Descargar PDF</button></div>

                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder">
                            <h3 class="font-bold mb-4 text-slate-800 dark:text-darkText text-lg flex gap-2 items-center text-purple-500">${ICONS.info} Guía del Ciclo</h3>
                            <div class="bg-slate-50 dark:bg-darkBg p-4 rounded-xl border border-slate-100 dark:border-darkBorder">${guideHtml}</div>
                            <div class="mt-4 p-4 bg-slate-50 dark:bg-darkBg rounded-xl border border-slate-100 dark:border-darkBorder space-y-3">
                                <div class="flex gap-3 items-center text-fuchsia-400">${ICONS.sparkles}<span class="text-xs font-bold text-slate-700 dark:text-darkText">Estrellas: Alta Fertilidad (Posible embarazo)</span></div>
                                <div class="flex gap-3 items-center text-emerald-400">${ICONS.shieldCheck}<span class="text-xs font-bold text-slate-700 dark:text-darkText">Escudo: Menor probabilidad estimada (no anticoncepción)</span></div>
                            </div>
                            <p class="mt-3 text-xs leading-relaxed text-slate-600 dark:text-darkTextMuted">Las predicciones del ciclo pueden variar y no garantizan días sin posibilidad de embarazo. No uses esta app como método anticonceptivo ni como diagnóstico.</p>
                        </div>
                    </div>
                </section>`;

            // ==================== SECCIÓN 4: MÁS (AJUSTES, PERFILES, NOTIFICACIONES, DRIVE, RESPALDO) ====================
            const notificationBadgeHtml = (() => {
                const supported = 'Notification' in window;
                const perm = supported ? Notification.permission : 'unsupported';
                const statusMap = {
                    granted: { text: 'Permiso concedido', cls: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800' },
                    denied: { text: 'Bloqueadas por el navegador (habilítalas en ajustes del sitio)', cls: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-800' },
                    default: { text: 'Permiso pendiente de confirmación', cls: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800' },
                    unsupported: { text: 'Este navegador no soporta notificaciones locales', cls: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700' }
                };
                const badge = statusMap[perm] || statusMap.default;
                return `<div class="mb-3 px-3 py-2 rounded-xl border text-xs font-semibold ${badge.cls}">${badge.text}</div>`;
            })();

            const masSectionHtml = `
                <section id="section-mas" class="dashboard-section ${activeTab === 'mas' ? 'is-active' : ''}" aria-label="Más opciones y ajustes">
                    <div class="section-stack">
                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder">
                            <h3 class="font-bold mb-4 text-slate-800 dark:text-darkText text-lg">Tema de la App</h3>
                            <div class="flex justify-between gap-2">
                                <button onclick="updateConfig('theme', 'rose')" aria-label="Tema rosa" class="w-12 h-12 rounded-full bg-rose-500 shadow-md ${user.config.theme === 'rose' ? 'ring-4 ring-rose-200 dark:ring-rose-800' : 'opacity-50'} transition"></button>
                                <button onclick="updateConfig('theme', 'lavender')" aria-label="Tema lavanda" class="w-12 h-12 rounded-full bg-violet-500 shadow-md ${user.config.theme === 'lavender' ? 'ring-4 ring-violet-200 dark:ring-violet-800' : 'opacity-50'} transition"></button>
                                <button onclick="updateConfig('theme', 'emerald')" aria-label="Tema esmeralda" class="w-12 h-12 rounded-full bg-emerald-500 shadow-md ${user.config.theme === 'emerald' ? 'ring-4 ring-emerald-200 dark:ring-emerald-800' : 'opacity-50'} transition"></button>
                                <button onclick="updateConfig('theme', 'orange')" aria-label="Tema naranja" class="w-12 h-12 rounded-full bg-orange-500 shadow-md ${user.config.theme === 'orange' ? 'ring-4 ring-orange-200 dark:ring-orange-800' : 'opacity-50'} transition"></button>
                            </div>
                        </div>

                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder"><h3 class="font-bold mb-4 text-slate-800 dark:text-darkText text-lg">Configuración del Ciclo</h3><div class="space-y-4 text-sm"><label class="block"><span class="text-slate-500 text-xs font-bold uppercase">Último Periodo</span><input type="date" value="${user.config.lastPeriod}" onchange="updateConfig('lastPeriod', this.value)" class="border border-slate-200 dark:border-darkBorder p-3 rounded-xl w-full mt-1 bg-slate-50 dark:bg-darkBg dark:text-white focus:outline-none"/></label><div class="flex gap-4"><label class="flex-1 min-w-0"><span class="text-slate-500 text-xs font-bold uppercase">Ciclo (Días)</span><input type="number" value="${user.config.cycleLen}" onchange="updateConfig('cycleLen', this.value)" class="border border-slate-200 dark:border-darkBorder p-3 rounded-xl w-full mt-1 bg-slate-50 dark:bg-darkBg dark:text-white focus:outline-none"/></label><label class="flex-1 min-w-0"><span class="text-slate-500 text-xs font-bold uppercase">Sangrado</span><input type="number" value="${user.config.periodLen}" onchange="updateConfig('periodLen', this.value)" class="border border-slate-200 dark:border-darkBorder p-3 rounded-xl w-full mt-1 bg-slate-50 dark:bg-darkBg dark:text-white focus:outline-none"/></label></div><div class="pt-2 border-t border-slate-100 dark:border-darkBorder mt-4 space-y-3"><label class="flex items-center gap-3 p-3 border border-slate-200 dark:border-darkBorder rounded-xl cursor-pointer hover:bg-theme-50 transition ${user.config.pregnancyMode || user.config.perimenopauseMode ? 'opacity-50 pointer-events-none' : ''}"><input type="checkbox" ${user.config.pill ? 'checked' : ''} onchange="updateConfig('pill', this.checked ? 'true' : 'false')" class="w-5 h-5 accent-theme-500"><div class="flex flex-col min-w-0"><span class="font-bold text-slate-700 dark:text-darkText">Pastilla Anticonceptiva</span></div></label><label class="flex items-center gap-3 p-3 border border-slate-200 dark:border-darkBorder rounded-xl cursor-pointer hover:bg-fuchsia-50 transition"><input type="checkbox" ${user.config.pregnancyMode ? 'checked' : ''} onchange="updateConfig('pregnancyMode', this.checked ? 'true' : 'false')" class="w-5 h-5 accent-fuchsia-500"><div class="flex flex-col min-w-0"><span class="font-bold ${user.config.pregnancyMode ? 'text-fuchsia-600' : 'text-slate-700 dark:text-darkText'}">Modo Embarazo</span></div></label><label class="flex items-center gap-3 p-3 border border-slate-200 dark:border-darkBorder rounded-xl cursor-pointer hover:bg-teal-50 transition"><input type="checkbox" ${user.config.perimenopauseMode ? 'checked' : ''} onchange="updateConfig('perimenopauseMode', this.checked ? 'true' : 'false')" class="w-5 h-5 accent-teal-500"><div class="flex flex-col min-w-0"><span class="font-bold ${user.config.perimenopauseMode ? 'text-teal-600' : 'text-slate-700 dark:text-darkText'}">Transición / Perimenopausia</span></div></label></div></div></div>

                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder">
                            <h3 class="font-bold mb-4 text-slate-800 dark:text-darkText text-lg flex gap-2 items-center text-blue-500">${ICONS.bell} Notificaciones PWA</h3>
                            ${notificationBadgeHtml}
                            <label class="flex items-center justify-between gap-2 p-3 border border-slate-200 dark:border-darkBorder rounded-xl cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition">
                                <div class="flex flex-col min-w-0">
                                    <span class="font-bold text-slate-700 dark:text-darkText">Recordatorio Diario</span>
                                    <span class="text-[10px] text-slate-400">Aviso local para registrar tu día</span>
                                </div>
                                <input type="checkbox" ${user.config.dailyReminder ? 'checked' : ''} onchange="updateConfig('dailyReminder', this.checked ? 'true' : 'false')" class="w-5 h-5 accent-blue-500 shrink-0">
                            </label>
                            <div class="mt-3 flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-darkBg border border-slate-100 dark:border-darkBorder">
                                <label class="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-darkTextMuted">
                                    <span>Hora del aviso:</span>
                                    <input type="time" value="${user.config.dailyReminderTime || '20:00'}" onchange="updateConfig('dailyReminderTime', this.value)" class="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-darkBorder bg-white dark:bg-darkCard text-slate-700 dark:text-darkText">
                                </label>
                                <button type="button" onclick="testDailyReminder()" class="px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-50 text-blue-600 border border-blue-200 hover:bg-blue-100 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800 transition">Probar aviso</button>
                            </div>
                        </div>

                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder"><div class="flex justify-between mb-4 items-center"><h3 class="font-bold text-lg text-slate-800 dark:text-darkText">Usuarios</h3><button onclick="addUser()" class="text-white bg-theme-500 p-1 rounded-lg">${ICONS.plus}</button></div><div class="flex flex-col">${usersHtml}</div></div>

                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder">
                            <h3 class="font-bold mb-4 text-slate-800 dark:text-darkText text-lg flex gap-2 items-center text-blue-500">${ICONS.lock} Seguridad PIN</h3>
                            ${state.pin ? `<div class="flex justify-between items-center bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100"><div class="flex gap-3 items-center"><div class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div><span class="text-sm font-bold text-blue-900 dark:text-blue-300">App Protegida</span></div><button onclick="removePin()" class="text-red-500 text-sm font-bold underline">Eliminar</button></div>` : `<button onclick="startPinSetup()" class="w-full py-3 border-2 border-dashed border-slate-200 dark:border-darkBorder rounded-xl text-slate-500 font-bold flex items-center justify-center gap-2">${ICONS.plus} Crear PIN de Acceso</button>`}
                            <p class="text-xs text-slate-600 dark:text-darkTextMuted mt-3">El PIN bloquea la interfaz, pero no cifra los datos guardados en este dispositivo.</p>
                        </div>

                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder">
                            <h3 class="font-bold mb-4 text-slate-800 dark:text-darkText text-lg flex gap-2 items-center text-blue-500">${ICONS.download} Respaldo en Google Drive</h3>
                            <div class="mb-4 p-3 rounded-xl bg-slate-50 dark:bg-darkBg border border-slate-100 dark:border-darkBorder">
                                <div class="text-[10px] uppercase font-bold text-slate-400">Cuenta vinculada</div>
                                <div id="driveAccount" class="text-sm font-bold text-slate-700 dark:text-darkText break-all">${window.getDriveAccountHtml()}</div>
                                <p id="driveStatus" role="status" aria-live="polite" class="text-xs text-slate-500 mt-1">${window.getDriveStatus()}</p>
                            </div>
                            <p class="text-xs text-slate-600 dark:text-darkTextMuted mb-4">Guarda tus datos directamente en tu cuenta de Google Drive para restaurarlos desde cualquier dispositivo. Se conservan hasta 10 versiones.</p>
                            <p class="text-xs text-slate-600 dark:text-darkTextMuted mb-4">Último respaldo: <span id="driveLastBackup" class="font-semibold">${window.getDriveLastBackup()}</span></p>
                            <div class="grid grid-cols-1 gap-3">
                                <button onclick="conectarGoogleDrive()" class="py-3 rounded-xl bg-blue-600 text-white text-sm font-bold">Conectar / Cambiar cuenta de Google</button>
                                <button onclick="guardarEnDrive()" class="py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold">Guardar respaldo en Drive</button>
                                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <button onclick="actualizarListaRespaldosDrive()" class="py-3 rounded-xl border border-slate-200 dark:border-darkBorder text-slate-700 dark:text-darkText text-sm font-bold">Actualizar versiones</button>
                                    <button onclick="previsualizarRespaldoDrive()" class="py-3 rounded-xl border border-slate-200 dark:border-darkBorder text-slate-700 dark:text-darkText text-sm font-bold">Vista previa</button>
                                </div>
                                <label class="block text-xs font-bold text-slate-600 dark:text-darkTextMuted">Versión para restaurar
                                    <select id="driveBackupSelect" onchange="limpiarVistaPreviaDrive()" class="mt-1 w-full p-3 rounded-xl border border-slate-200 dark:border-darkBorder bg-white dark:bg-darkBg dark:text-darkText">
                                        <option value="">Conecta y actualiza las versiones</option>
                                    </select>
                                </label>
                                <div id="driveBackupPreview" class="hidden p-3 rounded-xl border border-slate-200 dark:border-darkBorder bg-slate-50 dark:bg-darkBg text-sm text-slate-700 dark:text-darkText" aria-live="polite"></div>
                                <button onclick="restaurarDesdeDrive()" class="py-3 rounded-xl border border-slate-200 dark:border-darkBorder text-slate-700 dark:text-darkText text-sm font-bold">Restaurar versión seleccionada</button>
                                <button id="recoverLocalBackupButton" onclick="restaurarCopiaLocalPrevia()" class="hidden py-3 rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-300 text-sm font-bold">Recuperar copia local anterior</button>
                            </div>
                        </div>

                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-slate-50 dark:border-darkBorder">
                            <h3 class="font-bold mb-4 text-slate-800 dark:text-darkText text-lg flex gap-2 items-center text-emerald-500">${ICONS.download} Respaldo</h3>
                            <div class="grid grid-cols-2 gap-4">
                                <button onclick="exportData()" class="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-50 dark:bg-darkBg border border-slate-200 dark:border-darkBorder gap-2"><div class="text-emerald-500">${ICONS.download}</div><span class="text-xs font-bold text-slate-700 dark:text-darkText">Exportar</span></button>
                                <button onclick="triggerImport()" class="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-50 dark:bg-darkBg border border-slate-200 dark:border-darkBorder gap-2"><div class="text-blue-500">${ICONS.upload}</div><span class="text-xs font-bold text-slate-700 dark:text-darkText">Importar</span></button>
                            </div>
                        </div>

                        <div class="bg-white dark:bg-darkCard p-5 rounded-2xl shadow-sm border border-rose-100 dark:border-rose-900/40">
                            <h3 class="font-bold mb-2 text-rose-600 dark:text-rose-400 text-lg flex gap-2 items-center">${ICONS.trash} Reinicio Seguro</h3>
                            <p class="text-xs text-slate-500 dark:text-darkTextMuted mb-4">Acciones protegidas con doble confirmación. Te recomendamos exportar un respaldo antes de borrar datos.</p>
                            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <button type="button" onclick="resetCurrentProfileData()" class="py-2.5 px-3 rounded-xl border border-amber-300 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-300 text-xs font-bold">Limpiar perfil actual</button>
                                <button type="button" onclick="confirmHardReset()" class="py-2.5 px-3 rounded-xl border border-rose-300 bg-rose-50 dark:bg-rose-900/20 text-rose-700 dark:text-rose-300 text-xs font-bold">Reiniciar toda la app</button>
                            </div>
                        </div>
                    </div>
                </section>`;

            const footerHtml = `
                <footer class="dashboard-footer opacity-70">
                    <div class="flex flex-wrap justify-center gap-4 mb-2">
                        <button onclick="openTutorial()" class="underline text-sm text-slate-600 dark:text-darkTextMuted">Ver Tutorial de Nuevo</button>
                        <button onclick="playIntro()" class="underline text-sm text-slate-600 dark:text-darkTextMuted">🎬 Ver Presentación</button>
                    </div>
                    <p class="text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wider">CREADO Y DISEÑADO POR JUAN MIGUEL RÍOS REDONDO</p>
                </footer>`;

            html += `
                <main class="page-content">
                    <div class="dashboard-layout animate-in">
                        <div class="dashboard-column">
                            ${inicioSectionHtml}
                            ${anioSectionHtml}
                        </div>
                        <div class="dashboard-column">
                            ${saludSectionHtml}
                            ${masSectionHtml}
                        </div>
                        ${footerHtml}
                    </div>
                </main>`;

            html += `</div>`; 

            // --- STREAMING_CHUNK:Rendering Detail Modal and Bootstrapping... ---
            if (state.view !== 'locked' && state.view !== 'setup_pin' && state.view !== 'pdf' && state.view !== 'pregnancy_tools') {
                const navTabs = [
                    { id: 'inicio', label: 'Inicio', icon: ICONS.calendar },
                    { id: 'anio', label: 'Año', icon: ICONS.grid },
                    { id: 'salud', label: 'Salud', icon: ICONS.activity },
                    { id: 'mas', label: 'Más', icon: ICONS.settings }
                ];
                html += `<nav class="app-navigation" aria-label="Navegación principal">${navTabs.map(tab => {
                    const isActive = activeTab === tab.id;
                    return `<button type="button" onclick="setView('${tab.id}')" class="app-nav-item ${isActive ? 'is-active' : ''}" aria-current="${isActive ? 'page' : 'false'}">${tab.icon}<span class="app-nav-label">${tab.label}</span></button>`;
                }).join('')}</nav>`;
            }

            if (state.selectedDate) {
                const k = state.selectedDate;
                const user = getUser();
                const log = user.logs[k] || {};
                const displayDate = new Date(k + 'T00:00:00').toLocaleDateString('es-ES', {weekday:'long', day:'numeric'});
                const isStart = user.periodHistory && user.periodHistory.includes(k);
                const currentPhase = getPhase(k);
                const phaseDetails = currentPhase ? (PHASE_INFO[currentPhase.l] || { desc: 'Etapa gestacional.', color: 'bg-fuchsia-500', text: 'text-fuchsia-600 dark:text-fuchsia-400', light: 'bg-fuchsia-50 dark:bg-fuchsia-900/30 border-fuchsia-100 dark:border-fuchsia-800' }) : null;

                let symList = ['feliz','triste','irritable','cólicos','hinchazón','cansancio'];
                if(user.config.pregnancyMode) symList = ['náuseas','antojos','pataditas','acidez','fatiga','sensibilidad'];
                if(user.config.perimenopauseMode) symList = ['sofocos','sudores','sequedad','insomnio','niebla_mental','humor'];

                const symptomsHtml = symList.map(s => {
                    const isActive = (log.symptoms || []).includes(s);
                    let activeColor = 'bg-theme-100 dark:bg-theme-900/40 border-theme-300 text-theme-700 dark:text-theme-300 scale-105';
                    if(user.config.pregnancyMode) activeColor = 'bg-fuchsia-100 dark:bg-fuchsia-900/40 border-fuchsia-300 text-fuchsia-700 scale-105';
                    if(user.config.perimenopauseMode) activeColor = 'bg-teal-100 dark:bg-teal-900/40 border-teal-300 text-teal-700 scale-105';
                    
                    return `<button onclick="updateLog('${k}', 'symptoms', '${s}')" class="p-3 rounded-xl border flex flex-col items-center gap-1 transition shadow-sm ${isActive ? activeColor : 'border-slate-100 dark:border-darkBorder text-slate-500 dark:text-darkTextMuted bg-white dark:bg-darkCard'}"><span class="capitalize text-[10px] font-bold truncate w-full text-center">${s.replace('_',' ')}</span></button>`;
                }).join('');

                let pillSection = '';
                if (user.config.pill && !user.config.pregnancyMode) {
                    const taken = log.pill;
                    pillSection = `<div class="bg-theme-50 dark:bg-theme-900/20 p-4 rounded-xl mb-4 flex justify-between items-center border border-theme-100 dark:border-theme-800"><div class="flex items-center gap-3"><div class="bg-white dark:bg-darkCard p-2 rounded-full text-theme-500 shadow-sm">${ICONS.pill}</div><div><h4 class="font-bold text-slate-800 dark:text-darkText">Anticonceptivo</h4><p class="text-xs text-theme-600 dark:text-theme-400">${taken ? 'Tomada hoy' : 'Pendiente'}</p></div></div><button onclick="updateLog('${k}', 'pill')" class="px-4 py-2 rounded-lg font-bold text-sm transition ${taken ? 'bg-theme-500 text-white shadow-lg' : 'bg-white dark:bg-darkCard text-theme-500 border border-theme-200'}">${taken ? 'Tomada' : 'Marcar'}</button></div>`;
                }

                let fertilityHtml = '';
                if (!user.config.pregnancyMode) {
                    fertilityHtml = `<div class="grid grid-cols-2 gap-4 mb-4"><div class="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-2xl border border-orange-100 dark:border-orange-900"><label class="text-[10px] font-bold text-orange-500 dark:text-orange-400 uppercase tracking-wider flex items-center gap-1 mb-2">${ICONS.thermometer} Temp Basal</label><div class="flex items-center gap-1 bg-white dark:bg-darkBg p-2 rounded-xl border border-orange-100 dark:border-orange-800"><input type="number" step="0.1" value="${log.bbt || ''}" onchange="updateLog('${k}', 'bbt', this.value)" placeholder="36.5" class="w-full text-center bg-transparent font-black text-slate-700 dark:text-darkText focus:outline-none"><span class="text-slate-400 text-xs font-bold">°C</span></div></div><div class="bg-purple-50 dark:bg-purple-900/20 p-3 rounded-2xl border border-purple-100 dark:border-purple-900"><label class="text-[10px] font-bold text-purple-500 dark:text-purple-400 uppercase tracking-wider flex items-center gap-1 mb-2">💧 Flujo</label><select onchange="updateLog('${k}', 'flow', this.value)" class="w-full bg-white dark:bg-darkBg p-2 rounded-xl text-xs font-bold text-slate-700 dark:text-darkText border border-purple-100 dark:border-purple-800 focus:outline-none"><option value="">Ninguno</option><option value="Seco" ${log.flow === 'Seco' ? 'selected' : ''}>Seco</option><option value="Pegajoso" ${log.flow === 'Pegajoso' ? 'selected' : ''}>Pegajoso</option><option value="Cremoso" ${log.flow === 'Cremoso' ? 'selected' : ''}>Cremoso</option><option value="Clara_huevo" ${log.flow === 'Clara_huevo' ? 'selected' : ''}>Fértil (Clara)</option></select></div></div>`;
                }

                const testResult = log.pregnancyTest;
                const pregnancyTestSection = `<div class="bg-fuchsia-50 dark:bg-fuchsia-900/20 p-4 rounded-2xl mb-4 border border-fuchsia-100 dark:border-fuchsia-900/50"><div class="flex items-center gap-2 mb-3"><div class="text-fuchsia-500">${ICONS.baby}</div><h4 class="text-sm font-bold text-fuchsia-700 dark:text-fuchsia-400 uppercase tracking-wider">Prueba de Embarazo</h4></div><div class="flex gap-2"><button onclick="updateLog('${k}', 'pregnancyTest', 'negative')" class="flex-1 py-2.5 rounded-xl text-sm font-bold transition flex justify-center items-center gap-2 ${testResult === 'negative' ? 'bg-slate-800 text-white shadow-md' : 'bg-white dark:bg-darkCard text-slate-500 border border-slate-200'}">Negativa</button><button onclick="updateLog('${k}', 'pregnancyTest', 'positive')" class="flex-1 py-2.5 rounded-xl text-sm font-bold transition flex justify-center items-center gap-2 ${testResult === 'positive' ? 'bg-fuchsia-500 text-white shadow-lg scale-105' : 'bg-white dark:bg-darkCard text-fuchsia-500 border border-fuchsia-200'}">Positiva</button></div></div>`;

                const intimacyOptions = [
                    { id: 'protected', label: 'Protegido', icon: '🛡️' },
                    { id: 'unprotected', label: 'Sin protección', icon: '⚠️' },
                    { id: 'solo', label: 'A Solas', icon: '✨' },
                    { id: 'high_libido', label: 'Deseo Alto', icon: '🔥' },
                    { id: 'orgasm', label: 'Orgasmo', icon: '🎆' },
                    { id: 'pain', label: 'Dolor', icon: '🩹' }
                ];
                const intimacyHtml = intimacyOptions.map(opt => {
                    const isActive = (log.intimacy || []).includes(opt.id);
                    const activeColor = 'bg-rose-100 dark:bg-rose-900/40 border-rose-300 text-rose-700 scale-105';
                    return `<button onclick="updateLog('${k}', 'intimacy', '${opt.id}')" class="p-2 rounded-xl border flex flex-col items-center justify-center gap-1 transition shadow-sm ${isActive ? activeColor : 'border-slate-100 dark:border-darkBorder text-slate-500 dark:text-darkTextMuted bg-white dark:bg-darkCard'}"><span class="text-xl mb-0.5">${opt.icon}</span><span class="text-[9px] font-bold text-center leading-tight">${opt.label}</span></button>`;
                }).join('');
                const intimacySection = `<div class="bg-rose-50 dark:bg-rose-900/10 p-4 rounded-2xl mb-4 border border-rose-100 dark:border-rose-900/50"><h4 class="text-[10px] font-bold text-rose-500 dark:text-rose-400 uppercase tracking-wider mb-3 flex items-center gap-1">🔥 Salud Íntima y Libido</h4><div class="grid grid-cols-3 gap-2">${intimacyHtml}</div></div>`;

                html += `<div class="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-end justify-center animate-in" onclick="closeModal()"><div class="w-full max-w-sm bg-white dark:bg-darkBg rounded-t-[2rem] p-6 h-[85vh] overflow-y-auto shadow-2xl" onclick="event.stopPropagation()"><div class="flex justify-between items-center mb-6"><h3 class="text-2xl font-bold capitalize text-slate-800 dark:text-darkText">${displayDate}</h3><button onclick="closeModal()" class="p-2 bg-slate-100 dark:bg-darkCard rounded-full text-slate-500 transition">${ICONS.close}</button></div>${currentPhase && !user.config.pregnancyMode ? `<div class="${phaseDetails.light} p-4 rounded-xl mb-4 border border-opacity-50"><div class="flex items-center gap-2 mb-1"><div class="w-2 h-2 rounded-full ${phaseDetails.color}"></div><h4 class="font-bold ${phaseDetails.text}">${currentPhase.l}</h4></div><p class="text-xs text-slate-600 dark:text-slate-400 leading-snug">${phaseDetails.desc}</p></div>` : ''}${!user.config.pregnancyMode ? `<div class="bg-rose-50 dark:bg-rose-900/20 p-5 rounded-2xl mb-4 border border-rose-100 dark:border-rose-900 relative overflow-hidden transition-all">${isStart ? '<div class="absolute -right-4 -top-4 w-16 h-16 bg-rose-200 dark:bg-rose-800 rounded-full opacity-50"></div>' : ''}<div class="flex justify-between items-center relative z-10"><div class="flex items-center gap-4"><div class="bg-white dark:bg-darkCard p-3 rounded-full text-rose-500 shadow-sm">${ICONS.droplet}</div><div><h4 class="font-bold text-slate-800 dark:text-darkText">Menstruación</h4><p class="text-xs text-slate-500 dark:text-darkTextMuted">¿Inició hoy?</p></div></div><div class="relative inline-block w-14 h-8 align-middle select-none"><input type="checkbox" id="periodToggle" class="toggle-checkbox absolute block w-8 h-8 rounded-full bg-white dark:bg-darkCard border-4 appearance-none cursor-pointer border-slate-300 transition-all duration-300" ${isStart ? 'checked' : ''} onclick="handlePeriodToggle('${k}')"/><label for="periodToggle" class="toggle-label block overflow-hidden h-8 rounded-full bg-slate-300 dark:bg-slate-600 cursor-pointer transition-all duration-300"></label></div></div>${isStart ? '<p class="text-xs text-rose-600 dark:text-rose-400 mt-3 font-bold text-center bg-white/60 dark:bg-darkBg/60 py-1.5 rounded-lg fade-in">✅ Inicio de ciclo registrado</p>' : ''}</div>` : ''}${pregnancyTestSection}${pillSection}${intimacySection}${fertilityHtml}<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4"><div class="bg-emerald-50 dark:bg-emerald-900/20 p-3 rounded-2xl border border-emerald-100 dark:border-emerald-900"><label class="text-[10px] font-bold text-emerald-500 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1 mb-2">⚖️ Peso (kg)</label><input type="number" step="0.1" value="${log.weight || ''}" onchange="updateLog('${k}', 'weight', this.value)" placeholder="60.5" class="w-full text-center bg-white dark:bg-darkBg p-2 rounded-xl border border-emerald-100 dark:border-emerald-800 font-black text-slate-700 dark:text-darkText focus:outline-none"></div><div class="bg-indigo-50 dark:bg-indigo-900/20 p-3 rounded-2xl border border-indigo-100 dark:border-indigo-900"><div class="text-[10px] font-bold text-indigo-400 dark:text-indigo-300 mb-2 flex gap-1 uppercase tracking-wider text-center w-full justify-center">${ICONS.moon} Sueño</div><div class="flex items-center justify-between w-full mt-1"><button onclick="updateLog('${k}', 'sleep', 'dec')" class="w-7 h-7 bg-white dark:bg-darkCard rounded-full font-bold shadow-sm text-indigo-500" aria-label="Restar hora de sueño">-</button><span class="font-black text-base text-slate-700 dark:text-darkText">${log.sleep||0}h</span><button onclick="updateLog('${k}', 'sleep', 'inc')" class="w-7 h-7 bg-indigo-500 text-white rounded-full font-bold shadow-sm" aria-label="Sumar hora de sueño">+</button></div></div><div class="bg-sky-50 dark:bg-sky-900/20 p-3 rounded-2xl border border-sky-100 dark:border-sky-900"><div class="text-[10px] font-bold text-sky-500 dark:text-sky-300 mb-2 flex gap-1 uppercase tracking-wider text-center w-full justify-center">💧 Agua</div><div class="flex items-center justify-between w-full mt-1"><button onclick="updateLog('${k}', 'water', 'dec')" class="w-7 h-7 bg-white dark:bg-darkCard rounded-full font-bold shadow-sm text-sky-500" aria-label="Restar vaso de agua">-</button><span class="font-black text-base text-slate-700 dark:text-darkText">${log.water||0}</span><button onclick="updateLog('${k}', 'water', 'inc')" class="w-7 h-7 bg-sky-500 text-white rounded-full font-bold shadow-sm" aria-label="Sumar vaso de agua">+</button></div></div></div><div class="mb-6"><label class="text-xs font-bold text-slate-400 dark:text-darkTextMuted mb-2 block uppercase tracking-wider">Notas del día</label><textarea onchange="updateLog('${k}', 'notes', this.value)" class="w-full p-4 bg-slate-50 dark:bg-darkBg dark:text-darkText border border-slate-200 dark:border-darkBorder rounded-2xl focus:outline-none focus:border-theme-500 transition" rows="3" placeholder="¿Cómo te sentiste hoy?">${escapeHtml(log.notes||'')}</textarea></div><div class="grid grid-cols-3 gap-3 mb-8">${symptomsHtml}</div><button onclick="closeModal()" class="w-full py-4 bg-theme-600 text-white rounded-2xl font-bold shadow-xl active:scale-95 transition">Guardar Cambios</button></div></div>`;
            }

            app.innerHTML = html;
            app.classList.toggle('has-app-navigation', !['locked', 'setup_pin', 'pdf', 'pregnancy_tools'].includes(state.view));
            if (typeof window.syncDriveUi === 'function') window.syncDriveUi();
        }

        // ==================== INTRO / PRESENTACIÓN (5s automática) ====================
        const INTRO_DURATION_MS = 5000;
        let introTimer = null;

        window.closeIntro = function closeIntro() {
            const introOverlay = document.getElementById('introOverlay');
            if (!introOverlay) return;
            if (introTimer) {
                clearTimeout(introTimer);
                introTimer = null;
            }
            introOverlay.classList.add('fade-out');
            document.body.style.overflow = '';
        };

        window.playIntro = function playIntro() {
            const introOverlay = document.getElementById('introOverlay');
            const introProgressBar = document.getElementById('introProgressBar');
            if (!introOverlay || !introProgressBar) return;

            if (introTimer) clearTimeout(introTimer);
            introOverlay.classList.remove('fade-out');
            document.body.style.overflow = 'hidden';

            introProgressBar.classList.remove('running');
            void introProgressBar.offsetWidth;
            introProgressBar.classList.add('running');

            introTimer = setTimeout(closeIntro, INTRO_DURATION_MS);
        };

        document.addEventListener('keydown', (e) => {
            const introOverlay = document.getElementById('introOverlay');
            if (introOverlay && !introOverlay.classList.contains('fade-out') && e.key === 'Escape') {
                closeIntro();
            }
        });

        // ==================== RECORDATORIO DIARIO LOCAL ====================
        function sendLocalNotification(title, body) {
            if (!('Notification' in window) || Notification.permission !== 'granted') return false;
            try {
                new Notification(title, { body, icon: 'ICO.jpeg', badge: 'ICO.jpeg' });
                return true;
            } catch (e) {
                return false;
            }
        }

        window.testDailyReminder = () => {
            if (!('Notification' in window)) {
                window.showToast('Tu navegador no soporta notificaciones locales.', ICONS.info);
                return;
            }
            if (Notification.permission === 'denied') {
                window.showToast('Notificaciones bloqueadas. Habilítalas en los ajustes del navegador.', ICONS.info);
                return;
            }
            if (Notification.permission !== 'granted') {
                Notification.requestPermission().then(perm => {
                    if (perm === 'granted') {
                        sendLocalNotification('Lunea - Recordatorio diario', '¡Listo! Así recibirás tu aviso diario para registrar tu ciclo.');
                        window.showToast('Notificación de prueba enviada.', ICONS.bell);
                    } else {
                        window.showToast('No se concedió permiso de notificaciones.', ICONS.info);
                    }
                    render();
                });
                return;
            }
            sendLocalNotification('Lunea - Recordatorio diario', '¡Listo! Así recibirás tu aviso diario para registrar tu ciclo.');
            window.showToast('Notificación de prueba enviada.', ICONS.bell);
        };

        function checkDailyReminder() {
            const u = getUser();
            if (!u || !u.config || !u.config.dailyReminder) return;
            if (!('Notification' in window) || Notification.permission !== 'granted') return;

            const now = new Date();
            const todayK = toKey(now);
            const reminderKey = `lunea_reminder_sent_${u.id}`;
            if (localStorage.getItem(reminderKey) === todayK) return;

            const [targetH, targetM] = (u.config.dailyReminderTime || '20:00').split(':').map(Number);
            const currentMinutes = now.getHours() * 60 + now.getMinutes();
            const targetMinutes = (targetH || 20) * 60 + (targetM || 0);
            if (currentMinutes < targetMinutes) return;

            const todayLog = u.logs && u.logs[todayK];
            const hasLoggedToday = todayLog && Object.keys(todayLog).length > 0;
            if (hasLoggedToday) return;

            if (sendLocalNotification('Lunea - Tu Guía', 'Recuerda registrar tus síntomas, estado de ánimo o notas de hoy.')) {
                localStorage.setItem(reminderKey, todayK);
            }
        }

        render();
        window.playIntro();
        checkDailyReminder();
        setInterval(checkDailyReminder, 60000);
        setInterval(() => {
            const timerEl = document.getElementById('liveContractionTimer');
            const u = getUser();
            if (timerEl && u && u.pregnancyData && u.pregnancyData.contractionStart) {
                timerEl.textContent = Math.max(0, Math.floor((Date.now() - u.pregnancyData.contractionStart) / 1000));
            }
        }, 1000);
