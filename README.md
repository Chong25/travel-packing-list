# Travel Packing List (出行打包清单)

A lightweight travel packing checklist web app. It runs entirely in the browser: open the page, tick items as you pack, and the checked state stays on this device.

This project was built with AI-assisted development.

## Features

- Five packing categories, 20 items in total:
  - **Documents and money** (证件与钱): passport or ID, visa or arrival-card reminder, tickets, some cash and a bank card
  - **Charging and electronics** (充电和电子): phone and charger, power bank, travel adapter, earphones
  - **Toiletries and daily items** (洗漱和日用): toothbrush and toothpaste, skincare and sunscreen, towel, contacts or glasses
  - **Clothes** (衣服): changes of clothes for the trip length, a windproof or waterproof outer layer, comfortable walking shoes, sleepwear
  - **Medicine and extras** (药品和其他): everyday medicine and bandages, personal regular medication, umbrella, a few snacks and water
- Check or uncheck items; checked items are struck through
- Progress text (`已勾选 X / Y`) and a progress bar
- **Check all** (全部勾选) and **Reset** (清空重来)
- Checked state is saved in the browser's `localStorage` (key: `chuxing-packing-v1`) and is not uploaded anywhere
- A short note reminds you to add seasonal clothing and medicine based on the destination
- Layout is sized for a phone screen

## How to run

Open `index.html` in a browser. No build step or internet connection is required after the files are on your device.

You can also serve the folder with any static file server, for example:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Files

- `index.html` — page structure
- `app.js` — checklist data, rendering, and local storage
- `styles.css` — layout and styles
- `icon.png` — checklist icon image (512×512)
- `LICENSE` — MIT License
- `.gitignore` — common editor and OS junk files

## License

MIT License. Copyright (c) 2026 Chong25.

---

# 出行打包清单

一个轻量的出行打包清单网页。全程在浏览器里使用：打开页面，打包时勾选物品，勾选状态只保存在这台设备上。

本项目在开发过程中使用了 AI 辅助。

## 功能

- 五个分类，共 20 项：
  - **证件与钱**：护照或身份证、签证页或入境卡提醒、机票或车票、少量现金和银行卡
  - **充电和电子**：手机和充电器、充电宝、转换插头、耳机
  - **洗漱和日用**：牙刷牙膏、护肤品和防晒、毛巾或压缩毛巾、隐形眼镜或眼镜
  - **衣服**：按天数准备换洗衣物、一件防风或防水外衣、舒服的走路鞋、睡衣
  - **药品和其他**：常用药和创可贴、个人常备药、雨伞、少量零食和水
- 可勾选或取消；已勾选项会显示删除线
- 进度文字（`已勾选 X / Y`）和进度条
- **全部勾选**、**清空重来**
- 勾选状态保存在浏览器的 `localStorage`（键名：`chuxing-packing-v1`），不会联网上传
- 页面底部提示：时令衣物和药品请按目的地再补
- 布局按手机屏幕宽度设计

## 如何运行

用浏览器直接打开 `index.html` 即可，无需构建，文件在本地后也不依赖网络。

也可以用任意静态服务器打开这个目录，例如：

```bash
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 文件说明

- `index.html` — 页面结构
- `app.js` — 清单数据、渲染和本地存储
- `styles.css` — 样式
- `icon.png` — 清单图标（512×512）
- `LICENSE` — MIT 许可证
- `.gitignore` — 常见编辑器和系统杂项目录

## 许可证

MIT License。Copyright (c) 2026 Chong25.
