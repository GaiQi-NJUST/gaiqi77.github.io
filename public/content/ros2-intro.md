# ROS2 入门指南：从安装到第一个节点

> 发表于 2024-08-05 | 标签：ROS2、机器人、教程

---

ROS2（Robot Operating System 2）是新一代的机器人操作系统框架，在机器人开发领域得到了广泛应用。本文将带你从零开始，搭建 ROS2 开发环境并创建你的第一个节点。

## 环境准备

### 安装 ROS2

以 Ubuntu 22.04 安装 ROS2 Humble 为例：

```bash
# 设置 locale
sudo apt update && sudo apt install locales
sudo locale-gen en_US en_US.UTF-8
sudo update-locale LC_ALL=en_US.UTF-8 LANG=en_US.UTF-8

# 添加 ROS2 源
sudo apt install software-properties-common
sudo add-apt-repository universe

# 添加 ROS2 GPG key
sudo apt update && sudo apt install curl -y
sudo curl -sSL https://raw.githubusercontent.com/ros/rosdistro/master/ros.key -o /usr/share/keyrings/ros-archive-keyring.gpg

# 添加仓库到 sources.list
echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/ros-archive-keyring.gpg] http://packages.ros.org/ros2/ubuntu $(. /etc/os-release && echo $UBUNTU_CODENAME) main" | sudo tee /etc/apt/sources.list.d/ros2.list > /dev/null

# 安装 ROS2
sudo apt update
sudo apt install ros-humble-desktop
```

### 设置环境变量

```bash
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
source ~/.bashrc
```

## 创建第一个 ROS2 节点

### 1. 创建工作空间

```bash
mkdir -p ~/ros2_ws/src
cd ~/ros2_ws
colcon build
```

### 2. 创建功能包

```bash
cd ~/ros2_ws/src
ros2 pkg create my_first_pkg --build-type ament_python --dependencies rclpy
```

### 3. 编写发布者节点

创建 `my_first_pkg/my_first_pkg/publisher.py`：

```python
import rclpy
from rclpy.node import Node
from std_msgs.msg import String

class MinimalPublisher(Node):
    def __init__(self):
        super().__init__('minimal_publisher')
        self.publisher_ = self.create_publisher(String, 'topic', 10)
        timer_period = 0.5  # 秒
        self.timer = self.create_timer(timer_period, self.timer_callback)
        self.i = 0

    def timer_callback(self):
        msg = String()
        msg.data = f'Hell ROS2! Count: {self.i}'
        self.publisher_.publish(msg)
        self.get_logger().info(f'发布: {msg.data}')
        self.i += 1

def main(args=None):
    rclpy.init(args=args)
    minimal_publisher = MinimalPublisher()
    rclpy.spin(minimal_publisher)
    minimal_publisher.destroy_node()
    rclpy.shutdown()

if __name__ == '__main__':
    main()
```

### 4. 配置入口点

编辑 `setup.py`，添加：

```python
entry_points={
    'console_scripts': [
        'publisher = my_first_pkg.publisher:main',
    ],
},
```

### 5. 编译并运行

```bash
cd ~/ros2_ws
colcon build
source install/setup.bash
ros2 run my_first_pkg publisher
```

## 发布-订阅通信模型

ROS2 中最核心的通信模式就是发布-订阅（Pub-Sub）模型：

- **发布者（Publisher）**：向某个话题（Topic）发送消息
- **订阅者（Subscriber）**：从某个话题接收消息
- **话题（Topic）**：节点间通信的通道

这种解耦的通信方式使得 ROS2 系统具有很好的模块化和可扩展性。

## 总结

本文介绍了 ROS2 的安装方法和第一个节点的创建过程。后续文章会深入讲解 ROS2 的更多特性，包括服务通信、动作通信、参数管理等。

---

*下一篇：ROS2 话题通信详解*
