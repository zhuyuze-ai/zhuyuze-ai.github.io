---
layout: blog-post
title: "Are Robot-Use Agents Just Teleoperators?"
title_zh: "RUA 的上限只是人类遥操么？"
date: 2026-12-28 10:51:00-0800
description: "No matter how powerful LLMs become, the ceiling for Robot-Use Agents (RUAs) may still be human-level teleoperation."
x_url: https://x.com/YuzeZhu_/status/2137607411808739582
references:
  - authors: 'Haoru Xue, Tairan He, Zi Wang, Qingwei Ben, Wenli Xiao, Zhengyi Luo, Xingye Da, Fernando Castañeda, Guanya Shi, Shankar Sastry, Linxi "Jim" Fan, and Yuke Zhu'
    title: "Opening the Sim-to-Real Door for Humanoid Pixel-to-Action Policy Transfer"
    url: https://arxiv.org/abs/2512.01061
    arxiv: "2512.01061"
    year: 2025
  - authors: "Haoru Xue, Tonghe Zhang, Douglas Chen, Wenli Xiao, Chaoyi Pan, Ziqi Pang, Toru Lin, Sumedh Sontakke, Max Fu, Ken Goldberg, Pieter Abbeel, Rocky Duan, Peter Chen, Max Simchowitz, Shankar Sastry, and Guanya Shi"
    title: "Ora: Real-Time, Long-Context Robot Intelligence"
    url: https://ora-omni.github.io/
    venue: "Project page"
    year: 2026
  - authors: "Junyi Zhang, Wenli Xiao, Zihan Wang, Jiaxin Ge, Chuyao Fu, Haozhe Jiang, Ken Zheng, Shaofeng Yin, Xiuyu Li, Pieter Abbeel, Guanya Shi, Trevor Darrell, Angjoo Kanazawa, and Haiwen Feng"
    title: "Cléo: From Robot-Use To Robot-Dev Agents"
    url: https://cleo.blog/
    arxiv: "2612.07934"
    year: 2026
---

No matter how powerful LLMs become, the ceiling for RUAs may still be human-level teleoperation.

Why might the success of Computer-Use Agents be difficult to replicate with Robot-Use Agents?

Because we already "teleoperate" our computers through various input devices, but we never "teleoperate" our own bodies.

By a Robot-Use Agent (RUA), I mean an agent that uses an off-the-shelf, general-purpose LLM to control a robot through tool calls or direct action generation, without any additional post-training of the LLM on robot manipulation data.

One particularly interesting example is [DoorMan](https://doorman-humanoid.github.io/) [1], by Haoru Xue, Tairan He, Zi Wang, and their collaborators. Using the same whole-body controller, a policy trained through RL and distillation in simulation actually achieved a slightly higher success rate than expert human teleoperators on real-world door-opening tasks (83% vs. 80%). It was faster, too. Teleoperation limited what these human experts could do. Had they opened those doors themselves, I'd expect a success rate of 100%.

Why?

I think that when we have a general-purpose LLM directly output actions to control a robot, it's essentially "teleoperating" the robot. It lacks an intuitive feel for that particular robot's body, its joints, and its dynamics.

Both humans and LLMs may be able to map intentions represented in a high-dimensional latent space to relatively low-dimensional action commands. Think of a human controlling a robot through a keyboard and mouse, a gamepad, or a wearable device. There's always a substantial barrier between the operator and the robot.

You can feed an LLM the position, velocity, and torque of every joint, even the camera extrinsics. But these are still external descriptions of the body. The model hasn't necessarily internalized them into an innate sense of its own body that's tightly coupled with how it generates actions.

A lot of work on RUAs today focuses on reducing latency. But even if we pushed latency down to the point where RUAs could react as quickly as humans, I suspect that, given comparable observations and control interfaces, they might still top out at the level of expert human teleoperators (80% success on the door-opening task).

**After all, even if you reduce the latency of a gamepad to zero, there's still a gamepad between you and the robot.**

What I do agree with is that System 2 in future robots (reasoning, planning, decision-making, etc.) will undoubtedly be built on LLMs. Language is simply too powerful a representation.

What I'm less convinced of is that off-the-shelf LLMs can go all the way down the stack and take over System 1, or that we can solve general-purpose physical manipulation simply by calling a skill library or using code as policy.

When you rely on SAM 3 for perception, GraspGen for grasping, and code for low-level control, the generalization capabilities of the entire system are still largely constrained by how well each of these modules generalizes and the range of physical situations the control logic can handle.

**It's one thing for an LLM to generalize across tasks by writing different policies. It's another for the LLM itself to have a policy that generalizes across tasks.**

Of course, human-level teleoperation is already sufficient for a wide range of tasks. In factories, where both the tasks and environments are relatively constrained, perhaps even 90% of the tasks on a production line could be completed with extremely high success rates. If that's your goal, that's totally fine. This alone creates a lot of value.

But if our goal is to build androids like those in _Detroit: Become Human_, virtually indistinguishable from real humans and capable of generalizing across a wide range of tasks far beyond pick-and-place, I think human-level teleoperation falls far short of what we need.

Personally, I think we need better action representations, and we need models that learn to act natively.

We could take an approach like [Ora](https://ora-omni.github.io/) [2], which unifies reasoning and action in a single autoregressive model through dedicated action representations and training. We could also take inspiration from [Cléo](https://cleo.blog/) [3] and leverage Robot-Dev Agents to autonomously build simulation environments, generate large-scale interaction data, and train policies capable of real-time robot control.

I believe these are all crucial to achieving truly human-level physical intelligence.

Lately, I've seen a lot of people in the community proclaiming that "embodied AI is solved." And honestly, I can imagine waking up one morning in the not-too-distant future, scrolling through my feed, and coming across a paper about a robot that understands the intent behind all kinds of actions and generalizes across a wide range of tasks far beyond pick-and-place.

Perhaps by then, we'll finally have an action-native foundation model.

**But we're not there yet, are we?**

<!-- zh -->

即使 LLM 再强大，RUA 的上限也可能只是 human-level teleoperation。

为什么 Computer-Use Agent 的成功未必能直接复刻到 Robot-Use Agent 上？

因为我们本来就在用各种输入设备「遥操」电脑，但我们从来不「遥操」自己的身体。

先给个定义：这里的 Robot-Use Agent（RUA）指的是直接使用现成的通用 LLM，通过工具调用或动作生成来控制机器人，且未利用任何机器人操作数据对该模型进行额外后训练的智能体。

一个很有意思的例子是 Haoru, Tairan 和 Zi Wang 他们的 [DoorMan](https://doorman-humanoid.github.io/) [1]。在使用相同的 whole-body controller 的情况下，通过仿真 RL 和蒸馏训练出来的 policy，真机开门的成功率甚至略高于人类专家遥操（83% vs. 80%），完成任务的速度也更快。遥操限制了人类专家的发挥，而人类自己开门的成功率自然是 100%。

为什么？

我觉得直接让一个通用 LLM 驱动机器人、输出动作，本质上也是在「遥操」机器人。它缺乏对具体机器人本体、关节以及动力学特性的直觉。

人也好，LLM 也好，或许都能把高维隐空间中的意图映射到相对低维的动作指令上。可以类比人类用键盘鼠标、手柄或者穿戴设备去控制机器人，但始终隔着一层很厚的壁障。

你可以把每个关节的位置、速度、力矩，甚至相机外参都作为输入提供给 LLM。但这些信息依然是对这副身体的外部描述，未必被内化为与动作生成紧密耦合的原生感知。

目前很多 RUA 的工作都在优化 latency。但即使把延迟优化到极致，接近人类的反应时间，在相似的观测和控制接口下，这类 RUA 的上限可能也就是人类专家遥操的水平（80% 的开门成功率）。

**毕竟，即使手柄的延迟降到了零，你和机器人之间依然隔着一个手柄。**

我同意的是，未来机器人的 System 2（推理、规划、决策等）一定会基于 LLM。语言表征空间还是太强大了。

我不太认同的是，现成的通用 LLM 能够一路打穿到 System 1，或者仅仅依靠调用 skill library、code as policy，就能解决通用的物理操作问题。

当你依赖 SAM 3 做感知、GraspGen 做抓取，再通过代码编写底层控制逻辑时，整个系统的泛化能力又很大程度上受限于这些模块各自的泛化能力，以及控制逻辑所能覆盖的物理情形。

**LLM 能够泛化地写出解决不同任务的 policy，和它本身拥有一个能够泛化地解决不同任务的 policy，是两件事情。**

当然，人类遥操水平已经能解决很多任务。甚至在工厂里，对于任务范围和场景都比较受限的产线，或许其中 90% 的任务都能以极高的成功率完成。If that's your goal, that's totally fine. This alone creates a lot of value.

但如果我们的目标是造出真正像《底特律：变人》里那样，与真人无异的仿生人，能够泛化地完成各种 far beyond pick-and-place 的任务，我觉得仅仅停留在遥操水平是远远不够的。

个人觉得，我们需要更好的 action representation，也需要让模型习得原生的动作能力。

可以像 [Ora](https://ora-omni.github.io/) [2] 那样，通过专门的动作表征和训练，将 reasoning 和 action 统一在同一个自回归模型中。也可以受 [Cléo](https://cleo.blog/) [3] 启发，利用 Robot-Dev Agent 自主构建仿真环境、生成大规模交互数据，训练能够实时控制机器人的策略。

我觉得这些对于真正实现 human-level physical intelligence 都至关重要。

所以最近看到社区里很多人在鼓吹「具身智能已经被解决了」，我倒也相信，或许在不久的将来，某天一觉醒来，就能刷到一篇 paper，里面的机器人能够理解各种动作意图，并泛化地完成大量 far beyond pick-and-place 的任务。

或许到那时，我们真的会拥有一个 action-native foundation model。

**但至少还不是现在，不是吗？**
