/* =====================================================================
 * content.js  —— 站点内容与初始数据（纯数据，方便维护与拓展）
 * ---------------------------------------------------------------------
 * 这里的 SEED_CONTENT 就是「对外发布」的默认内容，访客看到的就是它。
 * 扩展内容两种方式：
 *   1) 管理员登录后，在页面「内容管理」里编辑 → 导出 JSON → 同步到本文件；
 *   2) 开发者直接往下面的数组里加内容块。
 * 两种方式最终都会被 app.js 渲染成页面模块。
 * ===================================================================== */

// 站点级配置（标题、主视频等）
window.SITE_CONFIG = {
  navTitle: "射击演示",
  heroEyebrow: "ACTION DEMO",
  heroTitle: "射击演示实录",
  heroSubtitle: "一段展示核心动作与流程的实战演示",
  videoSrc: "assets/shooting-demo.mp4",
  downloadName: "射击demo.mp4",

  // 更多演示：新增视频只要往这个数组里加一条，页面会自动多出一个演示区块
  extraVideos: [
    {
      id: "boss",
      eyebrow: "DEMO 02 · BOSS 战",
      title: "Boss 战演示",
      desc: "第三人称视角下的 Boss 对战演示，展示锁定、走位、闪避与近战连击的战斗节奏。",
      src: "assets/boss-demo.mp4",
      poster: "assets/poster-boss.jpg",
      downloadName: "boss战.mp4",
      meta: ["⚔️ Boss 战", "⏱ 1 分 01 秒", "🎞 MP4 视频"],
    },
    {
      id: "robot",
      eyebrow: "DEMO 03 · 平台跳跃",
      title: "平台跳跃机器人演示",
      desc: "StackOBot 在浮空岛场景中的移动与跳跃展示，用于验证角色操控、镜头跟随与关卡节奏。",
      src: "assets/robot-demo.mp4",
      poster: "assets/poster-robot.jpg",
      downloadName: "平台跳跃机器人视频演示.mp4",
      meta: ["🤖 StackOBot", "⏱ 1 分 37 秒", "🎞 MP4 视频"],
    },
    {
      id: "twin",
      eyebrow: "DEMO 04 · 数字孪生",
      title: "智慧园区数字孪生演示",
      desc: "以 3D 场景还原园区建筑与设施，叠加人员、能耗、安防等运行数据，展示数字孪生在园区管理中的可视化能力。",
      src: "assets/twin-demo.mp4",
      poster: "assets/poster-twin.jpg",
      downloadName: "智慧园区数字孪生演示.mp4",
      meta: ["🏙 智慧园区", "⏱ 4 分 09 秒", "🎞 MP4 视频"],
    },
  ],
};

// 初始内容块（首次打开时加载；管理员在本地编辑后会以本地存储为准）
window.SEED_CONTENT = [
  {
    id: "seed-text-1",
    type: "text",
    title: "演示说明",
    body:
      "本页面收录一段射击主题的演示视频，用于记录基本功与操作流程。\n" +
      "**演示重点**\n" +
      "- 站位与持械姿态的稳定性\n" +
      "- 瞄准、呼吸控制与击发节奏\n" +
      "- 动作衔接与安全收尾\n" +
      "建议全屏观看，以便看清每一处动作细节。下方会持续补充相关图文与流程记录。",
    align: "left",
  },
  {
    id: "seed-timeline-1",
    type: "timeline",
    title: "演示流程",
    items: [
      { date: "00:00", title: "准备", desc: "站位调整与持械姿势" },
      { date: "00:08", title: "瞄准", desc: "呼吸控制与准星对齐" },
      { date: "00:20", title: "击发", desc: "稳定扣动，保持姿态" },
      { date: "00:35", title: "收尾", desc: "验靶与安全收械" },
    ],
  },
  {
    id: "seed-links-1",
    type: "links",
    title: "相关资源",
    items: [
      {
        label: "查看原始视频文件",
        url: "assets/shooting-demo.mp4",
        desc: "本地 MP4 源文件，可直接下载",
      },
    ],
  },
];
