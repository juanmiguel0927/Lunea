(function (global) {
    'use strict';

    const FORMAT = 'lunea-encrypted-backup';
    const VERSION = 1;
    const ITERATIONS = 310000;

    function bytesToBase64(bytes) {
        let binary = '';
        for (const byte of bytes) binary += String.fromCharCode(byte);
        return btoa(binary);
    }

    function base64ToBytes(value) {
        const binary = atob(value);
        return Uint8Array.from(binary, character => character.charCodeAt(0));
    }

    function isEncryptedBackup(contents) {
        try {
            const envelope = typeof contents === 'string' ? JSON.parse(contents) : contents;
            return Boolean(
                envelope &&
                envelope.format === FORMAT &&
                envelope.version === VERSION &&
                envelope.algorithm === 'AES-GCM' &&
                envelope.kdf === 'PBKDF2-SHA-256' &&
                Number.isInteger(envelope.iterations) &&
                envelope.iterations >= 100000 &&
                envelope.iterations <= 1000000 &&
                typeof envelope.salt === 'string' &&
                typeof envelope.iv === 'string' &&
                typeof envelope.ciphertext === 'string'
            );
        } catch {
            return false;
        }
    }

    function parseDatabase(contents) {
        let database;
        try {
            database = JSON.parse(contents);
        } catch {
            throw new Error('El respaldo no contiene JSON válido.');
        }
        if (!database || typeof database !== 'object' || !Array.isArray(database.users) ||
            database.users.length === 0 || !database.users.every(user => user && typeof user === 'object')) {
            throw new Error('El respaldo no contiene usuarios válidos.');
        }
        return database;
    }

    async function deriveKey(passphrase, salt, iterations) {
        if (!global.crypto || !global.crypto.subtle) {
            throw new Error('Este navegador no ofrece cifrado seguro para el respaldo.');
        }
        const material = await global.crypto.subtle.importKey(
            'raw',
            new TextEncoder().encode(passphrase),
            'PBKDF2',
            false,
            ['deriveKey']
        );
        return global.crypto.subtle.deriveKey(
            { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
            material,
            { name: 'AES-GCM', length: 256 },
            false,
            ['encrypt', 'decrypt']
        );
    }

    async function encrypt(contents, passphrase) {
        if (typeof passphrase !== 'string' || passphrase.length < 12) {
            throw new Error('La contraseña de cifrado debe tener al menos 12 caracteres.');
        }
        const salt = global.crypto.getRandomValues(new Uint8Array(16));
        const iv = global.crypto.getRandomValues(new Uint8Array(12));
        const key = await deriveKey(passphrase, salt, ITERATIONS);
        const ciphertext = await global.crypto.subtle.encrypt(
            { name: 'AES-GCM', iv },
            key,
            new TextEncoder().encode(contents)
        );
        return JSON.stringify({
            format: FORMAT,
            version: VERSION,
            algorithm: 'AES-GCM',
            kdf: 'PBKDF2-SHA-256',
            iterations: ITERATIONS,
            salt: bytesToBase64(salt),
            iv: bytesToBase64(iv),
            ciphertext: bytesToBase64(new Uint8Array(ciphertext))
        });
    }

    async function decrypt(contents, passphrase) {
        let envelope;
        try {
            envelope = JSON.parse(contents);
        } catch {
            throw new Error('El respaldo cifrado no contiene JSON válido.');
        }
        if (!isEncryptedBackup(envelope)) throw new Error('El formato de respaldo cifrado no es compatible.');
        if (typeof passphrase !== 'string' || passphrase.length === 0) {
            throw new Error('Introduce la contraseña de cifrado.');
        }
        try {
            const key = await deriveKey(passphrase, base64ToBytes(envelope.salt), envelope.iterations);
            const plaintext = await global.crypto.subtle.decrypt(
                { name: 'AES-GCM', iv: base64ToBytes(envelope.iv) },
                key,
                base64ToBytes(envelope.ciphertext)
            );
            return new TextDecoder().decode(plaintext);
        } catch {
            throw new Error('La contraseña es incorrecta o el respaldo está dañado.');
        }
    }

    const utilities = Object.freeze({ isEncryptedBackup, parseDatabase, encrypt, decrypt });
    global.LuneaBackupCrypto = utilities;
    if (typeof module === 'object' && module.exports) module.exports = utilities;
})(typeof globalThis === 'object' ? globalThis : this);
