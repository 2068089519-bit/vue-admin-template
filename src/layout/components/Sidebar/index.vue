<template>
  <div :class="{'has-logo':showLogo}" class="sidebar-wrapper">
    <logo v-if="showLogo" :collapse="isCollapse" />
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu
        :default-active="activeMenu"
        :collapse="isCollapse"
        :background-color="variables.menuBg"
        :text-color="variables.menuText"
        :unique-opened="false"
        :active-text-color="variables.menuActiveText"
        :collapse-transition="false"
        mode="vertical"
      >
        <sidebar-item v-for="route in routes" :key="route.path" :item="route" :base-path="route.path" />
      </el-menu>
    </el-scrollbar>
    <div class="sidebar-footer">
      <div v-if="token" class="user-section">
        <div class="user-info">
          <div class="user-avatar">
            <img :src="avatar || defaultAvatar" alt="avatar">
          </div>
          <span v-show="!isCollapse" class="user-name">{{ name || '用户' }}</span>
        </div>
        <div class="user-actions" v-show="!isCollapse">
          <el-button type="text" size="small" class="logout-btn" @click="handleLogout">
            <svg-icon icon-class="user" class="link-icon" />
            <span>退出登录</span>
          </el-button>
        </div>
        <div class="user-actions-collapsed" v-show="isCollapse">
          <el-tooltip content="退出登录" placement="right">
            <span class="logout-icon" @click="handleLogout">
              <svg-icon icon-class="user" class="link-icon" />
            </span>
          </el-tooltip>
        </div>
      </div>
      <template v-else>
        <router-link to="/login" class="footer-link">
          <svg-icon icon-class="user" class="link-icon" />
          <span v-show="!isCollapse">登录</span>
        </router-link>
        <span v-show="!isCollapse" class="footer-divider">|</span>
        <router-link to="/register" class="footer-link">
          <span v-show="!isCollapse">注册</span>
        </router-link>
      </template>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import Logo from './Logo'
import SidebarItem from './SidebarItem'
import variables from '@/styles/variables.scss'

export default {
  components: { SidebarItem, Logo },
  computed: {
    ...mapGetters([
      'sidebar',
      'token',
      'avatar',
      'name'
    ]),
    routes() {
      return this.$router.options.routes
    },
    activeMenu() {
      const route = this.$route
      const { meta, path } = route
      if (meta.activeMenu) {
        return meta.activeMenu
      }
      return path
    },
    showLogo() {
      return this.$store.state.settings.sidebarLogo
    },
    variables() {
      return variables
    },
    isCollapse() {
      return !this.sidebar.opened
    },
    defaultAvatar() {
      return 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif'
    }
  },
  methods: {
    async handleLogout() {
      await this.$store.dispatch('user/logout')
      this.$router.push(`/login?redirect=${this.$route.fullPath}`)
    }
  }
}
</script>

<style lang="scss" scoped>
.sidebar-wrapper {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.sidebar-footer {
  padding: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  background-color: #263445;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;

  .user-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
  }

  .user-info {
    display: flex;
    align-items: center;
    width: 100%;
    justify-content: center;
    margin-bottom: 8px;

    .user-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      overflow: hidden;
      border: 2px solid rgba(255, 255, 255, 0.2);

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
    }

    .user-name {
      margin-left: 10px;
      color: #bfcbd9;
      font-size: 14px;
      font-weight: 500;
    }
  }

  .user-actions {
    width: 100%;
    display: flex;
    justify-content: center;

    .logout-btn {
      color: #bfcbd9;
      font-size: 13px;
      padding: 4px 12px;
      border-radius: 4px;
      transition: all 0.3s;
      display: flex;
      align-items: center;

      &:hover {
        color: #409EFF;
        background: rgba(64, 158, 255, 0.1);
      }

      .link-icon {
        width: 16px;
        height: 16px;
        margin-right: 4px;
      }
    }
  }

  .user-actions-collapsed {
    .logout-icon {
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 4px;
      border-radius: 4px;
      transition: all 0.3s;

      &:hover {
        background: rgba(64, 158, 255, 0.1);
      }

      .link-icon {
        width: 18px;
        height: 18px;
        color: #bfcbd9;
      }
    }
  }

  .footer-link {
    color: #bfcbd9;
    text-decoration: none;
    font-size: 14px;
    transition: color 0.3s;
    display: flex;
    align-items: center;
    padding: 4px 8px;

    &:hover {
      color: #409EFF;
    }

    .link-icon {
      width: 18px;
      height: 18px;
      margin-right: 6px;
    }
  }

  .footer-divider {
    color: rgba(255, 255, 255, 0.2);
    margin: 0 4px;
  }
}
</style>
