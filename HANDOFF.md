# HANDOFF — strata-pascal (PascalStrata)

Документ для следующей ИИ-сессии. Цель: доделать РЕАЛЬНО РАБОЧИЙ движок инференса GGUF на GTX 1060 6GB
из репозитория https://github.com/newish6/strata-pascal, почистить следы Grok, сделать настраиваемый
контекст/флаги и localhost-веб-интерфейс для теста модели.

## 0. Решения пользователя (уже подтверждены, НЕ переспрашивать)

1. Модели не качать, у меня есть.
2. **Сайт оставить** как localhost-интерфейс: «чтоб при запуске движка можно было на локалхосте тестить модель».
   Сайт перенесён в `web/`, конвертируется в чистый Vite SPA (чат + настройки + симулятор roofline).
3. Основа движка — форк **RustingStrata** (RustingStudio/RustingStrata v1.9.1). Лицензия (LICENSE.md в корне):
   можно модифицировать/распространять, ОБЯЗАТЕЛЬНО кредит Vasyl Trefilov, нельзя продавать сам движок.
   В README и UI кредит уже планируется/частично есть.

## 1. Машина пользователя (win32, cmd.exe!)

- GTX 1060 6GB (sm_61, 10 SM), драйвер 581.80. **CUDA toolkit 12.9** установлен:
  `C:\Program Files\NVIDIA GPU Computing Toolkit\CUDA\v12.9\bin` (nvcc и `nvrtc64_120_0.dll` на PATH).
  CUDA 13 НЕ поддерживает sm_61 — использовать только 12.x. NVRTC ищется по имени, override: `STRATA_NVRTC`.
- Rust 1.100.0 x86_64-pc-windows-msvc (`C:\Users\user\.cargo\bin`).
- MSVC: VS 18 Community `C:\Program Files\Microsoft Visual Studio\18\Community` (toolchains 14.44/14.51).
  Сборка ТОЛЬКО через VsDevCmd:
  ```
  call "C:\Program Files\Microsoft Visual Studio\18\Community\Common7\Tools\VsDevCmd.bat" -arch=amd64 -no_logo && cargo build --release
  ```
- RAM 16 ГБ (свободно ~10 ГБ). C: свободно ~25 ГБ, **D: свободно ~158 ГБ**.
- Оболочка cmd.exe: никаких bash-измов; `&` разделяет команды, `&&` — последовательно с проверкой;
  пути с пробелами в двойных кавычках; robocopy возвращает 0–7 как успех.

## 2. Что УЖЕ сделано (состояние рабочего дерева)

- Репозиторий склонирован в `C:\Users\user\Documents\strata-pascal`. Исходно это был Grok-сайт-симулятор
  («app-builder-workspace»): движок существовал ТОЛЬКО как строки в `web/src/lib/pascal/kernel.ts`
  (FLASH_DECODE_CU, SCHEDULE_RS) + roofline-калькулятор `roofline.ts`. Исполняемого кода не было.
- `.upstream-rustingstrata/` — эталонный клон RustingStrata (в .gitignore, НЕ коммитить, использовать как справку).
- Сайт перенесён `git mv` в `web/` (src, scripts, server, public, migrations, screenshots, package.json, конфиги).
- Grok-обвязка УДАЛЕНА (`git rm -f`, staged): `.grok/`, `AGENTS.md`, `.vercel`, `web/scripts`, `web/server`,
  `web/migrations`, `web/public/__grok`, `web/src/lib/{auth,app-data,multiplayer,og,db.ts,env.server.ts,preview-*,error-component.tsx}`,
  `web/src/components/preview-host-bridge.tsx`, `web/src/router.tsx`, `web/src/routes`, `web/src/routeTree.gen.ts`,
  `web/startup.sh`, `web/vercel.json`, `web/screenshots`.
- Движок скопирован в КОРЕНь (robocopy из upstream, без .git/.github/install-скриптов/Dockerfile):
  `Cargo.toml`, `Cargo.lock`, `src/`, `tests/`, `docs/`, `tools/`, `examples/`, `LICENSE.md`, `.cargo/`, `README.md` (пока upstream-ный).
- **Cargo.toml**: package `strata-pascal`, version `1.9.1+pascal.1`, bin `strata-pascal`,
  `[lib] name = "rusting_strata"` (ВАЖНО: внутри кода сотни ссылок `rusting_strata::` — lib name не менять!).
- **.gitignore** слит (target, web/node_modules, web/dist, .upstream-rustingstrata).
- **Раздача сайта сервером движка — ГОТОВА (код написан, не скомпилирован/не проверен):**
  - `src/main.rs`: в `Hosting` добавлен флаг `--web-dir` (после `no_webui`, ~строка 610);
    функция `resolve_web_dir()` перед `enum TextModel` (~647): флаг → `$STRATA_WEB_DIR` →
    `web/dist` от cwd / от exe / `../../web/dist` от exe (target/release).
  - В serve-петле: `let web_dir = Arc::new(resolve_web_dir(host.web_dir.clone()))` рядом с `let no_webui` (~4295);
    `web_dir` добавлен в clone-кортеж потоков (~4395); ветка `GET /` заменена: раздаёт `serve::web_asset`
    для `/`, `/assets/*`, `/favicon.svg`, `/og.jpg`, иначе встроенная страница `PAGE` на `/`.
  - `src/serve.rs`: `pub fn web_asset(dir, path) -> Option<(content_type, bytes, cacheable)>` перед `struct Done`
    (санитизация пути, canonicalize-проверка от выхода из папки, MIME по расширению, `assets/*` immutable).
- **Фоновая сборка** базового движка была запущена: task `bg_0c3fb84a`, вывод:
  `C:\Users\user\.qwen-desktop\users\629c4c8b-1eb0-422e-a8e3-57dff652cc94\runtime\tmp\e66a7b5eb58acefb9a9036a20b3213d04319ce0538e9b28b3d10cdb59d4fd816\background-shells\c2caf3ad-4e16-4ae6-a678-d6e56d1511e3\shell-bg_0c3fb84a.output`
  (статус: `.status` рядом). Она шла ДО правок main.rs/serve.rs — после правок нужен повторный `cargo build --release`.
- Git: переносы/удаления staged, файлы движка untracked. **НЕ коммитить и НЕ пушить без просьбы пользователя.**

## 3. Что НЕ сделано — план работ по порядку

### A. Достроить web/ SPA (конверсия из TanStack Start в чистый Vite)

Осталось в `web/`: `src/components/pascal/{workbench.tsx,decode-chart.tsx}`, `src/lib/pascal/{kernel.ts,microkernel.ts,roofline.ts}`,
`src/styles.css`, `public/{favicon.svg,og.jpg}`, старые `package.json`, `package-lock.json`, `vite.config.ts`,
`tsconfig.json`, `eslint.config.mjs`, `.prettierrc`. Workbench самодостаточен (импортирует только pascal-lib + recharts).

Создать/переписать:
1. `web/package.json` — минимум: react 19, react-dom, recharts ^2.13; dev: vite ^8, @vitejs/plugin-react ^5,
   tailwindcss ^4 + @tailwindcss/vite ^4, typescript ^5.7, @types/react{,-dom}. Скрипты: dev/build/preview/typecheck.
   **Удалить старый `package-lock.json`** (он от Grok-зависимостей), затем `npm install` в web/.
2. `web/vite.config.ts` — react + tailwindcss плагины, alias `@` → `./src`, dev-порт **5173** (движок занимает 8080!),
   proxy на `http://127.0.0.1:8080` (env `STRATA_ENGINE`) для путей: `/v1`, `/api`, `/health`, `/tokenize`,
   `/detokenize`, `/slots`, `/metrics`, `/katex`. build.outDir `dist`.
3. `web/tsconfig.json` — обычный Vite React SPA (bundler resolution, jsx react-jsx, strict, noEmit, paths `@/*`).
4. `web/index.html` — lang ru, title PascalStrata, favicon, шрифты IBM Plex Sans/Mono (Google Fonts link, как в старом __root.tsx),
   `<div id="root">`, module `/src/main.tsx`.
5. `web/src/main.tsx` — createRoot + StrictMode + `<App/>`, import `./styles.css`.
6. `web/src/app.tsx` — шапка «PascalStrata», табы **Чат / Симулятор**, индикатор движка (poll `/health`),
   футер с кредитом «Based on RustingStrata by Vasyl Trefilov». Симулятор = существующий `<Workbench/>`.
7. `web/src/lib/engine.ts` — API-клиент: `getHealth()` (`/health` → {status, model, max_context, waiting, slots}),
   `getStats()` (`/api/stats`), `listModels()` (`/v1/models`), `loadModel(body)` (`POST /api/load`),
   `streamChat(messages, params, onDelta, signal)` — fetch `/v1/chat/completions` `{stream:true, stream_options:{include_usage:true}}`,
   парсинг SSE `data: {...}` (delta.content; финальный chunk с usage).
8. `web/src/components/chat.tsx` — чат: лента сообщений (plain text, whitespace-pre-wrap), ввод, Stop (AbortController),
   панель настроек: **системный промпт, temp, top_p, top_k, max_tokens, thinking toggle**
   (`chat_template_kwargs: {enable_thinking}`), и панель «Движок»: модель, ctx, **смена ctx/kv на лету через POST /api/load**
   (см. ниже), tok/s (usage.completion_tokens / время генерации), prompt/completion tokens.
9. Удалить `web/eslint.config.mjs` (заточен под Grok-шаблон) или упростить; `.prettierrc` оставить.
10. `npm install && npm run build` в web/ → `web/dist` (движок раздаёт его на `/`).

**Runtime-настройки через /api/load** (это и есть «настраивать контекст/флаги» из UI):
обработчик `("POST", "/api/load")` в `src/main.rs` (~7840 после правок, искать `"/api/load"`),
опции тела читает `Engine::with` (~1138): `ctx` (256..1<<20), `kv` (f16/q8/q5/q4/q2/turbo4/turbo3/turbo2, пары «f16-q8»),
`cache_ram` (MB), `mtp` (0..8), `chunk` (число или "dynamic"), `threads`, `parallel`, `resident_layers`,
`weight_stream` ("sync"/"async"), `device`, `vram_margin`, `mmproj`, `ple`, `ple_rows`.
Тело: `{model: "<имя из /v1/models или путь>", ctx: ..., kv: ..., ...}` — перезагружает модель с новыми опциями.
Формат ответа уточнить по коду обработчика. UI должен давать пресет «GTX 1060 6GB»: ctx на выбор (4k..131k),
kv turbo3/q8, experts disk (это CLI-флаг `--experts`, в /api/load его НЕТ — показывать в подсказке команды запуска).

### B. Главное инженерное дело: dp4a int8 decode-attention для Pascal (sm_61)

Upstream на Pascal делает decode-attention в FP32 (дековант KV → FMA). На sm_61 `__dp4a` даёт 4× int8 throughput,
а f16x2-операции идут на **1/64 скорости FP32** (upstream q8-дековант `ldkv` использует `sub.rn.f16x2`/`mul.rn.f16x2` —
на Pascal это медленно!). Новый кернел обходит обе проблемы. Это «фишка» PascalStrata из дизайн-доков сайта.

**KV layout q8 (K_MODE==1 / V_MODE==1)** — `kernels.cu`, `kv_put` (~5753) и `ldkv` (~6027):
строка = `hd` int8 байт + `hd/32` f16 스케йлов (один на 32-значный блок), stride строки = `hd + hd/16` байт.
Значение = `q_int8 * d_block`. Строки адресуются как `((cell * nkv) + kv_head) * hd` в value-offsets.

**Дизайн кернела** (новый `attn_decode_dp4a_{128,256}` в `src/cuda/kernels.cu` рядом с `attn_decode_t` ~7695):
- Grid как у upstream: `(nh/G * nt, ns splits)`, block 256 (8 варпов), `ATT_TOK` макрос для nt/kvt offsets.
- Part-буфер ТОТ ЖЕ: `[acc(hd) | max | sum]` на голову на сплит → `attn_merge` (~7916) работает без изменений.
- Пустые сплиты пишут `-INFINITY` в max и нули (как attn_decode_t).
- Q: загрузить G*hd float в shared, квантовать per-head в int8 (scale = maxabs/127), хранить int8 + scale.
- Score: lane владеет PER=hd/32 соседними dim (4 при hd128, 8 при hd256) — всегда внутри одного 32-блока
  (block = lane*PER/32). `dot = __dp4a(q_pack, k_pack, 0)` (PER/4 dp4a на lane), затем
  `score = dot * q_scale * d_k[block] * scale`; warp-reduce (`warp_sum` / `warp_sum_scatter` как в upstream).
- Online softmax per-head (m/l), V: `acc[d] += p * (float)v_int8[d] * d_v[block]` — int→float конверсия, НЕ f16x2.
- K/V грузить напрямую из global (int8 строки), без cp.async (sm_61 его не имеет; upstream CP только для sm_80+/f16).
- Условия применения: `self.pascal && self.dp4a_gemm && kv_k_mode==1 && kv_v_mode==1 && sel==0 && hd∈{128,256}`.
  Иначе — существующий путь. `win` (sliding window) поддержать через base-offset как в attn_decode_t; sink НЕ трогать
  (его обрабатывает attn_merge). QSA (sel) и turbo-режимы — fallback на upstream.
- Обёртки: `#if K_MODE==1 && V_MODE==1` реальное тело, иначе пустое (loader требует символы; либо добавлять имена
  в loader только при q8 — см. ниже). G=1 (короткий контекст, режим attn_decode) и G=2/4/8 (gqa режим) — по образцу DEF_ATT.

**Хуки в `src/cuda/mod.rs`:**
- `fn attn(...)` (~1504): выбор имени кернела — при условиях выше запускать dp4a-вариант вместо
  `attn_decode_{hd}` / `attn_decode_gqa_{hd}`; shared memory только `8*hd*4` (query+partials), opt-in не нужен.
- `kernel_names_with` (~772) / список загрузки (~1048): добавить новые имена (условно при dp4a_gemm).
- `dyn_shmem_need` (~663): dp4a-кернелы ≤48KB — можно не добавлять (проверить тест dyn_shmem).
- Флаг отключения: существующий `STRATA_NO_DP4A` (выключает dp4a_gemm) — уважать его.
- `pascal` определяется как maj<7 (~1019), `dp4a_gemm` (~1035).

**Проверка паритета:** написать тест (по образцу GPU-тестов в `src/cuda/mod.rs` tests и `tests/*.rs`,
им нужен `STRATA_MODEL`): заполнить KV через `kv_store` (q8), прогнать dp4a и fallback, сравнить выходы
(допуск ~1e-2 relative из-за int8 квантования Q — это ожидаемо, сравнивать с FP32-дековантом того же q8 KV).
Также `cargo test --release nvrtc_compiles_full_source_for_sm61` (~3503) — NVRTC 12.x компиляция всего kernels.cu под sm_61.

### C. Ребрендинг user-visible строк (аккуратно, не сломать тесты)

Бинарь уже `strata-pascal`. В коде остались строки "rustingstrata" (напр. `"service":"rustingstrata"` в /health,
help-тексты, `expand_router` тесты ожидают argv[0]="rustingstrata" — они передают его сами, проверить).
Data-папки: `rusting_strata` (models/cache, `models_dir_default()`, `~/.cache/rusting_strata`) — решить:
оставить для совместимости или переименовать в `strata_pascal` (тогда обновить docs/help). Env `STRATA_*` оставить.
README.md в корне — переписать под PascalStrata (кредит Vasyl Trefilov/RustingStrata обязательно по лицензии),
описать флаги, пресет 1060, веб-UI, сборку. docs/ upstream-ные оставить как справку.

### D. Сборка и проверка (ОБЯЗАТЕЛЬНО, честные цифры)

1. `cargo build --release` через VsDevCmd (см. §1). После правок — повторить.
2. `cargo test --release` (CPU-тесты; GPU-тесты с `STRATA_MODEL=<путь>`).
3. Маленькая модель на D:, напр. `D:\strata-models\Qwen3-4B-Q4_K_M.gguf` (~2.5 ГБ, GQA 32/8 hd128 — идеально для dp4a-теста)
   и/или Qwen3-0.6B (~400 МБ) для быстрого смока. HF: `Qwen/Qwen3-4B-GGUF` (q4_k_m). Качать через ureq/curl/Invoke-WebRequest.
4. `target\release\strata-pascal.exe generate --model D:\strata-models\... --gpu --prompt "..." -n 128` — осмысленный текст.
5. `bench --pp 512 --tg 128`, варианты `--kv q8` / `--kv turbo3` / `--kv f16`, `--ctx` разный; длинный контекст
   (32k–131k на 4B с `--kv turbo3` — KV влезает в 6 ГБ). Замерить dp4a vs fallback (`STRATA_NO_DP4A=1`).
6. `serve --model ... --gpu --addr 127.0.0.1:8080` → браузерная проверка UI (чат стримит, настройки применяются,
   симулятор рендерится, консоль без ошибок). Встроенный браузерный инструмент или playwright.
7. Артефакты: зарегистрировать README.md (record_artifact), бинарь по желанию. Отчёт пользователю — честные tok/s.

### E. Инструкция пользователю для большой модели (в README/финальный отчёт)

```
strata-pascal.exe serve --model D:\models\Qwen4-35B-A3B-Uncensored-v6-Q4_K_M-GSQ.gguf ^
  --lora D:\models\Qwen4-35B-A3B-Uncensored-Repair-LoRA.gguf ^
  --gpu --ctx 131072 --kv turbo3 --experts disk --cache-ram <MB> --open
```
(флаги уточнить по `--help`: `--experts auto|ram|disk`, `--ram-margin`, `--watchdog`, `--vram-margin`).
Честно: 36 ГБ файл на 16 ГБ RAM = стриминг экспертов с SSD; ~20 tok/s при 131k q4 — заявление пользователя
о прошлых замерах, НЕ подтверждено; реальные цифры даст bench. `calibrate` подбирает chunk/MTP под машину.

## 4. Карта ключевых файлов (пути от корня репо)

| Файл | Что |
|---|---|
| `src/main.rs` (~10900 строк) | CLI (clap), serve-петла, /api/load (~7840), Engine::with (~1138), Hosting (~590), resolve_web_dir (~647) |
| `src/serve.rs` | HTTP: PAGE (встроенный чат), KATEX, web_asset (новый), cors/host_ok, read_request_limited |
| `src/cuda/mod.rs` | Gpu, attn() launcher (~1504), kernel_names_with (~772), dyn_shmem_need (~663), pascal/dp4a_gemm (~1019/1035), NVRTC-тесты (~3500+) |
| `src/cuda/kernels.cu` (~10400 строк) | все CUDA-кернелы: kv_put/ldkv (~5753/6027), attn_decode_t (~7695), DEF_ATT (~7889), attn_merge (~7916), gemmi dp4a |
| `src/cuda/nvrtc.rs` | поиск/загрузка NVRTC |
| `src/config.rs` | архитектуры GGUF (qwen3next/qwen35/qwen4exp… hybrid DeltaNet+Attn) |
| `src/gpu_model.rs`, `src/model.rs` | forward GPU/CPU |
| `src/expert_cache.rs`, `src/cpu_moe.rs` | экспертный кэш/оффлоад |
| `src/kv_turbo.rs` | TurboQuant (turbo4/3/2 = T3 50Б/128 и т.п.) |
| `src/web/index.html` | встроенная чат-страница upstream (fallback на `/`) |
| `web/` | новый SPA (см. §3A) |
| `docs/USAGE.md`, `docs/MODELS.md` | все флаги и модели upstream |
| `.upstream-rustingstrata/` | эталон для диффа |

KV modes (K_MODE/V_MODE): 0=f16, 1=q8, 2=q4, 3=q2, 4=turbo4, 5=turbo3, 6=turbo2, 7=q5.
Флаги CLI: `--ctx N` (default 4096), `--kv`, `--k`, `--v`, `--experts auto|ram|disk`, `--ram-margin MB`,
`--cache-ram MB`, `--chunk N|dynamic`, `--mtp N`, `--threads`, `--gpu`, `--backend cuda|vulkan|hip`,
`--vram-margin`, `--watchdog`, `--lora PATH:SCALE`, `--models-dir`, `serve --parallel N --addr --open --web-dir`.

## 5. Подводные камни

- **Не менять lib name** `rusting_strata` (внутренние ссылки), только package/bin.
- f16x2 арифметика на sm_61 = 1/64 FP32 — избегать в новых кернелах.
- CUDA 13 toolkit не таргетит sm_61; NVRTC должен быть 12.x (на машине 12.9 — ок, у меня 12.9).
- `git rm` по staged-файлам требует `-f`.
- Порт 8080 занят движком; vite dev — 5173 с proxy.
- Встроенная страница и статика раздаются только при host_ok или наличии ключей (DNS-rebinding защита) —
  при браузере с localhost всё ок.
- Пользователь экономит лимиты: работать эффективно, не переспрашивать подтверждённое (§0),
  не качать большую модель, не коммитить без просьбы.
- Финальный отчёт — честный: что проверено замерами, что нет.
