"use client";
import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Undo2,
  Redo2,
  RotateCcw,
  RotateCw,
  Trash2,
  Plus,
  Minus,
  Download,
  Save,
  Check,
  ChevronDown,
  ChevronUp,
  MousePointer2,
  Move3D,
  Layers,
  Upload,
  X,
} from "lucide-react";
import { brand, money } from "@/lib/data";
import { quoteGarden } from "@/lib/garden-pricing";
import {
  gardenPots,
  gardenSands,
  gardenMaterials,
  gardenSizes,
  gardenTemplates,
  gardenStorageKey,
  emptyGarden,
  parseGarden,
  placementProblem,
  findGardenSpace,
  gardenManifest,
  type GardenDocument,
  type PlacedMaterial,
  type GardenSize,
} from "@/lib/garden-designer";
import GardenScene, { type SceneApi } from "./GardenScene";

type History = {
  past: GardenDocument[];
  current: GardenDocument;
  future: GardenDocument[];
};
function download(href: string, name: string) {
  const link = document.createElement("a");
  link.href = href;
  link.download = name;
  link.click();
}
export default function GardenDesigner() {
  const [history, setHistory] = useState<History>({
    past: [],
    current: structuredClone(gardenTemplates[0].document),
    future: [],
  });
  const doc = history.current;
  const quote = quoteGarden(doc);
  const [ready, setReady] = useState(false),
    [tab, setTab] = useState("crystal"),
    [placing, setPlacing] = useState<{
      material: string;
      size: GardenSize;
    } | null>(null),
    [size, setSize] = useState<GardenSize>("m"),
    [selected, setSelected] = useState<string | null>(null),
    [mode, setMode] = useState<"edit" | "view">("edit"),
    [notice, setNotice] = useState(""),
    [saved, setSaved] = useState(false),
    [thumbs, setThumbs] = useState<Record<string, string>>({}),
    [panelOpen, setPanelOpen] = useState(true),
    [listOpen, setListOpen] = useState(false),
    [pendingTemplate, setPendingTemplate] = useState<string | null>(null),
    [view, setView] = useState<"perspective" | "top" | "front">("perspective"),
    [sceneReady, setSceneReady] = useState(false);
  const scene = useRef<SceneApi | null>(null),
    file = useRef<HTMLInputElement>(null),
    thumbnails = useRef<Promise<Record<string, string>> | null>(null);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(gardenStorageKey);
      if (raw) {
        const parsed = parseGarden(JSON.parse(raw));
        if (parsed) {
          setHistory({ past: [], current: parsed, future: [] });
          setSaved(true);
        } else setNotice("保存的作品无法读取，你可以继续设计新的花园。");
      }
    } catch {
      setNotice("此浏览器无法读取作品，你仍可设计并导出方案。");
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    setSaved(false);
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(gardenStorageKey, JSON.stringify(doc));
        setSaved(true);
      } catch {
        setNotice("此浏览器无法保存作品，请使用导出设计保留方案。");
      }
    }, 700);
    return () => clearTimeout(timer);
  }, [doc, ready]);
  useEffect(() => {
    let active = true;
    if (!thumbnails.current)
      thumbnails.current = import("./models").then((m) => m.createThumbnails());
    thumbnails.current
      .then((images) => {
        if (active) setThumbs(images);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);
  const commit = useCallback((next: GardenDocument) => {
    setHistory((h) =>
      JSON.stringify(h.current) === JSON.stringify(next)
        ? h
        : {
            past: [...h.past.slice(-39), h.current],
            current: next,
            future: [],
          },
    );
    setNotice("");
  }, []);
  const undo = useCallback(() => {
    setHistory((h) =>
      !h.past.length
        ? h
        : {
            past: h.past.slice(0, -1),
            current: h.past[h.past.length - 1],
            future: [h.current, ...h.future],
          },
    );
    setPlacing(null);
    setSelected(null);
    setNotice("");
  }, []);
  const redo = useCallback(() => {
    setHistory((h) =>
      !h.future.length
        ? h
        : {
            past: [...h.past, h.current],
            current: h.future[0],
            future: h.future.slice(1),
          },
    );
    setPlacing(null);
    setSelected(null);
    setNotice("");
  }, []);
  const item = doc.items.find((i) => i.id === selected),
    material = gardenMaterials.find((m) => m.id === item?.material);
  function changeItem(next: PlacedMaterial) {
    const problem = placementProblem(doc, next);
    if (problem) {
      setNotice(problem);
      return;
    }
    commit({
      ...doc,
      items: doc.items.map((i) => (i.id === next.id ? next : i)),
    });
  }
  function addItem(next: PlacedMaterial) {
    if (doc.items.length >= 60) {
      setNotice("花园里已经很丰富了，先移除一件再添加。");
      return;
    }
    const problem = placementProblem(doc, next);
    if (problem) {
      setNotice(problem);
      return;
    }
    commit({ ...doc, items: [...doc.items, next] });
    setSelected(next.id);
    setPlacing(null);
  }
  function remove() {
    if (!selected) return;
    commit({ ...doc, items: doc.items.filter((i) => i.id !== selected) });
    setSelected(null);
  }
  function chooseMaterial(id: string) {
    setPlacing({ material: id, size });
    setSelected(null);
    setMode("edit");
    setNotice("");
  }
  function save() {
    try {
      localStorage.setItem(gardenStorageKey, JSON.stringify(doc));
      setSaved(true);
      setNotice("作品已保存到此设备，下次打开可继续设计。");
    } catch {
      setNotice("此浏览器无法保存作品，请导出设计保留方案。");
    }
  }
  function exportDesign() {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(gardenManifest(doc), null, 2)], {
        type: "application/json",
      }),
    );
    download(url, "月序-" + doc.name + ".json");
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice("设计方案已导出，包含材料清单和每件材料的位置、角度。");
  }
  async function importDesign(value: File | undefined) {
    if (!value) return;
    try {
      if (value.size > 2_000_000) throw new Error();
      const raw = JSON.parse(await value.text());
      const parsed = parseGarden(raw.design ?? raw);
      if (!parsed) throw new Error();
      commit(parsed);
      setSelected(null);
      setPlacing(null);
      setNotice("作品已导入，可以继续设计。");
    } catch {
      setNotice("这份方案无法读取，请选择从设计台导出的作品文件。");
    }
    if (file.current) file.current.value = "";
  }
  function loadTemplate(id: string) {
    const preset = gardenTemplates.find((t) => t.id === id);
    if (!preset) return;
    commit(structuredClone(preset.document));
    setSelected(null);
    setPlacing(null);
    setPendingTemplate(null);
  }
  function camera(next: "perspective" | "top" | "front") {
    scene.current?.view(next);
    setView(next);
  }
  const onSceneReady = useCallback((api: SceneApi) => {
    scene.current = api;
    setSceneReady(true);
  }, []);
  function keyDown(e: React.KeyboardEvent) {
    if (pendingTemplate && e.key === "Tab") {
      const dialog = (e.target as HTMLElement).closest('[role="dialog"]');
      const buttons = dialog?.querySelectorAll<HTMLButtonElement>("button");
      if (buttons?.length) {
        if (e.shiftKey && e.target === buttons[0]) {
          e.preventDefault();
          buttons[buttons.length - 1].focus();
        } else if (!e.shiftKey && e.target === buttons[buttons.length - 1]) {
          e.preventDefault();
          buttons[0].focus();
        }
      }
    }
    if ((e.target as HTMLElement).matches("input,select,textarea")) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "z") {
      e.preventDefault();
      if (e.shiftKey) redo();
      else undo();
    }
    if (e.key === "Escape") {
      setPendingTemplate(null);
      setPlacing(null);
      setSelected(null);
    }
    if (
      item &&
      ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)
    ) {
      e.preventDefault();
      changeItem({
        ...item,
        x:
          item.x +
          (e.key === "ArrowLeft" ? -0.06 : e.key === "ArrowRight" ? 0.06 : 0),
        z:
          item.z +
          (e.key === "ArrowUp" ? -0.06 : e.key === "ArrowDown" ? 0.06 : 0),
      });
    }
    if (item && (e.key === "Delete" || e.key === "Backspace")) {
      e.preventDefault();
      remove();
    }
  }
  function tile(id: string, name: string, active: boolean, action: () => void) {
    return (
      <button
        className="gd-material"
        key={id}
        aria-label={name}
        aria-pressed={active}
        onClick={action}
      >
        <span className="gd-material-image">
          {thumbs[id] ? (
            <img
              src={thumbs[id]}
              alt={name + "外观"}
              width="220"
              height="190"
            />
          ) : (
            <span className="gd-thumb-loading" aria-hidden="true" />
          )}
        </span>
        <span>{name}</span>
        {active && <Check size={13} className="gd-tile-check" />}
      </button>
    );
  }
  return (
    <div className="garden-designer" onKeyDown={keyDown}>
      <div className="gd-heading">
        <div>
          <p className="eyebrow">{brand.chineseName} · 自然造物</p>
          <h1>造一方自己的晶石花园</h1>
          <p>选一件喜欢的，慢慢安放。</p>
        </div>
        <Link href="/shop?category=garden">
          选购设计款 <ArrowRight size={15} />
        </Link>
      </div>
      <div className="gd-workspace">
        <aside
          className={`gd-panel ${panelOpen ? "" : "gd-panel-collapsed"}`}
          aria-label="材料选择区"
        >
          <div className="gd-panel-title">
            <span>你的材料架</span>
            <button
              className="gd-panel-toggle"
              aria-label={panelOpen ? "收起材料" : "展开材料"}
              onClick={() => setPanelOpen(!panelOpen)}
            >
              {panelOpen ? <ChevronDown size={17} /> : <ChevronUp size={17} />}
            </button>
          </div>
          <div className="gd-tabs" role="tablist" aria-label="材料分类">
            {[
              ["pot", "盆器"],
              ["sand", "晶砂"],
              ["crystal", "晶石"],
              ["botanical", "花草"],
            ].map(([id, label]) => (
              <button
                id={"gd-tab-" + id}
                key={id}
                role="tab"
                aria-selected={tab === id}
                aria-controls="gd-material-panel"
                onClick={() => {
                  setTab(id);
                  setPanelOpen(true);
                  setPlacing(null);
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div
            id="gd-material-panel"
            className="gd-material-scroll"
            role="tabpanel"
            aria-labelledby={"gd-tab-" + tab}
          >
            <p className="gd-panel-description">
              {tab === "pot"
                ? "选一只器物，盛放你的自然。"
                : tab === "sand"
                  ? "一层细碎晶光，铺陈花园的底色。"
                  : tab === "crystal"
                    ? "从形状与色泽出发，逐件加入。"
                    : "添一小簇枝叶，留一点生长的意趣。"}
            </p>
            {(tab === "crystal" || tab === "botanical") && (
              <div className="gd-size-picker" aria-label="新材料尺寸">
                {gardenSizes.map((s) => (
                  <button
                    key={s.id}
                    aria-pressed={size === s.id}
                    onClick={() => {
                      setSize(s.id);
                      if (placing) setPlacing({ ...placing, size: s.id });
                    }}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            )}
            <div className="gd-material-grid">
              {tab === "pot"
                ? gardenPots.map((p) =>
                    tile(p.id, p.name, doc.pot === p.id, () =>
                      commit({ ...doc, pot: p.id }),
                    ),
                  )
                : tab === "sand"
                  ? gardenSands.map((s) =>
                      tile("sand-" + s.id, s.name, doc.sand === s.id, () =>
                        commit({
                          ...doc,
                          sand: s.id,
                          secondSand:
                            doc.secondSand === s.id ? null : doc.secondSand,
                        }),
                      ),
                    )
                  : gardenMaterials
                      .filter((m) => m.group === tab)
                      .map((m) =>
                        tile(m.id, m.name, placing?.material === m.id, () =>
                          chooseMaterial(m.id),
                        ),
                      )}
            </div>
            {tab === "sand" && (
              <div className="gd-mix">
                <label>
                  <input
                    type="checkbox"
                    checked={!!doc.secondSand}
                    onChange={(e) =>
                      commit({
                        ...doc,
                        secondSand: e.target.checked
                          ? gardenSands.find((s) => s.id !== doc.sand)!.id
                          : null,
                      })
                    }
                  />
                  双色铺砂
                </label>
                {doc.secondSand && (
                  <>
                    <label>
                      搭配色
                      <select
                        aria-label="搭配晶砂"
                        value={doc.secondSand}
                        onChange={(e) =>
                          commit({ ...doc, secondSand: e.target.value })
                        }
                      >
                        {gardenSands
                          .filter((s) => s.id !== doc.sand)
                          .map((s) => (
                            <option key={s.id} value={s.id}>
                              {s.name}
                            </option>
                          ))}
                      </select>
                    </label>
                    <label>
                      主色占比 {doc.mix}%
                      <input
                        aria-label="主色占比"
                        type="range"
                        min="10"
                        max="90"
                        step="10"
                        value={doc.mix}
                        onChange={(e) =>
                          commit({ ...doc, mix: Number(e.target.value) })
                        }
                      />
                    </label>
                  </>
                )}
              </div>
            )}
          </div>
        </aside>
        <section className="gd-stage" aria-label="花园设计区域">
          <GardenScene
            document={doc}
            selected={selected}
            placing={placing}
            mode={mode}
            onSelect={setSelected}
            onPlace={addItem}
            onMove={changeItem}
            onNotice={setNotice}
            onReady={onSceneReady}
          />
          <div className="gd-stage-tools">
            <div className="gd-mode">
              <button
                aria-label="摆放材料"
                aria-pressed={mode === "edit"}
                onClick={() => setMode("edit")}
              >
                <MousePointer2 size={14} />
                摆放
              </button>
              <button
                aria-label="转动视角"
                aria-pressed={mode === "view"}
                onClick={() => {
                  setMode("view");
                  setPlacing(null);
                }}
              >
                <Move3D size={14} />
                转动
              </button>
            </div>
            <div className="gd-view">
              {[
                ["perspective", "立体"],
                ["top", "俯视"],
                ["front", "正面"],
              ].map(([id, label]) => (
                <button
                  key={id}
                  aria-pressed={view === id}
                  disabled={!sceneReady}
                  onClick={() => camera(id as typeof view)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="gd-zoom">
            <button
              aria-label="放大花园"
              disabled={!sceneReady}
              onClick={() => scene.current?.zoom(0.85)}
            >
              <Plus size={16} />
            </button>
            <button
              aria-label="缩小花园"
              disabled={!sceneReady}
              onClick={() => scene.current?.zoom(1.15)}
            >
              <Minus size={16} />
            </button>
          </div>
          {placing && (
            <div className="gd-placement">
              <span>
                已选{" "}
                {gardenMaterials.find((m) => m.id === placing.material)?.name} ·{" "}
                {gardenSizes.find((s) => s.id === placing.size)?.name}
              </span>
              <strong>点选盆内位置，放下一件。</strong>
              <div>
                <button
                  onClick={() => {
                    const next = findGardenSpace(
                      doc,
                      placing.material,
                      placing.size,
                    );
                    if (next) addItem(next);
                    else
                      setNotice("没有足够的空位，试着换小一号或移动其他材料。");
                  }}
                >
                  放在盆中 <Plus size={14} />
                </button>
                <button aria-label="取消放置" onClick={() => setPlacing(null)}>
                  <X size={16} />
                </button>
              </div>
            </div>
          )}
          {item && material && (
            <div className="gd-inspector" aria-label="调整所选材料">
              <span>{material.name}</span>
              <div className="gd-inspector-actions">
                <button
                  aria-label="向左旋转材料"
                  onClick={() =>
                    changeItem({
                      ...item,
                      rotation: item.rotation - Math.PI / 12,
                    })
                  }
                >
                  <RotateCcw size={16} />
                </button>
                <button
                  aria-label="向右旋转材料"
                  onClick={() =>
                    changeItem({
                      ...item,
                      rotation: item.rotation + Math.PI / 12,
                    })
                  }
                >
                  <RotateCw size={16} />
                </button>
                <div className="gd-item-sizes">
                  {gardenSizes.map((s) => (
                    <button
                      key={s.id}
                      aria-label={"将所选材料改为" + s.name}
                      aria-pressed={item.size === s.id}
                      onClick={() => changeItem({ ...item, size: s.id })}
                    >
                      {s.name[0]}
                    </button>
                  ))}
                </div>
                <button aria-label="删除所选材料" onClick={remove}>
                  <Trash2 size={16} />
                </button>
                <button
                  aria-label="关闭材料调整"
                  onClick={() => setSelected(null)}
                >
                  <X size={15} />
                </button>
              </div>
            </div>
          )}
          {!placing && !item && (
            <p className="gd-stage-hint">
              {mode === "view"
                ? "拖动观察花园，双指可缩放。"
                : "从材料架选一件，或点选盆中的材料来调整。"}
            </p>
          )}
          <div className="gd-status" role="status" aria-live="polite">
            {notice}
          </div>
        </section>
      </div>
      <div className="gd-bottom-bar">
        {quote && <span className="gd-quote">{money(quote.total)}</span>}
        <div className="gd-history">
          <button
            aria-label="撤回上一步"
            disabled={!history.past.length}
            onClick={undo}
          >
            <Undo2 size={18} />
            <span>撤回</span>
          </button>
          <button
            aria-label="重做上一步"
            disabled={!history.future.length}
            onClick={redo}
          >
            <Redo2 size={18} />
            <span>重做</span>
          </button>
          <button
            aria-label="查看设计清单"
            aria-expanded={listOpen}
            onClick={() => setListOpen(!listOpen)}
          >
            <Layers size={17} />
            <span>设计清单</span>
            <b>{doc.items.length}</b>
          </button>
        </div>
        <span className="gd-save-state">
          {saved ? (
            <>
              <Check size={12} />
              已保存到此设备
            </>
          ) : (
            ""
          )}
        </span>
        <div className="gd-save-actions">
          <button onClick={save}>
            <Save size={15} />
            保存作品
          </button>
          <button className="gd-primary" onClick={exportDesign}>
            <Download size={15} />
            导出设计
          </button>
        </div>
      </div>
      {listOpen && (
        <section className="gd-manifest" aria-label="设计清单">
          <div>
            <h2>你的自然一隅</h2>
            <label>
              作品名称
              <input
                aria-label="作品名称"
                value={doc.name}
                maxLength={48}
                onChange={(e) => commit({ ...doc, name: e.target.value })}
              />
            </label>
            <p>
              {gardenPots.find((p) => p.id === doc.pot)?.name} ·{" "}
              {gardenSands.find((s) => s.id === doc.sand)?.name}
              {doc.secondSand
                ? " ＋ " +
                  gardenSands.find((s) => s.id === doc.secondSand)?.name
                : ""}
            </p>
            <button
              className="gd-outline"
              disabled={!sceneReady}
              onClick={() => {
                if (scene.current)
                  download(
                    scene.current.exportImage(),
                    "月序-" + doc.name + ".png",
                  );
              }}
            >
              <Download size={15} />
              导出三视图
            </button>
          </div>
          <ol>
            {doc.items.map((i, n) => (
              <li key={i.id}>
                <button
                  onClick={() => {
                    setSelected(i.id);
                    setPlacing(null);
                    setMode("edit");
                  }}
                >
                  {String(n + 1).padStart(2, "0")} ·{" "}
                  {gardenMaterials.find((m) => m.id === i.material)?.name}
                  <span>{gardenSizes.find((s) => s.id === i.size)?.name}</span>
                </button>
                <button
                  aria-label={"移除清单第" + (n + 1) + "件材料"}
                  onClick={() => {
                    commit({
                      ...doc,
                      items: doc.items.filter((x) => x.id !== i.id),
                    });
                    if (selected === i.id) setSelected(null);
                  }}
                >
                  <X size={14} />
                </button>
              </li>
            ))}
          </ol>
        </section>
      )}
      <div className="gd-starters">
        <div>
          <h2>从一份灵感开始</h2>
          <p>保留喜欢的，再添一点自己的心意。</p>
        </div>
        <div className="gd-template-options">
          {gardenTemplates.map((t) => (
            <button key={t.id} onClick={() => setPendingTemplate(t.id)}>
              {t.name}
              <ArrowRight size={14} />
            </button>
          ))}
        </div>
      </div>
      <div className="gd-notes">
        <details>
          <summary>操作指南</summary>
          <p>
            选择材料后，在盆内点一下即可放下一件。点选已放置的材料，可以拖动、旋转、切换尺寸或删除；切换“转动”即可环绕观察。键盘方向键微调位置，Delete
            删除，Ctrl / ⌘ ＋ Z 撤回，Shift ＋ Ctrl / ⌘ ＋ Z 重做。
          </p>
          <p>天然晶石的纹理与形态各有不同，预览呈现款式、配色与摆放关系。</p>
        </details>
        <button onClick={() => file.current?.click()}>
          <Upload size={14} />
          导入已有作品
        </button>
        <input
          ref={file}
          aria-label="导入作品文件"
          type="file"
          accept=".json,application/json"
          hidden
          onChange={(e) => void importDesign(e.target.files?.[0])}
        />
        <Link href="/studio">
          <ArrowLeft size={13} />
          更多搭配灵感
        </Link>
      </div>
      {pendingTemplate && (
        <div className="gd-dialog-backdrop">
          <div
            className="gd-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gd-dialog-title"
          >
            <h2 id="gd-dialog-title">换一份灵感开始？</h2>
            <p>当前摆放将被替换，你仍可通过“撤回”恢复。</p>
            <div>
              <button autoFocus onClick={() => setPendingTemplate(null)}>
                继续当前设计
              </button>
              <button
                className="gd-primary"
                onClick={() => loadTemplate(pendingTemplate)}
              >
                使用这份灵感
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
