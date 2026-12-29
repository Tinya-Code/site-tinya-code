import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import {
  LucideCopy,
  LucideEye,
  LucideEyeOff,
  LucideLock,
  LucidePlus,
  LucideShieldCheck,
  LucideTrash2,
  LucideUnlock,
} from '@lucide/angular';
import { childTree, type FieldSchema, type RootTree } from '@tinya-code/gas-admin-ui';
import {
  decryptVaultJson,
  encryptVaultJson,
  formatDotEnv,
  isEncryptedEnvelope,
  parseDotEnv,
  type EnvEntry,
} from '../crypto/vault-crypto';

type VaultMode = 'locked' | 'creating' | 'unlocked';

@Component({
  selector: 'app-encrypted-vault-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    LucideLock,
    LucideUnlock,
    LucideShieldCheck,
    LucidePlus,
    LucideTrash2,
    LucideCopy,
    LucideEye,
    LucideEyeOff,
  ],
  template: `
    <div class="rounded-2xl border border-border bg-surface p-4 shadow-xs">
      <!-- Header -->
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div class="flex items-center gap-2.5">
          <span
            class="inline-flex size-8 items-center justify-center rounded-xl"
            [class]="
              mode() === 'unlocked'
                ? 'bg-success-soft text-success-text'
                : 'bg-primary-soft text-primary'
            "
          >
            @if (mode() === 'unlocked') {
              <svg lucideUnlock size="16" aria-hidden="true" />
            } @else {
              <svg lucideLock size="16" aria-hidden="true" />
            }
          </span>
          <div>
            <p class="text-sm font-semibold text-text">Bóveda cifrada Zero-Knowledge (AES-GCM-256)</p>
            <p class="text-xs text-text-muted">
              Cifrado local en el navegador. Google Sheets solo almacena texto cifrado ilegible.
            </p>
          </div>
        </div>

        @if (syncState() !== 'idle') {
          <span
            class="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold"
            [class]="
              syncState() === 'synced'
                ? 'bg-success-soft text-success-text'
                : syncState() === 'encrypting'
                  ? 'bg-warning-soft text-warning-text'
                  : 'bg-danger-soft text-danger-text'
            "
          >
            @if (syncState() === 'synced') {
              <svg lucideShieldCheck size="13" aria-hidden="true" />
              Sincronizado cifrado
            } @else if (syncState() === 'encrypting') {
              Cifrando…
            } @else {
              Error al cifrar
            }
          </span>
        }
      </div>

      @if (errorMsg(); as err) {
        <p class="mt-3 rounded-lg border border-danger/30 bg-danger-soft px-3 py-2 text-xs font-medium text-danger-text" role="alert">
          {{ err }}
        </p>
      }

      @if (toastMsg(); as msg) {
        <p class="mt-3 rounded-lg border border-success/30 bg-success-soft px-3 py-2 text-xs font-medium text-success-text" role="status">
          {{ msg }}
        </p>
      }

      <!-- LOCKED / EMPTY STATE -->
      @if (mode() !== 'unlocked') {
        <div class="mt-4 space-y-3">
          @if (hasStoredCipher()) {
            <div class="rounded-xl bg-surface-subtle px-3.5 py-2.5 text-xs text-text-secondary">
              Estado: <strong class="text-text">Bóveda protegida</strong>
              ({{ rawValue().length }} caracteres cifrados). Ingresa tu clave maestra para ver o editar.
            </div>
            <div class="flex flex-col gap-2 sm:flex-row">
              <input
                type="password"
                autocomplete="off"
                placeholder="Clave maestra de la bóveda"
                class="min-h-10 flex-1 rounded-lg border border-border-input bg-surface px-3 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                [value]="passphraseInput()"
                (input)="passphraseInput.set($any($event.target).value)"
                (keydown.enter)="unlock()"
              />
              <button
                type="button"
                class="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover disabled:opacity-50"
                [disabled]="busy() || passphraseInput().trim().length < 1"
                (click)="unlock()"
              >
                <svg lucideUnlock size="15" aria-hidden="true" />
                {{ busy() ? 'Descifrando…' : 'Desbloquear' }}
              </button>
            </div>
          } @else {
            <p class="text-xs text-text-muted">
              Aún no hay secretos cifrados en este registro. Crea una clave maestra (mínimo 6 caracteres) para empezar.
            </p>
            <div class="flex flex-col gap-2 sm:flex-row">
              <input
                type="password"
                autocomplete="new-password"
                placeholder="Nueva clave maestra (mín. 6 caracteres)"
                class="min-h-10 flex-1 rounded-lg border border-border-input bg-surface px-3 text-sm text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                [value]="passphraseInput()"
                (input)="passphraseInput.set($any($event.target).value)"
                (keydown.enter)="initializeVault()"
              />
              <button
                type="button"
                class="inline-flex min-h-10 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover disabled:opacity-50"
                [disabled]="busy() || passphraseInput().trim().length < 6"
                (click)="initializeVault()"
              >
                <svg lucideLock size="15" aria-hidden="true" />
                Crear bóveda cifrada
              </button>
            </div>
          }
        </div>
      } @else {
        <!-- UNLOCKED STATE -->
        <div class="mt-4 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1 rounded-lg bg-surface-subtle p-1">
              <button
                type="button"
                class="cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-colors"
                [class]="tab() === 'table' ? 'bg-surface text-primary shadow-xs' : 'text-text-secondary hover:text-text'"
                (click)="tab.set('table')"
              >
                Variables ({{ entries().length }})
              </button>
              <button
                type="button"
                class="cursor-pointer rounded-md px-3 py-1 text-xs font-semibold transition-colors"
                [class]="tab() === 'import' ? 'bg-surface text-primary shadow-xs' : 'text-text-secondary hover:text-text'"
                (click)="tab.set('import')"
              >
                Importar .env
              </button>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <button
                type="button"
                class="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border-input bg-surface px-3 text-xs font-semibold text-text hover:bg-surface-subtle"
                (click)="copyAllDotEnv()"
              >
                <svg lucideCopy size="13" aria-hidden="true" />
                Copiar .env
              </button>
              <button
                type="button"
                class="inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border-input bg-surface px-3 text-xs font-semibold text-text hover:bg-surface-subtle"
                (click)="lock()"
              >
                <svg lucideLock size="13" aria-hidden="true" />
                Bloquear
              </button>
            </div>
          </div>

          @if (tab() === 'table') {
            <div class="space-y-2">
              @if (entries().length === 0) {
                <p class="rounded-xl border border-dashed border-border-input px-4 py-5 text-center text-xs text-text-muted">
                  Sin variables aún. Agrega una fila o importa un bloque <code>.env</code>.
                </p>
              } @else {
                @for (entry of entries(); track $index; let idx = $index) {
                  <div class="grid gap-2 rounded-xl border border-border bg-surface-subtle/40 p-2.5 sm:grid-cols-12 sm:items-center">
                    <input
                      type="text"
                      placeholder="KEY_NAME"
                      class="min-h-9 rounded-md border border-border-input bg-surface px-2.5 font-mono text-xs text-text sm:col-span-3"
                      [value]="entry.key"
                      (input)="updateEntry(idx, 'key', $any($event.target).value)"
                    />
                    <div class="flex items-center gap-1 sm:col-span-4">
                      <input
                        [type]="isRevealed(idx) ? 'text' : 'password'"
                        placeholder="valor secreto"
                        autocomplete="off"
                        class="min-h-9 min-w-0 flex-1 rounded-md border border-border-input bg-surface px-2.5 font-mono text-xs text-text"
                        [value]="entry.value"
                        (input)="updateEntry(idx, 'value', $any($event.target).value)"
                      />
                      <button
                        type="button"
                        class="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border-input bg-surface text-text-muted hover:text-text"
                        [attr.aria-label]="isRevealed(idx) ? 'Ocultar valor' : 'Mostrar valor'"
                        (click)="toggleReveal(idx)"
                      >
                        @if (isRevealed(idx)) {
                          <svg lucideEyeOff size="14" aria-hidden="true" />
                        } @else {
                          <svg lucideEye size="14" aria-hidden="true" />
                        }
                      </button>
                      <button
                        type="button"
                        class="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border-input bg-surface text-text-muted hover:text-primary"
                        aria-label="Copiar valor"
                        (click)="copyValue(entry.value, entry.key)"
                      >
                        <svg lucideCopy size="14" aria-hidden="true" />
                      </button>
                    </div>
                    <select
                      class="min-h-9 rounded-md border border-border-input bg-surface px-2 text-xs text-text sm:col-span-2"
                      [value]="entry.environment ?? 'prod'"
                      (change)="updateEntry(idx, 'environment', $any($event.target).value)"
                    >
                      <option value="dev">dev</option>
                      <option value="staging">staging</option>
                      <option value="prod">prod</option>
                    </select>
                    <input
                      type="text"
                      placeholder="Nota corta"
                      class="min-h-9 rounded-md border border-border-input bg-surface px-2.5 text-xs text-text sm:col-span-2"
                      [value]="entry.note ?? ''"
                      (input)="updateEntry(idx, 'note', $any($event.target).value)"
                    />
                    <button
                      type="button"
                      class="inline-flex size-8 cursor-pointer items-center justify-center justify-self-end rounded-md text-danger hover:bg-danger-soft sm:col-span-1"
                      aria-label="Eliminar variable"
                      (click)="removeEntry(idx)"
                    >
                      <svg lucideTrash2 size="14" aria-hidden="true" />
                    </button>
                  </div>
                }
              }

              <button
                type="button"
                class="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-dashed border-primary/50 bg-primary-soft/40 px-3.5 text-xs font-semibold text-primary hover:bg-primary-soft"
                (click)="addEntry()"
              >
                <svg lucidePlus size="14" aria-hidden="true" />
                Agregar variable
              </button>
            </div>
          } @else {
            <div class="space-y-2.5">
              <textarea
                rows="6"
                placeholder="STRIPE_SECRET=sk_live_...&#10;DATABASE_URL=postgres://..."
                class="w-full rounded-lg border border-border-input bg-surface p-3 font-mono text-xs text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                [value]="rawDotEnv()"
                (input)="rawDotEnv.set($any($event.target).value)"
              ></textarea>
              <button
                type="button"
                class="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-on-primary hover:bg-primary-hover"
                (click)="importDotEnv()"
              >
                Importar y cifrar
              </button>
            </div>
          }

          <p class="text-[11px] text-text-muted">
            Cada cambio se cifra automáticamente antes de enviarse al formulario. No olvides pulsar <strong>Guardar</strong> en la ficha para persistir en Google Sheets.
          </p>
        </div>
      }
    </div>
  `,
})
export class EncryptedVaultField {
  readonly field = input.required<FieldSchema>();
  readonly tree = input.required<RootTree>();

  protected readonly node = computed(() => childTree<string>(this.tree(), this.field().key));
  protected readonly state = computed(() => this.node()());
  protected readonly rawValue = computed(() => String(this.state().value() ?? ''));
  protected readonly hasStoredCipher = computed(() => isEncryptedEnvelope(this.rawValue()));

  protected readonly mode = signal<VaultMode>('locked');
  protected readonly tab = signal<'table' | 'import'>('table');
  protected readonly passphraseInput = signal('');
  protected readonly activePassphrase = signal('');
  protected readonly entries = signal<EnvEntry[]>([]);
  protected readonly rawDotEnv = signal('');
  protected readonly revealed = signal<ReadonlySet<number>>(new Set());
  protected readonly busy = signal(false);
  protected readonly syncState = signal<'idle' | 'encrypting' | 'synced' | 'error'>('idle');
  protected readonly errorMsg = signal('');
  protected readonly toastMsg = signal('');

  private encryptTimer: ReturnType<typeof setTimeout> | null = null;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;

  protected isRevealed(idx: number): boolean {
    return this.revealed().has(idx);
  }

  protected toggleReveal(idx: number): void {
    this.revealed.update((set) => {
      const next = new Set(set);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  }

  protected async unlock(): Promise<void> {
    this.errorMsg.set('');
    this.busy.set(true);
    try {
      const pass = this.passphraseInput().trim();
      const decrypted = await decryptVaultJson(this.rawValue(), pass);
      this.activePassphrase.set(pass);
      this.entries.set(decrypted);
      this.mode.set('unlocked');
      this.syncState.set('synced');
      this.passphraseInput.set('');
    } catch (err) {
      this.errorMsg.set(err instanceof Error ? err.message : 'No se pudo descifrar la bóveda.');
    } finally {
      this.busy.set(false);
    }
  }

  protected async initializeVault(): Promise<void> {
    this.errorMsg.set('');
    const pass = this.passphraseInput().trim();
    if (pass.length < 6) {
      this.errorMsg.set('Usa al menos 6 caracteres para la clave maestra.');
      return;
    }
    this.activePassphrase.set(pass);
    this.entries.set([]);
    this.mode.set('unlocked');
    this.passphraseInput.set('');
    await this.reEncryptNow();
  }

  protected lock(): void {
    if (this.encryptTimer) clearTimeout(this.encryptTimer);
    this.entries.set([]);
    this.activePassphrase.set('');
    this.passphraseInput.set('');
    this.revealed.set(new Set());
    this.rawDotEnv.set('');
    this.syncState.set('idle');
    this.mode.set('locked');
  }

  protected addEntry(): void {
    this.entries.update((list) => [...list, { key: '', value: '', environment: 'prod', note: '' }]);
    this.scheduleEncrypt();
  }

  protected removeEntry(idx: number): void {
    this.entries.update((list) => list.filter((_, i) => i !== idx));
    this.scheduleEncrypt();
  }

  protected updateEntry(idx: number, field: keyof EnvEntry, value: string): void {
    this.entries.update((list) =>
      list.map((item, i) => (i === idx ? { ...item, [field]: value } : item)),
    );
    this.scheduleEncrypt();
  }

  protected importDotEnv(): void {
    const parsed = parseDotEnv(this.rawDotEnv());
    if (parsed.length === 0) {
      this.errorMsg.set('No se encontraron líneas válidas tipo KEY=VALUE.');
      return;
    }
    this.errorMsg.set('');
    this.entries.update((list) => [...list, ...parsed]);
    this.rawDotEnv.set('');
    this.tab.set('table');
    this.flashToast(`Se importaron ${parsed.length} variables.`);
    this.scheduleEncrypt();
  }

  protected async copyValue(value: string, key: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(value);
      this.flashToast(`Valor de ${key || 'variable'} copiado.`);
    } catch {
      this.errorMsg.set('No se pudo copiar al portapapeles.');
    }
  }

  protected async copyAllDotEnv(): Promise<void> {
    try {
      await navigator.clipboard.writeText(formatDotEnv(this.entries()));
      this.flashToast('Bloque .env copiado al portapapeles.');
    } catch {
      this.errorMsg.set('No se pudo copiar el bloque .env.');
    }
  }

  private scheduleEncrypt(): void {
    this.syncState.set('encrypting');
    if (this.encryptTimer) clearTimeout(this.encryptTimer);
    this.encryptTimer = setTimeout(() => {
      void this.reEncryptNow();
    }, 350);
  }

  private async reEncryptNow(): Promise<void> {
    const pass = this.activePassphrase();
    if (!pass) return;
    try {
      const envelope = await encryptVaultJson(this.entries(), pass);
      this.state().controlValue.set(envelope);
      this.state().markAsTouched();
      this.syncState.set('synced');
      this.errorMsg.set('');
    } catch (err) {
      this.syncState.set('error');
      this.errorMsg.set(err instanceof Error ? err.message : 'Error cifrando los datos.');
    }
  }

  private flashToast(msg: string): void {
    this.toastMsg.set(msg);
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => this.toastMsg.set(''), 2500);
  }
}
