import { useMemo, useState } from "react";

const FOODS = [
  { name: "牛肉面", tag: "面" },
  { name: "咖喱饭", tag: "饭" },
  { name: "鸡胸沙拉", tag: "轻食" },
  { name: "麻辣烫", tag: "重口" },
  { name: "饺子", tag: "家常" },
  { name: "炒饭", tag: "快手" },
];

export default function Home() {
  const [current, setCurrent] = useState<(typeof FOODS)[number] | null>(null);

  const styles = useMemo(
    () => ({
      page: {
        minHeight: "100vh",
        padding: "20px 14px 28px",
        background: "#fafafa",
        color: "#111827",
        fontFamily:
          "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial",
      } as const,

      topbar: {
        position: "sticky",
        top: 0,
        zIndex: 10,
        background: "rgba(250,250,250,0.9)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(17,24,39,0.06)",
        margin: "-20px -14px 12px",
        padding: "12px 14px",
      } as const,

      container: { maxWidth: 980, margin: "0 auto" } as const,

      brandRow: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
      } as const,

      brand: { display: "flex", alignItems: "center", gap: 10 } as const,

      logo: {
        width: 36,
        height: 36,
        borderRadius: 12,
        background: "linear-gradient(135deg, #ff2a5b 0%, #ff6b6b 60%, #ffd1d1 100%)",
        boxShadow: "0 10px 24px rgba(255,42,91,0.18)",
      } as const,

      titleWrap: { display: "grid", gap: 2 } as const,
      title: { margin: 0, fontSize: 18, fontWeight: 850, letterSpacing: -0.2 } as const,
      subtitle: { margin: 0, fontSize: 12, color: "rgba(17,24,39,0.55)" } as const,

      pills: { display: "flex", gap: 8, flexWrap: "wrap" } as const,
      pill: {
        fontSize: 12,
        padding: "6px 10px",
        borderRadius: 999,
        background: "#ffffff",
        border: "1px solid rgba(17,24,39,0.08)",
        color: "rgba(17,24,39,0.70)",
      } as const,

      layout: {
        display: "grid",
        gridTemplateColumns: "1fr",
        gap: 12,
      } as const,

      // 在大屏上变成“两列卡片”，更像轻社区的 feed + side
      layoutWide: {
        gridTemplateColumns: "1.15fr 0.85fr",
        alignItems: "start",
      } as const,

      card: {
        background: "#ffffff",
        borderRadius: 18,
        border: "1px solid rgba(17,24,39,0.08)",
        boxShadow: "0 12px 30px rgba(17,24,39,0.06)",
        overflow: "hidden",
      } as const,

      cardInner: { padding: 14 } as const,

      heroTop: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        marginBottom: 10,
      } as const,

      badge: {
        fontSize: 12,
        padding: "6px 10px",
        borderRadius: 999,
        background: "rgba(255,42,91,0.10)",
        color: "#ff2a5b",
        border: "1px solid rgba(255,42,91,0.18)",
        fontWeight: 700,
      } as const,

      big: {
        fontSize: 30,
        fontWeight: 900,
        letterSpacing: -0.8,
        margin: "6px 0 2px",
      } as const,

      hint: { margin: 0, fontSize: 13, color: "rgba(17,24,39,0.55)" } as const,

      metaRow: { display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 } as const,
      meta: {
        fontSize: 12,
        padding: "6px 10px",
        borderRadius: 999,
        background: "rgba(17,24,39,0.04)",
        border: "1px solid rgba(17,24,39,0.06)",
        color: "rgba(17,24,39,0.65)",
      } as const,

      actions: {
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
        marginTop: 12,
      } as const,

      btnPrimary: {
        border: 0,
        borderRadius: 14,
        padding: "11px 14px",
        background: "#ff2a5b",
        color: "#ffffff",
        fontWeight: 850,
        cursor: "pointer",
        boxShadow: "0 10px 22px rgba(255,42,91,0.18)",
      } as const,

      btnSoft: {
        borderRadius: 14,
        padding: "11px 14px",
        background: "rgba(255,42,91,0.10)",
        border: "1px solid rgba(255,42,91,0.16)",
        color: "#ff2a5b",
        fontWeight: 800,
        cursor: "pointer",
      } as const,

      btnGhost: {
        borderRadius: 14,
        padding: "11px 14px",
        background: "#ffffff",
        border: "1px solid rgba(17,24,39,0.10)",
        color: "rgba(17,24,39,0.75)",
        fontWeight: 800,
        cursor: "pointer",
      } as const,

      list: { display: "grid", gap: 10 } as const,
      row: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "10px 12px",
        borderRadius: 14,
        background: "rgba(17,24,39,0.03)",
        border: "1px solid rgba(17,24,39,0.06)",
      } as const,
      tag: {
        fontSize: 12,
        padding: "5px 10px",
        borderRadius: 999,
        background: "#ffffff",
        border: "1px solid rgba(17,24,39,0.10)",
        color: "rgba(17,24,39,0.70)",
      } as const,

      footer: {
        marginTop: 10,
        fontSize: 12,
        color: "rgba(17,24,39,0.50)",
      } as const,
    }),
    []
  );

  function pick() {
    const i = Math.floor(Math.random() * FOODS.length);
    setCurrent(FOODS[i]);
  }

  function pickAgainNoRepeat() {
    if (FOODS.length <= 1) return pick();
    let next = current;
    while (next?.name === current?.name) {
      next = FOODS[Math.floor(Math.random() * FOODS.length)];
    }
    setCurrent(next);
  }

  // 小红书那种“轻”：卡片白、边框淡、主色一点点、阴影很软
  const isWide = typeof window !== "undefined" && window.innerWidth >= 900;

  return (
    <div style={styles.page}>
      <div style={styles.topbar}>
        <div style={styles.container}>
          <div style={styles.brandRow}>
            <div style={styles.brand}>
              <div style={styles.logo} />
              <div style={styles.titleWrap}>
                <h1 style={styles.title}>明天吃什么</h1>
                <p style={styles.subtitle}>轻一点的“社区感”UI：白底、软阴影、少量红色点缀</p>
              </div>
            </div>

            <div style={styles.pills}>
              <span style={styles.pill}>**轻量**</span>
              <span style={styles.pill}>**干净**</span>
              <span style={styles.pill}>**一键抽**</span>
            </div>
          </div>
        </div>
      </div>

      <div style={styles.container}>
        <div style={{ ...styles.layout, ...(isWide ? styles.layoutWide : null) }}>
          <section style={styles.card}>
            <div style={styles.cardInner}>
              <div style={styles.heroTop}>
                <span style={styles.badge}>**今日推荐**</span>
                <span style={styles.hint}>轻松决定，不纠结</span>
              </div>

              <div style={styles.big}>{current ? current.name : "先抽一个吧"}</div>
              <p style={styles.hint}>
                {current ? "看到不喜欢就再抽一次。" : "点下面按钮，给你一个建议。"}
              </p>

              <div style={styles.metaRow}>
                <span style={styles.meta}>**策略**：随机</span>
                <span style={styles.meta}>**候选**：{FOODS.length} 个</span>
                <span style={styles.meta}>
                  **标签**：{current ? current.tag : "—"}
                </span>
              </div>

              <div style={styles.actions}>
                <button style={styles.btnPrimary} onClick={pick}>
                  抽一个
                </button>
                <button style={styles.btnSoft} onClick={pickAgainNoRepeat} disabled={!current}>
                  再抽一次（不重复）
                </button>
                <button style={styles.btnGhost} onClick={() => setCurrent(null)}>
                  清空
                </button>
              </div>

              <div style={styles.footer}>
                下一步我们可以加：**喜欢/不喜欢**、**历史记录**、**你的菜单库**。
              </div>
            </div>
          </section>

          <section style={styles.card}>
            <div style={styles.cardInner}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontWeight: 900, letterSpacing: -0.2 }}>候选菜单</div>
                <div style={styles.hint}>轻度列表</div>
              </div>

              <div style={{ height: 10 }} />

              <div style={styles.list}>
                {FOODS.map((f) => (
                  <div key={f.name} style={styles.row}>
                    <div style={{ fontWeight: 800 }}>{f.name}</div>
                    <span style={styles.tag}>{f.tag}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
