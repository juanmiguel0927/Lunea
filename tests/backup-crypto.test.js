const assert = require('assert');
const backup = require('../backup-crypto.js');

const validDatabase = JSON.stringify({ users: [{ id: '1', name: 'Yo' }] });
assert.deepStrictEqual(backup.parseDatabase(validDatabase), { users: [{ id: '1', name: 'Yo' }] });
assert.throws(() => backup.parseDatabase('{'), /JSON válido/);
assert.throws(() => backup.parseDatabase('{"users":[]}'), /usuarios válidos/);
assert.strictEqual(backup.isEncryptedBackup(validDatabase), false);
assert.strictEqual(backup.isEncryptedBackup('not-json'), false);
const validEnvelope = {
    format: 'lunea-encrypted-backup',
    version: 1,
    algorithm: 'AES-GCM',
    kdf: 'PBKDF2-SHA-256',
    iterations: 310000,
    salt: 'c2FsdA==',
    iv: 'aXY=',
    ciphertext: 'ZW5jcnlwdGVk'
};
assert.strictEqual(backup.isEncryptedBackup(JSON.stringify(validEnvelope)), true);
assert.strictEqual(backup.isEncryptedBackup(JSON.stringify({ ...validEnvelope, iterations: 1000001 })), false);

console.log('Pruebas de validación de respaldo: todas pasaron.');
