document.getElementById("btnSearch").addEventListener("click", function(){
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  fetch("https://catfact.ninja/facts?limit=100")
    .then(response => response.json())
    .then(data => {
      const results = data.data.filter(fact => fact.fact.toLowerCase().includes(keyword));
      const output = document.getElementById("output");
      if (keyword === ""){
          output.textContent = "Please enter a keyword";
      }
      else if (results.length === 0){
        output.textContent = "No cat facts found.";
      }else{
        output.innerHTML = "";
        results.forEach(fact => {
          const p = document.createElement("p");
          p.textContent = fact.fact;
          output.appendChild(p);
        });
      }
    });
});
