let search = document.getElementById("search")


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
            for(const d of donnees.projets){
                let categoryID = d.categoryId;
                let language = d.language;

                /*AJout div a fieldset*/
                fieldset.appendChild(CreateRadio(categoryID, language));

            }
        // Tu écoutes directement le fieldset que tu as déjà récupéré
        fieldset.addEventListener('change', (event) => {
            if (event.target.type === 'radio') {
                const langageChoisi = event.target.value;
                console.log('Filtre sélectionné :', langageChoisi);
                // Appelle ici ta fonction pour filtrer/afficher les projets
            }
        });
        }
    }catch(error){
        console.error(`ERREUR WITH JSON ${error}`);

    }

}
ChargerJSON();