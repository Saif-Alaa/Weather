let apiKey = "a7ed024b50d0d3604728e49546f8bc41";

async function GetWeather()
{
      let city = document.getElementById("city").value;  

      let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=ar`;
            let resultDiv = document.getElementById("result");


  let result = await fetch(url);   
  let data = await result.json();
  try {
    let result = await fetch(url);
    let data = await result.json();

      if (city.trim() === "") {
        window.alert("لا يوجد شئ للبحث");
        return;
  }

    resultDiv.classList.remove("d-none");
  resultDiv.innerHTML = "<p>جاري البحث...</p>";
    // اعرض البيانات

    
  let temp = Math.round(data.main.temp);
  let desc = data.weather[0].description;
  let humidity = data.main.humidity;
  let wind = data.wind.speed;
  let country = data.sys.country;
  let icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

  // تاريخ ووقت
  let now = new Date();
  let options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: 'numeric' };
  let dateStr = now.toLocaleDateString('ar-EG', options);


  let precip = data.rain ? data.rain["1h"] || 0 : 0;  
let weatherCode = data.weather[0].id;  

let bgClass = getBackgroundClass(temp, precip);  
document.body.className = bgClass; 

  // هنا تجيب الداتا من الـ API
resultDiv.classList.remove("d-none");
let suggestions = getSuggestions(temp, weatherCode, precip);  

resultDiv.innerHTML = `
  <h3>${data.name}, ${country}</h3>
  <p>${dateStr}</p>
  <h2>${temp}°C</h2>
  <img src="${icon}" alt="weather icon">
  <p>${desc}</p>
  <p>الرطوبة: ${humidity}%</p>
  <p>الرياح: ${wind} كم/س</p>
  <p><strong>نصائح اليوم:</strong></p>
  <ul>${suggestions.map(s => `<li>${s}</li>`).join('')}</ul>
`;

  } catch(err) {
    document.getElementById("result").innerHTML = "حدث خطأ أو المدينة غير موجودة";
  }
}

function getBackgroundClass(temp, precip) {
    if (precip > 50) return 'rainy';
    if (temp < 0) return 'freezing';
    if (temp <= 10) return 'cold';
    if (temp <= 20) return 'moderate';
    if (temp <= 30) return 'warm';
    if (temp <= 40) return 'hot';
    return 'very-hot';
}

function getSuggestions(temp, weatherCode, precip) {
    const suggestions = [];
    if (temp < 10) {
        suggestions.push('🧥 البس ملابس دافئة ومعطف!');
    } else if (temp > 30) {
        suggestions.push('🕶️ استخدم واقي شمس والبس خفيف.');
    }
    if (precip > 50) {
        suggestions.push('☔ خد مظلة، متوقع مطر!');
    }
    if (weatherCode === 0) {
        suggestions.push('☀️ يوم مثالي للتنزه!');
    }
    if (suggestions.length === 0) {
        suggestions.push('الطقس معتدل، استمتع بيومك! 😊');
    }
    return suggestions;
}