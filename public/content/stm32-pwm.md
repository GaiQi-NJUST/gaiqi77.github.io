# STM32 定时器 PWM 输出详解

> 发表于 2024-08-10 | 标签：STM32、嵌入式、教程

---

PWM（Pulse Width Modulation，脉冲宽度调制）是嵌入式开发中非常常用的技术，广泛应用于电机控制、LED 调光、音频输出等场景。本文将详细讲解 STM32 定时器的 PWM 输出原理和配置方法。

## PWM 基本原理

PWM 信号是一种周期固定的方波信号，通过调节高电平占整个周期的比例（占空比）来控制输出功率。

```
______          ______
|    |          |
|    |__________|      ← 占空比 = T_on / T_period
←--- 周期 ---→
```

关键参数：
- **频率** = 1 / 周期
- **占空比** = 高电平时间 / 周期 × 100%

## STM32 定时器架构

STM32 的通用定时器（TIM2~TIM5）包含以下关键部分：

1. **时基单元**：包含计数器寄存器（CNT）、预分频器（PSC）、自动重装载寄存器（ARR）
2. **捕获/比较通道**：每个定时器有 4 个独立通道（CH1~CH4）
3. **PWM 模式**：模式 1 和模式 2

## 配置步骤

### 1. 开启定时器时钟

```c
// 以 TIM3 为例，挂载在 APB1 总线上
RCC_APB1PeriphClockCmd(RCC_APB1Periph_TIM3, ENABLE);

// 开启 GPIO 时钟（根据输出引脚）
RCC_APB2PeriphClockCmd(RCC_APB2Periph_GPIOA, ENABLE);
```

### 2. 配置 GPIO 为复用推挽输出

```c
GPIO_InitTypeDef GPIO_InitStructure;
GPIO_InitStructure.GPIO_Pin = GPIO_Pin_6;      // TIM3_CH1 对应 PA6
GPIO_InitStructure.GPIO_Mode = GPIO_Mode_AF_PP;  // 复用推挽输出
GPIO_InitStructure.GPIO_Speed = GPIO_Speed_50MHz;
GPIO_Init(GPIOA, &GPIO_InitStructure);
```

### 3. 配置定时器时基

```c
TIM_TimeBaseInitTypeDef TIM_TimeBaseStructure;
TIM_TimeBaseStructure.TIM_Period = 999;                // ARR 自动重装载值
TIM_TimeBaseStructure.TIM_Prescaler = 71;              // PSC 预分频值
TIM_TimeBaseStructure.TIM_ClockDivision = TIM_CKD_DIV1;
TIM_TimeBaseStructure.TIM_CounterMode = TIM_CounterMode_Up;
TIM_TimeBaseInit(TIM3, &TIM_TimeBaseStructure);
```

频率计算公式：
```
PWM 频率 = 定时器时钟 / (PSC + 1) / (ARR + 1)
```

例如：72MHz / (71+1) / (999+1) = 1kHz

### 4. 配置 PWM 模式

```c
TIM_OCInitTypeDef TIM_OCInitStructure;
TIM_OCInitStructure.TIM_OCMode = TIM_OCMode_PWM1;      // PWM 模式1
TIM_OCInitStructure.TIM_OutputState = TIM_OutputState_Enable;
TIM_OCInitStructure.TIM_Pulse = 500;                     // 初始占空比 50%
TIM_OCInitStructure.TIM_OCPolarity = TIM_OCPolarity_High;
TIM_OC1Init(TIM3, &TIM_OCInitStructure);
```

### 5. 使能定时器

```c
TIM_Cmd(TIM3, ENABLE);
```

## 完整示例：呼吸灯

下面是一个使用 PWM 实现 LED 呼吸灯效果的完整代码：

```c
#include "stm32f10x.h"

void PWM_Init(void) {
    // GPIO 配置
    GPIO_InitTypeDef GPIO_InitStructure;
    RCC_APB2PeriphClockCmd(RCC_APB2Periph_GPIOA, ENABLE);
    GPIO_InitStructure.GPIO_Pin = GPIO_Pin_6;
    GPIO_InitStructure.GPIO_Mode = GPIO_Mode_AF_PP;
    GPIO_InitStructure.GPIO_Speed = GPIO_Speed_50MHz;
    GPIO_Init(GPIOA, &GPIO_InitStructure);

    // 定时器配置
    RCC_APB1PeriphClockCmd(RCC_APB1Periph_TIM3, ENABLE);

    TIM_TimeBaseInitTypeDef TIM_TimeBaseStructure;
    TIM_TimeBaseStructure.TIM_Period = 999;
    TIM_TimeBaseStructure.TIM_Prescaler = 71;
    TIM_TimeBaseStructure.TIM_ClockDivision = TIM_CKD_DIV1;
    TIM_TimeBaseStructure.TIM_CounterMode = TIM_CounterMode_Up;
    TIM_TimeBaseInit(TIM3, &TIM_TimeBaseStructure);

    // PWM 配置
    TIM_OCInitTypeDef TIM_OCInitStructure;
    TIM_OCInitStructure.TIM_OCMode = TIM_OCMode_PWM1;
    TIM_OCInitStructure.TIM_OutputState = TIM_OutputState_Enable;
    TIM_OCInitStructure.TIM_Pulse = 0;
    TIM_OCInitStructure.TIM_OCPolarity = TIM_OCPolarity_High;
    TIM_OC1Init(TIM3, &TIM_OCInitStructure);

    TIM_Cmd(TIM3, ENABLE);
}

void delay(uint32_t time) {
    while (time--);
}

int main(void) {
    PWM_Init();
    uint16_t duty = 0;
    int8_t dir = 1;

    while (1) {
        TIM_SetCompare1(TIM3, duty);
        delay(5000);
        duty += dir;
        if (duty >= 999) dir = -1;
        if (duty <= 0) dir = 1;
    }
}
```

## 常见问题

### Q: PWM 输出没有波形？
检查 GPIO 是否配置为复用功能，定时器时钟是否开启。

### Q: 频率不对？
检查预分频器（PSC）和自动重装载值（ARR）的计算是否正确。

### Q: 占空比无法调节？
确认使用的是正确的捕获/比较通道和对应的 CCR 寄存器。

## 总结

STM32 的定时器 PWM 输出是嵌入式开发中的重要技能。掌握定时器的时基配置和通道配置后，可以灵活应用于各种需要 PWM 信号的场景。

---

*下一篇：STM32 定时器输入捕获详解*
