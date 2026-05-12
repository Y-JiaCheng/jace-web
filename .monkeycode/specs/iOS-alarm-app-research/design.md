# iOS 闹钟应用技术方案

## 调研结论

基于最新调研，iOS 闹钟应用开发面临重大技术转折点：

**iOS 26 引入 AlarmKit 框架**（2025 年 6 月 WWDC 发布）彻底改变了第三方闹钟应用的开发范式。在此之前，第三方应用只能通过本地通知模拟闹钟，存在诸多限制。

---

## 一、技术背景与系统限制

### 1.1 iOS 26 之前（iOS 18 及更早）

| 限制项 | 说明 |
|--------|------|
| 通知机制 | 只能使用 UNUserNotificationCenter 本地通知 |
| 静音模式 | 无法在静音/专注模式下强制响铃 |
| 锁屏显示 | 无法全屏覆盖锁屏界面 |
| 闹钟数量 | 受系统通知数量限制 |
| 后台音频 | 需要配置 Background Modes (Audio)，但系统可能随时终止 |
| 重启/更新 | 应用更新或设备重启后闹钟可能失效 |

### 1.2 iOS 26 AlarmKit 新能力

| 能力 | 说明 |
|------|------|
| 系统级闹钟 | 与原生时钟应用同等权限 |
| 强制响铃 | 静音模式、专注模式下依然响铃 |
| 全屏界面 | 锁屏全屏显示停止/贪睡按钮 |
| 无限闹钟 | 无数量限制 |
| 丰富重复 | 支持复杂重复规则 |
| 多端联动 | 锁屏、灵动岛、Apple Watch 同步 |

---

## 二、核心功能技术方案

### 2.1 闹钟基础功能

**方案 A：iOS 26+ 使用 AlarmKit（推荐）**

```swift
import AlarmKit

// 请求闹钟权限
let granted = try await AlarmCenter.shared.requestAuthorization()

// 创建闹钟
let alarm = Alarm(
    fireDate: dateComponents,
    sound: .custom("myRingtone"),
    label: "工作日闹钟",
    snoozeEnabled: true,
    snoozeDuration: .minutes(10)
)

try await AlarmCenter.shared.add(alarm)
```

**方案 B：iOS 26 之前使用本地通知（兼容方案）**

```swift
import UserNotifications

// 请求权限
UNUserNotificationCenter.current().requestAuthorization(
    options: [.alert, .sound, .badge]
) { granted, error in }

// 创建闹钟通知
let content = UNMutableNotificationContent()
content.title = "闹钟"
content.body = "起床时间到了"
content.sound = UNNotificationSound(named: UNNotificationSoundName("ringtone.mp3"))

let trigger = UNCalendarNotificationTrigger(
    dateMatching: dateComponents,
    repeats: true
)

let request = UNNotificationRequest(
    identifier: "alarm_\(id)",
    content: content,
    trigger: trigger
)

UNUserNotificationCenter.current().add(request)
```

**关键配置**：
- 启用 Background Modes → Audio, AirPlay, and Picture in Picture
- 配置 AVAudioSession 为 `.playback` 类别
- 使用 `interruptionLevel = .timeSensitive` 提升通知优先级

---

### 2.2 铃声渐强功能

**方案 A：系统原生渐强铃声（iOS 17+）**

iOS 系统预置部分铃声自带渐强特性：
- 雷达、反弹、太空飞船、鸟鸣、波浪、阳光
- 这些铃声在设计时已包含音量随时间自然上升的特性（约 15-30 秒）

**方案 B：就寝模式联动（iOS 17+）**

```swift
// 使用健康框架的睡眠闹钟
import HealthKit

// 就寝闹钟默认启用渐强音效
// 支持渐强时长调节：30秒、60秒、90秒（iOS 18.1+）
```

**方案 C：AVAudioPlayer 自定义渐强（第三方铃声/音乐）**

```swift
import AVFoundation

class GradualAlarmPlayer {
    private var audioPlayer: AVAudioPlayer?
    private var fadeTimer: Timer?
    private var currentVolume: Float = 0.0
    private let targetVolume: Float = 1.0
    private let fadeDuration: TimeInterval = 30.0
    private let stepInterval: TimeInterval = 0.5
    
    func playWithFade(url: URL) {
        do {
            // 配置音频会话
            try AVAudioSession.sharedInstance().setCategory(
                .playback,
                mode: .default,
                options: []
            )
            try AVAudioSession.sharedInstance().setActive(true)
            
            // 初始化播放器
            audioPlayer = try AVAudioPlayer(contentsOf: url)
            audioPlayer?.prepareToPlay()
            audioPlayer?.volume = 0.0
            audioPlayer?.numberOfLoops = -1 // 循环播放
            audioPlayer?.play()
            
            // 启动渐强定时器
            startFadeIn()
        } catch {
            print("播放失败: \(error)")
        }
    }
    
    private func startFadeIn() {
        let step = Float(stepInterval / fadeDuration)
        
        fadeTimer = Timer.scheduledTimer(
            withTimeInterval: stepInterval,
            repeats: true
        ) { [weak self] _ in
            guard let self = self else { return }
            
            self.currentVolume += step
            if self.currentVolume >= self.targetVolume {
                self.currentVolume = self.targetVolume
                self.fadeTimer?.invalidate()
            }
            
            self.audioPlayer?.volume = self.currentVolume
        }
    }
    
    func stop() {
        fadeTimer?.invalidate()
        audioPlayer?.stop()
    }
}
```

**方案 D：快捷指令自动化（无需代码）**

通过 Shortcuts 创建自动化流程：
1. 设定触发时间为闹钟前 5 分钟
2. 设置音量 20% → 等待 3 秒 → 设置音量 40% → ...
3. 形成阶梯式音量提升序列

**推荐方案**：
- iOS 26+：使用 AlarmKit 原生渐强支持
- iOS 17-25：优先使用系统渐强铃声 + 就寝模式
- 自定义铃声：使用 AVAudioPlayer 渐强方案

---

### 2.3 节假日闹钟功能

**核心挑战**：中国节假日包含复杂的调休规则（周末可能需要上班）

**方案 A：本地节假日数据库（推荐）**

使用开源项目 [NateScarlet/holiday-cn](https://github.com/NateScarlet/holiday-cn) 的数据：

```swift
struct HolidayData: Codable {
    var year: Int
    var days: [DayInfo]
    
    struct DayInfo: Codable {
        var date: String        // "2026-01-01"
        var isOffDay: Bool      // 是否休息
        var isWorkDay: Bool     // 是否工作日（含调休）
        var type: String        // "holiday", "workday", "weekend"
        var description: String // "元旦", "春节"
    }
}

class HolidayManager {
    static let shared = HolidayManager()
    private var holidayData: [String: DayInfo] = [:]
    
    // 从 GitHub 或本地缓存加载数据
    func loadHolidayData(year: Int) async throws {
        let url = URL(string: "https://cdn.jsdelivr.net/gh/NateScarlet/holiday-cn@master/\(year).json")!
        let (data, _) = try await URLSession.shared.data(from: url)
        let holiday = try JSONDecoder().decode(HolidayData.self, from: data)
        
        for day in holiday.days {
            holidayData[day.date] = day
        }
    }
    
    func shouldAlarmOn(date: Date) -> Bool {
        let formatter = DateFormatter()
        formatter.dateFormat = "yyyy-MM-dd"
        let dateStr = formatter.string(from: date)
        
        guard let dayInfo = holidayData[dateStr] else {
            // 默认：周末不响，工作日响
            let calendar = Calendar.current
            let weekday = calendar.component(.weekday, from: date)
            return weekday >= 2 && weekday <= 6 // 周一到周五
        }
        
        // 调休工作日需要响铃
        if dayInfo.isWorkDay && !dayInfo.isOffDay {
            return true
        }
        
        // 节假日不响铃
        if dayInfo.isOffDay {
            return false
        }
        
        return true
    }
}
```

**方案 B：订阅系统日历**

```swift
import EventKit

class CalendarHolidayChecker {
    private let eventStore = EKEventStore()
    
    func checkHolidayStatus(date: Date) async -> Bool {
        // 检查系统日历中的节假日
        let calendars = eventStore.calendars(for: .event)
        let holidayCalendar = calendars.first { $0.title.contains("节假日") }
        
        guard let holidayCal = holidayCalendar else { return false }
        
        let endDate = Calendar.current.date(
            byAdding: .day, value: 1, to: date
        )!
        
        let predicate = eventStore.predicateForEvents(
            withStart: date,
            end: endDate,
            calendars: [holidayCal]
        )
        
        let events = eventStore.events(matching: predicate)
        return !events.isEmpty
    }
}
```

**方案 C：云端 API 查询**

```swift
class HolidayAPIClient {
    private let baseURL = "https://api.apihubs.cn/holiday/get"
    
    func isHoliday(date: Date) async -> Bool {
        let formatter = DateFormatter()
        formatter.dateFormat = "yyyy-MM-dd"
        let dateStr = formatter.string(from: date)
        
        var components = URLComponents(string: baseURL)!
        components.queryItems = [
            URLQueryItem(name: "date", value: dateStr),
            URLQueryItem(name: "cn", value: "1")
        ]
        
        let (data, _) = try await URLSession.shared.data(from: components.url!)
        let response = try JSONDecoder().decode(HolidayResponse.self, from: data)
        
        return response.data.list.first?.isHoliday ?? false
    }
}
```

**节假日闹钟调度逻辑**：

```swift
class SmartAlarmScheduler {
    private let holidayManager = HolidayManager.shared
    
    func scheduleSmartAlarm(
        hour: Int,
        minute: Int,
        weekdays: [Int],
        skipHolidays: Bool
    ) async {
        // 预计算未来 30 天的闹钟日期
        let calendar = Calendar.current
        let today = calendar.startOfDay(for: Date())
        
        for dayOffset in 0..<30 {
            guard let targetDate = calendar.date(
                byAdding: .day, value: dayOffset, to: today
            ) else { continue }
            
            let components = calendar.dateComponents(
                [.weekday], from: targetDate
            )
            let weekday = components.weekday!
            
            // 检查是否是指定的工作日
            guard weekdays.contains(weekday) else { continue }
            
            // 检查节假日
            if skipHolidays {
                let shouldSkip = !holidayManager.shouldAlarmOn(date: targetDate)
                if shouldSkip { continue }
            }
            
            // 创建该日期的闹钟
            await createAlarmForDate(
                targetDate,
                hour: hour,
                minute: minute
            )
        }
        
        // 设置每日刷新任务，动态调整后续闹钟
        scheduleBackgroundRefresh()
    }
}
```

**数据更新策略**：
- 每年 11 月国务院办公厅发布下一年节假日安排
- 应用启动时检查并拉取最新数据
- 使用 BGAppRefreshTask 定期更新
- 本地缓存 + 云端同步双保险

---

## 三、系统架构设计

```
┌─────────────────────────────────────────────────┐
│                   UI Layer                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────────────┐ │
│  │ Alarm    │ │ Settings │ │ Holiday          │ │
│  │ List     │ │ Panel    │ │ Calendar View    │ │
│  └──────────┘ └──────────┘ └──────────────────┘ │
└─────────────────────────────────────────────────┘
                        │
┌─────────────────────────────────────────────────┐
│                Business Logic                   │
│  ┌──────────────┐ ┌────────────┐ ┌───────────┐ │
│  │ Alarm        │ │ Gradual    │ │ Holiday   │ │
│  │ Manager      │ │ Ringtone   │ │ Manager   │ │
│  │              │ │ Controller │ │           │ │
│  └──────────────┘ └────────────┘ └───────────┘ │
└─────────────────────────────────────────────────┘
                        │
┌─────────────────────────────────────────────────┐
│                System Integration               │
│  ┌──────────────┐ ┌────────────┐ ┌───────────┐ │
│  │ AlarmKit     │ │ AVAudio    │ │ EventKit  │ │
│  │ (iOS 26+)    │ │ Session    │ │ / Local   │ │
│  │              │ │            │ │ DB        │ │
│  └──────────────┘ └────────────┘ └───────────┘ │
│  ┌──────────────┐ ┌────────────┐               │
│  │ UNUser       │ │ Background │               │
│  │ Notification │ │ Tasks      │               │
│  │ Center       │ │            │               │
│  └──────────────┘ └────────────┘               │
└─────────────────────────────────────────────────┘
```

---

## 四、关键技术决策

| 决策项 | 选择 | 理由 |
|--------|------|------|
| 最低支持版本 | iOS 17 | 支持就寝模式渐强、时间敏感通知 |
| 闹钟核心 | AlarmKit (iOS 26+) / UNNotification (兼容) | 新系统用新框架，旧系统降级兼容 |
| 渐强实现 | 系统铃声 > AVAudioPlayer > 快捷指令 | 优先系统原生，保证稳定性 |
| 节假日数据 | NateScarlet/holiday-cn 本地缓存 + 定期更新 | 离线可用，数据准确权威 |
| 后台任务 | BGAppRefreshTask + BGProcessingTask | 系统允许的标准后台刷新 |
| 音频会话 | AVAudioSessionCategoryPlayback | 支持后台持续播放 |

---

## 五、开发里程碑

| 阶段 | 内容 | 周期 |
|------|------|------|
| P0 | 基础闹钟功能（增删改查） | 2 周 |
| P1 | 铃声渐强功能（系统铃声 + AVAudioPlayer） | 1 周 |
| P2 | 节假日数据集成与智能调度 | 2 周 |
| P3 | iOS 26 AlarmKit 适配 | 1 周 |
| P4 | UI 优化与测试 | 2 周 |

---

## 六、风险与应对

| 风险 | 影响 | 应对策略 |
|------|------|----------|
| iOS 26 适配延迟 | 无法使用 AlarmKit | 提供完整的 UNNotification 降级方案 |
| 节假日数据未更新 | 调休判断错误 | 本地硬编码次年数据 + 云端更新 |
| 后台音频被杀 | 闹钟不响 | 使用系统级通知 + 关键警报权限申请 |
| App Store 审核 | 关键警报需审批 | 提前准备审核材料，说明使用场景 |

---

## 七、总结

**核心建议**：

1. **短期**（iOS 26 发布前）：使用 UNUserNotificationCenter + AVAudioPlayer 实现基础功能，通过本地通知触发后在前台播放渐强铃声

2. **中期**（iOS 26 发布后）：全面迁移至 AlarmKit 框架，获得系统级闹钟能力

3. **节假日功能**：采用 NateScarlet/holiday-cn 开源数据，本地缓存 + 定期更新，确保离线可用且数据准确

4. **铃声渐强**：优先使用系统预置渐强铃声，自定义铃声使用 AVAudioPlayer 定时器渐增方案
