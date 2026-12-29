import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer, type SafeResourceUrl } from '@angular/platform-browser';
import {
  LucideCopy,
  LucideExternalLink,
  LucideMaximize2,
  LucidePenTool,
  LucideRefreshCw,
} from '@lucide/angular';
import { DataSourceService } from '@tinya-code/gas-admin-ui';

interface EmbedPreset {
  label: string;
  url: string;
  group: string;
}

interface ResolvedEmbed {
  embedUrl: string;
  openUrl: string;
  provider: string;
  valid: boolean;
}

function toEmbeddableUrl(rawInput: string): ResolvedEmbed {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return { embedUrl: '', openUrl: '', provider: 'Vacío', valid: false };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { embedUrl: '', openUrl: '', provider: 'URL inválida', valid: false };
  }

  const isAllowed =
    parsed.protocol === 'https:' ||
    (parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1'));
  if (!isAllowed) {
    return { embedUrl: '', openUrl: '', provider: 'Protocolo no permitido', valid: false };
  }

  const host = parsed.hostname.toLowerCase();
  if (host.includes('excalidraw.com')) {
    return { embedUrl: trimmed, openUrl: trimmed, provider: 'Excalidraw', valid: true };
  }
  if (host.includes('figma.com')) {
    const embedUrl = `https://www.figma.com/embed?embed_host=tinyacode&url=${encodeURIComponent(trimmed)}`;
    return { embedUrl, openUrl: trimmed, provider: 'Figma', valid: true };
  }
  if (host.includes('docs.google.com') && /\/(document|spreadsheets|presentation)\/d\//.test(parsed.pathname)) {
    const previewPath = parsed.pathname.replace(/\/(edit|view).*$/, '/preview');
    return {
      embedUrl: `${parsed.origin}${previewPath}`,
      openUrl: trimmed,
      provider: 'Google Workspace',
      valid: true,
    };
  }
  if (host.includes('miro.com') && parsed.pathname.includes('/app/board/')) {
    const liveEmbed = trimmed.replace('/app/board/', '/app/live-embed/');
    return { embedUrl: liveEmbed, openUrl: trimmed, provider: 'Miro', valid: true };
  }
  if (host.includes('stackblitz.com') || host.includes('codesandbox.io')) {
    if (!parsed.searchParams.has('embed')) parsed.searchParams.set('embed', '1');
    return { embedUrl: parsed.toString(), openUrl: trimmed, provider: 'Sandbox', valid: true };
  }
  return { embedUrl: trimmed, openUrl: trimmed, provider: parsed.hostname, valid: true };
}

@Component({
  selector: 'app-workspace-embed-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucidePenTool, LucideRefreshCw, LucideMaximize2, LucideExternalLink, LucideCopy],
  template: `
    <section class="space-y-3" #shell>
      <!-- Toolbar -->
      <header class="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-4 shadow-xs">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="inline-flex size-9 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <svg lucidePenTool size="18" aria-hidden="true" />
            </span>
            <div>
              <h1 class="font-display text-lg font-semibold text-text">Pizarra &amp; Workspace embebido</h1>
              <p class="text-xs text-text-muted">
                Abre Excalidraw, Figma, Miro, Docs o previews de Staging sin salir del panel.
              </p>
            </div>
          </div>

          <span class="rounded-full bg-surface-subtle px-3 py-1 text-xs font-semibold text-primary">
            {{ resolved().provider }}
          </span>
        </div>

        <!-- Quick Presets -->
        <div class="flex max-w-full items-center gap-1.5 overflow-x-auto pb-1">
          @for (preset of presets(); track preset.url + preset.label) {
            <button
              type="button"
              class="shrink-0 cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors"
              [class]="
                activeUrl() === preset.url
                  ? 'border-primary bg-primary text-on-primary'
                  : 'border-border-input bg-surface text-text-secondary hover:bg-surface-subtle hover:text-text'
              "
              (click)="loadUrl(preset.url)"
            >
              <span class="opacity-70">{{ preset.group }}:</span> {{ preset.label }}
            </button>
          }
        </div>

        <!-- Custom URL Bar -->
        <div class="flex flex-col gap-2 sm:flex-row sm:items-center">
          <input
            type="url"
            placeholder="https://excalidraw.com/ o link de Figma, Miro, Docs, Staging..."
            class="min-h-10 flex-1 rounded-lg border border-border-input bg-surface px-3 font-mono text-xs text-text focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            [value]="draftUrl()"
            (input)="draftUrl.set($any($event.target).value)"
            (keydown.enter)="loadUrl(draftUrl())"
          />
          <div class="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              class="inline-flex min-h-10 cursor-pointer items-center justify-center rounded-lg bg-primary px-4 text-xs font-semibold text-on-primary hover:bg-primary-hover"
              (click)="loadUrl(draftUrl())"
            >
              Cargar
            </button>
            <button
              type="button"
              class="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-border-input bg-surface text-text hover:bg-surface-subtle"
              title="Recargar iframe"
              aria-label="Recargar iframe"
              (click)="reload()"
            >
              <svg lucideRefreshCw size="15" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-border-input bg-surface text-text hover:bg-surface-subtle"
              title="Copiar URL"
              aria-label="Copiar URL"
              (click)="copyUrl()"
            >
              <svg lucideCopy size="15" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-border-input bg-surface text-text hover:bg-surface-subtle"
              title="Pantalla completa"
              aria-label="Pantalla completa"
              (click)="toggleFullscreen()"
            >
              <svg lucideMaximize2 size="15" aria-hidden="true" />
            </button>
            @if (resolved().valid) {
              <a
                [href]="resolved().openUrl"
                target="_blank"
                rel="noopener"
                class="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border-input bg-surface px-3 text-xs font-semibold text-text hover:bg-surface-subtle"
              >
                <svg lucideExternalLink size="14" aria-hidden="true" />
                Abrir fuera
              </a>
            }
          </div>
        </div>
      </header>

      <!-- Embedded Frame -->
      <div class="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-xs">
        @if (resolved().valid && safeUrl()) {
          <iframe
            [src]="safeUrl()"
            [title]="'Workspace ' + resolved().provider"
            class="block h-[74vh] min-h-[520px] w-full border-0 bg-white"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads allow-modals"
            allow="clipboard-read; clipboard-write; fullscreen"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        } @else {
          <div class="flex h-64 flex-col items-center justify-center gap-2 p-6 text-center">
            <p class="text-sm font-semibold text-text">Ingresa una URL HTTPS válida para embeber</p>
            <p class="text-xs text-text-muted">
              Algunos sitios (como GitHub o Vercel Dashboard) bloquean iframes por seguridad; en ese caso usa "Abrir fuera".
            </p>
          </div>
        }
      </div>

      <p class="px-1 text-[11px] text-text-muted">
        Tip: si un sitio aparece en blanco por políticas <code>X-Frame-Options</code> del proveedor, pulsa <strong>Abrir fuera</strong>.
      </p>
    </section>
  `,
})
export class WorkspaceEmbedView {
  private readonly sanitizer = inject(DomSanitizer);
  private readonly dataSource = inject(DataSourceService, { optional: true });
  private readonly shellRef = viewChild<ElementRef<HTMLElement>>('shell');

  private readonly defaultPresets: EmbedPreset[] = [
    { label: 'Excalidraw', url: 'https://excalidraw.com/', group: 'Canvas' },
    { label: 'Tinyacode Web', url: 'https://www.tinyacode.com/', group: 'Preview' },
  ];

  protected readonly dynamicPresets = signal<EmbedPreset[]>([]);
  protected readonly presets = computed(() => [...this.defaultPresets, ...this.dynamicPresets()]);

  protected readonly activeUrl = signal('https://excalidraw.com/');
  protected readonly draftUrl = signal('https://excalidraw.com/');
  private readonly reloadNonce = signal(0);

  protected readonly resolved = computed(() => toEmbeddableUrl(this.activeUrl()));
  protected readonly safeUrl = computed<SafeResourceUrl | null>(() => {
    const info = this.resolved();
    void this.reloadNonce();
    if (!info.valid || !info.embedUrl) return null;
    const sep = info.embedUrl.includes('?') ? '&' : '?';
    const url = this.reloadNonce() > 0 ? `${info.embedUrl}${sep}_r=${this.reloadNonce()}` : info.embedUrl;
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  });

  constructor() {
    void this.loadDynamicLinks();
  }

  protected loadUrl(url: string): void {
    const clean = url.trim();
    if (!clean) return;
    this.draftUrl.set(clean);
    this.activeUrl.set(clean);
  }

  protected reload(): void {
    this.reloadNonce.update((n) => n + 1);
  }

  protected async copyUrl(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.activeUrl());
    } catch {
      // ignore clipboard denial in insecure contexts
    }
  }

  protected async toggleFullscreen(): Promise<void> {
    const el = this.shellRef()?.nativeElement;
    if (!el) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await el.requestFullscreen();
      }
    } catch {
      // ignore fullscreen errors
    }
  }

  private async loadDynamicLinks(): Promise<void> {
    if (!this.dataSource) return;
    const collected: EmbedPreset[] = [];
    try {
      const projects = await this.dataSource.rows({ resource: 'projects' });
      for (const p of projects) {
        const name = String(p['name'] ?? 'Proyecto');
        if (typeof p['canvasUrl'] === 'string' && p['canvasUrl'].startsWith('https://')) {
          collected.push({ label: name, url: p['canvasUrl'], group: 'Canvas' });
        }
        if (typeof p['stagingUrl'] === 'string' && p['stagingUrl'].startsWith('https://')) {
          collected.push({ label: name, url: p['stagingUrl'], group: 'Staging' });
        }
      }
    } catch {
      // ignore when backend is not configured yet
    }
    try {
      const ideas = await this.dataSource.rows({ resource: 'ideas' });
      for (const idea of ideas) {
        const title = String(idea['title'] ?? 'Idea');
        if (typeof idea['canvasUrl'] === 'string' && idea['canvasUrl'].startsWith('https://')) {
          collected.push({ label: title.slice(0, 24), url: idea['canvasUrl'], group: 'Idea' });
        }
      }
    } catch {
      // ignore when backend is not configured yet
    }
    if (collected.length > 0) {
      this.dynamicPresets.set(collected.slice(0, 8));
    }
  }
}
