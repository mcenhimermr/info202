document.getElementById("btnSearch").addEventListener("click", function(){
  const keyword = document.getElementById("searchInput").value.toLowerCase();
  const output = document.getElementById("output");
  output.innerHTML = "";

  if(keyword === ""){
    output.textContent = "Please enter a keyword";
    return;
  }
  fetch("https://catfact.ninja/facts?limit=100")
    .then(response => response.json())
    .then(data => {
        const results = data.data.filter(fact => fact.fact.toLowerCase().includes(keyword));
        output.innerHTML = "";
        if(results.length === 0){
          output.textContent = "No facts found. Try a different keyword.";
        }
        else{
          results.sort(() => Math.random() - 0.5);
          const count = Math.min(3, results.length);
          for (let i=0;i < count; i++){
            const p = document.createElement("p");
            p.textContent = results[i].fact;
            output.appendChild(p);
          }
        }
    });
});
