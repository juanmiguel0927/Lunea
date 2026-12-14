(() => {
    const CLIENT_ID = '214936210327-bh677e8plf7tkr0e5hfti43b5i9fl0jv.apps.googleusercontent.com';
    const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive.file';
    const DB_KEY = 'lunea_master_db';
    const BACKUP_NAME = 'respaldo_lunea.json';
    const GIS_SCRIPT_URL = 'https://accounts.google.com/gsi/client';
    const ACCOUNT_KEY = 'lunea_drive_account_email';
    const AUTO_SYNC_KEY = 'lunea_drive_auto_sync';

    let accessToken = null;
    let tokenExpiresAt = 0;
    let tokenClient = null;
    let tokenRequest = null;
    let selectedEmail = '';
    let autoSyncEnabled = false;
    let isSaving = false;
    let saveQueued = false;
    let saveTimer = null;
    let retryDelayMs = 3000;
    let statusMessage = 'Google Drive no está conectado.';

    function setStatus(message) {
        statusMessage = message;
        const statusElement = document.getElementById('driveStatus');
        if (statusElement) statusElement.textContent = message;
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
        if (silent && !localStorage.getItem(ACCOUNT_KEY)) {
            throw new Error('Conecta una cuenta de Google para activar el respaldo automático.');
        }
        await loadGIS();
        return requestAccessToken(silent ? '' : 'select_account');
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
            console.warn('Google no permitió consultar el correo con el permiso drive.file:', error);
            return '';
        }
    }

    async function findBackup() {
        const query = `name='${BACKUP_NAME}' and trashed=false`;
        const params = new URLSearchParams({
            q: query,
            fields: 'files(id,name)',
            pageSize: '10',
            orderBy: 'modifiedTime desc'
        });
        const response = await authenticatedFetch(`https://www.googleapis.com/drive/v3/files?${params}`);
        const result = await response.json();
        if (!Array.isArray(result.files)) throw new Error('La respuesta de búsqueda de Drive no es válida.');
        return result.files[0] || null;
    }

    async function uploadBackup(contents, existingFile) {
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
        const metadata = JSON.stringify({ name: BACKUP_NAME, mimeType: 'application/json' });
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

    async function saveCurrentDatabase() {
        const contents = localStorage.getItem(DB_KEY);
        if (contents === null) throw new Error('No se encontraron datos locales para respaldar.');
        const parsed = JSON.parse(contents);
        if (!parsed || !Array.isArray(parsed.users) || parsed.users.length === 0) {
            throw new Error('Los datos locales no tienen usuarios válidos; no se subieron.');
        }

        const existingFile = await findBackup();
        await uploadBackup(contents, existingFile);
    }

    async function silentlyReconnect() {
        await loadGIS();
        await requestAccessToken('');
    }

    window.conectarGoogleDrive = async () => {
        if (isSaving) {
            setStatus('Espera a que termine el respaldo antes de cambiar la cuenta.');
            return;
        }
        autoSyncEnabled = false;
        localStorage.removeItem(AUTO_SYNC_KEY);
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
            setAccountDisplay(savedEmail);
            const existingBackup = await findBackup();
            const accountText = selectedEmail ? ` Cuenta: ${selectedEmail}.` : ' Cuenta conectada; Google no devolvió el correo con el permiso drive.file.';
            const backupText = existingBackup
                ? ` Se encontró ${BACKUP_NAME}; elige restaurar o subir para confirmar qué datos conservar.`
                : ' Aún no hay respaldo en esta cuenta.';
            setStatus(`Google Drive conectado.${accountText}${backupText}`);

            if (!existingBackup) {
                autoSyncEnabled = true;
                localStorage.setItem(AUTO_SYNC_KEY, 'true');
                await window.guardarEnDrive(true);
            }
        } catch (error) {
            accessToken = null;
            tokenExpiresAt = 0;
            selectedEmail = '';
            console.error('Error al conectar Google Drive:', error);
            setStatus(`No se pudo conectar: ${error.message}`);
        }
    };

    window.guardarEnDrive = async (silencioso = false) => {
        try {
            if (silencioso && !autoSyncEnabled && localStorage.getItem(AUTO_SYNC_KEY) !== 'true') return;
            if (!accessToken || Date.now() >= tokenExpiresAt - 30000) {
                if (silencioso && !localStorage.getItem(ACCOUNT_KEY)) return;
                if (silencioso) await silentlyReconnect();
                else {
                    setStatus('La sesión de Google venció; pulsa Conectar para autorizar otra vez.');
                    return;
                }
            }
            if (isSaving) {
                saveQueued = true;
                return;
            }

            isSaving = true;
            if (!silencioso || localStorage.getItem(AUTO_SYNC_KEY) === 'true') {
                autoSyncEnabled = true;
                localStorage.setItem(AUTO_SYNC_KEY, 'true');
            }
            if (!silencioso) setStatus('Subiendo respaldo JSON a Google Drive…');

            do {
                saveQueued = false;
                await saveCurrentDatabase();
            } while (saveQueued && accessToken);

            retryDelayMs = 3000;
            if (!silencioso) {
                const accountText = selectedEmail ? ` (${selectedEmail})` : '';
                setStatus(`Respaldo actualizado en Google Drive${accountText}. Guardado automático activado.`);
            }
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
            if (saveQueued && accessToken && autoSyncEnabled) window.programarGuardadoDrive();
        }
    };

    window.restaurarDesdeDrive = async () => {
        if (isSaving) {
            setStatus('Espera a que termine la subida antes de restaurar.');
            return;
        }
        const resumeAutoSync = autoSyncEnabled;
        autoSyncEnabled = false;
        saveQueued = false;
        clearTimeout(saveTimer);
        try {
            await ensureAccessToken(true);
            setStatus('Buscando respaldo en Google Drive…');
            const backup = await findBackup();
            if (!backup) {
                autoSyncEnabled = resumeAutoSync;
                setStatus(`No se encontró ${BACKUP_NAME} en la cuenta conectada.`);
                return;
            }
            const response = await authenticatedFetch(
                `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(backup.id)}?alt=media`
            );
            const contents = await response.text();
            let parsed;
            try {
                parsed = JSON.parse(contents);
            } catch {
                throw new Error('El archivo de Drive no contiene JSON válido.');
            }
            if (!parsed || !Array.isArray(parsed.users) || parsed.users.length === 0) {
                throw new Error('El respaldo no contiene una propiedad users con datos válidos.');
            }
            if (!confirm('Se reemplazarán los datos de este dispositivo con el respaldo de Google Drive. ¿Continuar?')) {
                autoSyncEnabled = resumeAutoSync;
                setStatus('Restauración cancelada; los datos locales no se modificaron.');
                return;
            }
            localStorage.setItem(DB_KEY, contents);
            localStorage.setItem(AUTO_SYNC_KEY, 'true');
            setStatus('Respaldo restaurado. Recargando la aplicación…');
            location.reload();
        } catch (error) {
            autoSyncEnabled = resumeAutoSync;
            console.error('Error al restaurar desde Google Drive:', error);
            setStatus(`No se pudo restaurar: ${error.message}`);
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
        autoSyncEnabled = false;
        saveQueued = false;
        retryDelayMs = 3000;
        clearTimeout(saveTimer);
        localStorage.removeItem(ACCOUNT_KEY);
        localStorage.removeItem(AUTO_SYNC_KEY);
        setAccountDisplay('');
        setStatus('Google Drive desconectado. Los datos siguen guardándose localmente.');
    };

    window.getDriveStatus = () => statusMessage;
    window.getDriveAccountHtml = () => {
        let email = '';
        try {
            email = localStorage.getItem(ACCOUNT_KEY) || '';
        } catch (error) {
            console.warn('No se pudo leer la cuenta de Drive guardada:', error);
        }
        const escapedEmail = String(email || 'Sin cuenta vinculada').replace(/[&<>"']/g, character => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
        })[character]);
        return escapedEmail;
    };

    let linkedAccount = '';
    let autoSyncWasEnabled = false;
    try {
        linkedAccount = localStorage.getItem(ACCOUNT_KEY) || '';
        autoSyncWasEnabled = localStorage.getItem(AUTO_SYNC_KEY) === 'true';
    } catch (error) {
        console.warn('No se pudo recuperar el estado de sincronización de Drive:', error);
    }
    if (linkedAccount && autoSyncWasEnabled) {
        silentlyReconnect()
            .then(() => {
                selectedEmail = linkedAccount;
                autoSyncEnabled = true;
                setStatus(`Google Drive reconectado${selectedEmail ? ` (${selectedEmail})` : ''}.`);
                window.guardarEnDrive(true);
            })
            .catch(error => {
                console.info('La autorización silenciosa de Drive requiere reconectar la cuenta:', error);
                setStatus('Vuelve a conectar Google Drive para reanudar el respaldo automático.');
            });
    }
})();
