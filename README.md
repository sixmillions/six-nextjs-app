# APP Template

- NextJS
- TailwindCSS
- Prisma
- PostgreSQL(Neon DB)

## Dev

```
npm i
npx prisma db pull
npx prisma generate
npm run dev
```

### prisma install 

> https://github.com/prisma/prisma/releases/tag/7.0.0

```
npm i @prisma/adapter-pg @prisma/client
npm i -D prisma
```

### shadcn install

> https://ui.shadcn.com/docs/installation/next

```
npx shadcn@latest init
npx shadcn@latest add button
```

## NextAuth

密钥
```
openssl rand -hex 32
```

###  GitHub APP

> https://next-auth.js.org/providers/github

应用一定要设置可以访问 "Email addresses"

```
 {
  id: '41658874',
  name: 'sixmillions',
  email: 'liubw95@163.com',
  image: 'https://avatars.githubusercontent.com/u/41658874?v=4'
} {
  provider: 'github',
  type: 'oauth',
  providerAccountId: '41658874',
  access_token: 'xxx',
  expires_at: 1763930684,
  refresh_token: 'xxx',
  refresh_token_expires_in: 15638400,
  token_type: 'bearer',
  scope: ''
} {
  login: 'sixmillions',
  id: 41658874,
  node_id: 'MDQ6VXNlcjQxNjU4ODc0',
  avatar_url: 'https://avatars.githubusercontent.com/u/41658874?v=4',
  gravatar_id: '',
  url: 'https://api.github.com/users/sixmillions',
  html_url: 'https://github.com/sixmillions',
  followers_url: 'https://api.github.com/users/sixmillions/followers',
  following_url: 'https://api.github.com/users/sixmillions/following{/other_user}',
  gists_url: 'https://api.github.com/users/sixmillions/gists{/gist_id}',
  starred_url: 'https://api.github.com/users/sixmillions/starred{/owner}{/repo}',
  subscriptions_url: 'https://api.github.com/users/sixmillions/subscriptions',
  organizations_url: 'https://api.github.com/users/sixmillions/orgs',
  repos_url: 'https://api.github.com/users/sixmillions/repos',
  events_url: 'https://api.github.com/users/sixmillions/events{/privacy}',
  received_events_url: 'https://api.github.com/users/sixmillions/received_events',
  type: 'User',
  user_view_type: 'public',
  site_admin: false,
  name: null,
  company: null,
  blog: '',
  location: null,
  email: 'liubw95@163.com',
  hireable: null,
  bio: null,
  twitter_username: null,
  notification_email: null,
  public_repos: 26,
  public_gists: 0,
  followers: 1,
  following: 0,
  created_at: '2018-07-25T02:39:58Z',
  updated_at: '2025-11-23T12:39:00Z'
}
```