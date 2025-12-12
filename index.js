function getData(){
    let input=document.getElementById("input");
    showWeather(input.value);
}

async function showWeather(city){
   const url = `https://open-weather13.p.rapidapi.com/city?city=${city}&lang=EN`;
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '784b93f906mshe3369f775aa7e7cp15bef6jsnef2181af1a1e',
		'x-rapidapi-host': 'open-weather13.p.rapidapi.com'
	}
};

try {
	const response = await fetch(url, options);
    if(!response.ok){
        throw new Error("Something happened")
    }
	const result = await response.json();
    getWeather(result);
	// console.log(result);
} catch (error) {
	console.log(error);
} 
}
function getWeather(data){
    // console.log(data.main.temp)
    let div=document.getElementById("main");
    div.innerHTML=data.main.temp;
}

