document.getElementById("btnLoad").addEventListener("click", function(){
  fetch("https://catfact.ninja/fact")
    .then(response => response.json())
    .then(data => {
      document.getElementById("output").textContent = data.fact;
    });
});

 
