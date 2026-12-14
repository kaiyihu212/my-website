"use client";
import { useEffect, useRef, useState } from "react";
import type {
  GardenDocument,
  GardenSize,
  PlacedMaterial,
} from "@/lib/garden-designer";
export type SceneApi = {
  view: (view: "perspective" | "top" | "front") => void;
  zoom: (factor: number) => void;
  exportImage: () => string;
};
export type GardenSceneProps = {
  document: GardenDocument;
  selected: string | null;
  placing: { material: string; size: GardenSize } | null;
  mode: "edit" | "view";
  onSelect: (id: string | null) => void;
  onPlace: (item: PlacedMaterial) => void;
  onMove: (item: PlacedMaterial) => void;
  onNotice: (message: string) => void;
  onReady: (api: SceneApi) => void;
};
export default function GardenScene(props: GardenSceneProps) {
  const host = useRef<HTMLDivElement>(null);
  const latest = useRef(props);
  const engine = useRef<import("./engine").GardenEngine | null>(null);
  const [error, setError] = useState(""),
    [ready, setReady] = useState(false);
  useEffect(() => {
    latest.current = props;
    engine.current?.update(props);
  }, [props]);
  useEffect(() => {
    let active = true;
    let instance: import("./engine").GardenEngine | null = null;
    import("./engine")
      .then(async ({ GardenEngine }) => {
        const { prepareModels } = await import("./models");
        await prepareModels();
        if (!active || !host.current) return;
        try {
          instance = new GardenEngine(host.current, () => latest.current);
          engine.current = instance;
          instance.update(latest.current);
          latest.current.onReady(instance);
          setReady(true);
        } catch {
          setError(
            "此浏览器暂时无法显示三维视图，请开启硬件加速或换一个浏览器。",
          );
        }
      })
      .catch(() => setError("三维视图加载失败，请刷新后再试。"));
    return () => {
      active = false;
      instance?.dispose();
      engine.current = null;
    };
  }, []);
  return (
    <div
      ref={host}
      className="gd-scene"
      data-ready={ready ? "true" : "false"}
      role="region"
      aria-label="三维晶石花园设计台"
    >
      {!ready && !error && (
        <div className="gd-scene-message">正在布置你的设计台…</div>
      )}
      {error && (
        <div className="gd-scene-message" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
