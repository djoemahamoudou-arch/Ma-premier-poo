
// Je créer ma classe
class Television {
    // Je vais declarer mon construicteur
    constructor(taille,couleur,poids,fabricant){
        this.taille = taille;
        this.couleur = couleur;
        this.poids = poids;
        this.fabricant = fabricant;
    }
  
    getAllume(){
        console.log("Télévision allumer");
    }

    getEteindre(eteindre){
        console.log("Télévision a éteindre");
      this.eteindre = eteindre;
      console.log("Télévision etein");
    }
  
    getTaille(){
      console.log("taille afficher : " + this.taille);
    }
   
    getCouleur(){
        console.log("afficher la couleur : " + this.couleur);
    }
    getPoids(){
        console.log("afficher le poids : " + this.poids);
    }

    getFabricant(){
        console.log("afficher le fabricant : " + this.fabricant);

    }
  
    setTaille(Modifietaille){
        console.log("Modifier la taille : " + this.taille);
        this.taille = Modifietaille;
        console.log("nouveau taille afficher : " + this.taille);
    }

    setCouleur(ModifieCouleur){
        console.log("Modifie la couleur :" + this.couleur)
        this.couleur = ModifieCouleur;
        console.log("Couleur modifier :" + this.couleur)

    }

    setPoids(ModifierPoids){
        console.log("Modifier le poids : " + this.poids);
        this.poids = ModifierPoids;
        console.log("Poids modifer de : " + this.poids);
    }

    setFabricant(ModifierFabricant){
        console.log("Modifier le fabricant : " + this.fabricant);
        this.fabricant = ModifierFabricant;
        console.log("le fabricant modifier : " + this.fabricant);
    }

    
  
}

// Je déclare mon instance pour afficher les valeur de m'es proprièter
 let television1 = new Television ("60 puces","blue","30kg","hissance");
 console.log(television1.taille);
  console.log(television1.couleur);
 console.log(television1.poids);
 console.log(television1.fabricant);

// Instance de Television pour afficher m'es méthode
let television2 = new Television("55 pouces", "Noir", "15kg", "Samsung");

television2.getAllume();
television2.getEteindre();
// Ici j'ai modifier la taille 
television2.setTaille("40 pouces");




// ici je déclare l'enfant de Television

class Ecran extends Television{
    constructor(resolution,wifi,eteindreauto,portHdmi,portUsb){
        super( resolution,wifi,eteindreauto,portHdmi,portUsb);
        
    }

// Je déclare les Méthode
    getParler(){
        console.log("Je parle");
    }



    getVoix(){
        console.log("Je reconnaie ce voix");
    }



    getReveille(){
        console.log("Je me reveille")
    }
}

let ecran1 = new Ecran ("4K", true, true, 3, 2);


