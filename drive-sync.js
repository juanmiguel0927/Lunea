(() => {
    'use strict';

    const CLIENT_ID = '214936210327-bh677e8plf7tkr0e5hfti43b5i9fl0jv.apps.googleusercontent.com';
    const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
    const DB_KEY = 'lunea_master_db';
    const LEGACY_BACKUP_NAME = 'respaldo_lunea.json';
    const BACKUP_PREFIX = 'respaldo_lunea_';
    const GIS_SCRIPT_URL = 'https://accounts.google.com/gsi/client';
    const ACCOUNT_KEY = 'lunea_drive_account_email';
    const AUTO_SYNC_KEY = 'lunea_drive_auto_sync';
    const ENCRYPTION_ENABLED_KEY = 'lunea_drive_encryption_enabled';
    const LAST_BACKUP_KEY = 'lunea_drive_last_backup';
    const LOCAL_PRE_RESTORE_KEY = 'lunea_drive_pre_restore_backup';
    const MAX_BACKUPS = 10;

    let accessToken = null;
    let tokenExpiresAt = 0;
    let tokenClient = null;
    let tokenRequest = null;
    let selectedEmail = '';
    let encryptionPassphrase = '';
    let accountNeedsEncryptionCheck = false;
    let autoSyncEnabled = false;
    let isSaving = false;
    let saveQueued = false;
    let saveTimer = null;
    let retryDelayMs = 3000;
    let pendingPreview = null;
    let cachedBackups = [];
    let selectedBackupId = '';
    let statusMessage = 'Google Drive no está conectado.';

    function notifyUser(message, isError = false) {
        setStatus(message);
        if (typeof window.showToast === 'function') {
            window.showToast(message);
        } else if (isError) {
            console.warn(message);
        }
    }

    function setStatus(message) {
        statusMessage = message;
        const statusElement = document.getElementById('driveStatus');
        if (statusElement) statusElement.textContent = message;
    }

    function updateSecurityDisplay() {
        const statusElement = document.getElementById('driveEncryptionStatus');
        if (statusElement) statusElement.textContent = window.getDriveEncryptionStatus();
        const backupElement = document.getElementById('driveLastBackup');
        if (backupElement) backupElement.textContent = window.getDriveLastBackup();
        updateLocalRecoveryButton();
    }

    function updateLocalRecoveryButton() {
        const button = document.getElementById('recoverLocalBackupButton');
        if (!button) return;
        const hasBackup = Boolean(localStorage.getItem(LOCAL_PRE_RESTORE_KEY));
        button.classList.toggle('hidden', !hasBackup);
        if (hasBackup) button.textContent = 'Recuperar copia local anterior';
    }

    function setAccountDisplay(account) {
        const accountElement = document.getElementById('driveAccount');
        if (accountElement) accountElement.textContent = account || 'Sin cuenta vinculada';
    }

    function hasGIS() {
        return Boolean(window.google && window.google.accounts && window.google.accounts.oauth2);
    }

    function loadGIS() {
        if (hasGIS()) return Promise.resolve();
        const script = Array.from(document.scripts).find(item => item.src === GIS_SCRIPT_URL);
        if (!script) return Promise.reject(new Error('No se encontró el script de Google Identity Services.'));

        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                reject(new Error('Google Identity Services no respondió. Comprueba tu conexión e inténtalo otra vez.'));
            }, 15000);
            const onLoad = () => {
                clearTimeout(timeout);
                if (hasGIS()) resolve();
                else reject(new Error('No se pudo inicializar Google Identity Services.'));
            };
            const onError = () => {
                clearTimeout(timeout);
                reject(new Error('No se pudo cargar Google Identity Services.'));
            };
            script.addEventListener('load', onLoad, { once: true });
            script.addEventListener('error', onError, { once: true });
            if (hasGIS()) onLoad();
        });
    }

    function initializeTokenClient() {
        if (tokenClient) return;
        tokenClient = google.accounts.oauth2.initTokenClient({
            client_id: CLIENT_ID,
            scope: DRIVE_SCOPE,
            prompt: 'select_account',
            callback: response => {
                const pending = tokenRequest;
                tokenRequest = null;
                if (!pending) return;
                if (response.error) {
                    pending.reject(new Error(`Google rechazó la autorización (${response.error}).`));
                    return;
                }
                if (!response.access_token) {
                    pending.reject(new Error('Google no devolvió un token de acceso.'));
                    return;
                }
                accessToken = response.access_token;
                tokenExpiresAt = Date.now() + (Number(response.expires_in) || 3600) * 1000;
                pending.resolve(accessToken);
            },
            error_callback: error => {
                const pending = tokenRequest;
                tokenRequest = null;
                if (pending) pending.reject(new Error(error.message || 'Falló la ventana de autorización de Google.'));
            }
        });
    }

    function requestAccessToken(prompt) {
        initializeTokenClient();
        if (tokenRequest) return Promise.reject(new Error('Ya hay una solicitud de autorización de Google en curso.'));

        let resolveRequest;
        let rejectRequest;
        const promise = new Promise((resolve, reject) => {
            resolveRequest = resolve;
            rejectRequest = reject;
        });
        tokenRequest = { resolve: resolveRequest, reject: rejectRequest };
        try {
            tokenClient.requestAccessToken({ prompt });
        } catch (error) {
            tokenRequest = null;
            rejectRequest(error);
        }
        return promise;
    }

    async function ensureAccessToken(silent) {
        if (accessToken && Date.now() < tokenExpiresAt - 30000) return accessToken;
        await loadGIS();
        if (silent && localStorage.getItem(ACCOUNT_KEY)) {
            try {
                return await requestAccessToken('');
            } catch (silentError) {
                console.info('Renovación silenciosa no disponible, solicitando autorización interactiva:', silentError);
            }
        }
        const token = await requestAccessToken('select_account');
        if (!selectedEmail) {
            selectedEmail = await getSelectedEmail();
            const savedEmail = selectedEmail || localStorage.getItem(ACCOUNT_KEY) || 'Cuenta Google vinculada';
            localStorage.setItem(ACCOUNT_KEY, savedEmail);
            setAccountDisplay(savedEmail);
        }
        return token;
    }

    async function authenticatedFetch(url, options = {}) {
        if (!accessToken) throw new Error('Conecta Google Drive antes de continuar.');
        const response = await fetch(url, {
            ...options,
            headers: {
                ...(options.headers || {}),
                Authorization: `Bearer ${accessToken}`
            }
        });
        if (response.status === 401) {
            accessToken = null;
            tokenExpiresAt = 0;
            throw new Error('La autorización venció. Vuelve a conectar Google Drive.');
        }
        if (!response.ok) throw new Error(`Google respondió con el error HTTP ${response.status}.`);
        return response;
    }

    async function getSelectedEmail() {
        try {
            const response = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: { Authorization: `Bearer ${accessToken}` }
            });
            if (!response.ok) throw new Error(`userinfo respondió con HTTP ${response.status}`);
            const user = await response.json();
            return typeof user.email === 'string' ? user.email : '';
        } catch (error) {
            console.warn('Google no devolvió el correo con el permiso exclusivo drive.file:', error);
            return '';
        }
    }

    async function listBackups() {
        const files = [];
        let pageToken = '';
        do {
            const params = new URLSearchParams({
                q: `trashed=false and (name='${LEGACY_BACKUP_NAME}' or name contains '${BACKUP_PREFIX}')`,
                fields: 'nextPageToken,files(id,name,modifiedTime,size,mimeType)',
                pageSize: '100',
                orderBy: 'modifiedTime desc'
            });
            if (pageToken) params.set('pageToken', pageToken);
            const response = await authenticatedFetch(`https://www.googleapis.com/drive/v3/files?${params}`);
            const result = await response.json();
            if (!Array.isArray(result.files)) throw new Error('La respuesta de búsqueda de Drive no es válida.');
            files.push(...result.files);
            pageToken = result.nextPageToken || '';
        } while (pageToken);
        return files;
    }

    async function downloadBackup(file) {
        const response = await authenticatedFetch(
            `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}?alt=media`
        );
        return response.text();
    }

    async function uploadBackup(contents, name, existingFile) {
        if (existingFile) {
            await authenticatedFetch(
                `https://www.googleapis.com/upload/drive/v3/files/${encodeURIComponent(existingFile.id)}?uploadType=media`,
                {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: contents
                }
            );
            return;
        }

        const boundary = `lunea_${Date.now()}_${Math.random().toString(16).slice(2)}`;
        const metadata = JSON.stringify({ name, mimeType: 'application/json' });
        const multipartBody = `--${boundary}\r\n` +
            'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
            `${metadata}\r\n--${boundary}\r\n` +
            'Content-Type: application/json; charset=UTF-8\r\n\r\n' +
            `${contents}\r\n--${boundary}--`;
        const response = await authenticatedFetch(
            'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id',
            {
                method: 'POST',
                headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
                body: multipartBody
            }
        );
        const result = await response.json();
        if (!result.id) throw new Error('Drive no confirmó la creación del archivo de respaldo.');
    }

    async function pruneOldBackups() {
        const files = await listBackups();
        files.sort((left, right) => String(right.modifiedTime || '').localeCompare(String(left.modifiedTime || '')));
        for (const file of files.slice(MAX_BACKUPS)) {
            await authenticatedFetch(`https://www.googleapis.com/drive/v3/files/${encodeURIComponent(file.id)}`, {
                method: 'DELETE'
            });
        }
    }

    function localDateKey() {
        const date = new Date();
        return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    }

    function requireBackupCrypto() {
        if (!window.LuneaBackupCrypto) throw new Error('No se cargó el módulo de cifrado de respaldos.');
        return window.LuneaBackupCrypto;
    }

    async function saveCurrentDatabase() {
        const crypto = requireBackupCrypto();
        const contents = localStorage.getItem(DB_KEY);
        if (contents === null) throw new Error('No se encontraron datos locales para respaldar.');
        crypto.parseDatabase(contents);

        const name = `${BACKUP_PREFIX}${localDateKey()}.json`;
        const files = await listBackups();
        const existing = files.find(file => file.name === name) || null;
        await uploadBackup(contents, name, existing);
        await pruneOldBackups();

        localStorage.setItem(LAST_BACKUP_KEY, new Date().toISOString());
        updateSecurityDisplay();
    }

    async function verifyEncryptedBackup(files) {
        const crypto = requireBackupCrypto();
        for (const file of files) {
            const contents = await downloadBackup(file);
            if (crypto.isEncryptedBackup(contents)) return { file, contents };
        }
        return null;
    }

    function askForNewPassphrase() {
        const first = prompt('Crea una contraseña para cifrar los respaldos (mínimo 12 caracteres). No la guardaremos.');
        if (first === null) return null;
        if (first.length < 12) throw new Error('La contraseña debe tener al menos 12 caracteres.');
        const confirmation = prompt('Vuelve a escribir la contraseña para confirmarla.');
        if (confirmation === null) return null;
        if (first !== confirmation) throw new Error('Las contraseñas no coinciden.');
        return first;
    }

    async function configureEncryption() {
        await ensureAccessToken(true);
        const crypto = requireBackupCrypto();
        const files = await listBackups();
        const encryptedBackup = await verifyEncryptedBackup(files);

        if (encryptedBackup) {
            let passphrase = encryptionPassphrase || prompt('Introduce la contraseña de un respaldo cifrado de esta cuenta.');
            if (passphrase === null) return false;
            let contents;
            try {
                contents = await crypto.decrypt(encryptedBackup.contents, passphrase);
            } catch (error) {
                if (!encryptionPassphrase) throw error;
                passphrase = prompt('La contraseña de la sesión no coincide con esta cuenta. Introduce la contraseña de su respaldo.');
                if (passphrase === null) return false;
                contents = await crypto.decrypt(encryptedBackup.contents, passphrase);
            }
            crypto.parseDatabase(contents);
            encryptionPassphrase = passphrase;
        } else {
            const passphrase = askForNewPassphrase();
            if (passphrase === null) return false;
            const testContents = JSON.stringify({ users: [{ id: 'check' }] });
            const encryptedTest = await crypto.encrypt(testContents, passphrase);
            await crypto.decrypt(encryptedTest, passphrase);
            encryptionPassphrase = passphrase;
        }

        accountNeedsEncryptionCheck = false;
        localStorage.setItem(ENCRYPTION_ENABLED_KEY, 'true');
        autoSyncEnabled = true;
        localStorage.setItem(AUTO_SYNC_KEY, 'true');
        updateSecurityDisplay();
        setStatus('Cifrado listo en esta sesión. El guardado automático está activado.');
        return true;
    }

    async function decodeBackup(file, rawContents) {
        const crypto = requireBackupCrypto();
        let contents = rawContents;
        if (crypto.isEncryptedBackup(contents)) {
            let passphrase = encryptionPassphrase;
            if (!passphrase) {
                passphrase = prompt('Introduce la contraseña para descifrar este respaldo.');
                if (passphrase === null) throw new Error('Se canceló la lectura del respaldo.');
            }
            try {
                contents = await crypto.decrypt(contents, passphrase);
            } catch (error) {
                if (!encryptionPassphrase) throw error;
                passphrase = prompt('La contraseña de la sesión no coincide. Introduce la contraseña de este respaldo.');
                if (passphrase === null) throw new Error('Se canceló la lectura del respaldo.');
                contents = await crypto.decrypt(rawContents, passphrase);
            }
            const database = crypto.parseDatabase(contents);
            encryptionPassphrase = passphrase;
            accountNeedsEncryptionCheck = false;
            localStorage.setItem(ENCRYPTION_ENABLED_KEY, 'true');
            updateSecurityDisplay();
            return { database, contents };
        }
        const database = crypto.parseDatabase(contents);
        if (file.name === LEGACY_BACKUP_NAME || !crypto.isEncryptedBackup(rawContents)) {
            setStatus('Respaldo antiguo sin cifrar. La copia local se conservará antes de restaurar.');
        }
        return { database, contents };
    }

    function renderBackupList(files, preferredId) {
        cachedBackups = Array.isArray(files) ? files : [];
        const select = document.getElementById('driveBackupSelect');
        if (!select) return;
        select.replaceChildren();
        if (cachedBackups.length === 0) {
            selectedBackupId = '';
            const empty = document.createElement('option');
            empty.value = '';
            empty.textContent = 'No hay versiones en esta cuenta';
            select.appendChild(empty);
            return;
        }
        for (const file of cachedBackups) {
            const option = document.createElement('option');
            option.value = file.id;
            const modified = file.modifiedTime ? new Date(file.modifiedTime).toLocaleString('es-ES') : 'fecha desconocida';
            option.textContent = `${file.name} — ${modified}`;
            select.appendChild(option);
        }
        const targetId = preferredId && cachedBackups.some(file => file.id === preferredId)
            ? preferredId
            : (selectedBackupId && cachedBackups.some(file => file.id === selectedBackupId)
                ? selectedBackupId
                : cachedBackups[0].id);
        selectedBackupId = targetId;
        select.value = targetId;
    }

    window.syncDriveUi = () => {
        const account = localStorage.getItem(ACCOUNT_KEY) || '';
        setAccountDisplay(account);
        setStatus(statusMessage);
        updateSecurityDisplay();
        if (cachedBackups.length > 0) {
            renderBackupList(cachedBackups, selectedBackupId);
        }
        const preview = document.getElementById('driveBackupPreview');
        if (preview && pendingPreview && pendingPreview.summary) {
            preview.textContent = pendingPreview.summary;
            preview.classList.remove('hidden');
        }
    };

    window.actualizarListaRespaldosDrive = async () => {
        try {
            setStatus('Cargando versiones de respaldo…');
            await ensureAccessToken(true);
            const selectedId = document.getElementById('driveBackupSelect')?.value || selectedBackupId || '';
            const files = await listBackups();
            renderBackupList(files, selectedId);
            pendingPreview = null;
            window.limpiarVistaPreviaDrive();
            if (files[0] && files[0].modifiedTime) {
                localStorage.setItem(LAST_BACKUP_KEY, files[0].modifiedTime);
                updateSecurityDisplay();
            }
            notifyUser(files.length
                ? `Se encontraron ${files.length} versión(es) en Drive.`
                : 'No hay respaldos en esta cuenta de Google Drive.');
            return files;
        } catch (error) {
            console.error('Error al listar versiones de Drive:', error);
            notifyUser(`No se pudieron cargar las versiones: ${error.message}`, true);
            return null;
        }
    };

    window.limpiarVistaPreviaDrive = () => {
        const select = document.getElementById('driveBackupSelect');
        if (select && select.value) selectedBackupId = select.value;
        pendingPreview = null;
        const preview = document.getElementById('driveBackupPreview');
        if (preview) {
            preview.textContent = '';
            preview.classList.add('hidden');
        }
    };

    window.previsualizarRespaldoDrive = async () => {
        try {
            await ensureAccessToken(true);
            let select = document.getElementById('driveBackupSelect');
            let fileId = select?.value || selectedBackupId;
            if (!fileId) {
                const files = await listBackups();
                renderBackupList(files, files[0]?.id || '');
                fileId = document.getElementById('driveBackupSelect')?.value || '';
            }
            if (!fileId) throw new Error('No hay respaldos disponibles en esta cuenta.');
            const file = (cachedBackups.find(item => item.id === fileId)) || (await listBackups()).find(item => item.id === fileId);
            if (!file) throw new Error('La versión seleccionada ya no está disponible en Drive.');
            setStatus('Descargando y validando la vista previa…');
            const rawContents = await downloadBackup(file);
            const decoded = await decodeBackup(file, rawContents);
            const database = decoded.database;
            const userNames = database.users.map(user => user.name || 'Usuario sin nombre');
            const logCount = database.users.reduce((total, user) => total + Object.keys(user.logs || {}).length, 0);
            const periodCount = database.users.reduce((total, user) => total + (user.periodHistory || []).length, 0);
            const summary = `Versión: ${file.name}. Usuarios: ${userNames.join(', ')}. Registros diarios: ${logCount}. Inicios de periodo: ${periodCount}.`;
            pendingPreview = { fileId, fileName: file.name, modifiedTime: file.modifiedTime || null, contents: decoded.contents, summary };

            const preview = document.getElementById('driveBackupPreview');
            if (preview) {
                preview.textContent = summary;
                preview.classList.remove('hidden');
            }
            notifyUser('Vista previa cargada correctamente.');
        } catch (error) {
            console.error('Error al previsualizar respaldo:', error);
            notifyUser(`No se pudo previsualizar: ${error.message}`, true);
        }
    };

    function saveLocalPreRestoreSnapshot(currentContents) {
        if (!currentContents) return;
        try {
            requireBackupCrypto().parseDatabase(currentContents);
            const safetyBackup = JSON.stringify({ savedAt: new Date().toISOString(), contents: currentContents });
            localStorage.setItem(LOCAL_PRE_RESTORE_KEY, safetyBackup);
            updateLocalRecoveryButton();
        } catch (error) {
            console.warn('No se pudo guardar una copia local previa a la restauración:', error);
        }
    }

    function applyRestoredBackup(contents, modifiedTime) {
        requireBackupCrypto().parseDatabase(contents);
        const currentContents = localStorage.getItem(DB_KEY);
        if (currentContents && currentContents !== contents) {
            saveLocalPreRestoreSnapshot(currentContents);
        }
        localStorage.setItem(DB_KEY, contents);
        localStorage.setItem(AUTO_SYNC_KEY, 'true');
        if (modifiedTime) localStorage.setItem(LAST_BACKUP_KEY, modifiedTime);
        updateSecurityDisplay();
        location.reload();
    }

    async function loadLatestBackupFromDrive({ onlyIfNewer = false, silent = false } = {}) {
        const files = await listBackups();
        renderBackupList(files, files[0]?.id || '');
        if (files.length === 0) return { loaded: false, empty: true };

        const latest = files.find(f => !f.name.includes('pre-restauracion')) || files[0];
        const currentLocal = localStorage.getItem(DB_KEY);
        const lastSynced = localStorage.getItem(LAST_BACKUP_KEY);

        if (onlyIfNewer && currentLocal && lastSynced && latest.modifiedTime) {
            const remoteTime = new Date(latest.modifiedTime).getTime();
            const localTime = new Date(lastSynced).getTime();
            if (!Number.isNaN(remoteTime) && !Number.isNaN(localTime) && remoteTime <= localTime) {
                return { loaded: false, alreadyUpToDate: true };
            }
        }

        if (!silent) setStatus(`Cargando tus datos desde "${latest.name}"…`);
        const rawContents = await downloadBackup(latest);
        const crypto = requireBackupCrypto();
        if (silent && crypto.isEncryptedBackup(rawContents)) {
            return { loaded: false, skippedEncrypted: true };
        }
        const decoded = await decodeBackup(latest, rawContents);

        if (currentLocal === decoded.contents) {
            if (latest.modifiedTime) localStorage.setItem(LAST_BACKUP_KEY, latest.modifiedTime);
            updateSecurityDisplay();
            return { loaded: false, alreadyUpToDate: true };
        }

        setStatus('Datos sincronizados desde Google Drive. Entrando…');
        applyRestoredBackup(decoded.contents, latest.modifiedTime);
        return { loaded: true };
    }

    window.restaurarDesdeDrive = async () => {
        if (isSaving) {
            notifyUser('Espera a que termine el respaldo antes de restaurar.');
            return;
        }
        try {
            await ensureAccessToken(true);
            let selectedId = document.getElementById('driveBackupSelect')?.value || selectedBackupId;
            if (!selectedId) {
                const files = await listBackups();
                renderBackupList(files, files[0]?.id || '');
                selectedId = document.getElementById('driveBackupSelect')?.value || '';
            }
            if (!selectedId) throw new Error('No hay respaldos disponibles en esta cuenta.');

            let contentsToRestore = null;
            let modifiedTime = null;

            if (pendingPreview && pendingPreview.fileId === selectedId) {
                contentsToRestore = pendingPreview.contents;
                modifiedTime = pendingPreview.modifiedTime || null;
            } else {
                setStatus('Descargando versión seleccionada desde Google Drive…');
                const file = (cachedBackups.find(item => item.id === selectedId)) || (await listBackups()).find(item => item.id === selectedId);
                if (!file) throw new Error('La versión seleccionada ya no está disponible en Drive.');
                const rawContents = await downloadBackup(file);
                const decoded = await decodeBackup(file, rawContents);
                contentsToRestore = decoded.contents;
                modifiedTime = file.modifiedTime || null;
            }

            notifyUser('Restaurando versión seleccionada…');
            applyRestoredBackup(contentsToRestore, modifiedTime);
        } catch (error) {
            console.error('Error al restaurar desde Google Drive:', error);
            notifyUser(`No se pudo restaurar: ${error.message}`, true);
        }
    };

    window.restaurarCopiaLocalPrevia = () => {
        try {
            const rawBackup = localStorage.getItem(LOCAL_PRE_RESTORE_KEY);
            if (!rawBackup) throw new Error('No hay una copia local anterior disponible.');
            const backup = JSON.parse(rawBackup);
            requireBackupCrypto().parseDatabase(backup.contents);
            const savedAt = backup.savedAt ? new Date(backup.savedAt).toLocaleString('es-ES') : 'fecha desconocida';
            if (!confirm(`Se recuperará la copia local guardada antes de la última restauración (${savedAt}). ¿Continuar?`)) return;
            localStorage.setItem(DB_KEY, backup.contents);
            localStorage.removeItem(LOCAL_PRE_RESTORE_KEY);
            location.reload();
        } catch (error) {
            console.error('Error al recuperar la copia local anterior:', error);
            setStatus(`No se pudo recuperar la copia local: ${error.message}`);
        }
    };

    window.conectarGoogleDrive = async () => {
        if (isSaving) {
            setStatus('Espera a que termine el respaldo antes de cambiar la cuenta.');
            return;
        }
        autoSyncEnabled = false;
        accountNeedsEncryptionCheck = false;
        clearTimeout(saveTimer);
        try {
            if (!hasGIS()) {
                setStatus('Cargando Google Identity Services. Cuando termine, vuelve a pulsar Conectar.');
                await loadGIS();
                return;
            }
            setStatus('Selecciona tu cuenta de Google…');
            await requestAccessToken('select_account');
            selectedEmail = await getSelectedEmail();
            const savedEmail = selectedEmail || 'Cuenta Google vinculada';
            localStorage.setItem(ACCOUNT_KEY, savedEmail);
            autoSyncEnabled = true;
            localStorage.setItem(AUTO_SYNC_KEY, 'true');
            setAccountDisplay(savedEmail);
            setStatus('Cuenta conectada. Buscando tus datos en Google Drive…');

            const result = await loadLatestBackupFromDrive({ onlyIfNewer: false, silent: false });
            if (result.loaded) return;

            const emailText = selectedEmail ? ` (${selectedEmail})` : '';
            if (result.empty) {
                if (localStorage.getItem(DB_KEY)) {
                    await window.guardarEnDrive(false);
                } else {
                    setStatus(`Google Drive conectado${emailText}. Sin respaldos previos; tus nuevos datos se guardarán automáticamente.`);
                }
            } else {
                setStatus(`Google Drive conectado${emailText}. Tus datos ya están al día y sincronizados.`);
            }
            updateSecurityDisplay();
        } catch (error) {
            accessToken = null;
            tokenExpiresAt = 0;
            selectedEmail = '';
            autoSyncEnabled = false;
            console.error('Error al conectar Google Drive:', error);
            setStatus(`No se pudo conectar: ${error.message}`);
        }
    };

    window.configurarCifradoDrive = async () => {
        setStatus('El cifrado con contraseña ya no es necesario; tus respaldos se guardan directamente en tu Google Drive.');
    };

    window.guardarEnDrive = async (silencioso = false) => {
        try {
            if (silencioso && (!autoSyncEnabled || localStorage.getItem(AUTO_SYNC_KEY) !== 'true')) return;
            await ensureAccessToken(true);
            if (isSaving) {
                saveQueued = true;
                return;
            }

            isSaving = true;
            if (!silencioso) setStatus('Guardando respaldo en Google Drive…');
            do {
                saveQueued = false;
                await saveCurrentDatabase();
            } while (saveQueued && accessToken);

            retryDelayMs = 3000;
            const accountText = selectedEmail ? ` (${selectedEmail})` : '';
            setStatus(`Respaldo actualizado en Google Drive${accountText}. Se conservan hasta ${MAX_BACKUPS} versiones.`);
        } catch (error) {
            console.error('Error al guardar el respaldo en Google Drive:', error);
            setStatus(`No se pudo guardar el respaldo: ${error.message}`);
            if (accessToken && autoSyncEnabled) {
                clearTimeout(saveTimer);
                saveTimer = setTimeout(() => {
                    saveTimer = null;
                    window.guardarEnDrive(true);
                }, retryDelayMs);
                retryDelayMs = Math.min(retryDelayMs * 2, 60000);
            }
        } finally {
            isSaving = false;
            if (saveQueued && accessToken && autoSyncEnabled) {
                window.programarGuardadoDrive();
            }
        }
    };

    window.programarGuardadoDrive = () => {
        if (!autoSyncEnabled || !localStorage.getItem(ACCOUNT_KEY)) return;
        if (isSaving) {
            saveQueued = true;
            return;
        }
        clearTimeout(saveTimer);
        saveTimer = setTimeout(() => {
            saveTimer = null;
            window.guardarEnDrive(true);
        }, 1200);
    };

    window.desconectarGoogleDrive = () => {
        accessToken = null;
        tokenExpiresAt = 0;
        selectedEmail = '';
        encryptionPassphrase = '';
        autoSyncEnabled = false;
        saveQueued = false;
        pendingPreview = null;
        retryDelayMs = 3000;
        clearTimeout(saveTimer);
        localStorage.removeItem(ACCOUNT_KEY);
        localStorage.removeItem(AUTO_SYNC_KEY);
        setAccountDisplay('');
        setStatus('Google Drive desconectado. Los datos siguen guardándose localmente.');
        updateSecurityDisplay();
    };

    window.getDriveStatus = () => statusMessage;
    window.getDriveEncryptionStatus = () => {
        const enabled = localStorage.getItem(ENCRYPTION_ENABLED_KEY) === 'true';
        if (!enabled) return 'No configurado';
        if (!encryptionPassphrase) return 'Activo; contraseña pendiente en esta sesión';
        return accountNeedsEncryptionCheck ? 'Contraseña pendiente de verificar con esta cuenta' : 'Activo y desbloqueado en esta sesión';
    };
    window.getDriveLastBackup = () => {
        const timestamp = localStorage.getItem(LAST_BACKUP_KEY);
        if (!timestamp) return 'Aún no se ha guardado';
        const date = new Date(timestamp);
        return Number.isNaN(date.getTime()) ? 'Fecha no disponible' : date.toLocaleString('es-ES');
    };
    window.getDriveAccountHtml = () => {
        let email = '';
        try {
            email = localStorage.getItem(ACCOUNT_KEY) || '';
        } catch (error) {
            console.warn('No se pudo leer la cuenta de Drive guardada:', error);
        }
        return String(email || 'Sin cuenta vinculada').replace(/[&<>"']/g, character => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[character]);
    };

    let linkedAccount = '';
    let autoSyncWasEnabled = false;
    try {
        linkedAccount = localStorage.getItem(ACCOUNT_KEY) || '';
        autoSyncWasEnabled = localStorage.getItem(AUTO_SYNC_KEY) === 'true';
    } catch (error) {
        console.warn('No se pudo recuperar el estado de sincronización de Drive:', error);
    }
    setAccountDisplay(linkedAccount);
    if (linkedAccount && autoSyncWasEnabled) {
        autoSyncEnabled = true;
        accountNeedsEncryptionCheck = false;
        loadGIS()
            .then(() => requestAccessToken(''))
            .then(async () => {
                selectedEmail = linkedAccount;
                const result = await loadLatestBackupFromDrive({ onlyIfNewer: true, silent: true });
                if (!result.loaded) {
                    setStatus(`Google Drive conectado${selectedEmail ? ` (${selectedEmail})` : ''}. Sincronización automática activa.`);
                    updateSecurityDisplay();
                }
            })
            .catch(error => {
                console.info('La autorización silenciosa de Drive requiere reconectar la cuenta:', error);
                setStatus('Vuelve a conectar Google Drive para reanudar la sincronización.');
            });
    }
    updateSecurityDisplay();
})();
