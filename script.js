fetch("https://official-joke-api.appspot.com/random_joke")
.then(response => response.json())
.then(jokedata=> {
    console.log(jokedata.setup);
    console.log(jokedata.punchline)})
.catch(error=> console.error("Problem faced when fetching the joke:",error.message))