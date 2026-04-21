
const tokens = {
  admin: {
    token: 'admin-token'
  },
  editor: {
    token: 'editor-token'
  }
}

const users = {
  'admin-token': {
    roles: ['admin'],
    introduction: '我是超级管理员',
    avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
    name: '超级管理员'
  },
  'editor-token': {
    roles: ['editor'],
    introduction: '我是编辑',
    avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
    name: '普通编辑'
  }
}

let registeredUsers = {
  admin: { password: '111111', token: 'admin-token' },
  editor: { password: '111111', token: 'editor-token' }
}

module.exports = [
  {
    url: '/vue-admin-template/user/register',
    type: 'post',
    response: config => {
      const { username, password } = config.body
      
      if (!username || username.trim() === '') {
        return {
          code: 60201,
          message: '用户名不能为空'
        }
      }
      
      if (!password || password.length < 6) {
        return {
          code: 60202,
          message: '密码不能少于6位'
        }
      }
      
      if (registeredUsers[username]) {
        return {
          code: 60203,
          message: '用户名已存在'
        }
      }
      
      const token = `${username}-token`
      registeredUsers[username] = {
        password: password,
        token: token
      }
      
      tokens[username] = { token: token }
      users[token] = {
        roles: ['editor'],
        introduction: `我是新用户 ${username}`,
        avatar: 'https://wpimg.wallstcn.com/f778738c-e4f8-4870-b634-56703b4acafe.gif',
        name: username
      }
      
      return {
        code: 20000,
        data: { token }
      }
    }
  },

  {
    url: '/vue-admin-template/user/login',
    type: 'post',
    response: config => {
      const { username, password } = config.body
      const user = registeredUsers[username]
      const token = tokens[username]

      if (!token || !user) {
        return {
          code: 60204,
          message: '账号或密码错误'
        }
      }
      
      if (user.password !== password) {
        return {
          code: 60204,
          message: '账号或密码错误'
        }
      }

      return {
        code: 20000,
        data: token
      }
    }
  },

  {
    url: '/vue-admin-template/user/info\.*',
    type: 'get',
    response: config => {
      const { token } = config.query
      const info = users[token]

      if (!info) {
        return {
          code: 50008,
          message: '登录失败，无法获取用户信息'
        }
      }

      return {
        code: 20000,
        data: info
      }
    }
  },

  {
    url: '/vue-admin-template/user/logout',
    type: 'post',
    response: _ => {
      return {
        code: 20000,
        data: 'success'
      }
    }
  }
]
