# B-log

基于 Hexo + Fluid 搭建的个人博客，推送到 `main` 后由 GitHub Actions 自动构建上线。

## 日常 3 条命令（在 VS Code 按 ``Ctrl+` `` 打开终端运行）

| 想做什么 | 命令 / 快捷键 |
| --- | --- |
| **新建文章** | `npm run new -- "文章标题"`（生成在 `source/_posts/`） |
| **本地预览** | `npm run preview` 或直接按 `Ctrl+Shift+B` → 打开 http://localhost:4000/ |
| **一键上线** | `npm run deploy`（或 `npm run deploy -- "提交说明"`） |

> - 改文章（`.md`）：保存后直接刷新浏览器即可；草稿放 `source/_drafts/` 不会发布。
> - 改配置（`.yml`）：保存后需停掉预览再重新启动。
> - 插图片：放进 `source/img/`，文章里写 `![说明](/img/文件名.png)`。

## 改外观与内容去哪找（按 `Ctrl+F` 搜关键词）

| 想改什么 | 文件 | 搜关键词 |
| --- | --- | --- |
| 站名 / 副标题 / 作者 | `_config.yml` | `title:`、`subtitle:`、`author:` |
| 首页大标语 | `_config.fluid.yml` | `slogan:` |
| 头图高度 / 暗度 | `_config.fluid.yml` | `banner_img_height:`、`banner_mask_alpha:` |
| 配色 / 暗色模式 / 字号 | `_config.fluid.yml` | `dark_mode:`、`body_bg_color:`、`font_size:` |
| 关于页头像与简介 | `_config.fluid.yml` | `about:`（头像直接覆盖 `source/img/avatar.png`） |
| 关于页正文 | `source/about/index.md` | — |

> 注意：不要手动修改 `_config.yml` 里的 `url:` 和 `root:`，线上构建脚本会自动填写。

## 常用网址

- 正式博客：https://erchafenan929.github.io/b-log/
- 关于页：https://erchafenan929.github.io/b-log/about/
- GitHub 仓库：https://github.com/erchafenan929/b-log
- 构建状态：https://github.com/erchafenan929/b-log/actions
