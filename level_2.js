// lv2: 使用 < https://api.github.com/user/repos发送post请求为自己的github仓库创建一个新的仓库MyProject，需要header和body参数，body参数为json格式>
const repUrl = 'https://api.github.com/user/repos'
const githubToken = '[Bearer tk]'
const repoData = {
    name: 'Myproject', description: null, private: false
}

fetch(repUrl, {
    method: 'POST',
    headers: {
        'Authorization': `Bearer ${githubToken}`,
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(repoData)
})
    //有则返回值，无则返回错误
    .then((response) => {
        if (!response.ok) {
            return response.json().then((err => {
                throw new Error(`错误:${response.status},${err.message}`)
            }))
        }
        return response.json()
    })
    .then((repoData) => {
        console.log('success')
        console.log(`address:${repoData.html_url}`)
        console.log(`information:${repoData}`)
    })
    .catch((err) => {
        console.log(`${err.name}:${err.message}`)
    })
//success(已测试过,token为敏感信息无法推送)
// address:https://github.com/pqpqpq123006/Myproject
// information:[object Object]