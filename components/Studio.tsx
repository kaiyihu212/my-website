"use client";
import Link from "next/link";
import { useEffect, useState, useId } from "react";
import {
  templates,
  containers,
  crystals,
  decorations,
  initialStudio,
  studioProblem,
  parseStudio,
  studioSummary,
  type StudioConfig,
} from "@/lib/studio";
export function GardenPreview({ config }: { config: StudioConfig }) {
  const gradientId = useId();
  const container = containers.find((c) => c.id === config.container)!;
  const colors = [config.main, ...config.auxiliary].map(
    (id) => crystals.find((c) => c.id === id)!.color,
  );
  return (
    <div className="garden-preview">
      <svg
        viewBox="0 0 500 420"
        role="img"
        aria-label={`组合预览：${studioSummary(config)}`}
      >
        <defs>
          <linearGradient id={gradientId} x2="0" y2="1">
            <stop stopColor={container.color} />
            <stop offset="1" stopColor="#817766" />
          </linearGradient>
        </defs>
        <ellipse cx="250" cy="355" rx="165" ry="17" fill="#443e3015" />
        <path
          d="M82 270 Q90 360 250 363 Q410 360 418 270Z"
          fill={`url(#${gradientId})`}
        />
        <ellipse
          cx="250"
          cy="270"
          rx="168"
          ry="40"
          fill={container.color}
          stroke="#7f7969"
          strokeWidth="1"
        />
        <ellipse cx="250" cy="267" rx="151" ry="30" fill="#d9cfb9" />
        {colors.map((color, i) => (
          <g
            key={i}
            transform={`translate(${165 + i * 75},${i === 0 ? 70 : 140})`}
          >
            <path
              d="M0 175 V30 L24 0 L50 30 V175Z"
              fill={color}
              stroke="#6e746b"
              strokeWidth="1"
            />
            <path d="M24 0 V175 L50 160 V30Z" fill="#ffffff30" />
            <path d="M0 30 L24 42 L50 30" fill="none" stroke="#ffffff60" />
          </g>
        ))}
        {config.decoration === "air" && (
          <g stroke="#7b8e62" strokeWidth="4" fill="none">
            {[0, 1, 2, 3, 4].map((i) => (
              <path
                key={i}
                d={`M325 267 Q${280 + i * 28} ${100 + i * 12} ${260 + i * 32} 190`}
              />
            ))}
          </g>
        )}
        {config.decoration === "flowers" && (
          <g stroke="#bca282" fill="#e3cfba">
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <path d={`M330 270 L${320 + i * 22} ${150 + i * 14}`} />
                <circle cx={320 + i * 22} cy={150 + i * 14} r="8" />
              </g>
            ))}
          </g>
        )}
        {config.decoration === "gravel" &&
          [0, 1, 2, 3, 4].map((i) => (
            <ellipse
              key={i}
              cx={150 + i * 40}
              cy={279 + (i % 2) * 7}
              rx="12"
              ry="6"
              fill="#b3a28b"
            />
          ))}
      </svg>
      <span>组合预览 · 搭配效果示意</span>
    </div>
  );
}
export default function Studio({
  onAdd,
}: {
  onAdd: (config: StudioConfig) => void;
}) {
  const [config, setConfig] = useState<StudioConfig>(initialStudio),
    [step, setStep] = useState(0),
    [ready, setReady] = useState(false),
    [notice, setNotice] = useState("");
  useEffect(() => {
    try {
      const raw = localStorage.getItem("lunamoon-studio");
      if (raw) {
        const parsed = parseStudio(JSON.parse(raw));
        if (parsed) setConfig(parsed);
        else setNotice("旧配置无法读取，已为你恢复默认组合。");
      }
    } catch {
      setNotice("无法读取本地配置，仍可继续设计。");
    }
    setReady(true);
  }, []);
  const problem = studioProblem(config);
  const steps = [
    "基础模板",
    "选择容器",
    "主晶石",
    "辅助晶石",
    "自然装饰",
    "预览确认",
  ];
  function change(next: StudioConfig) {
    const error = studioProblem(next);
    if (error) {
      setNotice(error);
      return;
    }
    setConfig(next);
    setNotice("");
  }
  return (
    <div className="section studio-page">
      <div className="page-heading">
        <p className="eyebrow">月序 · DIY Studio</p>
        <h1>定制你的晶石花园</h1>
        <Link className="button secondary" href="/studio/styles">查看 DIY 设计台的两种风格 ↗</Link>
        <p>从一个小小的容器，开始自己的自然构想。</p>
      </div>
      <div className="studio-modes">
        <Link href="/shop?category=garden">浏览品牌设计款 ↗</Link>
        <span>正在自由搭配</span>
      </div>
      <div className="studio-layout">
        <div className="studio-visual">
          <GardenPreview config={config} />
          <p>
            从容器、晶石与装饰中，搭配属于自己的小小花园。预览呈现所选配色与组合，仅供搭配参考。
          </p>
        </div>
        <div className="studio-controls">
          <ol className="studio-steps">
            {steps.map((s, i) => (
              <li key={s}>
                <button
                  onClick={() => setStep(i)}
                  aria-current={step === i ? "step" : undefined}
                >
                  {String(i + 1).padStart(2, "0")} {s}
                </button>
              </li>
            ))}
          </ol>
          <h2>{steps[step]}</h2>
          <fieldset disabled={!ready}>
            <legend className="sr-only">{steps[step]}</legend>
            <div className="studio-options">
              {step === 0 &&
                templates.map((t) => (
                  <button
                    key={t.id}
                    aria-pressed={config.template === t.id}
                    onClick={() =>
                      change({
                        version: 1,
                        template: t.id,
                        container: t.container,
                        main: t.main,
                        auxiliary: [...t.auxiliary],
                        decoration: t.decoration,
                      })
                    }
                  >
                    {t.name}
                  </button>
                ))}
              {step === 1 &&
                containers.map((c) => (
                  <button
                    key={c.id}
                    aria-pressed={config.container === c.id}
                    onClick={() => change({ ...config, container: c.id })}
                  >
                    <i style={{ background: c.color }} />
                    {c.name}
                    <small>搭配容量 {c.capacity} 单位</small>
                  </button>
                ))}
              {step === 2 &&
                crystals.map((c) => (
                  <button
                    key={c.id}
                    aria-pressed={config.main === c.id}
                    onClick={() =>
                      change({
                        ...config,
                        main: c.id,
                        auxiliary: config.auxiliary.filter((x) => x !== c.id),
                      })
                    }
                  >
                    <i style={{ background: c.color }} />
                    {c.name}
                  </button>
                ))}
              {step === 3 && (
                <>
                  <p>
                    最多两种辅助晶石。主晶石占两单位，每种辅助与装饰各占一单位。
                  </p>
                  {crystals
                    .filter((c) => c.id !== config.main)
                    .map((c) => (
                      <button
                        key={c.id}
                        aria-pressed={config.auxiliary.includes(c.id)}
                        onClick={() =>
                          change({
                            ...config,
                            auxiliary: config.auxiliary.includes(c.id)
                              ? config.auxiliary.filter((x) => x !== c.id)
                              : [...config.auxiliary, c.id],
                          })
                        }
                      >
                        <i style={{ background: c.color }} />
                        {c.name}
                      </button>
                    ))}
                </>
              )}
              {step === 4 &&
                decorations.map((d) => (
                  <button
                    key={d.id}
                    aria-pressed={config.decoration === d.id}
                    onClick={() => change({ ...config, decoration: d.id })}
                  >
                    {d.name}
                  </button>
                ))}
              {step === 5 && (
                <div className="studio-confirm">
                  <h3>你的组合清单</h3>
                  <p>{studioSummary(config)}</p>
                  <p>
                    主晶石 × 1 组 · 辅助晶石 × {config.auxiliary.length} 组 ·
                    装饰 × {config.decoration === "none" ? 0 : 1}
                  </p>
                  <p>此组合用于预览与保存，不计入商品金额，暂不支持结算。</p>
                  <button
                    className="button"
                    onClick={() => {
                      if (!problem) {
                        onAdd(config);
                        setNotice(
                          "完整配置已加入购物袋，可继续修改或另存新组合。",
                        );
                      }
                    }}
                  >
                    将组合加入购物袋
                  </button>
                </div>
              )}
            </div>
            <p className="studio-notice" role="status">
              {notice || problem}
            </p>
            <div className="studio-actions">
              <button disabled={step === 0} onClick={() => setStep(step - 1)}>
                上一步
              </button>
              {step < 5 && (
                <button className="button" onClick={() => setStep(step + 1)}>
                  下一步 →
                </button>
              )}
            </div>
            <div className="studio-save">
              <button
                onClick={() => {
                  try {
                    localStorage.setItem(
                      "lunamoon-studio",
                      JSON.stringify(config),
                    );
                    setNotice("配置已保存在此浏览器。");
                  } catch {
                    setNotice("浏览器未允许本地保存，请暂时保留此页面。");
                  }
                }}
              >
                保存本地配置
              </button>
              <button
                onClick={() => {
                  setConfig(initialStudio);
                  setStep(0);
                  setNotice("已重新开始；原购物袋中的组合保持不变。");
                  try {
                    localStorage.removeItem("lunamoon-studio");
                  } catch {}
                }}
              >
                重新开始
              </button>
            </div>
          </fieldset>
          <p className="small muted">
            自由搭配并保存喜欢的组合，当前不创建定制订单。空气凤梨需独立养护并晾干后陈列；不在晶石容器中浇水。
          </p>
        </div>
      </div>
    </div>
  );
}
