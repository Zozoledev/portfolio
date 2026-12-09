let projets = document.getElementById("projets");

async function ChargerJSON(){
    const json = await fetch('zozoledev.github.io/portfolio/data/projetMain.json'); 
    projets.replaceChildren();
    try{
        if(!json.ok){
        
            throw new Error(`probleme avec json ${json.status}`);
        }
        const donnees = await json.json();
        let i = 0;
        if(donnees.projet.length > 0){
            
            
            for(const d of donnees.projet){
                let div = document.createElement("div");
                div.classList.add("projet");
                
                

                //PREMIER P
                i += 1;
                let firstP = document.createElement("p");
                if(i < 10){
                    firstP.textContent = `0${i}`
                }else{
                    firstP.textContent = i;
                }
                firstP.classList.add("numberProject")
                div.appendChild(firstP);

                //H3
                let a = document.createElement("a");
                if(d.url == ""){
                    a.href = "zozoledev.github.io/portfolio/entravaux/entravaux.html";
                }else{
                    a.href = d.url;
                    a.target = "_blank"; 
                    a.rel = "noopener noreferrer";

                }
                
                
                let h3 = document.createElement("h3");
                h3.textContent = d.nom;
                a.appendChild(h3);
                div.appendChild(a);

                //LE DERNIER P LA DESCRIPTION
                let descritpion = document.createElement("p");
                descritpion.textContent = d.description;
                div.appendChild(descritpion);

                projets.appendChild(div);
                
            }
            
        }

    }catch(error){
        console.error(`ERREUR WITH JSON ${error}`);

    }
}

ChargerJSON();