// lv0: 使用 <https://api.github.com/users/{UserName}>
//  这个{UserName}为自己Github的用户名 发送普通的get请求 
//  （这是github获取用户信息的接口，大家可以尝试用这个接口看看自己GitHub的用户信息）
// 拼接完整接口地址
const userApi = 'https://api.github.com/users/pqpqpq123006'
fetch(userApi)
    .then((response) => {
        if (!response.ok) {
            throw new Error(`请求错误，状态码:${response.status}`)
        }
        return response.json()
    }).
    then((userInfo) => {
        console.log("GitHub 用户信息：", userInfo);    //整个数据
        console.log("用户名：", userInfo.login);
        console.log("头像地址：", userInfo.avatar_url);
        console.log("公共仓库数：", userInfo.public_repos);
        console.log("粉丝数：", userInfo.followers);
    })
    .catch((err) => {
        console.log('错误：', err.message)    //关闭防火墙解决fetch failed
    })