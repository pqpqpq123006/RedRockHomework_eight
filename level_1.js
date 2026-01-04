// lv1: 使用 < https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric&lang=zh_cn获取并且打印出重庆的温度和天气
// 这个{ cityName } 是城市的名称，比如北京‘Beijing’，{ apiKey } 是你进入https://openweathermap.org/注册过后生成的默认apiKey>
const cityName = 'Chongqing, CN'
const apiKey = '88a44a1a251d620cb36549ebd64c8dc2'
const weatherApi = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric&lang=zh_cn`
fetch(weatherApi).then((response) => {
    if (!response.ok) {
        throw new Error(`请求错误，状态码${response.status}`)
    }
    return response.json()
}).then((data) => {
    console.log(`气温：${data.main.temp}`)
    console.log(`天气：${data.weather[0].description}`)
    console.log(`天气（英）：${data.weather[0].main}`)
}).catch((err) => {
    console.error(`${err.name}:${err.message}`)
})