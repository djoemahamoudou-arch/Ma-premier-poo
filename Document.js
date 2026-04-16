/**
 * Je déclare ma classe Document.
 * Je commence par le mot-clé class.
 * le nom de la class  doit obligatoirement commencer par une lettre MAJUSCULE.
 */
class Document {
    //Je déclare le constructeur de la classe Document
    constructor(titre, nombrePage, auteur) {
        // Je déclare les proprièter dans le constructeur
        this.titre = titre;
        this.nombrePage = nombrePage;
        this.auteur = auteur;
    }

    // Je déclare les Méthodes
    description() {
        console.log("le titre du document est  " + this.titre);
        console.log("l'auteur est" + this.auteur);
        console.log("le nombre de page" + this.nombrePage);
    }

    // Je déclare les Méthode3
    getTitre() {
        console.log("Notre titre est " + this.titre);
        return this.titre;
    }

    // Je déclare les Méthode2
    getAuteur() {
        console.log("Notre auteur est" + this.auteur);
        return this.auteur;
    }

    // J'ai déclarer le Méthode3 pour le nombre de page
    getNombrePage() {
        console.log("le nombre de page sont : " + this.nombrePage);
        return this.nombrePage;
    }

    /**
     * Mes méthodes SETTER
     * ==================================================
     * les méthodes setters servent à modifier une information. Il s'agit des informations
     * qui sont contenues dans les propriétés.
     * Exemple : j'utilise un setter pour modifier le titre du document
     */
    setTitre(nouveauTitre) {
        console.log("Titre avant modification : ", this.titre);
        this.titre = nouveauTitre;
        console.log("Titre après modification ", this.titre);
    }

    // créer une methode pour modifier l'auteur
    getModifierAuteur(){
        console.log("l'auteur Modifier : " + this.auteur );
        return this.auteur;
    }
}






//============================================================================
// Créer les instance d'objet Document
// document1 est un instance(exempalire)  de la classe Document. son titre est introduction au html 5.




let document1 = new Document("introduction au html 5 ", 234, "Rachid Mahamoudou");
document1.description();
let document2 = new Document("Xavier rolando", 50, "hoganingue");
let document3 = new Document("bredyyy", 4, "makavelik");
document2.getTitre();
document3.getAuteur();
document2.getNombrePage();


let document6 = new Document("mambe",50,"hoganique");

document6.getModifierAuteur();


/**
 * ===============================================================================================
 * Extension de la classe Document
 * ==============================================================================================
 * Il s'agit de créer des classes "enfant"  issues de la classe "mère"
 * La classe Document est la classe "mère"
 * Pour créer la classe "enfant" , j'utilise deux mots-clés : class et extends
 */
class Livret extends Document {
    // le construicteur de la classe Livret
    constructor(titre, nombrePage, auteur, maisonEdition) {
        // super c'est fonction pour apl les proprierter
        // Propriétés héritéés de la classe "mère" à savoir la classe Document. J'utilise la fonction super() pour indiquer les propriètes issues de la classe supérieure
        super(titre, nombrePage, auteur);
        // Propriétes spécifique à la classe Livret (enfant)
        this.maisonEdition = maisonEdition;
    }

    convertirPdf() {
        console.log("************Je convertie le livret en PDF");
    }
}

//===========================================================================================================================================
// Je faits appel à mon objet document1. Je modifier le titre du document1
document1.setTitre("Apprendre HTML 5");

// Je crée un objet de type Livret
let livret = new Livret("Le petit prince", 5, "Antoine de saint-exupéry", "Edition des Archipels");
livret.getAuteur();
livret.convertirPdf();













