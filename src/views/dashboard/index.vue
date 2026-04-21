<template>
  <div class="dashboard-container">
    <div class="welcome-section">
      <h2 class="welcome-title">欢迎回来，{{ name }}！</h2>
      <p class="welcome-desc">今天是个好日子，开始您的工作吧。</p>
    </div>

    <div class="stats-section">
      <el-row :gutter="20">
        <el-col :xs="12" :sm="6">
          <div class="stat-card">
            <div class="stat-icon icon-users">
              <i class="el-icon-user-solid"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">1,234</div>
              <div class="stat-label">用户总数</div>
            </div>
          </div>
        </el-col>
        <el-col :xs="12" :sm="6">
          <div class="stat-card">
            <div class="stat-icon icon-orders">
              <i class="el-icon-s-order"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">5,678</div>
              <div class="stat-label">订单总数</div>
            </div>
          </div>
        </el-col>
        <el-col :xs="12" :sm="6">
          <div class="stat-card">
            <div class="stat-icon icon-views">
              <i class="el-icon-view"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">9,876</div>
              <div class="stat-label">访问量</div>
            </div>
          </div>
        </el-col>
        <el-col :xs="12" :sm="6">
          <div class="stat-card">
            <div class="stat-icon icon-income">
              <i class="el-icon-money"></i>
            </div>
            <div class="stat-info">
              <div class="stat-value">¥123,456</div>
              <div class="stat-label">总收入</div>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>

    <div class="action-section">
      <el-row :gutter="20">
        <el-col :xs="12" :sm="8">
          <div class="action-card" @click="goToForm">
            <i class="el-icon-edit"></i>
            <span>创建表单</span>
          </div>
        </el-col>
        <el-col :xs="12" :sm="8">
          <div class="action-card" @click="goToTable">
            <i class="el-icon-s-data"></i>
            <span>查看数据</span>
          </div>
        </el-col>
        <el-col :xs="12" :sm="8">
          <div class="action-card login-action" @click="handleLogin">
            <i class="el-icon-key"></i>
            <span>重新登录</span>
          </div>
        </el-col>
      </el-row>
    </div>

    <div class="activity-section">
      <el-card class="activity-card">
        <template slot="header">
          <span class="section-title">最近活动</span>
          <el-button type="text" size="small">查看全部</el-button>
        </template>
        <el-timeline>
          <el-timeline-item
            v-for="(activity, index) in activities"
            :key="index"
            :timestamp="activity.timestamp"
            :color="activity.color"
            placement="top"
          >
            <el-card shadow="hover">
              <h4>{{ activity.title }}</h4>
              <p>{{ activity.description }}</p>
            </el-card>
          </el-timeline-item>
        </el-timeline>
      </el-card>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'Dashboard',
  computed: {
    ...mapGetters([
      'name'
    ]),
    activities() {
      return [
        {
          title: '新用户注册',
          description: '用户张三刚刚完成了注册',
          timestamp: '2024-01-15 10:30',
          color: '#67c23a'
        },
        {
          title: '订单完成',
          description: '订单 #12345 已成功完成',
          timestamp: '2024-01-15 09:15',
          color: '#409eff'
        },
        {
          title: '系统更新',
          description: '系统已更新到最新版本 v2.0',
          timestamp: '2024-01-14 18:00',
          color: '#e6a23c'
        },
        {
          title: '安全提醒',
          description: '请定期修改您的密码以保障账户安全',
          timestamp: '2024-01-14 12:00',
          color: '#f56c6c'
        }
      ]
    }
  },
  methods: {
    goToForm() {
      this.$router.push('/form')
    },
    goToTable() {
      this.$router.push('/example/table')
    },
    handleLogin() {
      this.$router.push('/login')
    }
  }
}
</script>

<style lang="scss" scoped>
$primary-color: #667eea;
$secondary-color: #764ba2;
$success-color: #67c23a;
$warning-color: #e6a23c;
$danger-color: #f56c6c;
$info-color: #909399;

.dashboard-container {
  min-height: calc(100vh - 84px);
  padding: 30px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
  position: relative;
  overflow-x: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(102, 126, 234, 0.1) 0%, transparent 50%);
    animation: float 20s ease-in-out infinite;
    pointer-events: none;
  }

  &::after {
    content: '';
    position: absolute;
    bottom: -50%;
    right: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(118, 75, 162, 0.1) 0%, transparent 50%);
    animation: float 25s ease-in-out infinite reverse;
    pointer-events: none;
  }

  @keyframes float {
    0%, 100% {
      transform: translate(0, 0) rotate(0deg);
    }
    25% {
      transform: translate(2%, 2%) rotate(5deg);
    }
    50% {
      transform: translate(0, 4%) rotate(0deg);
    }
    75% {
      transform: translate(-2%, 2%) rotate(-5deg);
    }
  }
}

.welcome-section {
  text-align: center;
  margin-bottom: 40px;
  position: relative;
  z-index: 1;

  .welcome-title {
    font-size: 32px;
    font-weight: 600;
    color: #303133;
    margin: 0 0 10px 0;
    background: linear-gradient(135deg, $primary-color 0%, $secondary-color 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .welcome-desc {
    font-size: 16px;
    color: #909399;
    margin: 0;
  }
}

.stats-section {
  margin-bottom: 40px;
  position: relative;
  z-index: 1;

  .stat-card {
    background: #fff;
    border-radius: 16px;
    padding: 24px;
    display: flex;
    align-items: center;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
    }
  }

  .stat-icon {
    width: 60px;
    height: 60px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 20px;

    i {
      font-size: 28px;
      color: #fff;
    }

    &.icon-users {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }

    &.icon-orders {
      background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    }

    &.icon-views {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    }

    &.icon-income {
      background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
    }
  }

  .stat-info {
    .stat-value {
      font-size: 24px;
      font-weight: 700;
      color: #303133;
      margin-bottom: 4px;
    }

    .stat-label {
      font-size: 14px;
      color: #909399;
    }
  }
}

.action-section {
  margin-bottom: 40px;
  position: relative;
  z-index: 1;

  .action-card {
    background: #fff;
    border-radius: 16px;
    padding: 30px;
    text-align: center;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    cursor: pointer;

    &:hover {
      transform: translateY(-5px);
      box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);

      i {
        transform: scale(1.1);
      }
    }

    i {
      font-size: 40px;
      color: $primary-color;
      margin-bottom: 12px;
      display: block;
      transition: transform 0.3s ease;
    }

    span {
      font-size: 16px;
      font-weight: 500;
      color: #303133;
    }

    &.login-action {
      i {
        color: $danger-color;
      }
    }
  }
}

.activity-section {
  position: relative;
  z-index: 1;

  .activity-card {
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    border: none;

    ::v-deep .el-card__header {
      border-bottom: 1px solid #ebeef5;
      padding: 20px 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;

      .section-title {
        font-size: 18px;
        font-weight: 600;
        color: #303133;
      }
    }
  }

  ::v-deep .el-timeline-item__content {
    padding-left: 12px;
  }

  ::v-deep .el-timeline-item__node {
    width: 14px;
    height: 14px;
  }

  ::v-deep .el-timeline-item__timestamp {
    color: #909399;
    font-size: 12px;
    margin-bottom: 8px;
  }

  ::v-deep .el-timeline-item__content .el-card {
    border-radius: 12px;
    border: 1px solid #ebeef5;
    box-shadow: none;

    h4 {
      margin: 0 0 8px 0;
      font-size: 15px;
      color: #303133;
    }

    p {
      margin: 0;
      font-size: 14px;
      color: #606266;
    }
  }
}

@media (max-width: 768px) {
  .dashboard-container {
    padding: 20px 15px;
  }

  .welcome-section {
    margin-bottom: 30px;

    .welcome-title {
      font-size: 24px;
    }

    .welcome-desc {
      font-size: 14px;
    }
  }

  .stats-section {
    margin-bottom: 30px;

    .stat-card {
      margin-bottom: 15px;
      padding: 20px;
    }

    .stat-icon {
      width: 50px;
      height: 50px;

      i {
        font-size: 22px;
      }
    }

    .stat-info {
      .stat-value {
        font-size: 20px;
      }
    }
  }

  .action-section {
    margin-bottom: 30px;

    .action-card {
      margin-bottom: 15px;
      padding: 25px 20px;
    }
  }
}
</style>
