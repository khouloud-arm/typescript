// Classe Voiture qui implémente l'interface Véhicule
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Créer une instance de la classe Voiture
var maVoiture = new Car("Toyota", "Corolla", 2023);
// Appeler la méthode start
maVoiture.start();
