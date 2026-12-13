let search = document.getElementById("search");



function CreateRadio(categoryID, textContent){
    let div = document.createElement("div");
 
    /*creation radio*/
    let radio = document.createElement("input");
    radio.type = "radio";
    
    radio.id =  categoryID;
    radio.name = "langage";
    radio.value = categoryID;
    if(categoryID == "all"){
        radio.checked = true;
    }
    
    /*Creation label*/
    let label = document.createElement("label");
    label.htmlFor = categoryID;
    label.textContent = textContent;

    /*Ajout des éléments au div*/
    div.appendChild(radio);
    div.appendChild(label);
    return div;


}

async function AjoutProjet(index){
    
    
    try{
        const json = await fetch('data/langageMain.json'); 
            if(!json.ok){
                throw new Error(`probleme avec json ${json.status}`);
            }
            const donnees = await json.json();


            let ensemble = new Set();
            let affichage = document.getElementById("affichage");
            affichage.replaceChildren();
            
            for(const d of donnees.projets){
                if(index == "all" || index == d.categoryId){
                    ensemble.add(d.categoryId);
                }
            }

            
            for(let e of ensemble){
                let titleBool = false;
                let sectionLangage = document.createElement("div");
                sectionLangage.id = "sectionLangage";
                sectionLangage.className = "sectionLangage";
                for(const d of donnees.projets){
                    if(e == d.categoryId){
                        if(!titleBool){
                            let title = document.createElement("h2");
                            title.textContent = d.language;
                            sectionLangage.appendChild(title);
                            titleBool = true;
                        }
                        /*div sous projet*/
                        let sousProjet = document.createElement("div");
                        sousProjet.id = "sousProjet";
                        sousProjet.className = "sousProjet";

                        /*div titreSousProjet*/
                        let titreSousProjet = document.createElement("div");
                        titreSousProjet.className = "titreSousProjet";

                        let h3 = document.createElement("h3");
                        h3.textContent = d.title;
                        titreSousProjet.appendChild(h3);

                        let p = document.createElement("p");
                        p.textContent = d.tag;
                        titreSousProjet.appendChild(p);

                        sousProjet.appendChild(titreSousProjet);

                        /*summary*/
                        p = document.createElement("p");
                        p.textContent = d.summary;
                        sousProjet.appendChild(p);

                        /*ul*/
                        let ul = document.createElement("ul");

                        for(let pp of d.points){
                            let li = document.createElement("li");
                            li.textContent = pp;
                            ul.appendChild(li);
                        }

                        sousProjet.appendChild(ul);

                        /*lien github*/

                        if(d.github != ""){
                            let a = document.createElement("a");
                            a.href = d.github;
                            a.target = "_blank";
                            a.rel = "noopener noreferrer";

                            /*img*/
                            let img = document.createElement("img");
                            img.src = "assets/img/logos/github.svg";
                            img.alt = "logo github";
                            a.appendChild(img);

                            /*p*/
                            p = document.createElement("p");
                            p.textContent = " GitHub"
                            a.appendChild(p);

                            sousProjet.appendChild(a);

                        }
                        sectionLangage.appendChild(sousProjet);

                    }
                }
                titleBool = false;
                affichage.appendChild(sectionLangage);
            }

        }catch(error){
            console.error(`ERREUR WITH JSON ${error}`);
    }

    

}



async function ChargerJSON(){
    const json = await fetch('data/langageMain.json');
    let fieldset = document.getElementById("fieldset");
    fieldset.replaceChildren();
    /*Creation legend*/
    let legend = document.createElement("legend");
    legend.textContent = "Sélectionnez un langage :";
    fieldset.appendChild(legend);

    /*Ajouter le radio ALL*/
    fieldset.appendChild(CreateRadio("all", "All"));


    
    try{
        if(!json.ok){
            throw new Error(`probleme avec jeson ${json.status}`);
        }
        const donnees = await json.json();
        if(donnees.projets.length > 0){
            let ensemble = new Set();
            for(const d of donnees.projets){
                let categoryID = d.categoryId;
                let language = d.language;
                

                /*AJout div a fieldset*/
                if(!ensemble.has(categoryID)){
                    ensemble.add(categoryID);
                    fieldset.appendChild(CreateRadio(categoryID, language));

                }
                

            }
        
        fieldset.addEventListener('change', (event) => {
            if (event.target.type === 'radio') {
                const langageChoisi = event.target.value;
                console.log('Filtre sélectionné :', langageChoisi);
                AjoutProjet(langageChoisi);
                
            }
        });
        AjoutProjet("all");
        }
    }catch(error){
        console.error(`ERREUR WITH JSON ${error}`);

    }

}
ChargerJSON();