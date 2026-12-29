export const VAULT_PREFIX = 'TINYAVAULT:v1:';
const PBKDF2_ITERATIONS = 210_000;
const SALT_BYTES = 16;
const IV_BYTES = 12;

export interface EnvEntry {
  key: string;
  value: string;
  environment?: 'dev' | 'staging' | 'prod';
  note?: string;
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(input: string): Uint8Array {
  const padded = input.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((input.length + 3) % 4);
  const binary = atob(padded);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    out[i] = binary.charCodeAt(i);
  }
  return out;
}

function toArrayBuffer(view: Uint8Array): ArrayBuffer {
  const copy = new Uint8Array(view.byteLength);
  copy.set(view);
  return copy.buffer;
}

async function deriveAesKey(passphrase: string, salt: Uint8Array): Promise<CryptoKey> {
  if (!globalThis.crypto?.subtle) {
    throw new Error('WebCrypto no está disponible en este navegador o contexto.');
  }
  const encoder = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    encoder.encode(passphrase),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: toArrayBuffer(salt),
      iterations: PBKDF2_ITERATIONS,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

export function isEncryptedEnvelope(value: unknown): value is string {
  return typeof value === 'string' && value.startsWith(VAULT_PREFIX);
}

export async function encryptVaultJson(entries: EnvEntry[], passphrase: string): Promise<string> {
  const trimmedPass = passphrase.trim();
  if (trimmedPass.length < 6) {
    throw new Error('La clave maestra debe tener al menos 6 caracteres.');
  }
  const salt = crypto.getRandomValues(new Uint8Array(SALT_BYTES));
  const iv = crypto.getRandomValues(new Uint8Array(IV_BYTES));
  const key = await deriveAesKey(trimmedPass, salt);
  const plaintext = new TextEncoder().encode(JSON.stringify(entries));
  const cipherBuffer = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: toArrayBuffer(iv) },
    key,
    plaintext,
  );
  const cipherBytes = new Uint8Array(cipherBuffer);
  return `${VAULT_PREFIX}${bytesToBase64Url(salt)}:${bytesToBase64Url(iv)}:${bytesToBase64Url(cipherBytes)}`;
}

export async function decryptVaultJson(envelope: string, passphrase: string): Promise<EnvEntry[]> {
  if (!isEncryptedEnvelope(envelope)) {
    throw new Error('El contenido no tiene un formato de bóveda válido.');
  }
  const body = envelope.slice(VAULT_PREFIX.length);
  const parts = body.split(':');
  if (parts.length !== 3) {
    throw new Error('El paquete cifrado está incompleto o dañado.');
  }
  const [saltB64, ivB64, cipherB64] = parts;
  const salt = base64UrlToBytes(saltB64);
  const iv = base64UrlToBytes(ivB64);
  const cipherBytes = base64UrlToBytes(cipherB64);
  const key = await deriveAesKey(passphrase.trim(), salt);

  try {
    const plainBuffer = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: toArrayBuffer(iv) },
      key,
      toArrayBuffer(cipherBytes),
    );
    const decoded = new TextDecoder().decode(plainBuffer);
    const parsed = JSON.parse(decoded);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => ({
      key: String(item?.key ?? ''),
      value: String(item?.value ?? ''),
      environment:
        item?.environment === 'dev' || item?.environment === 'staging' || item?.environment === 'prod'
          ? item.environment
          : 'prod',
      note: item?.note ? String(item.note) : '',
    }));
  } catch {
    throw new Error('Clave maestra incorrecta o datos corruptos.');
  }
}

export function parseDotEnv(raw: string): EnvEntry[] {
  const result: EnvEntry[] = [];
  for (const rawLine of raw.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let value = line.slice(eqIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key) result.push({ key, value, environment: 'prod', note: '' });
  }
  return result;
}

export function formatDotEnv(entries: EnvEntry[]): string {
  return entries
    .filter((entry) => entry.key.trim() !== '')
    .map((entry) => {
      const needsQuotes = /[\s#"']/.test(entry.value);
      const val = needsQuotes ? `"${entry.value.replace(/"/g, '\\"')}"` : entry.value;
      const prefix = entry.note?.trim() ? `# ${entry.note.trim()}\n` : '';
      return `${prefix}${entry.key.trim()}=${val}`;
    })
    .join('\n');
}
