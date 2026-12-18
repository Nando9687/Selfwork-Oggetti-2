let agenda = {
    contatti: [
        { nome: "Nicola", telefono: "3331234567" },
        { nome: "Lorenzo", telefono: "3332345678" },
        { nome: "Paola", telefono: "3333456789" },
        { nome: "Jenny", telefono: "3334567890" }
    ],
    mostraContatti: function () {
        this.contatti.forEach(function (contatto) {
            console.log(contatto.nome + ": " + contatto.telefono);
        });
    },
    mostraContatto: function (nome) {
        let contatto = this.contatti.find(function (c) {
            return c.nome === nome;
        });
        console.log(contatto);
    },
    eliminaContatto: function (nome) {
        this.contatti = this.contatti.filter(function (c) {
            return c.nome !== nome;
        });
    },
    aggiungiContatto: function (nome, telefono) {
        this.contatti.push({ nome: nome, telefono: telefono });
    },
    modificaContatto: function (nome, nuovoTelefono) {
        let contatto = this.contatti.find(function (c) {
            return c.nome === nome;
        });
        if (contatto) {
            contatto.telefono = nuovoTelefono;
        }
    }
};

agenda.mostraContatti();
agenda.mostraContatto("Paola");
agenda.eliminaContatto("Jenny");
agenda.aggiungiContatto("Marco", "3335678901");
agenda.modificaContatto("Nicola", "3339999999");
agenda.mostraContatti();
