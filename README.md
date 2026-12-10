<div align="center">

<img src="assets/icon-256.png" width="160" alt="Orvix">

# Orvix

**iOS / Mac Catalyst / macOS 热修复平台，覆盖 C、Objective-C、Swift、SwiftUI 与 App Extension**

线上问题不等发版：只把改过的函数编成字节码，签名下发，由端上的寄存器级 VM 解释执行。

**下载：[Orvix Studio 0.1.2（Apple silicon）](https://github.com/wangwanjie/Orvix/releases/download/v0.1.2/OrvixStudio-0.1.2.dmg)**

[主页](https://orvix.vanjay.cn) · [控制台](https://dashboard.orvix.vanjay.cn) · [所有版本](https://github.com/wangwanjie/Orvix/releases) · [反馈问题](https://github.com/wangwanjie/Orvix/issues)

</div>

本仓库存放 Orvix 的官网与发布产物，源码不在这里。

## 工作方式

1. **归档线上版本**：发版构建加上 `LD_GENERATE_MAP_FILE=YES`，保存 xcodebuild 的完整输出与构建目录，导入 Orvix Studio。
2. **在 Xcode 里改代码**：Studio 按发版提交列出改动，用当时的编译参数只重编改过的文件，与线上目标文件逐函数比较。
3. **生成修复包**：`orvixc` 把变化的函数从 arm64 逐条转译成字节码，不支持的写法在这一步构建失败。
4. **评审、签名、灰度**：上传到后台，评审与测试通过后用 Ed25519 签名，按版本、UUID、设备与比例灰度下发，指标异常时自动暂停。

运行期不加载机器码、不使用 JIT、不修改可执行页：下发的只有字节码与常量，所有机器码都来自安装包里已签名的 `__TEXT`。

## Orvix Studio

- macOS 14 及以上，Apple silicon，已经过 Apple 公证。
- 需要与发版时同一版本的 Xcode。
- 每个版本的 dmg 旁附有 `.sha256` 校验文件。

## 接入 SDK

端上 SDK 以预编译 xcframework 提供，支持 CocoaPods 与 Swift Package Manager。需要接入时请[提 Issue](https://github.com/wangwanjie/Orvix/issues) 联系。
