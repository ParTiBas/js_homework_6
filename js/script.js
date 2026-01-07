class Abonent {
  constructor(params) {
    this.name = params.name;
    this.number = params.number;
  }

  firstname = "";
  lastname = "";
  number = "";

  set name(newName) {
    const nameRow = newName.split(" ");
    this.firstname = nameRow[0];
    this.lastname = nameRow[1];
  }

  get name() {
    return ` First: ${this.firstname}. Last: ${this.lastname} `;
  }
}

const Nazar = new Abonent({
  name: "Nazarii Hadupiak",
  number: "+380981112233",
});
const Maria = new Abonent({
  name: "Maria Hadupiak",
  number: "+380981112233",
});
const Maks = new Abonent({
  name: "Maks Tyrawskii",
  number: "+380981112233",
});
console.log(Nazar, Maria, Maks);
