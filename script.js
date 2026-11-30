document.getElementById("btnLoad").addEventListener("click", function(){
  document.getElementById("output").textContent = "Loading...";
  fetch("https://catfact.ninja/fact")
    .then(response => {
        if(!response.ok){
          throw new Error("API request failed");
        }
        return response.json();
    });
    .then(data => {
      document.getElementById("output").textContent = data.fact;
    })
    .catch(error => {
      document.getElementById("output").textContent = "Something went wrong";
      console.log(error);
    });
});

 
